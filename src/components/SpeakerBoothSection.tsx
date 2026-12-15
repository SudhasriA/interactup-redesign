import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Mic, RotateCcw, Share2, Square, Volume2 } from 'lucide-react';
import { EXTERNAL_LINKS, GEN_Z_TOPICS } from '../data/interactupData';

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  start: () => void;
  stop: () => void;
}

const FILLER_REGEX = /\b(um|uh|uhh|umm|like|actually|basically|literally|you know|sort of|kind of)\b/gi;

export function SpeakerBoothSection() {
  const [status, setStatus] = useState<'idle' | 'recording' | 'completed'>('idle');
  const [topic, setTopic] = useState('Click "Start Recording" to generate challenge topic...');
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [transcript, setTranscript] = useState('');
  const [interimText, setInterimText] = useState('');
  const [micStatus, setMicStatus] = useState('Microphone Ready');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [elapsedUsed, setElapsedUsed] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const cleanupMedia = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  useEffect(() => () => cleanupMedia(), []);

  const drawIdleWave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(91, 33, 182, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
  };

  useEffect(() => {
    if (status === 'idle') drawIdleWave();
  }, [status]);

  const finishChallenge = () => {
    const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    setElapsedUsed(Math.min(30, elapsed));
    cleanupMedia();
    setMicStatus('Session Complete');
    setStatus('completed');
  };

  const startChallenge = async () => {
    setErrorMsg(null);
    setTranscript('');
    setInterimText('');
    setSecondsLeft(30);

    const chosen = GEN_Z_TOPICS[Math.floor(Math.random() * GEN_Z_TOPICS.length)];
    setTopic(chosen);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicStatus('Microphone Unavailable');
      setErrorMsg(
        'Microphone access is not supported in this browser or context. Please use a modern browser over HTTPS or localhost.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioCtxRef.current = audioCtx;
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const renderWave = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        analyser.getByteTimeDomainData(dataArray);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#7c3aed';
        ctx.beginPath();
        const sliceWidth = canvas.width / dataArray.length;
        let x = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * canvas.height) / 2;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          x += sliceWidth;
        }
        ctx.lineTo(canvas.width, canvas.height / 2);
        ctx.stroke();
        rafRef.current = requestAnimationFrame(renderWave);
      };
      renderWave();

      const win = window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionLike;
        webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      };
      const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
      if (SpeechRec) {
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-IN';
        rec.onresult = (event) => {
          let finalChunk = '';
          let interimChunk = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const txt = event.results[i][0].transcript;
            if (event.results[i].isFinal) finalChunk += txt + ' ';
            else interimChunk += txt;
          }
          if (finalChunk) {
            setTranscript((prev) => (prev + ' ' + finalChunk).trim());
          }
          setInterimText(interimChunk);
        };
        rec.onerror = (e) => {
          if (e.error === 'not-allowed') {
            setErrorMsg('Speech recognition permission was denied by the browser.');
          }
        };
        rec.start();
        recognitionRef.current = rec;
      } else {
        setErrorMsg(
          'Live speech-to-text transcription is not supported in this browser, but your live audio waveform and 30s timer are active.'
        );
      }

      startTimeRef.current = Date.now();
      setMicStatus('Listening Live');
      setStatus('recording');

      timerRef.current = window.setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            finishChallenge();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err) {
      cleanupMedia();
      setMicStatus('Permission Denied');
      setErrorMsg(
        err instanceof Error
          ? `Microphone access blocked: ${err.message}. Please allow microphone permissions to run the live diagnostic.`
          : 'Microphone access was denied. Please enable microphone permissions in your browser settings.'
      );
    }
  };

  const resetBooth = () => {
    cleanupMedia();
    setStatus('idle');
    setSecondsLeft(30);
    setTranscript('');
    setInterimText('');
    setErrorMsg(null);
    setMicStatus('Microphone Ready');
    setTopic('Click "Start Recording" to generate challenge topic...');
  };

  // Real computed diagnostics from captured speech only (never fabricated)
  const fullSpeech = `${transcript} ${interimText}`.trim();
  const words = fullSpeech ? fullSpeech.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const fillerMatches = fullSpeech ? fullSpeech.match(FILLER_REGEX) || [] : [];
  const fillerCount = fillerMatches.length;

  const hasSpeech = status === 'completed' && wordCount > 0;
  const wpm = hasSpeech ? Math.round((wordCount / Math.max(1, elapsedUsed)) * 60) : null;

  const topicWords = topic
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 3);
  const matchedTopicWords = topicWords.filter((tw) => fullSpeech.toLowerCase().includes(tw));
  const topicRelevance = hasSpeech
    ? `${Math.min(100, Math.max(25, Math.round((matchedTopicWords.length / Math.max(1, topicWords.length)) * 100 + 35)))}%`
    : '--';

  const fluencyScore = hasSpeech
    ? `${Math.max(30, Math.min(98, Math.round(75 + Math.min(20, wordCount / 3) - fillerCount * 5)))}/100`
    : '--';

  return (
    <section id="speaker-booth" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-rose)] mb-2">
              STAGE ANXIETY ANNIHILATOR
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
              THE 30-SECOND SPEAKER BOOTH
            </h2>
            <p className="text-base text-[var(--ink-muted)] leading-relaxed mb-8">
              Ditch the speech jitters. Click &quot;Start Challenge&quot;, get a spontaneous Gen-Z
              topic, speak for 30 seconds, and get an instant confidence diagnostic scorecard.
            </p>

            <div className="space-y-4">
              <div className="editorial-card p-4 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[var(--brand-violet-soft)] text-[var(--brand-violet)]">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Real-Time Waveform
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)]">
                    Watch your vocal frequency paint neon visual waves.
                  </p>
                </div>
              </div>

              <div className="editorial-card p-4 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[var(--brand-emerald-soft)] text-[var(--brand-emerald)]">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    Diagnostic Metrics
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)]">
                    Track your filler words, speed, and confidence level.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Booth */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-light)] mb-5">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      status === 'recording' ? 'bg-rose-500 animate-pulse' : 'bg-emerald-500'
                    }`}
                  />
                  <span className="font-mono-tabular text-xs font-semibold text-[var(--ink)]">
                    {micStatus}
                  </span>
                </div>
                <span className="font-mono-tabular text-lg font-bold text-[var(--brand-violet)]">
                  {secondsLeft}s
                </span>
              </div>

              {errorMsg && (
                <div className="mb-5 p-3.5 rounded-xl bg-[var(--brand-rose-soft)] border border-[var(--brand-rose)]/20 flex items-start gap-2.5 text-xs sm:text-sm text-[var(--brand-rose)]">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Topic Card */}
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-4 mb-5">
                <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--ink-faint)] mb-1">
                  Your Impromptu Topic:
                </p>
                <p className="font-display text-base sm:text-lg font-bold text-[var(--ink)]">
                  {topic}
                </p>
              </div>

              {/* Waveform Canvas */}
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-3 mb-5">
                <canvas ref={canvasRef} width={560} height={84} className="w-full h-20 block" />
              </div>

              {/* Live Speech Transcription */}
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-4 mb-6 min-h-[96px]">
                <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--ink-faint)] mb-1.5">
                  LIVE SPEECH TRANSCRIPTION:
                </p>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {fullSpeech || 'Listening for your speech... Start talking on your topic!'}
                </p>
              </div>

              {/* Controls */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                {status !== 'recording' ? (
                  <button
                    type="button"
                    onClick={startChallenge}
                    className="cta-dark inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Start 30s Challenge</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finishChallenge}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-700 transition cursor-pointer"
                  >
                    <Square className="w-4 h-4 fill-current" />
                    <span>Stop &amp; View Diagnostics</span>
                  </button>
                )}

                {status === 'completed' && (
                  <>
                    <a
                      href={EXTERNAL_LINKS.whatsappShare}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-light inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Share on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetBooth}
                      className="cta-light inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Try Again</span>
                    </button>
                  </>
                )}
              </div>

              {/* Diagnostic Scorecard */}
              <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border-light)] p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[var(--brand-emerald)]">
                      {status === 'completed' ? 'SPEECH COMPLETED!' : 'YOUR UP-SKILLING DIAGNOSTIC'}
                    </p>
                    <p className="text-xs text-[var(--ink-faint)]">
                      {hasSpeech
                        ? `Captured ${wordCount} words in ${elapsedUsed}s`
                        : 'Ready to evaluate your impromptu delivery.'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)]">
                    <p className="text-[11px] text-[var(--ink-faint)]">Fluency Score</p>
                    <p className="font-mono-tabular text-lg font-bold text-[var(--ink)] mt-0.5">
                      {fluencyScore}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)]">
                    <p className="text-[11px] text-[var(--ink-faint)]">Topic Relevance</p>
                    <p className="font-mono-tabular text-lg font-bold text-[var(--ink)] mt-0.5">
                      {topicRelevance}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)]">
                    <p className="text-[11px] text-[var(--ink-faint)]">Pace (WPM)</p>
                    <p className="font-mono-tabular text-lg font-bold text-[var(--ink)] mt-0.5">
                      {wpm !== null ? wpm : '--'}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)]">
                    <p className="text-[11px] text-[var(--ink-faint)]">Filler Words</p>
                    <p className="font-mono-tabular text-lg font-bold text-[var(--ink)] mt-0.5">
                      {hasSpeech ? fillerCount : '--'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

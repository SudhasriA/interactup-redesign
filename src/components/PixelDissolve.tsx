/* Stepped pixel-mosaic checkerboard dissolve matching Cofounder's hero/footer edge transitions */
export function PixelDissolve({
  direction = 'to-surface',
}: {
  direction?: 'to-surface' | 'from-surface';
}) {
  // 24 columns x 3 rows stepped mosaic pattern
  const rows = [
    [1, 0, 1, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0],
    [1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1],
    [1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  ];
  const orderedRows = direction === 'from-surface' ? [...rows].reverse() : rows;

  return (
    <div
      aria-hidden="true"
      className="w-full pointer-events-none select-none overflow-hidden"
    >
      {orderedRows.map((cols, rIdx) => (
        <div key={rIdx} className="grid grid-cols-12 sm:grid-cols-24 w-full">
          {cols.map((filled, cIdx) => (
            <div
              key={cIdx}
              className={`h-4 sm:h-5 ${cIdx >= 12 ? 'hidden sm:block' : ''}`}
              style={{
                backgroundColor: filled ? 'var(--surface)' : 'transparent',
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

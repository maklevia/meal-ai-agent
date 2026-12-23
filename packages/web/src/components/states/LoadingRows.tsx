const WIDTHS = [34, 48, 28, 41, 36, 30, 44];

export function LoadingRows() {
  return (
    <div
      className='overflow-hidden rounded-2xl border border-border bg-card'
      aria-busy='true'
    >
      {WIDTHS.map((w, i) => (
        <div
          key={i}
          className='flex min-h-[60px] items-center border-t border-border px-2.5 py-2 pl-[18px] first:border-t-0'
        >
          <div
            className='h-4 animate-pulse rounded-lg bg-border'
            style={{ width: `${w}%` }}
          />
        </div>
      ))}
    </div>
  );
}

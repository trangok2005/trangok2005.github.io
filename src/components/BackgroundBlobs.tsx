export default function BackgroundBlobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="animate-blob absolute -left-48 -top-40 h-[38rem] w-[38rem] rounded-full bg-violet-brand opacity-[var(--blob-opacity)] blur-[110px]" />
      <div className="animate-blob absolute -right-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-cyan-brand opacity-[var(--blob-opacity)] blur-[120px] [animation-delay:-7s]" />
    </div>
  );
}

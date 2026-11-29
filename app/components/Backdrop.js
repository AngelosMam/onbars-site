// Fixed page background: drifting aura blobs + faint grid.
export default function Backdrop() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -left-40 size-[36rem] rounded-full bg-primal/10 blur-[120px] animate-aura-drift" />
      <div className="absolute top-1/3 -right-40 size-[32rem] rounded-full bg-phantom/15 blur-[120px] animate-aura-drift [animation-delay:-6s]" />
      <div className="absolute -bottom-40 left-1/4 size-[30rem] rounded-full bg-phoenix/10 blur-[120px] animate-aura-drift [animation-delay:-12s]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
    </div>
  );
}

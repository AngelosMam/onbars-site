// Rounded phone-style frame for app videos (9:16).
export default function PhoneFrame({ children, className = "" }) {
  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-[2.25rem] border border-white/15 bg-zinc-950 shadow-2xl ${className}`}>
      {children}
    </div>
  );
}

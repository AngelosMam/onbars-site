import Image from "next/image";

// Horizontal snap-scroll on mobile, centered wrap on desktop.
// Each item: { src, alt, width, height, glow, caption? }
export default function Gallery({ items, itemClassName = "w-[220px] md:w-[240px]" }) {
  return (
    <div className="edge-fade md:[mask-image:none] -mx-5 md:mx-0">
      <ul className="no-scrollbar flex md:flex-wrap md:justify-center gap-5 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory px-8 md:px-0 py-8 max-w-7xl mx-auto">
        {items.map((item) => (
          <li
            key={item.src}
            style={{ "--glow": item.glow }}
            className={`group shrink-0 snap-center select-none ${itemClassName}`}
          >
            <div className="transition-transform duration-300 group-hover:-translate-y-2">
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="260px"
                draggable={false}
                className="w-full h-auto rounded-[1.75rem] border border-white/10 shadow-2xl transition-[filter,border-color] duration-300 group-hover:border-[var(--glow)] group-hover:drop-shadow-[0_0_28px_var(--glow)]"
              />
            </div>
            {item.caption && (
              <div className="mt-4 text-center">
                <p className="font-bold tracking-wide" style={{ color: item.glow }}>
                  {item.caption.title}
                </p>
                <p className="text-sm text-zinc-400 mt-1">{item.caption.text}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

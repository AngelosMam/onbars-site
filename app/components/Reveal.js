// CSS-only entrance animation, so content is never hidden waiting for JS.
// `intro` plays on page load (for above-the-fold content); otherwise it plays
// as the element scrolls into view, in browsers that support scroll-driven animations.
export default function Reveal({ children, delay = 0, intro = false, className = "" }) {
  return (
    <div className={`${intro ? "intro" : "reveal"} ${className}`} style={delay ? { "--d": `${delay}s` } : undefined}>
      {children}
    </div>
  );
}

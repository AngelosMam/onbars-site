import Backdrop from "./Backdrop";
import Footer from "./Footer";
import Navbar from "./Navbar";

// Shared frame for every page: background, navbar and footer.
export default function PageShell({ lang = "en", children }) {
  return (
    <main id="top" className="relative min-h-screen bg-background text-white selection:bg-cyan-500/30 overflow-x-clip">
      <Backdrop />
      <Navbar lang={lang} />
      {children}
      <Footer lang={lang} />
    </main>
  );
}

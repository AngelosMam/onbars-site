# OnBars landing site

Landing page του OnBars, ενός gamified calisthenics app για iOS και Android. Live στο https://onbarsapp.com (το domain ορίζεται στο `app/links.js`). Το ίδιο το app (Flutter) βρίσκεται στο `C:\Users\User\Desktop\people_on_bars`.

## Ποιος δουλεύει στο project
Ο χρήστης δεν είναι developer. Είναι γυμναστής και μαθαίνει κώδικα με τη βοήθεια AI. Στις απαντήσεις:
- Εξήγησε με απλά ελληνικά τι αλλάζει και γιατί, χωρίς ορολογία χωρίς εξήγηση.
- Λέγε ποιο αρχείο άλλαξε και τι θα δει ο ίδιος στο site.
- Όταν χρειάζεται να κάνει κάτι μόνος του (π.χ. στο Vercel), δώσε βήματα ένα ένα.
- Μην υποθέτεις ότι ξέρει εντολές, git ή Next.js. Πρότεινε εσύ τη λύση αντί να του δίνεις πολλές επιλογές.

## Stack
- Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, framer-motion (μόνο στο mobile menu)
- Χωρίς backend: η σελίδα είναι στατική

## Εντολές
- `npm run dev`: τοπικά στο http://localhost:3000
- `npm run dev -- -H 0.0.0.0`: για τεστ από το κινητό στο ίδιο Wi-Fi (`http://<IP υπολογιστή>:3000`)
- `npm run build`: τρέξε το πριν από κάθε push
- `npm run lint`: πρέπει να βγαίνει χωρίς errors

## Deploy
Το Vercel κάνει deploy αυτόματα με κάθε push στο `main`. Δεν υπάρχει Vercel CLI και δεν χρειάζεται έλεγχος του deploy status.

## Δομή
- `app/page.js`: η αρχική, server component. Τα sections είναι hero (με το logo, μένει εκεί), stats, video, features, preview, auras, download και about.
- `app/privacy`, `app/terms`, `app/contact`: server components με δικό τους `metadata` (τίτλος, canonical). Ίδιο design με την αρχική.
- `app/components/`
  - `PageShell.js`: κοινό πλαίσιο κάθε σελίδας (`Backdrop` + `Navbar` + `Footer`)
  - `LegalPage.js`: layout για privacy/terms (`LegalPage` + `LegalSection`)
  - `Navbar.js`: client, με το mobile menu. Τα links είναι `/#section` ώστε να δουλεύουν και από τις υποσελίδες.
  - `CopyEmail.js`: client, το κουμπί Copy στο contact
  - `PhoneFrame.js`: πλαίσιο κινητού (9:16) για τα βίντεο
  - `AppVideo.js`: client, βουβό loop του app και κουμπί "Watch full video" που παίζει το ολόκληρο βίντεο με ήχο στο ίδιο πλαίσιο
  - `SoundToggle.js`: opt-in soundtrack. Το MP3 φορτώνει μόνο όταν ο χρήστης πατήσει play.
  - `Reveal.js`: CSS animations. Το `intro` παίζει στο φόρτωμα, αλλιώς παίζει με το scroll μέσω `animation-timeline: view()`.
  - `Gallery.js`: snap-scroll carousel για screenshots και auras
  - `StoreBadges.js`
  - `icons.js`
- `app/links.js`: SITE_URL, CONTACT_EMAIL και τα links για App Store, Google Play, Instagram
- `app/globals.css`: χρώματα auras (`phoenix`, `poseidon`, `phantom`, `primal`), utilities `text-aura`/`bg-aura` (gradient του logo), keyframes
- Εφέ για κινητά (`globals.css`, μόνο σε `hover: none`): οι κάρτες features ανάβουν στο χρώμα τους όταν περνάνε από τη μέση της οθόνης (`.feature-card`, `.feature-glow`, scroll-driven CSS με `view()`). Δουλεύει σε Android, στο iPhone μόνο από iOS 26. Τα κουμπιά έχουν `active:scale-95`. Δοκιμάστηκε και εφέ στα carousels (με CSS και με IntersectionObserver), αλλά δεν φάνηκε στα κινητά του χρήστη και αφαιρέθηκε.
- SEO: `opengraph-image.js`, `sitemap.js`, `robots.js`, JSON-LD στο `page.js`
- Βίντεο στο `public/`: `onbars-hero-loop.mp4` (8,8 δευτ., χωρίς ήχο, autoplay στο section video), `onbars-trailer.mp4` (ολόκληρο, φορτώνει μόνο όταν πατηθεί "Watch full video") και τα posters τους. Πηγή: `Downloads/site_video.mp4` (HEVC, 54MB). Ξαναφτιάχνονται με ffmpeg (`C:fmpegin`) σε H.264 με `-movflags +faststart`, ξεκινώντας από 2,9 δευτ. για να κοπεί το 3-2-1 και το glitch.
- `public/onbars-qr.png`: QR προς `https://onelink.to/h32nta` (iPhone → App Store, Android → Google Play). Εμφανίζεται μόνο σε desktop, στο download section.
- `public/onbars-logo.png`: το logo. Αν αλλάξει, δώσε νέο όνομα αρχείου, γιατί το Next, ο browser και το Vercel κρατάνε cache ανά URL.

## Κανόνες
- Το περιεχόμενο να μην εξαρτάται από JavaScript για να φανεί, γιατί αλλιώς χαλάνε το SEO και το LCP. Animations γίνονται με CSS μέσω `Reveal`, όχι framer-motion `whileInView`.
- `"use client"` μόνο σε ό,τι χρειάζεται state ή events.
- Χρώματα και ονόματα auras ίδια με το app:
  - Phoenix `#fb406c`: "Overwhelming Passion & Relentless Drive"
  - Poseidon `#009bd4`: "Unmatched Endurance & Deep Strength"
  - Phantom `#6c40fb`: "Silent Work & Superior Skill"
  - Primal `#22c55e`: "Solid Discipline & Pure Instinct"
- Το κείμενο του site είναι στα αγγλικά.
- Όχι autoplay ήχου.
- **Το `app/favicon.ico` είναι το ασπρόμαυρο εικονίδιο (χέρι στο μονόζυγο) και ΔΕΝ αλλάζει**, ούτε όταν αλλάζει το logo. Μην προσθέτεις `app/icon.png` ή `apple-icon.png`, γιατί οι browsers τα προτιμούν από το favicon.

## Εκκρεμότητες (χειροκίνητα, από τον χρήστη)
- [ ] Vercel → Environment Variables: σβήσιμο των `SUPABASE_SERVICE_ROLE_KEY` και `DISCORD_WEBHOOK_URL`, αφού έφυγε το beta-signup endpoint
- [ ] Email για το launch σε όσους είναι στον πίνακα `beta_signups` της Supabase
- [ ] Επιβεβαίωση ότι το domain είναι `onbarsapp.com`

## Roadmap

### Φάση 1: Μέτρηση
- [ ] Vercel Analytics + Speed Insights
- [ ] Event tracking στα κλικ App Store / Google Play
- [ ] Google Search Console + υποβολή του sitemap

### Φάση 2: Περισσότερα downloads
- [ ] Video με pin που αλλάζει χρώμα στον χάρτη (το τωρινό δεν το δείχνει καθαρά)
- [ ] Έξυπνο download: iPhone → μόνο App Store, Android → μόνο Google Play (το QR για desktop έγινε)
- [ ] Smart App Banner για iOS (`apple-itunes-app` meta, app id 6772950325)
- [ ] FAQ section με FAQ schema

### Φάση 3: Ανάπτυξη
- [ ] Σελίδες SEO ανά πόλη και park (65.000+ parks). Χρειάζεται πρόσβαση στη βάση των parks του app.
- [ ] Live νούμερα από το app (αθλητές, workouts, Aura της εβδομάδας)
- [ ] Ελληνική έκδοση (i18n)

### Φάση 4: Τελειώματα
- [ ] Συμπίεση των PNG στο `public/` και του `soundtrack.mp3` (3.4MB)

### Ολοκληρωμένα (Νοέμβριος 2026)
- [x] Νέο logo
- [x] Section με βίντεο του app κάτω από τα stats, QR code στο download
- [x] Ίδιο design στα privacy / terms / contact, δικά τους metadata, διόρθωση των lint errors
- [x] Redesign της αρχικής, μετατροπή σε server component, opt-in ήχος
- [x] Open Graph image, sitemap, robots, JSON-LD, alt texts
- [x] Αφαίρεση του beta-signup endpoint και της Supabase

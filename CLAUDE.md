# OnBars landing site

Landing page του OnBars, ενός gamified calisthenics app για iOS και Android. Live στο https://onbarsapp.com (το domain ορίζεται στο `app/links.js`). Το ίδιο το app (Flutter) βρίσκεται στο `C:\Users\User\Desktop\people_on_bars`.

## Stack
- Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, framer-motion (μόνο στο mobile menu)
- Χωρίς backend: η σελίδα είναι στατική

## Εντολές
- `npm run dev`: τοπικά στο http://localhost:3000
- `npm run dev -- -H 0.0.0.0`: για τεστ από το κινητό στο ίδιο Wi-Fi (`http://<IP υπολογιστή>:3000`)
- `npm run build`: τρέξε το πριν από κάθε push
- `npm run lint`: έχει 14 παλιά errors (unescaped quotes) στα `app/privacy` και `app/terms`

## Deploy
Το Vercel κάνει deploy αυτόματα με κάθε push στο `main`. Δεν υπάρχει Vercel CLI και δεν χρειάζεται έλεγχος του deploy status.

## Δομή
- `app/page.js`: η αρχική, server component. Τα sections είναι hero, stats, features, preview, auras, download, about και footer.
- `app/components/`
  - `Navbar.js`: client, με το mobile menu
  - `SoundToggle.js`: opt-in soundtrack. Το MP3 φορτώνει μόνο όταν ο χρήστης πατήσει play.
  - `Reveal.js`: CSS animations. Το `intro` παίζει στο φόρτωμα, αλλιώς παίζει με το scroll μέσω `animation-timeline: view()`.
  - `Gallery.js`: snap-scroll carousel για screenshots και auras
  - `StoreBadges.js`
  - `icons.js`
- `app/links.js`: SITE_URL και τα links για App Store, Google Play, Instagram
- `app/globals.css`: χρώματα auras (`phoenix`, `poseidon`, `phantom`, `primal`), utilities `text-aura`/`bg-aura` (gradient του logo), keyframes
- SEO: `opengraph-image.js`, `sitemap.js`, `robots.js`, JSON-LD στο `page.js`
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
- [ ] Video 5–8 δευτ. στο hero (pin που αλλάζει χρώμα στον χάρτη). Χρειάζεται screen recording από τον χρήστη.
- [ ] Έξυπνο download: iPhone → μόνο App Store, Android → μόνο Google Play, desktop → QR code
- [ ] Smart App Banner για iOS (`apple-itunes-app` meta, app id 6772950325)
- [ ] FAQ section με FAQ schema

### Φάση 3: Ανάπτυξη
- [ ] Σελίδες SEO ανά πόλη και park (65.000+ parks). Χρειάζεται πρόσβαση στη βάση των parks του app.
- [ ] Live νούμερα από το app (αθλητές, workouts, Aura της εβδομάδας)
- [ ] Ελληνική έκδοση (i18n)

### Φάση 4: Τελειώματα
- [ ] Ίδιο design στα privacy / terms / contact και διόρθωση των lint errors
- [ ] Συμπίεση των PNG στο `public/` και του `soundtrack.mp3` (3.4MB)

### Ολοκληρωμένα (Νοέμβριος 2026)
- [x] Νέο logo
- [x] Redesign της αρχικής, μετατροπή σε server component, opt-in ήχος
- [x] Open Graph image, sitemap, robots, JSON-LD, alt texts
- [x] Αφαίρεση του beta-signup endpoint και της Supabase

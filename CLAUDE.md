# OnBars landing site

Landing page του OnBars, ενός gamified calisthenics app για iOS και Android. Live στο https://www.onbarsapp.com (το domain ορίζεται στο `app/links.js`). Το Vercel στέλνει το `onbarsapp.com` στο `www`, γι' αυτό το `SITE_URL` πρέπει να είναι με `www`, αλλιώς τα canonical δείχνουν σε διεύθυνση που κάνει redirect. Το ίδιο το app (Flutter) βρίσκεται στο `C:\Users\User\Desktop\people_on_bars`.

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
- **Δύο γλώσσες.** Αγγλικά στη ρίζα (`/features`), ελληνικά στο `/el` (`/el/features`). Κάθε γλώσσα έχει δικό της root layout σε route group: `app/(en)/` και `app/(el)/el/`. Το `<html lang>` το βάζει το `components/RootDocument.js`. Μεταφρασμένες σελίδες: αρχική, features, parks, greece, auras, faq, contact. Τα privacy και terms είναι μόνο στα αγγλικά. Όταν αλλάζει κείμενο σε μια σελίδα, άλλαξε και την άλλη γλώσσα.
- `app/i18n.js`: `UI` (μικρά κείμενα του μενού, footer, download κ.λπ. και στις δύο γλώσσες), `localePath`, `pageMetadata` (τίτλος, description, canonical, hreflang, share image) και `TRANSLATED_PATHS`. Νέα μεταφρασμένη σελίδα μπαίνει στο `TRANSLATED_PATHS`, για να τη βρίσκουν το sitemap και το κουμπί ΕΛ/EN.
- `app/(en)/page.js` και `app/(el)/el/page.js`: η αρχική. Το design είναι στο `components/HomePage.js` και κάθε γλώσσα δίνει μόνο τα κείμενα. Sections: hero (με το logo, μένει εκεί), stats, video, features, preview, auras, download και about. Το slogan "Train on bars. Own the bars." μένει αγγλικό και στα ελληνικά.
- `features`, `parks`, `greece`, `auras`, `faq` (και στις δύο γλώσσες): σελίδες για SEO, με `InfoPage`. Το `InfoSection` δέχεται `image` (screenshot 720x1309 δίπλα στο κείμενο). Τα 65.000+ spots είναι σε όλο τον κόσμο, το app κατεβαίνει παντού και η Ελλάδα είναι η πρώτη κοινότητα που επιβεβαιώνει πάρκα. Κάθε τίτλος είναι ερώτηση που ψάχνει ο κόσμος (`title.absolute`). Το FAQ στέλνει τις ερωτήσεις και ως FAQ schema. Τα κείμενα βασίζονται σε ό,τι κάνει πραγματικά το app (έλεγχος στο `people_on_bars`).
- `privacy`, `terms`, `contact`: server components με δικό τους `metadata` (τίτλος, canonical). Ίδιο design με την αρχική.
- `app/components/`
  - `RootDocument.js`: `<html>`/`<body>`, γραμματοσειρές, JSON-LD `Organization` + `WebSite`, `rootMetadata`. Η Geist δεν έχει ελληνικά, γι' αυτό στα ελληνικά φορτώνει και η Inter (κανόνας `html[lang="el"] body` στο `globals.css`).
  - `PageShell.js`: κοινό πλαίσιο κάθε σελίδας (`Backdrop` + `Navbar` + `Footer`), με `lang`
  - `InfoPage.js`: layout για τις σελίδες SEO (`InfoPage` + `InfoSection`), με breadcrumbs, links στις άλλες σελίδες και `DownloadCta`
  - `DownloadCta.js`: το κουτί download με badges και QR (αρχική και σελίδες SEO)
  - `LegalPage.js`: layout για privacy/terms (`LegalPage` + `LegalSection`)
  - `Navbar.js`: client, με το mobile menu και το κουμπί ΕΛ/EN (πάει στην ίδια σελίδα στην άλλη γλώσσα). Τα links και τα κείμενα έρχονται από το `UI` του `i18n.js`, όπως και του `Footer.js`.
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
- SEO: `sitemap.js` (και οι δύο γλώσσες με hreflang), `robots.js`, `public/og-image.png` (η εικόνα για τα shares, 1200x630, μπαίνει σε κάθε σελίδα μέσω `pageMetadata`/`rootMetadata`). JSON-LD: `Organization` + `WebSite` στο `RootDocument.js`, `MobileApplication` στο `HomePage.js`, `FAQPage` στο `faq`, `BreadcrumbList` στο `InfoPage.js`. Google Search Console: επαληθευμένο με meta tag (`verification` στο `rootMetadata`), το sitemap έχει υποβληθεί. Ένας αντιγραφέας έχει το `onbars.app`, οπότε κάθε νέα σελίδα να έχει δικό της τίτλο, description, canonical και να μπαίνει στο `sitemap.js`. Ο χρήστης δεν θέλει τίτλους ή φράσεις ίδιες με του `onbars.app` (π.χ. "What can you do on Onbars?", "Where to find…"). Γράφε δικές μας διατυπώσεις.
- Στοιχεία του app που αναφέρονται στο site: τα 65.000+ spots είναι στην πλειονότητα unverified, και όποιος τα επιβεβαιώνει (εξοπλισμός, φωτογραφίες) ή τα κάνει report παίρνει rewards. Οι πρώτοι 1.000 που κάνουν ranked workout γίνονται Founders (μόνιμο badge με αριθμό + 1 χρόνο Premium δωρεάν). Το Founders μήνυμα είναι στο `DownloadCta.js`. Όταν γεμίσουν οι 1.000 θέσεις, πρέπει να αφαιρεθεί από εκεί, από το `features` και από το `faq`.
- Βίντεο στο `public/`: `onbars-hero-loop.mp4` (8,8 δευτ., χωρίς ήχο, autoplay στο section video), `onbars-trailer.mp4` (ολόκληρο, φορτώνει μόνο όταν πατηθεί "Watch full video") και τα posters τους. Πηγή: `Downloads/site_video.mp4` (HEVC, 54MB). Ξαναφτιάχνονται με ffmpeg (`C:fmpegin`) σε H.264 με `-movflags +faststart`, ξεκινώντας από 2,9 δευτ. για να κοπεί το 3-2-1 και το glitch.
- `public/app/`: screenshots και mockups του app για τις σελίδες SEO (JPG, πλάτος 720px, ~60–300KB). Πηγή: `Desktop/onbars-photos`. Οι 3D Auras (`aura-*-3d.jpg`) είναι στις κάρτες της σελίδας auras.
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
- Το site είναι στα αγγλικά και στα ελληνικά. Οι όροι του app (Aura, Spot King, Time Leader, BarDuel, Bars Feed, Aura Farmer) μένουν αγγλικοί και στα ελληνικά, όπως στο app.
- Όχι autoplay ήχου.
- **Το `app/favicon.ico` είναι το ασπρόμαυρο εικονίδιο (χέρι στο μονόζυγο) και ΔΕΝ αλλάζει**, ούτε όταν αλλάζει το logo. Στις 2/12/2026, μετά από αίτημα του χρήστη, γέμισαν μόνο οι διάφανες γωνίες του με μαύρο και μπήκε περιθώριο, ώστε η Google να το δείχνει ως γεμάτο μαύρο κύκλο αντί για μικρό εικονίδιο σε άσπρο κύκλο. Πρέπει να μείνει χωρίς διαφάνεια και με τα PNG μέσα στο `.ico` σε RGBA (αλλιώς σπάει το build). Μην προσθέτεις `app/icon.png` ή `apple-icon.png`, γιατί οι browsers τα προτιμούν από το favicon.

## Εκκρεμότητες (χειροκίνητα, από τον χρήστη)
- [ ] Vercel → Environment Variables: σβήσιμο των `SUPABASE_SERVICE_ROLE_KEY` και `DISCORD_WEBHOOK_URL`, αφού έφυγε το beta-signup endpoint
- [ ] Email για το launch σε όσους είναι στον πίνακα `beta_signups` της Supabase
- [ ] Link προς `www.onbarsapp.com` στο Instagram, App Store και Google Play

## Roadmap

### Φάση 1: Μέτρηση
- [x] Vercel Analytics + Speed Insights (στο `RootDocument.js`, χωρίς cookies). Πρέπει να ενεργοποιηθούν και στο Vercel dashboard.
- [ ] Event tracking στα κλικ App Store / Google Play

### Φάση 2: Περισσότερα downloads
- [ ] Video με pin που αλλάζει χρώμα στον χάρτη (το τωρινό δεν το δείχνει καθαρά)
- [ ] Έξυπνο download: iPhone → μόνο App Store, Android → μόνο Google Play (το QR για desktop έγινε)
- [x] Smart App Banner για iOS (`itunes` στο `rootMetadata`)

### Φάση 3: Ανάπτυξη
- [ ] Σελίδες SEO ανά πόλη και park (65.000+ parks). Χρειάζεται πρόσβαση στη βάση των parks του app.
- [ ] Live νούμερα από το app (αθλητές, workouts, Aura της εβδομάδας)
- [x] Ελληνική έκδοση (/el), Δεκέμβριος 2026

### Φάση 4: Τελειώματα
- [ ] Συμπίεση των PNG στο `public/` και του `soundtrack.mp3` (3.4MB)

### Ολοκληρωμένα (Δεκέμβριος 2026)
- [x] Σελίδες features, parks, auras, FAQ (με FAQ schema), Organization/WebSite schema, canonical με www, favicon χωρίς διάφανες γωνίες

### Ολοκληρωμένα (Νοέμβριος 2026)
- [x] Νέο logo
- [x] Section με βίντεο του app κάτω από τα stats, QR code στο download
- [x] Ίδιο design στα privacy / terms / contact, δικά τους metadata, διόρθωση των lint errors
- [x] Redesign της αρχικής, μετατροπή σε server component, opt-in ήχος
- [x] Open Graph image, sitemap, robots, JSON-LD, alt texts
- [x] Αφαίρεση του beta-signup endpoint και της Supabase

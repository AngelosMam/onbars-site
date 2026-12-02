import LegalPage, { LegalSection } from "../../components/LegalPage";
import { CONTACT_EMAIL } from "../../links";

export const metadata = {
  title: "Privacy Policy",
  description: "How OnBars collects, uses and protects your personal data, in line with the GDPR.",
  alternates: { canonical: "/privacy" },
};

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2, 2026">
      <LegalSection>
        <p className="text-zinc-300">
          OnBars respects your privacy and is committed to protecting your personal data in accordance with the General Data Protection Regulation (GDPR). This privacy policy explains how we collect, use, and protect your information when you use the OnBars mobile application and website.
        </p>
      </LegalSection>

      <LegalSection n={1} title="Information We Collect">
        <ul>
          <li><strong>Account Data:</strong> Email address, username, and third-party authentication data if you sign in with Apple or Google. Passwords are stored hashed by our authentication provider.</li>
          <li><strong>Profile Data:</strong> Profile photo, bio, and optionally date of birth, gender, height, bodyweight and experience level, used to personalize your profile and workout statistics. You can edit or delete this data at any time.</li>
          <li><strong>Location Data:</strong> See section 2. Your last known location is stored in your profile to power “nearby” features.</li>
          <li><strong>User-Generated Content:</strong> Workouts, sessions, park check-ins, ratings, comments, photos, video stories and feed posts.</li>
          <li><strong>Technical Data:</strong> A push notification token identifying your device for notifications.</li>
        </ul>
      </LegalSection>

      <LegalSection n={2} title="Device Permissions">
        <p>To provide core features, OnBars may request the following device permissions with your explicit consent:</p>
        <ul>
          <li><strong>Location Services:</strong> Used to display outdoor gyms near you, verify park check-ins, and update the interactive map. Your last known location is stored in your profile for “nearby” features; you can control your visibility in the app’s privacy settings. During an active workout, OnBars checks your location periodically, including while the app is in the background, solely to detect if you move away from the selected park. Background location is not used outside of an active workout, is not used for advertising, and is not sold or shared.</li>
          <li><strong>Camera & Photo Library:</strong> Used strictly to allow you to upload profile avatars, capture and post workout images or video stories to the feed, submit photos or videos of new calisthenics parks, and to save exported workout stories to your camera roll.</li>
          <li><strong>Microphone:</strong> Used exclusively when recording audio alongside your video stories. We do not listen to or record audio in the background.</li>
          <li><strong>Push Notifications:</strong> Used to alert you about community interactions, new followers, updates to your Aura, and activity at your claimed parks. You can manage or disable these at any time in your device settings.</li>
        </ul>
      </LegalSection>

      <LegalSection n={3} title="How We Use Your Information">
        <p>
          We process your personal data based on your <strong>consent</strong> (e.g., location and optional profile data), the <strong>necessity to fulfill our contract</strong> (providing app functionality like scoring and leaderboards), and our <strong>legitimate interest</strong> in securing and improving the platform.
        </p>
      </LegalSection>

      <LegalSection n={4} title="Data Storage & Processors">
        <p>Your data is handled by service providers acting as data processors:</p>
        <ul>
          <li><strong>Supabase:</strong> Database hosting, authentication and media storage.</li>
          <li><strong>Google Firebase (Cloud Messaging):</strong> Delivery of push notifications.</li>
          <li><strong>Mapbox:</strong> Map rendering and geographical data for park discovery.</li>
          <li><strong>Open-Meteo:</strong> Receives your coordinates to display local weather.</li>
          <li><strong>Apple and Google:</strong> Only if you choose to sign in with them.</li>
          <li><strong>Vercel:</strong> Hosts this website and collects anonymous visit statistics (pages viewed, referrer, country, device type) and page speed data, without cookies.</li>
        </ul>
        <p>We do not sell your personal data and we do not track you across other apps or websites.</p>
      </LegalSection>

      <LegalSection n={5} title="Data Retention & Account Deletion">
        <p>
          We retain your account data for as long as your account is active. You have the right to delete your account and all associated data at any time directly inside the app settings (<strong>Settings → Account & Security → Delete Account</strong>). Upon deletion, your personal data, media, and workout history are permanently erased from our databases.
        </p>
      </LegalSection>

      <LegalSection n={6} title="Children’s Privacy">
        <p>
          OnBars is not intended for individuals under the age of 15. We do not knowingly collect personal data from children under 15. If we become aware that a user under 15 has provided us with personal information, we will take steps to delete such information immediately.
        </p>
      </LegalSection>

      <LegalSection n={7} title="Your GDPR Rights">
        <p>
          If you reside in the European Economic Area (EEA), you have the right to access, rectify, or erase your personal data. You may also object to processing, request data portability, or withdraw your device permission consents at any time via your device settings.
        </p>
      </LegalSection>

      <LegalSection n={8} title="Contact">
        <p>
          If you have questions regarding this privacy policy, wish to exercise your rights, or have concerns about your data, please contact us at: <Email />
        </p>
      </LegalSection>

      <LegalSection n={9} title="International Transfers">
        <p>
          Some of our providers may process data outside the European Economic Area (for example in the USA). Where this happens, transfers rely on appropriate safeguards such as the EU Standard Contractual Clauses.
        </p>
      </LegalSection>

      <LegalSection n={10} title="Data Controller & Complaints">
        <p>
          The data controller is OnBars, Greece, <Email />. If you are in the EEA, you have the right to lodge a complaint with your local data protection authority (in Greece: the Hellenic Data Protection Authority, <a href="https://www.dpa.gr" target="_blank" rel="noopener noreferrer">dpa.gr</a>).
        </p>
      </LegalSection>
    </LegalPage>
  );
}

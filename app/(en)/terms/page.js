import LegalPage, { LegalSection } from "../../components/LegalPage";
import { CONTACT_EMAIL } from "../../links";

export const metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you use the OnBars app and website.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" updated="September 10, 2026">
      <LegalSection>
        <p className="text-zinc-300">
          By creating an account or using the OnBars application and website, you agree to be bound by these Terms of Service. If you do not agree, do not use the application.
        </p>
      </LegalSection>

      <LegalSection n={1} title="Account & Age Requirements">
        <p>
          You must be <strong>at least 15 years old</strong> to use OnBars. You are responsible for providing accurate information, maintaining the security of your account credentials, and for all activities that occur under your account.
        </p>
      </LegalSection>

      <LegalSection n={2} title="User-Generated Content (UGC) & Moderation">
        <p>
          OnBars allows users to upload content, post in feeds, and interact with others. <strong>We have a zero-tolerance policy for objectionable content and abusive users.</strong> You must not:
        </p>
        <ul>
          <li>Post defamatory, hateful, discriminatory, explicit, or illegal content.</li>
          <li>Harass, bully, or threaten other users.</li>
          <li>Provide false performance data or add fake/spam parks to the map.</li>
        </ul>
        <p>
          <strong>Reporting & Blocking:</strong> Users can flag inappropriate content and block abusive users directly within the app. OnBars reserves the right to review flagged content and suspend or permanently terminate accounts violating these terms, without prior notice.
        </p>
        <p>
          We review reports and act on objectionable content within 24 hours by removing the content and, where appropriate, suspending the offending account. To report an issue or contact us: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </LegalSection>

      <LegalSection n={3} title="Acceptable Use">
        <p>
          You agree not to bypass our security measures, reverse engineer the app, automate access, or bulk-extract data (scraping). You retain ownership of your content, but grant OnBars a limited, non-exclusive, worldwide license to host and display it to operate the platform.
        </p>
      </LegalSection>

      <LegalSection n={4} title="Intellectual Property">
        <p>
          The “OnBars” trademark, logo, visual identity, app structure, Aura scoring formula, and original assets are our exclusive property and are protected by intellectual property laws.
        </p>
      </LegalSection>

      <LegalSection n={5} title="Health Disclaimer">
        <p>
          The content provided through OnBars is for informational and tracking purposes only. <strong>OnBars provides no medical advice.</strong> You are entirely responsible for your physical condition and train at your own risk. Consult a health professional before engaging in rigorous exercise. OnBars is not responsible for any injuries, health complications, or damages resulting from workouts logged or parks visited through the app.
        </p>
      </LegalSection>

      <LegalSection n={6} title="Limitation of Liability & “As Is” Service">
        <p>
          OnBars is provided on an “AS IS” and “AS AVAILABLE” basis. We do not warrant that the app will be uninterrupted, error-free, or completely secure. To the maximum extent permitted by law, OnBars and its creators shall not be liable for any indirect, incidental, or consequential damages arising from your use of the app.
        </p>
      </LegalSection>

      <LegalSection n={7} title="Governing Law">
        <p>
          These terms are governed by the laws of <strong>Greece</strong>. We reserve the right to update these terms at any time. Continued use of the app after updates constitutes your acceptance of the revised terms.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

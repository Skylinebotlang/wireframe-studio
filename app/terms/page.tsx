// ─────────────────────────────────────────────────────────────────────────────
// TERMS OF USE — /terms. The rules for using Wireframe Studio, in plain
// words. Not legal advice:
// have it checked before launch.
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from "next";
import { CONTACT_EMAIL, LegalPage, Section } from "@/components/shared/LegalPage";

export const metadata: Metadata = { title: "Terms of use · Wireframe Studio" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <p>
        By creating an account or using Wireframe Studio, you agree to these terms. If you don&apos;t agree, please
        don&apos;t use it.
      </p>

      <Section title="Your account">
        <p>
          You must be at least 16 to use Wireframe Studio. Keep your password to yourself; you are responsible for
          what happens under your account.
        </p>
      </Section>

      <Section title="Your content stays yours">
        <p>
          The notes, briefs, pictures and wireframes you and your team put on a board belong to you. You give us
          permission only to store them, sync them to the people on that board, and send them to the AI service you
          chose when you run the agent. Only upload things you have the right to use.
        </p>
      </Section>

      <Section title="The AI, and your own key">
        <p>
          The agent runs on your own AI key. Your use of that AI service is between you and them, under their terms,
          and any cost is billed to your account with them. AI output can be wrong or incomplete: check it before you
          rely on it.
        </p>
      </Section>

      <Section title="Fair use">
        <p>Don&apos;t use Wireframe Studio to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>break the law or anyone else&apos;s rights;</li>
          <li>harass people, or post hateful or harmful content;</li>
          <li>try to break into, overload or get around the limits of the service;</li>
          <li>get into boards or accounts that aren&apos;t yours.</li>
        </ul>
        <p>We may suspend or close accounts that do.</p>
      </Section>

      <Section title="The service">
        <p>
          Wireframe Studio is new and still changing. We provide it &quot;as is&quot;. Features may change, and it may
          sometimes be unavailable. Keep your own copy of anything important.
        </p>
        <p>
          As far as the law allows, we are not liable for indirect losses, or for lost data, profits or work, that
          come from using Wireframe Studio.
        </p>
      </Section>

      <Section title="Changes and contact">
        <p>
          We may update these terms. If a change matters, we&apos;ll update the date at the top and tell signed-up
          users by email. These terms are governed by the laws of India. Questions: {CONTACT_EMAIL}.
        </p>
      </Section>
    </LegalPage>
  );
}

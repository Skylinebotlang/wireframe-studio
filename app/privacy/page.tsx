// ─────────────────────────────────────────────────────────────────────────────
// PRIVACY POLICY — /privacy. What the app stores, where, and who it is sent
// to, in plain words. Every line here matches what the code really does
// (see docs/DATA-MODEL.md). If the code changes what it stores or sends,
// change this page too. Not legal advice: have it checked before launch.
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata } from "next";
import { CONTACT_EMAIL, LegalPage, Section } from "@/components/shared/LegalPage";

export const metadata: Metadata = { title: "Privacy policy · Wireframe Studio" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        Wireframe Studio is a shared canvas where a team drops notes and an AI, running on your own AI key, turns them
        into wireframes. This page explains what we keep about you, where it lives, and who it is sent to.
      </p>

      <Section title="What we keep">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Your account:</strong> your name, your email address and your password. The password is stored
            hashed by our sign-in provider, so nobody, us included, can read it.
          </li>
          <li>
            <strong>Your boards:</strong> each board&apos;s name, who opened it and when, everyone&apos;s role on it,
            the decision log, the design brief, and any logo or reference pictures you upload to the brief.
          </li>
          <li>
            <strong>What is on the canvas:</strong> notes, wireframes, designs, the agent&apos;s activity feed, and
            live cursors. Everyone on a board can see these.
          </li>
        </ul>
      </Section>

      <Section title="Your AI key">
        <p>
          Your AI key is saved only in your own browser. Each time you run the agent, your browser sends it to our
          server for that one request. We use it once to call the AI service you chose, then forget it. We never
          store it or write it to logs, and it is never shown to other people on your board.
        </p>
        <p>
          When the agent runs, the notes, idea, design brief and pictures it needs go to that AI service (for example
          Google, Anthropic or OpenAI), under that service&apos;s own terms and privacy policy. Any cost is billed to
          your own account with them.
        </p>
      </Section>

      <Section title="Who helps us run the app">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Supabase:</strong> accounts, sign-in emails (confirm and reset password) and the board data
            listed above. Its database is in Sydney, Australia.
          </li>
          <li>
            <strong>Liveblocks:</strong> keeps each board in sync live for everyone on it, including canvas content
            and cursors.
          </li>
          <li>
            <strong>Vercel:</strong> hosts the website. Like any web host, it keeps short-lived request logs, such
            as IP addresses.
          </li>
          <li>
            <strong>Have I Been Pwned:</strong> when you pick a password, we send only the first 5 characters of a
            scrambled (hashed) form of it, to check it hasn&apos;t appeared in a known data leak. Your password itself
            never leaves our server.
          </li>
        </ul>
        <p>We don&apos;t sell your data, show ads, or use tracking or analytics tools.</p>
      </Section>

      <Section title="Cookies">
        <p>
          We use only the cookies needed to keep you signed in. They can&apos;t be read by scripts on the page and
          aren&apos;t used for tracking. Your browser also keeps your display name, cursor colour and AI key in its
          own storage, on your device only.
        </p>
      </Section>

      <Section title="Deleting your data">
        <p>
          A board&apos;s owner can delete it at any time from the boards page. That removes the board, its decision
          log, brief and pictures, and its canvas. To delete your whole account, email us at {CONTACT_EMAIL} from the
          address you signed up with.
        </p>
      </Section>

      <Section title="Questions">
        <p>
          Email {CONTACT_EMAIL}. If we change this policy in a way that matters, we&apos;ll update the date at the top
          and tell signed-up users by email.
        </p>
      </Section>
    </LegalPage>
  );
}

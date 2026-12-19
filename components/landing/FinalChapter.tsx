// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER: JOIN — the three perspectives become one shared direction.
// The final illustration echoes the separate chats from the problem chapter.
// ─────────────────────────────────────────────────────────────────────────────
import Image from "next/image";
import { FinalVisual } from "./FinalVisual";
import { StartChatButton } from "./StartChatButton";

export function FinalChapter() {
  return (
    <section id="start" className="ls-chapter ls-final dots" aria-labelledby="ls-final-title">
      <div className="ls-final-copy">
        <h2 id="ls-final-title" className="ls-h1 ls-final-title">
          Three perspectives.<br />One canvas. One AI.
        </h2>
        <p className="ls-body ls-final-body">
          Bring your team’s ideas together. One AI works through the clashes and turns them into screens everyone can see.
        </p>
        <div className="ls-final-actions">
          <StartChatButton />
          <a className="ls-textlink ls-final-demo" href="#try">Or try the demo</a>
        </div>
      </div>
      <FinalVisual />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ls-footer">
      <div className="ls-brand">
        <Image src="/logo-2d.png" alt="" width={24} height={24} />
        <span>Wireframe Studio</span>
      </div>
      <nav className="ls-footer-links" aria-label="Footer">
        <a href="#try">Try the demo</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
      </nav>
      <p className="ls-mono ls-footer-c">© {new Date().getFullYear()} Wireframe Studio</p>
    </footer>
  );
}

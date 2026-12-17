import Link from "next/link";
import StudioShell from "@/components/studio/StudioShell";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <StudioShell lang="en" switchHref="/sv">
      <main className="studio-inner-page">
        <header className="studio-legal-hero">
          <p className="studio-kicker">404</p>
          <h1>This page wandered off.</h1>
          <p className="studio-commissions-lede">The page you’re looking for isn’t here. Maybe one of these?</p>
          <div className="studio-actions studio-actions-center">
            <Link className="studio-button studio-button-primary" href="/">Studio home</Link>
            <Link className="studio-button studio-button-quiet" href="/commissions">Commissions</Link>
            <Link className="studio-button studio-button-quiet" href="/sv">På svenska</Link>
          </div>
        </header>
      </main>
    </StudioShell>
  );
}

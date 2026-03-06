import Link from 'next/link';

export function SiteHeader() {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="nav-links">
            <Link href="/#destinations">Reiseziele</Link>
            <Link href="/#food">Essen & lokale Spezialitäten</Link>
            <Link href="/admin">Admin</Link>
          </div>
          <div className="meta-links">
            <span>Willkommen Greece</span>
            <span>Travel Magazine</span>
          </div>
        </div>
      </div>
      <div className="brand-wrap">
        <div className="container">
          <h1 className="brand">WILLKOMMEN</h1>
          <p className="brand-sub">
            Editorial travel portal inspired by premium magazine layouts, built for easy Vercel deployment and ready
            for ongoing content updates.
          </p>
        </div>
      </div>
    </>
  );
}

import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }:any) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="logo">
  <Link href="/" className="nav-link">
    Radiant Software Solutions
  </Link>
</div>

<nav>
  <Link href="/" className="nav-link">Home</Link>
  <Link href="/about" className="nav-link">About</Link>
  <Link href="/services" className="nav-link">Services</Link>
  <Link href="/contact" className="nav-link">Contact</Link>
</nav>

        </header>

        {children}

        <footer className="footer">
          <p>© {new Date().getFullYear()} Radiant Software Solutions</p>
        </footer>
      </body>
    </html>
  );
}

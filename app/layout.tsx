import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hackathon Starter Ideas',
  description: 'Beginner-friendly hackathon website ideas and generator',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="container">
          <div className="nav">
            <a className="brand" href="/">Hackathon Ideas</a>
            <nav>
              <a href="/">Home</a>
              <a href="#generator">Generator</a>
              <a href="#tips">Tips</a>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="container footer">
          <span>Built for beginners ? ship fast, learn faster.</span>
        </footer>
      </body>
    </html>
  );
}

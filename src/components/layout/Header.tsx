import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          Code Canvas
        </Link>

        {/* Navigation */}
        <nav className={styles.nav}>
          <Link
            href="/guess-the-output"
            className={styles.link}
          >
            Guess the Output
          </Link>

          <Link
            href="/roadmap"
            className={styles.link}
          >
            Roadmap
          </Link>

          <Link
            href="/blog"
            className={styles.link}
          >
            Blog
          </Link>

          <a
            href="https://www.youtube.com/@JSpresso1"
            target="_blank"
            rel="noreferrer"
            className={styles.link}
          >
            YouTube
          </a>
        </nav>
      </div>
    </header>
  );
}

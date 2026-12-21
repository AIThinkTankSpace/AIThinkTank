import Link from "next/link";
import { mainNav, moreNav } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="sf">
      <div className="sf-in">
        <div>
          <p className="sf-name">AI Think Tank</p>
          <p>AI, explained kindly. One small step at a time.</p>
        </div>
        <ul>
          {mainNav.map((i) => (
            <li key={i.href}>
              <Link href={i.href}>{i.label}</Link>
            </li>
          ))}
        </ul>
        <ul>
          {moreNav.map((i) => (
            <li key={i.href}>
              <Link href={i.href}>{i.label}</Link>
            </li>
          ))}
          <li>
            <a href="https://www.youtube.com/@AI-Think-Tank-Space" target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </li>
        </ul>
      </div>
      <p className="sf-copy">&copy; {new Date().getFullYear()} AI Think Tank</p>
    </footer>
  );
}

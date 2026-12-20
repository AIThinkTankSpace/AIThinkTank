"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <Image src="/logo.png" alt="AI Think Tank" width={40} height={40} className="rounded-lg brightness-110" />
              <span className="text-white font-bold text-lg tracking-tight">AI Think Tank</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Making AI accessible for everyone — kids, teens, and professionals.
              Free, practical, and jargon-free.
            </p>
          </div>

          {/* Hubs */}
          <div>
            <h4 className="text-teal-400 text-xs font-semibold mb-4 uppercase tracking-widest">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/ai-for-kids" className="hover:text-teal-300 transition-colors">AI for Kids</Link></li>
              <li><Link href="/ai-for-teens" className="hover:text-teal-300 transition-colors">AI for Teens</Link></li>
              <li><Link href="/ai-for-corporates" className="hover:text-teal-300 transition-colors">AI for Corporates</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-teal-400 text-xs font-semibold mb-4 uppercase tracking-widest">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><a href="https://www.youtube.com/@AI-Think-Tank-Space" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">YouTube Channel</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800/50 mt-12 pt-6 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} AI Think Tank. All rights reserved. | <Link href="https://www.aithinktank.space" className="hover:text-teal-400 transition-colors">www.aithinktank.space</Link></p>
        </div>
      </div>
    </footer>
  );
}

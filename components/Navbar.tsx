"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
const { theme, setTheme } = useTheme();
<button onClick={() => setTheme(theme === "dark" ? "neon" : "dark")}>
  ⚡
</button>
const links = [
  { id: "hero", label: "Home", icon: "🏠" },
  { id: "projects", label: "Projects", icon: "💼" },
  { id: "awards", label: "Awards", icon: "🏆" },
  { id: "education", label: "Education", icon: "🎓" },
  { id: "contact", label: "Contact", icon: "✉️" },
];

export default function Navbar() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handler = () => {
      links.forEach(link => {
        const el = document.getElementById(link.id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActive(link.id);
        }
      });
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className="fixed top-6 left-1/2 z-50 -translate-x-1/2 rounded-full
      bg-black/60 backdrop-blur-md px-6 py-3 flex gap-4 border border-white/10">
      {links.map(link => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className={`px-4 py-2 rounded-full transition
            ${active === link.id
              ? "bg-gradient-to-r from-pink-500 to-blue-500 text-white shadow-lg"
              : "text-gray-400 hover:text-white"}`}
        >
          {link.icon}
        </a>
      ))}
    </nav>
  );
}


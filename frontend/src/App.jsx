import "./App.css";
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") || "dark";
  });
  const [profile, setProfile] = useState(null);
  const [apiBaseUrl, setApiBaseUrl] = useState("http://localhost:5000");

  useEffect(() => {
    setIsLoaded(true);
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

    const loadProfile = async () => {
      const baseCandidates = [
        "http://localhost:5000",
        "http://localhost:5001",
        "http://localhost:5002",
      ];

      try {
        for (const base of baseCandidates) {
          try {
            const response = await fetch(`${base}/api/profile`);
            if (!response.ok) continue;
            const data = await response.json();
            setApiBaseUrl(base);
            setProfile(data);
            return;
          } catch {
            // try next base
          }
        }

        throw new Error("Failed to load profile from backend");
      } catch (error) {
        // Fallback: keep app working even if backend is offline
        console.error(error);
      }
    };

    loadProfile();
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (theme === "light") {
      document.body.classList.add("light-theme");
    } else {
      document.body.classList.remove("light-theme");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={`app ${isLoaded ? "loaded" : ""}`}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <Hero apiBaseUrl={apiBaseUrl} />
      <About profile={profile} />
      <Skills skills={profile?.skills} />
      <Experience experience={profile?.experience} />
      <Projects projects={profile?.projects} />
      <Testimonials testimonials={profile?.testimonials} />
      <Contact />
      <Footer socials={profile?.socials} name={profile?.name} />
    </div>
  );
}

export default App;

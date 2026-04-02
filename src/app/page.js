"use client";

import { useState } from "react";

const translations = {
  en: {
    aboutTitle: "About Me",
    aboutText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Morbi commodo blandit lorem, sit amet luctus lorem efficitur ut.",
    projectsTitle: "Projects",
    projectsText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    experienceTitle: "Experience",
    experienceText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    contactTitle: "Contact",
    contactText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  es: {
    aboutTitle: "Sobre mí",
    aboutText: "Lorem ipsum dolor sit amet en español. Aquí puedes poner tu texto traducido.",
    projectsTitle: "Proyectos",
    projectsText: "Lorem ipsum dolor sit amet en español.",
    experienceTitle: "Experiencia",
    experienceText: "Lorem ipsum dolor sit amet en español.",
    contactTitle: "Contacto",
    contactText: "Lorem ipsum dolor sit amet en español."
  }
};


export default function Home() {
  const [language, setLanguage] = useState("en");

  const t = translations[language];
  return (
    <main className="bg-white text-black font-sans relative">

      <button
        onClick={() => setLanguage(language === "en" ? "es" : "en")}
        className="fixed top-4 right-4 bg-black text-white px-3 py-1 rounded hover:bg-gray-800 transition"
      >
        {language === "en" ? "ES" : "EN"}
      </button>
      {/* Hero */}
      <section className="h-screen flex flex-col justify-center items-center">
        <h1 className="text-6xl md:text-8xl font-extrabold text-black transition-transform duration-300 transform hover:scale-105 cursor-default select-none">
          Lucas Rafaul
        </h1>
        <div className="flex space-x-6">
          <a href="https://github.com/lucasRafaul" target="_blank" rel="noopener noreferrer">
          <img src="github.svg" alt="GitHub" className="w-6 h-6 hover:opacity-70" />
          </a>
          <a href="https://www.linkedin.com/in/lucas-rafaul-4207bb310/" target="_blank" rel="noopener noreferrer">
            <img src="/linkedin.svg" alt="GitHub" className="w-6 h-6 hover:opacity-70" />
          </a>
        </div>
        
        
      </section>

      {/* Floating Nav */}
      <nav className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20">
      <ul className="flex space-x-8 bg-white/0 backdrop-blur-sm px-4 py-2 rounded-full transition hover:bg-white/70">
        <li>
          <a href="#about" className="text-black hover:underline">{t.aboutTitle}</a>
        </li>
        <li>
          <a href="#projects" className="text-black hover:underline">{t.projectsTitle}</a>
        </li>
        <li>
          <a href="#experience" className="text-black hover:underline">{t.experienceTitle}</a>
        </li>
        <li>
          <a href="#contact" className="text-black hover:underline">{t.contactTitle}</a>
        </li>
      </ul>
    </nav>


      {/* Sections */}
      <section id="about" className="h-screen flex flex-col justify-center items-center px-6">
      <h2 className="text-3xl font-semibold mb-4">{t.aboutTitle}</h2>
      <p className="max-w-2xl text-center text-gray-700 leading-relaxed">
        {t.aboutText}
      </p>
    </section>

    <section id="projects" className="h-screen flex flex-col justify-center items-center px-6">
      <h2 className="text-3xl font-semibold mb-4">{t.projectsTitle}</h2>
      <p className="max-w-2xl text-center text-gray-700 leading-relaxed">
        {t.projectsText}
      </p>
    </section>

    <section id="experience" className="h-screen flex flex-col justify-center items-center px-6">
      <h2 className="text-3xl font-semibold mb-4">{t.experienceTitle}</h2>
      <p className="max-w-2xl text-center text-gray-700 leading-relaxed">
        {t.experienceText}
      </p>
    </section>

    <section id="contact" className="h-screen flex flex-col justify-center items-center px-6">
      <h2 className="text-3xl font-semibold mb-4">{t.contactTitle}</h2>
      <p className="max-w-2xl text-center text-gray-700 leading-relaxed">
        {t.contactText}
      </p>
    </section>

    </main>
  )
}

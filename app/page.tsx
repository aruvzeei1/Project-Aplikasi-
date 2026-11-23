"use client";
import Image from "next/image";
import { useState } from 'react';

export default function Home() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div className={ isDark ? "bg-slate-950 text-white" : "bg-white text-slate-900"}>
      <nav className="sticky top-0 flex items-center justify-between bg-slate-900 px-8 py-4 text-white">
        <div className="">
          <img src="" alt="logoUCS"></img>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={ () => {
            setIsDark(!isDark);
          }} className="cursor-pointer">
            <p>Switch to { isDark ? "Light" : "Dark" }</p>
          </button>
          <a href="#about" className="font-bold text-white hover:inline-block hover:bg-white hover:text-gray-600 px-2 py-1 rounded-lg transition">About</a>
          <a href="#trans" className="font-bold text-white hover:inline-block hover:bg-white hover:text-gray-600 px-2 py-1 rounded-lg transition">Transparency</a>
          <a href="/login" className="font-bold text-white hover:inline-block hover:bg-white hover:text-gray-600 px-2 py-1 rounded-lg transition">Login</a>
        </div>
      </nav>

      <section id="landing" className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="flex flex-col nd:flex-row items-center justify-between gap-12">
          <div className="w-full md:w-1/2 space-y-6">
            <h1 className="font-bold tracking-tight leading-tight text-4xl md:text-5xl lg:text-6xl">
              UKM Cyber Security ITS
            </h1>
            <h2 className="text-base md:text-lg leading-relaxed">
              Yapping 1 2 3
            </h2>
          </div>
          <div className="">
            <img src=""></img>
          </div>
        </div>
      </section>

      <section id="about" className="">
        <p>About</p>
      </section>

      <section id="trans" className="">
        <p>Transparency</p>
      </section>

      <section id="login" className="">
        <p>Login</p>
      </section>
    </div>
  );
};

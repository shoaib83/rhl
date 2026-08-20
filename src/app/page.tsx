"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [text, setText] = useState("");

  const message = "حیدر، تیرے لیے کیا کیا کرنا پڑ رہا ہے";

  useEffect(() => {
    let index = 0;

    const timer = setInterval(() => {
      setText(message.slice(0, index + 1));
      index++;

      if (index >= message.length) {
        clearInterval(timer);
      }
    }, 120);

    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#08111f] text-white">

      {/* Animated Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] animate-pulse rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute right-[-150px] top-[20%] h-[500px] w-[500px] animate-pulse rounded-full bg-violet-500/20 blur-[120px]" />
        <div className="absolute bottom-[-200px] left-[30%] h-[500px] w-[500px] animate-pulse rounded-full bg-blue-500/10 blur-[130px]" />
      </div>

      {/* NAVBAR */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#07101d]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

          {/* BRAND */}
          <button
            onClick={() => scrollToSection("home")}
            className="text-left"
          >
            <div className="text-lg font-semibold tracking-tight text-cyan-300">
              Randi
            </div>

            <div className="text-lg font-semibold tracking-tight text-white">
              Secrate Diary
            </div>
          </button>

          {/* NAVIGATION */}
          <nav className="hidden items-center gap-8 md:flex">

            <button
              onClick={() => scrollToSection("home")}
              className="text-sm text-white/70 transition hover:text-cyan-300"
            >
              Home
            </button>

            <button
              onClick={() => scrollToSection("about")}
              className="text-sm text-white/70 transition hover:text-cyan-300"
            >
              About
            </button>

            <button
              onClick={() => scrollToSection("diary")}
              className="text-sm text-white/70 transition hover:text-cyan-300"
            >
              My Diary
            </button>

            <button
              onClick={() => scrollToSection("security")}
              className="text-sm text-white/70 transition hover:text-cyan-300"
            >
              Security
            </button>

          </nav>

          {/* OPEN DIARY */}
          <button
            onClick={() => scrollToSection("diary")}
            className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-5 py-2 text-sm text-cyan-200 backdrop-blur transition hover:bg-cyan-300 hover:text-[#07101d]"
          >
            Open Diary
          </button>

        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center px-6 pt-20 lg:px-16"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

          {/* HERO TEXT */}
          <div>

            <p className="mb-5 text-sm uppercase tracking-[0.3em] text-cyan-300/70">
              Your private space
            </p>

            <h1 className="max-w-3xl text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl">
              The safest place
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                for your thoughts.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/55">
              Write your thoughts, memories, ideas and secrets in one
              peaceful private diary. Everything belongs to you.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <button
                onClick={() => scrollToSection("diary")}
                className="rounded-full bg-cyan-300 px-7 py-3.5 text-sm font-medium text-[#07101d] shadow-[0_0_30px_rgba(103,232,249,0.25)] transition hover:scale-105"
              >
                Open My Diary
              </button>

              <button
                onClick={() => scrollToSection("about")}
                className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm backdrop-blur transition hover:border-cyan-300/50 hover:text-cyan-300"
              >
                Discover More
              </button>

            </div>

          </div>

          {/* DIARY CARD */}
          <div className="relative flex justify-center">

            <div className="absolute h-72 w-72 animate-pulse rounded-full bg-cyan-400/20 blur-[100px]" />

            <div className="relative w-full max-w-md rotate-[-2deg] rounded-[30px] border border-white/10 bg-white/[0.07] p-8 shadow-2xl backdrop-blur-xl">

              <div className="mb-10 flex items-center justify-between">

                <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                  Secret Diary
                </span>

                <span className="flex items-center gap-2 text-xs text-green-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                  Private
                </span>

              </div>

              <div className="min-h-[260px] rounded-2xl border border-white/5 bg-[#050b14]/70 p-6">

                <p className="text-sm text-white/30">
                  آج کی تحریر
                </p>

                <p
                  dir="rtl"
                  className="mt-8 min-h-[100px] text-2xl leading-relaxed text-cyan-100"
                >
                  {text}
                  <span className="ml-1 inline-block h-7 w-[2px] animate-pulse bg-cyan-300" />
                </p>

              </div>

              <div className="mt-6 flex items-center justify-between text-xs text-white/30">
                <span>Private entry</span>
                <span>Saved automatically</span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="relative border-t border-white/5 bg-[#0c1727]/70 px-6 py-32 lg:px-16"
      >

        <div className="mx-auto max-w-7xl">

          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/60">
            About
          </p>

          <div className="mt-8 grid gap-12 lg:grid-cols-2">

            <h2 className="text-4xl font-medium leading-tight sm:text-5xl">
              A quiet place for everything
              <span className="text-cyan-300">
                {" "}you don't want to forget.
              </span>
            </h2>

            <p className="max-w-xl text-lg leading-8 text-white/50">
              Your diary is designed to keep your personal thoughts organized
              in a simple and distraction-free environment. Write whenever
              you want and come back whenever you need.
            </p>

          </div>

          {/* FEATURES */}
          <div className="mt-20 grid gap-5 md:grid-cols-3">

            <Feature
              number="01"
              title="Private"
              description="Your diary is your personal space."
            />

            <Feature
              number="02"
              title="Simple"
              description="Write without unnecessary distractions."
            />

            <Feature
              number="03"
              title="Accessible"
              description="Open your diary whenever you need it."
            />

          </div>

        </div>

      </section>

      {/* SECURITY */}
      <section
        id="security"
        className="relative bg-gradient-to-br from-[#101827] via-[#15112b] to-[#08111f] px-6 py-32 lg:px-16"
      >

        <div className="mx-auto max-w-7xl">

          <p className="text-sm uppercase tracking-[0.25em] text-violet-300/70">
            Security
          </p>

          <h2 className="mt-8 max-w-4xl text-4xl font-medium leading-tight sm:text-6xl">
            Your secrets deserve
            <span className="text-violet-300">
              {" "}a private place.
            </span>
          </h2>

          <div className="mt-16 grid gap-6 md:grid-cols-3">

            <SecurityCard
              title="Private by design"
              description="Your diary is designed around personal writing and private thoughts."
            />

            <SecurityCard
              title="Protected"
              description="Keep your personal entries away from unwanted attention."
            />

            <SecurityCard
              title="Your space"
              description="Your thoughts, your memories and your own private diary."
            />

          </div>

        </div>

      </section>

      {/* MY DIARY */}
      <section
        id="diary"
        className="relative px-6 py-32 lg:px-16"
      >

        <div className="mx-auto max-w-5xl">

          <div className="rounded-[32px] border border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-xl sm:p-12">

            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

              <div>

                <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/60">
                  My Diary
                </p>

                <h2 className="mt-3 text-4xl font-medium">
                  Start writing.
                </h2>

              </div>

              <div className="rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-xs text-green-300">
                Private
              </div>

            </div>

            <textarea
              placeholder="Write something private..."
              className="mt-10 min-h-[300px] w-full resize-none rounded-2xl border border-white/5 bg-[#050b14]/80 p-6 text-lg text-white outline-none placeholder:text-white/25 focus:border-cyan-300/30"
            />

            <div className="mt-6 flex justify-end">

              <button
                className="rounded-full bg-cyan-300 px-7 py-3 text-sm font-medium text-[#07101d] shadow-[0_0_25px_rgba(103,232,249,0.2)] transition hover:scale-105"
              >
                Save Entry
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#050b14] px-6 py-10 lg:px-16">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm text-white/40 sm:flex-row">

          <p>
            © 2026 Randi Secrate Diary
          </p>

          <div className="flex gap-6">

            <button
              onClick={() => scrollToSection("home")}
              className="transition hover:text-cyan-300"
            >
              Home
            </button>

            <button
              onClick={() => scrollToSection("about")}
              className="transition hover:text-cyan-300"
            >
              About
            </button>

            <button
              onClick={() => scrollToSection("diary")}
              className="transition hover:text-cyan-300"
            >
              My Diary
            </button>

          </div>

        </div>

      </footer>

    </main>
  );
}


/* FEATURE */

function Feature({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-cyan-300/30 hover:bg-cyan-300/[0.05]">

      <span className="text-xs text-cyan-300/50">
        {number}
      </span>

      <h3 className="mt-8 text-2xl font-medium">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-white/45">
        {description}
      </p>

    </div>
  );
}


/* SECURITY CARD */

function SecurityCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-violet-300/30">

      <div className="mb-10 flex h-10 w-10 items-center justify-center rounded-full border border-violet-300/20 bg-violet-300/10 text-violet-300">
        ✓
      </div>

      <h3 className="text-xl">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-white/45">
        {description}
      </p>

    </div>
  );
}
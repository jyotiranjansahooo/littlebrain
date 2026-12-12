"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Calculator,
  Palette,
  Puzzle,
  Star,
  Sparkles,
  Menu,
  Heart,
} from "lucide-react";

const activities = [
  {
    title: "Fun Mathematics",
    description: "Learn numbers through exciting games.",
    icon: Calculator,
    color: "bg-[#F8DCA5]",
    tag: "Numbers",
  },
  {
    title: "Creative Drawing",
    description: "Explore your imagination with colors.",
    icon: Palette,
    color: "bg-[#F5C9BC]",
    tag: "Creativity",
  },
  {
    title: "Brain Puzzles",
    description: "Solve puzzles and sharpen your mind.",
    icon: Puzzle,
    color: "bg-[#C9DCC4]",
    tag: "Thinking",
  },
  {
    title: "Story Time",
    description: "Discover wonderful stories and adventures.",
    icon: BookOpen,
    color: "bg-[#D9D0EF]",
    tag: "Reading",
  },
];

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.from(".hero-art", {
        scale: 0.8,
        rotation: -8,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.7)",
      });

      gsap.from(".activity-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".activities-section",
          start: "top 85%",
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="min-h-screen overflow-hidden bg-[#FFF1E6] text-[#343A40]"
    >
      {/* NAVBAR */}
      <nav className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="#" className="flex items-center gap-2">
          <div className="rounded-2xl bg-[#F47C62] p-2.5 text-white">
            <Brain size={25} />
          </div>
          <span className="text-2xl font-black tracking-tight">
            little<span className="text-[#F47C62]">brain.</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 text-sm font-semibold md:flex">
          <a href="#" className="transition hover:text-[#F47C62]">
            Home
          </a>
          <a href="#activities" className="transition hover:text-[#F47C62]">
            Activities
          </a>
          <a href="#about" className="transition hover:text-[#F47C62]">
            About
          </a>
        </div>

        <a
          href="#activities"
          className="hidden rounded-full bg-[#343A40] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#F47C62] sm:block"
        >
          Start Learning <ArrowRight className="ml-2 inline" size={16} />
        </a>

        <button
          className="rounded-xl bg-white p-2 md:hidden"
          aria-label="Open menu"
        >
          <Menu />
        </button>
      </nav>

      {/* HERO */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24 lg:px-10">
        <div className="hero-content relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#E47A5E] shadow-sm">
            <Sparkles size={16} />
            Learning is an adventure!
          </div>

          <h1 className="max-w-xl text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Small minds.
            <br />
            <span className="text-[#F47C62]">Big dreams.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#687078] sm:text-lg">
            A happy little world where children learn, play, explore and
            discover something amazing every day.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#activities"
              className="rounded-full bg-[#F47C62] px-8 py-4 font-bold text-white shadow-lg shadow-[#F47C62]/20 transition hover:-translate-y-1 hover:bg-[#E76A52]"
            >
              Explore Activities{" "}
              <ArrowRight className="ml-2 inline" size={18} />
            </a>

            <a
              href="#about"
              className="rounded-full border-2 border-[#343A40]/10 bg-white px-8 py-4 font-bold transition hover:border-[#F47C62]"
            >
              Learn More
            </a>
          </div>

          <div className="mt-12 flex items-center gap-3">
            <div className="flex -space-x-3">
              {["🧒", "👧", "👦"].map((emoji, i) => (
                <div
                  key={i}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFF1E6] bg-white text-xl"
                >
                  {emoji}
                </div>
              ))}
            </div>
            <p className="text-sm font-semibold text-[#687078]">
              Made for curious little minds
            </p>
          </div>
        </div>

        {/* HERO ART */}
        <div className="hero-art relative mx-auto flex w-full max-w-lg items-center justify-center">
          <div className="relative flex aspect-square w-full items-center justify-center rounded-[45%] bg-[#F5D6B9]">
            <div className="absolute left-10 top-10 text-4xl">⭐</div>
            <div className="absolute right-12 top-16 text-3xl">✨</div>
            <div className="absolute bottom-14 left-12 text-3xl">🌈</div>
            <div className="absolute bottom-12 right-12 text-4xl">💛</div>

            <div className="flex h-64 w-64 items-center justify-center rounded-[40%] bg-[#A8C3A0] shadow-xl sm:h-80 sm:w-80">
              <span className="text-[145px] drop-shadow-lg sm:text-[185px]">
                🧠
              </span>
            </div>

            <div className="absolute -left-3 top-1/3 rounded-2xl bg-white px-4 py-3 shadow-lg">
              <span className="text-xl">🎨</span>
              <span className="ml-2 text-sm font-bold">Create!</span>
            </div>

            <div className="absolute -right-3 bottom-1/3 rounded-2xl bg-white px-4 py-3 shadow-lg">
              <span className="text-xl">📚</span>
              <span className="ml-2 text-sm font-bold">Discover!</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES STRIP */}
      <section className="mx-6 rounded-3xl bg-[#A8C3A0] px-6 py-8 md:mx-auto md:max-w-7xl lg:px-12">
        <div className="grid grid-cols-2 gap-7 text-center md:grid-cols-4">
          {[
            ["🧩", "Play & Learn"],
            ["🎨", "Create & Explore"],
            ["📖", "Read & Discover"],
            ["🌟", "Grow & Shine"],
          ].map(([icon, label]) => (
            <div key={label}>
              <div className="text-3xl">{icon}</div>
              <p className="mt-2 text-sm font-bold text-[#343A40] sm:text-base">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVITIES */}
      <section
        id="activities"
        className="activities-section mx-auto max-w-7xl px-6 py-24 lg:px-10"
      >
        <div className="mb-12 text-center">
          <span className="font-bold uppercase tracking-[3px] text-[#E47A5E]">
            Explore & Discover
          </span>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Learning made <span className="text-[#F47C62]">fun!</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#687078]">
            Every activity is a new opportunity to learn something wonderful.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.title}
                className="activity-card group rounded-[28px] border border-white bg-[#FFF9F1] p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${activity.color}`}
                >
                  <Icon size={30} strokeWidth={2} />
                </div>

                <span className="rounded-full bg-[#F4E9DB] px-3 py-1 text-xs font-bold text-[#9B705B]">
                  {activity.tag}
                </span>

                <h3 className="mt-5 text-xl font-black">{activity.title}</h3>

                <p className="mt-3 min-h-14 text-sm leading-6 text-[#687078]">
                  {activity.description}
                </p>

                <button className="mt-6 flex items-center gap-2 font-bold text-[#E47A5E] transition group-hover:gap-4">
                  Explore <ArrowRight size={17} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-6 mb-20 grid overflow-hidden rounded-[35px] bg-[#E6DDF1] md:mx-auto md:max-w-7xl md:grid-cols-2"
      >
        <div className="flex flex-col justify-center p-9 sm:p-14">
          <span className="font-bold uppercase tracking-widest text-[#8565A8]">
            Why Little Brain?
          </span>

          <h2 className="mt-5 text-4xl font-black leading-tight">
            Every child is a little explorer.
          </h2>

          <p className="mt-5 leading-8 text-[#625A6D]">
            We believe learning should feel like playing. Our activities
            encourage creativity, curiosity, imagination and problem-solving.
          </p>

          <a
            href="#activities"
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#343A40] px-7 py-4 font-bold text-white transition hover:bg-[#F47C62]"
          >
            Start Exploring <ArrowRight size={18} />
          </a>
        </div>

        <div className="flex min-h-[280px] items-center justify-center bg-[#D7C9E9]">
          <span className="text-[150px] sm:text-[190px]">🚀</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#343A40] px-6 py-10 text-center text-white">
        <div className="flex items-center justify-center gap-2 text-2xl font-black">
          <Brain className="text-[#F47C62]" />
          littlebrain.
        </div>

        <p className="mt-4 text-sm text-white/60">
          Making little minds brighter, one day at a time.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-white/70">
          Made with <Heart size={15} className="text-[#F47C62]" /> for little
          learners
        </div>

        <p className="mt-5 text-xs text-white/40">
          © {new Date().getFullYear()} Little Brain. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

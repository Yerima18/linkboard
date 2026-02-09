"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Bookmark, FolderOpen, Search, Moon, GripVertical, Zap, ArrowRight, Github, Linkedin } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const features = [
  { icon: FolderOpen, title: "Smart Collections", desc: "Organize links into beautiful, color-coded collections. Drag and drop to reorder.", color: "#E07A5F" },
  { icon: GripVertical, title: "Drag & Drop", desc: "Move links between collections effortlessly. Reorder everything with intuitive gestures.", color: "#81B29A" },
  { icon: Search, title: "Instant Search", desc: "Find any link in milliseconds. Search across titles, URLs, and descriptions.", color: "#F2CC8F" },
  { icon: Bookmark, title: "Rich Previews", desc: "Auto-fetch titles, descriptions, and favicons. Your links look beautiful.", color: "#3D405B" },
  { icon: Moon, title: "Dark Mode", desc: "Easy on the eyes. Gorgeous dark theme that makes your links shine.", color: "#E07A5F" },
  { icon: Zap, title: "Lightning Fast", desc: "Built with Next.js 14. Server-side rendering, optimistic updates, instant navigation.", color: "#81B29A" },
];

const mockLinks = [
  { title: "Next.js Docs", url: "nextjs.org", color: "#E07A5F" },
  { title: "Tailwind CSS", url: "tailwindcss.com", color: "#81B29A" },
  { title: "Prisma ORM", url: "prisma.io", color: "#F2CC8F" },
  { title: "Vercel", url: "vercel.com", color: "#3D405B" },
];

export default function LandingPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="grain min-h-screen bg-sand-50 dark:bg-ink-950 overflow-hidden">
      {/* Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-sand-50/80 dark:bg-ink-950/80 border-b border-ink-200/50 dark:border-ink-800/50"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-display text-xl font-semibold tracking-tight">
            Link<span className="text-accent">Board</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-ink-500 hover:text-ink-700 dark:text-ink-400 dark:hover:text-ink-200 transition-colors px-4 py-2">
              Sign in
            </Link>
            <Link href="/register" className="text-sm font-medium bg-ink-900 dark:bg-ink-100 text-white dark:text-ink-900 px-5 py-2.5 rounded-lg hover:bg-ink-800 dark:hover:bg-ink-200 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero */}
      <section ref={heroRef} className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-6">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-4xl mx-auto text-center">
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-8"
          >
            <Zap size={14} /> Now in public beta
          </motion.div>

          <motion.h1
            variants={fadeUp} initial="hidden" animate="visible" custom={1}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.05] mb-6"
          >
            Your links,
            <br />
            <span className="italic text-accent">beautifully</span> organized
          </motion.h1>

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={2}
            className="text-lg md:text-xl text-ink-400 dark:text-ink-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Stop losing bookmarks in browser chaos. LinkBoard gives you a visual, drag-and-drop
            workspace to save, organize, and rediscover your favorite corners of the internet.
          </motion.p>

          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/register" className="group flex items-center gap-2 bg-ink-900 dark:bg-ink-100 text-white dark:text-ink-900 px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-ink-800 dark:hover:bg-ink-200 transition-all hover:shadow-lg">
              Start for free <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="https://github.com/Yerima18/linkboard" className="flex items-center gap-2 text-sm font-medium text-ink-500 hover:text-ink-700 dark:text-ink-400 dark:hover:text-ink-200 transition-colors px-6 py-3.5 border border-ink-200 dark:border-ink-700 rounded-xl">
              <Github size={16} /> View on GitHub
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating mock UI */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible" custom={4}
          className="max-w-4xl mx-auto mt-16 md:mt-24"
        >
          <div className="relative rounded-2xl border border-ink-200/60 dark:border-ink-700/60 bg-white dark:bg-ink-900 shadow-2xl shadow-ink-900/5 dark:shadow-black/20 overflow-hidden">
            {/* Mock browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-ink-200/60 dark:border-ink-700/60 bg-sand-100 dark:bg-ink-800">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
              </div>
              <div className="flex-1 mx-4 px-4 py-1.5 rounded-lg bg-white dark:bg-ink-700 text-xs text-ink-400 font-mono">
                linkboard.vercel.app/dashboard
              </div>
            </div>

            {/* Mock dashboard content */}
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {["⚡ Dev Tools", "🎨 Design"].map((col, ci) => (
                <div key={ci} className="rounded-xl border border-ink-200/50 dark:border-ink-700/50 p-4">
                  <div className="text-sm font-semibold mb-3 flex items-center gap-2">
                    {col} <span className="text-[11px] text-ink-400 bg-ink-100 dark:bg-ink-800 px-2 py-0.5 rounded-full">{ci === 0 ? 4 : 3}</span>
                  </div>
                  {(ci === 0 ? mockLinks : mockLinks.slice(0, 3)).map((link, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-sand-100 dark:hover:bg-ink-800 transition-colors mb-1"
                    >
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ background: link.color }}>
                        {link.title[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{link.title}</div>
                        <div className="text-[11px] text-ink-400 truncate">{link.url}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Background gradient blobs */}
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-sea/5 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Features */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 md:mb-20"
          >
            <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight mb-4">
              Everything you need,<br /><span className="italic text-accent">nothing you don't</span>
            </h2>
            <p className="text-ink-400 text-lg max-w-xl mx-auto">
              Built for people who care about organization and aesthetics.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="group p-6 md:p-8 rounded-2xl border border-ink-200/50 dark:border-ink-700/50 bg-white dark:bg-ink-900 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110" style={{ background: f.color + "15", color: f.color }}>
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-ink-400 leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social proof / Stats */}
      <section className="py-16 md:py-24 px-6 border-y border-ink-200/50 dark:border-ink-700/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-3 gap-8 text-center"
          >
            {[
              { value: "10K+", label: "Links saved" },
              { value: "2K+", label: "Collections created" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="font-display text-3xl md:text-5xl font-semibold tracking-tight">{stat.value}</div>
                <div className="text-sm text-ink-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
              Loved by <span className="italic text-accent">developers</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { name: "Faadil T.", role: "Full Stack Dev", text: "Finally a bookmark tool that doesn't look like it's from 2005. The drag-and-drop is incredibly smooth.", color: "#A8D8A8" },
              { name: "Amina Y.", role: "UI Designer", text: "I use LinkBoard to organize all my design inspiration. The collections feature is exactly what I needed.", color: "#85CDCA" },
              { name: "Kofi M.", role: "Backend Dev", text: "Clean, fast, and it just works. I moved all my bookmarks here in 10 minutes.", color: "#D4A5A5" },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 md:p-8 rounded-2xl border border-ink-200/50 dark:border-ink-700/50 bg-white dark:bg-ink-900"
              >
                <p className="text-sm text-ink-500 dark:text-ink-300 leading-relaxed mb-6 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: t.color }}>
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-ink-400">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight mb-6">
            Ready to organize<br />your <span className="italic text-accent">digital life</span>?
          </h2>
          <p className="text-lg text-ink-400 mb-10 max-w-lg mx-auto">
            Join thousands of developers who switched from browser bookmark chaos to LinkBoard.
          </p>
          <Link href="/register" className="group inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-10 py-4 rounded-xl text-base font-semibold transition-all hover:shadow-lg hover:shadow-accent/20">
            Get started — it&apos;s free <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-200/50 dark:border-ink-700/50 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-display text-lg font-semibold tracking-tight">
            Link<span className="text-accent">Board</span>
          </div>
          <div className="text-sm text-ink-400">
            Built by{" "}
            <a href="https://linkedin.com/in/lafia-adam-bagri-1b0a73263/" target="_blank" rel="noopener" className="text-ink-600 dark:text-ink-300 hover:text-accent transition-colors font-medium">
              Lafia Adam Bagri
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Yerima18" target="_blank" rel="noopener" className="text-ink-400 hover:text-ink-600 dark:hover:text-ink-200 transition-colors">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com/in/lafia-adam-bagri-1b0a73263/" target="_blank" rel="noopener" className="text-ink-400 hover:text-ink-600 dark:hover:text-ink-200 transition-colors">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { collections, features, navItems, stats, testimonials } from "@/data/site-content";

const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white text-[var(--charcoal)]">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all ${
          scrolled ? "border-b border-black/5 bg-white/80 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <nav className="container-lux flex h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/image.png"
              alt="Paradise Buds logo"
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-cover ring-1 ring-[var(--gold)]/40"
            />
            <div>
              <p className="font-semibold tracking-[0.12em] text-sm">PARADISE BUDS</p>
              <p className="text-[10px] text-[var(--warm-grey)]">Premium Jasmine Products</p>
            </div>
          </div>
          <ul className="hidden gap-6 text-sm md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-[var(--gold)] transition-colors">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#distributor"
            className="rounded-full border border-[var(--gold)] px-4 py-2 text-xs font-semibold text-[var(--charcoal)] transition hover:bg-[var(--gold)]/20 md:text-sm"
          >
            Become a Distributor
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="container-lux grid min-h-screen items-center gap-10 pt-28 pb-14 md:grid-cols-2">
          <motion.div initial="hidden" animate="show" variants={reveal} transition={{ duration: 0.6 }}>
            <p className="mb-3 text-sm tracking-[0.2em] text-[var(--warm-grey)]">PREMIUM TRADITION</p>
            <h1 className="text-5xl leading-tight md:text-7xl">Timeless Beauty. Crafted to Last.</h1>
            <p className="mt-5 max-w-xl text-[var(--warm-grey)]">
              Fragrance of Paradise, Purity in Every Bud. We sell realistic and durable artificial jasmine on Meesho, trusted by 100+ happy customers and 5+ partners.
            </p>
            <div className="mt-8 flex gap-4">
              <a href="#collections" className="rounded-full bg-[var(--charcoal)] px-6 py-3 text-sm text-white">Explore Collections</a>
              <a href="#distributor" className="rounded-full border border-[var(--charcoal)] px-6 py-3 text-sm">Become a Distributor</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
            <div className="absolute -top-8 -left-8 h-24 w-24 rounded-full bg-[var(--gold)]/20 blur-2xl" />
            <Image
              src="/images/jasmine_girl.png"
              alt="Woman wearing premium jasmine buds"
              width={1100}
              height={1300}
              className="rounded-[2rem] object-cover shadow-2xl"
              priority
              loading="eager"
            />
          </motion.div>
        </section>

        <section id="about" className="bg-[var(--ivory)] py-20">
          <div className="container-lux grid gap-12 md:grid-cols-2">
            <Image src="/images/jasmine_girl_2.png" alt="Paradise Buds premium tradition and lifestyle" width={1000} height={1100} className="rounded-[1.5rem] object-cover shadow-lg" />
            <div>
              <h2 className="text-4xl md:text-5xl">Crafted With Respect For Heritage</h2>
              <p className="mt-5 text-[var(--warm-grey)]">
                Paradise Buds blends Tamil cultural identity with modern manufacturing precision to deliver floral beauty that lasts longer, looks realistic, and feels comfortable. Manufactured by M/S ASTA POWER Solutions Pvt Ltd.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl bg-white p-4 text-center shadow-sm">
                    <p className="text-2xl font-semibold text-[var(--botanical)]">{stat.value}</p>
                    <p className="text-xs text-[var(--warm-grey)]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="collections" className="container-lux py-20">
          <h2 className="text-center text-4xl md:text-5xl">Product Collections</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {collections.map((item, idx) => (
              <motion.article key={item.title} initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} transition={{ delay: idx * 0.08 }} className="overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-sm">
                <Image src={item.image} alt={item.title} width={1200} height={900} className="h-64 w-full object-cover transition duration-500 hover:scale-105" />
                <div className="p-6">
                  <h3 className="text-2xl">{item.title}</h3>
                  <p className="mt-2 text-sm text-[var(--warm-grey)]">{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="why" className="bg-[var(--ivory)] py-20">
          <div className="container-lux">
            <h2 className="text-center text-4xl md:text-5xl">Why Paradise Buds</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-2xl border border-[var(--gold)]/30 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md">
                  <h3 className="text-xl">{feature.title}</h3>
                  <p className="mt-2 text-sm text-[var(--warm-grey)]">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container-lux grid gap-8 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-4xl md:text-5xl">Manufacturing Excellence</h2>
            <ul className="mt-6 space-y-3 text-[var(--warm-grey)]">
              <li>Quality control at every stage of production</li>
              <li>Careful material selection for realistic structure</li>
              <li>Skilled craftsmanship for consistent premium finish</li>
              <li>Hygienic packaging standards for retail confidence</li>
            </ul>
          </div>
          <Image src="/images/jasmine_shop.png" alt="Paradise Buds manufacturing and distribution quality" width={1200} height={900} className="rounded-[1.5rem] object-cover shadow-xl" />
        </section>

        <section id="distributor" className="bg-[var(--charcoal)] py-20 text-white">
          <div className="container-lux rounded-[2rem] bg-gradient-to-r from-[var(--charcoal)] to-[#2b2b2b] p-10 ring-1 ring-[var(--gold)]/50">
            <p className="text-sm tracking-[0.2em] text-[var(--gold)]">GROW WITH PARADISE BUDS</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Become a Premium Distribution Partner</h2>
            <p className="mt-4 max-w-2xl text-white/80">
              Gain access to strong demand, consistent product quality, attractive margins, and reliable supply built for long-term business growth.
            </p>
            <a href="#contact" className="mt-8 inline-block rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[var(--charcoal)]">
              Become a Distributor
            </a>
          </div>
        </section>

        <section className="container-lux py-20">
          <h2 className="text-center text-4xl md:text-5xl">Testimonials</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((item) => (
              <blockquote key={item.name} className="rounded-2xl bg-[var(--ivory)] p-8">
                <p className="text-lg italic">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-4 text-sm text-[var(--warm-grey)]">
                  {item.name} - {item.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-[var(--charcoal)] py-14 text-white">
        <div className="container-lux grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/image.png"
                alt="Paradise Buds logo icon"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
              <p className="font-semibold tracking-[0.2em] text-sm text-[var(--gold)]">PARADISE BUDS</p>
            </div>
            <p className="mt-3 text-sm text-white/75">Fragrance of Paradise, Purity in Every Bud.</p>
            <p className="mt-2 text-xs text-white/60">MFD BY: M/S ASTA POWER Solutions Pvt Ltd.</p>
          </div>
          <div className="text-sm text-white/80">
            <p>Address: E Chambers Tower 2, Whites Road, Royapettah, Chennai - 14</p>
            <p className="mt-1">Phone: +91 91592 64630</p>
            <p className="mt-1">Phone: +91 95668 47100</p>
            <p className="mt-1">Website: www.paradisebuds.com</p>
            <p className="mt-1">Hours: Mon - Sat, 9:00 AM - 7:00 PM</p>
          </div>
          <div className="text-sm">
            <a href="#home" className="block text-white/80 hover:text-[var(--gold)]">Back to top</a>
            <a href="#distributor" className="mt-2 inline-block rounded-full border border-[var(--gold)] px-4 py-2 text-[var(--gold)]">Distributor Inquiry</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

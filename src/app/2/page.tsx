import type { Metadata } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import ContactForm from "@/components/ContactForm";
import HeroVideo from "./_components/HeroVideo";
import Mark from "./_components/Mark";
import poster from "./_components/poster.jpg";
import s from "./page.module.css";

const display = Bodoni_Moda({ subsets: ["latin"], variable: "--f-display" });
const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-text" });

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const facts = [
  ["Portfolio scope", "Multi-Asset"],
  ["Capital base", "Proprietary"],
  ["Jurisdiction", "Cayman Is."],
];

const pillars = [
  [
    "Proprietary capital",
    "We trade solely for our own account. We have no outside investors and do not manage client money.",
  ],
  [
    "Global markets",
    "We trade equities, ETFs, listed options and listed commodity instruments on major global exchanges.",
  ],
  [
    "Discretionary trading",
    "We take long and short positions in listed instruments, based on our own analysis.",
  ],
];

// Variant 2 — Letterbox: a light, paper-toned page; the video becomes a framed
// cinemascope plate in navy/bone duotone under a large serif headline.
export default function Page() {
  return (
    <div className={`${s.root} ${display.variable} ${text.variable}`}>
      <section className={s.hero}>
        <header className={`${s.wrap} ${s.top}`}>
          <a href="#top" className={s.brand}>
            <Mark width={44} />
            <span>Abandoned Capital</span>
          </a>
          <nav aria-label="Primary" className={s.nav}>
            <a href="#firm">The firm</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <div className={`${s.wrap} ${s.heroHead}`} id="top">
          <h1 className={s.h1}>Proprietary principal trading</h1>
          <p className={s.lede}>
            Abandoned Capital L.L.C trades listed securities, listed options and listed commodity
            instruments solely for its own account.
          </p>
        </div>

        <div className={s.wrap}>
          <figure className={s.plate}>
            <HeroVideo className={s.video} poster={poster.src} />
            <div className={s.duoDark} aria-hidden="true" />
            <div className={s.duoLight} aria-hidden="true" />
            <div className={s.vignette} aria-hidden="true" />
            <figcaption className={s.caption}>George Town, Cayman Islands</figcaption>
          </figure>
          <dl className={s.facts}>
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <main>
        <section id="firm" className={s.firm}>
          <div className={s.wrap}>
            <div className={s.firmHead}>
              <h2 className={s.h2}>Trading solely for our own account.</h2>
              <div>
                <p className={s.lead}>
                  Abandoned Capital L.L.C is a proprietary principal trading company registered in
                  the Cayman Islands.
                </p>
                <p className={s.body}>
                  We maintain a disciplined approach to capital allocation, risk management and
                  portfolio construction.
                </p>
              </div>
            </div>
            <dl className={s.pillars}>
              {pillars.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contact" className={s.contact}>
          <div className={`${s.wrap} ${s.split}`}>
            <div>
              <h2 className={s.h2}>Contact</h2>
              <dl className={s.details}>
                <div>
                  <dt>Registered office</dt>
                  <dd>
                    Abandoned Capital L.L.C
                    <br />
                    Registration no. 8858
                    <br />
                    c/o Intershore Consult (Cayman) Ltd
                    <br />
                    Suite 303, George Town Financial Centre
                    <br />
                    George Town, Grand Cayman
                    <br />
                    Cayman Islands
                  </dd>
                </div>
                <div>
                  <dt>General inquiries</dt>
                  <dd>
                    <a href="mailto:info@abandoned.capital">info@abandoned.capital</a>
                  </dd>
                </div>
                <div>
                  <dt>Telephone</dt>
                  <dd>
                    <a href="tel:+13455173513">+1 345 517 3513</a>
                  </dd>
                </div>
              </dl>
            </div>
            <ContactForm
              className={s.form}
              labelClassName={s.label}
              inputClassName={s.input}
              buttonClassName={s.button}
              tone="dark"
            />
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.wrap}>
          <div className={s.footRow}>
            <span className={s.footBrand}>
              <Mark width={30} />
              Abandoned Capital L.L.C
            </span>
            <span>Registered in the Cayman Islands</span>
          </div>
          <p className={s.disclaimer}>
            This website is for informational purposes only. Nothing contained herein constitutes
            an offer, solicitation, or recommendation to buy or sell any financial instrument.
            Abandoned Capital L.L.C trades solely for its own account and does not manage client
            money.
          </p>
          <p className={s.copy}>
            &copy; {new Date().getFullYear()} Abandoned Capital L.L.C. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

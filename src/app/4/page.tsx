import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import ContactForm from "@/components/ContactForm";
import HeroVideo from "./_components/HeroVideo";
import Mark from "./_components/Mark";
import poster from "./_components/poster.jpg";
import s from "./page.module.css";

const text = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-text" });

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

// Variant 4 — Aperture: the company name is cut out of a navy field, so the
// video is seen only through the letters.
export default function Page() {
  return (
    <div className={`${s.root} ${text.variable}`}>
      <section className={s.hero} id="top">
        <HeroVideo className={s.video} poster={poster.src} />
        <div className={s.knock}>
          <h1 className={s.h1}>
            <span>Abandoned</span> <span>Capital</span>
          </h1>
        </div>

        <div className={s.over}>
          <header className={s.top}>
            <a href="#top" className={s.brand} aria-label="Abandoned Capital — top">
              <Mark width={52} />
            </a>
            <nav aria-label="Primary" className={s.nav}>
              <a href="#firm">The firm</a>
              <a href="#contact">Contact</a>
            </nav>
          </header>

          <div className={s.base}>
            <div>
              <p className={s.kind}>Proprietary principal trading</p>
              <p className={s.place}>George Town, Cayman Islands</p>
            </div>
            <dl className={s.facts}>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <main>
        <section id="firm" className={s.firm}>
          <div className={s.wrap}>
            <h2 className={s.statement}>
              Abandoned Capital L.L.C is a proprietary principal trading company registered in the
              Cayman Islands. We trade listed securities, listed options and listed commodity
              instruments solely for our own account.
            </h2>
            <dl className={s.pillars}>
              {pillars.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className={s.note}>
              We maintain a disciplined approach to capital allocation, risk management and
              portfolio construction.
            </p>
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
              tone="light"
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

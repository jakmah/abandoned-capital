import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import ContactForm from "@/components/ContactForm";
import HeroVideo from "./_components/HeroVideo";
import Mark from "./_components/Mark";
import poster from "./_components/poster.jpg";
import s from "./page.module.css";

const text = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--f-text" });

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

// Variant 5 — Notice: a framed, gold-toned plate of the video with a centred
// title, and the firm set out on a paper sheet that overlaps it, like a formal notice.
export default function Page() {
  return (
    <div className={`${s.root} ${text.variable}`}>
      <section className={s.hero} id="top">
        <HeroVideo className={s.video} poster={poster.src} />
        <div className={s.toneDark} aria-hidden="true" />
        <div className={s.toneGold} aria-hidden="true" />
        <div className={s.shade} aria-hidden="true" />
        <div className={s.frame} aria-hidden="true" />

        <nav aria-label="Primary" className={s.nav}>
          <a href="#firm">The firm</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className={s.title}>
          <Mark width={104} className={s.mark} />
          <p className={s.name}>Abandoned Capital L.L.C</p>
          <h1 className={s.h1}>Proprietary principal trading</h1>
          <p className={s.place}>George Town, Cayman Islands</p>
        </div>
      </section>

      <main>
        <section id="firm" className={s.sheetWrap}>
          <div className={s.sheet}>
            <p className={s.lead}>
              Abandoned Capital L.L.C is a proprietary principal trading company registered in the
              Cayman Islands. We trade listed securities, listed options and listed commodity
              instruments solely for our own account.
            </p>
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

        <section id="contact" className={s.contact}>
          <h2 className={s.h2}>Contact</h2>
          <div className={s.split}>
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
        <Mark width={40} className={s.footMark} />
        <p>Abandoned Capital L.L.C</p>
        <p>Registered in the Cayman Islands</p>
        <p className={s.disclaimer}>
          This website is for informational purposes only. Nothing contained herein constitutes an
          offer, solicitation, or recommendation to buy or sell any financial instrument. Abandoned
          Capital L.L.C trades solely for its own account and does not manage client money.
        </p>
        <p className={s.copy}>
          &copy; {new Date().getFullYear()} Abandoned Capital L.L.C. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

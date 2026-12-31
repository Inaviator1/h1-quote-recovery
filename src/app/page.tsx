import { PilotForm } from "@/components/PilotForm";
import { RoiCalculator } from "@/components/RoiCalculator";
import { ShopBanner } from "@/components/ShopBanner";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <ShopBanner />

        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow brass">Dead-Quote Recovery for High-Ticket Trades</p>
              <h1>Turn Dead Estimates Into Booked Jobs.</h1>
              <p className="lede">
                You already drove out, took the measurements, and wrote an honest estimate. H1 Quote Recovery follows up on the quotes that went quiet, for busy contractors who sell big-ticket work, from HVAC and roofing to pools, solar, and electrical. No new ads. No new leads to buy. Just the second half of the job.
              </p>
              <div className="hero-actions">
                <a className="btn btn-brass" href="#contact">
                  Start a 30-Day Pilot
                </a>
                <a className="btn btn-ghost" href="mailto:london@h1quoterecovery.com">
                  Email London
                </a>
              </div>
              <p className="hero-founder">Founded by a US Navy veteran and corporate jet pilot.</p>
              <p className="hero-meta">
                Fresno, Clovis, Madera, Visalia &amp; Bakersfield · Central Valley, CA
              </p>
            </div>
            <figure className="hero-photo">
              <img
                src="/images/hero-construction-framing.jpg"
                alt="Construction crew framing the inside of a house under construction"
                width={2000}
                height={1500}
              />
              <figcaption>You did the work on that estimate. Don’t let it go to waste.</figcaption>
            </figure>
          </div>
        </section>

        <section className="section leak" id="the-leak">
          <div className="wrap leak-grid">
            <div>
              <p className="eyebrow">The Leak</p>
              <h2>You did the hard part. Then the phones got busy.</h2>
              <p className="section-copy">
                Your estimator drove out, measured, priced it right, and sat at the kitchen
                table. The homeowner said, “Let us think about it.” Then a crew called in
                short, a rush job came in, and that estimate slid down the list. It happens in
                every busy shop. It isn’t a people problem. Nobody owns the follow-up.
              </p>
            </div>
            <figure className="story-photo compact">
              <img
                src="/images/plans-detail.jpg"
                alt="Hands reviewing a residential floor plan across a wooden table"
                width={2200}
                height={1467}
              />
            </figure>
          </div>
          <div className="wrap">
            <div className="card-grid">
              <article className="card">
                <p className="card-index">01</p>
                <h3>“We’ll think about it” turns into silence</h3>
                <p>
                  Most homeowners who stall haven’t said no. They’re comparing bids, waiting
                  on a spouse, or sorting out financing. The contractor who follows up with a
                  clear answer is often the one who gets the job.
                </p>
              </article>
              <article className="card">
                <p className="card-index">02</p>
                <h3>You already paid for that estimate</h3>
                <p>
                  The marketing, the drive time, and the hours of measuring and pricing are
                  already spent. An estimate nobody follows up on is money you paid for and
                  never collected, while the budget keeps going to new leads.
                </p>
              </article>
              <article className="card">
                <p className="card-index">03</p>
                <h3>Nobody sees it until the month comes up short</h3>
                <p>
                  Your office is measured on calls answered and jobs scheduled. Old estimates
                  don’t have a number on the board, so they get missed until revenue falls
                  behind.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="how-it-works">
          <div className="wrap">
            <p className="eyebrow">How the 30-Day Pilot Works</p>
            <h2>Three steps. Your brand. Your CRM.</h2>
            <ol className="steps">
              <li>
                <span>1</span>
                <div>
                  <h3>Send us your open estimates</h3>
                  <p>
                    Pull the last 90 days of open estimates from ServiceTitan, Housecall Pro,
                    or Jobber. That list is the working set for the pilot.
                  </p>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <h3>Follow up under your name</h3>
                  <p>
                    Contractor-approved, compliant follow-up goes out under your company
                    brand. Templates are reviewed in writing before anything is sent. When a
                    customer is ready to move forward, we pass that warm reply straight to
                    your sales team to close.
                  </p>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <h3>Read the weekly scorecard</h3>
                  <p>
                    Each week the owner scorecard shows the exact quotes revived and the
                    dollars closed, so the pilot is judged on booked work.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="section founder" id="founder-story">
          <div className="wrap founder-grid">
            <figure className="founder-portrait">
              <img
                src="/images/london-founder-jet.jpg"
                alt="London Harrah smiling in pilot uniform beside a corporate jet"
                width={1200}
                height={1555}
              />
              <figcaption>London Harrah · Founder, H1 Quote Recovery · Fresno, CA</figcaption>
            </figure>
            <div>
              <p className="eyebrow">Why I Built H1 Quote Recovery</p>
              <h2>Every follow-up should represent your company well, whether the customer buys or not.</h2>
              <div className="story-copy">
                <p>
                  I was born and raised in Fresno, and I live in Madera. From 2010 to 2018 I
                  served in the US Navy and supervised aircraft carrier flight operations. I
                  still fly as a corporate jet pilot out of Fresno.
                </p>
                <p>
                  On a carrier flight deck and in the cockpit, nothing is left half-finished.
                  Follow-through, clear communication, and respect for the people counting on
                  you are everything.
                </p>
                <p>
                  Great Central Valley trade owners spend real time driving out to homes,
                  taking measurements and calculations, and writing honest estimates. Then most of those quotes
                  quietly sit untouched, because the team is busy doing the actual work.
                </p>
                <p>
                  I hold a Master&apos;s in Professional Communication, and I built H1 to finish the second half of that job with the same care and discipline you put into your craft.
                </p>
              </div>
              <div className="signoff">
                <p className="signoff-name">US Navy Veteran &amp; Corporate Jet Pilot</p>
                <p>
                  <a href="mailto:london@h1quoterecovery.com">london@h1quoterecovery.com</a>
                </p>
                <p className="signoff-legal">A division of Inaviator LLC</p>
              </div>
            </div>
          </div>
          <figure className="wrap story-photo founder-work">
            <img
              src="/images/story-roof.jpg"
              alt="Roofers finishing a residential roof at golden hour"
              width={2400}
              height={1600}
            />
            <figcaption>The work gets finished. The quote should get the same care.</figcaption>
          </figure>
        </section>

        <section className="section promise" id="your-name">
          <div className="wrap">
            <p className="eyebrow">How We Protect Your Name</p>
            <h2>This should feel like your shop, not a call center.</h2>
            <p className="section-copy">
              Your customers already trusted someone who showed up at the house. The
              follow-up has to sound like that same company.
            </p>
            <div className="card-grid">
              <article className="card">
                <p className="card-index">01</p>
                <h3>Your Voice, Your Approval</h3>
                <p>
                  Every message is approved by you in writing before a single customer hears
                  from us.
                </p>
              </article>
              <article className="card">
                <p className="card-index">02</p>
                <h3>Respectful, Human Follow-Through</h3>
                <p>
                  Helpful check-ins that answer questions on timing, financing, and options.
                  Zero spam or high-pressure scripts.
                </p>
              </article>
              <article className="card">
                <p className="card-index">03</p>
                <h3>Local Accountability</h3>
                <p>
                  Built right here in Fresno. You work directly with me—email{" "}
                  <a href="mailto:london@h1quoterecovery.com">london@h1quoterecovery.com</a> or
                  request a quick call, never a ticket queue.
                </p>
              </article>
            </div>
            <ul className="control-line">
              <li>Contractor-owned CRM</li>
              <li>Written template approval</li>
              <li>Follows texting consent rules</li>
              <li>Zero autodialers</li>
            </ul>
          </div>
        </section>

        <section className="section calc-section" id="roi-calculator">
          <div className="wrap">
            <p className="eyebrow brass">Recovered Revenue Estimator</p>
            <h2>See what your unsold quotes could be worth.</h2>
            <p className="section-copy light">
              Start with the defaults, then set them to your numbers. The math uses only the
              three figures below.
            </p>
            <RoiCalculator />
          </div>
        </section>

        <section className="section pricing" id="pilot">
          <div className="wrap">
            <p className="eyebrow">Transparent Pricing</p>
            <h2>Try us for 30 days before you commit.</h2>
            <p className="section-copy">
              Recovered revenue counts only jobs you confirm were sold on the Friday scorecard.
            </p>
            <div className="price-grid">
              <article className="price-card featured">
                <p className="card-index">30-Day Backlog Sweep · Where most start</p>
                <h3>$1,500</h3>
                <p className="price-or">+ 10% of confirmed recovered jobs during the 30 days</p>
                <ul>
                  <li>The pilot: we work your open estimates for 30 days</li>
                  <li>$1,500 credited toward month one if you continue with the Recovery Desk</li>
                  <li>Weekly Friday scorecard</li>
                </ul>
                <a className="btn btn-brass" href="#contact">
                  Start a 30-Day Pilot
                </a>
              </article>
              <article className="price-card">
                <p className="card-index">Ongoing Recovery Desk</p>
                <h3>$3,000</h3>
                <p className="price-or">per month + 5% of recovered revenue, month to month</p>
                <ul>
                  <li>Continued recovery on new unsold quotes</li>
                  <li>Same approval and compliance controls</li>
                  <li>Weekly Friday scorecard</li>
                </ul>
                <a className="btn btn-ghost-dark" href="#contact">
                  Book a Fit Call
                </a>
              </article>
              <article className="price-card">
                <p className="card-index">Setup &amp; Handoff</p>
                <div className="price-packages">
                  <div className="price-package">
                    <h3>$2,500</h3>
                    <p className="price-or">Standard Setup — one-time</p>
                    <p>
                      One location and one estimating system. We install the follow-up schedule
                      and scripts and train one office person.
                    </p>
                  </div>
                  <div className="price-package">
                    <h3>$5,000</h3>
                    <p className="price-or">Multi-Location Setup — one-time</p>
                    <p>
                      Several locations, salespeople, or trades, or estimates spread across
                      systems. We train up to three people and include 30 days of support.
                    </p>
                  </div>
                </div>
                <p className="price-note">
                  Optional $500/month to keep the weekly scorecard and a monthly owner check-in
                  going.
                </p>
                <a className="btn btn-ghost-dark" href="#contact">
                  Request Setup
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="wrap contact-grid">
            <div>
              <p className="eyebrow">Pilot Request</p>
              <h2>Put the last 90 days of estimates back to work.</h2>
              <p className="section-copy">
                Tell me the trade and the monthly open-quote volume. If your numbers fit, I will
                outline which offer fits and the export we need from your CRM.
              </p>
              <dl className="contact-facts">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:london@h1quoterecovery.com">london@h1quoterecovery.com</a>
                  </dd>
                </div>
                <div>
                  <dt>Web</dt>
                  <dd>
                    <a href="https://h1quoterecovery.com">https://h1quoterecovery.com</a>
                  </dd>
                </div>
                <div>
                  <dt>Service area</dt>
                  <dd>Fresno, Clovis, Madera, Visalia &amp; Bakersfield (Central Valley, CA)</dd>
                </div>
              </dl>
            </div>
            <PilotForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <img
              className="brand-mark"
              src="/images/brand/h1-mark-dark-v2.svg"
              alt=""
              width={238}
              height={277}
            />
            <p>H1 Quote Recovery · A division of Inaviator LLC · Fresno &amp; Central Valley, CA</p>
          </div>
          <p>
            <a href="mailto:london@h1quoterecovery.com">london@h1quoterecovery.com</a>
          </p>
          <p className="photo-credit">
            Photography by Brett Rogers, Alena Darmel, and Elizabeth Tr. Armstrong on Pexels.
          </p>
        </div>
      </footer>
    </>
  );
}

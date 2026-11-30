import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  Music2,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react';

const events = [
  { time: '10:00 AM', title: 'The Maker’s Market', type: 'CREATIVE · QUAD', color: 'peach' },
  { time: '12:30 PM', title: 'Campus Cook-off', type: 'FOOD · COMMONS', color: 'mint' },
  { time: '03:00 PM', title: 'Ideas After Hours', type: 'TALKS · AUDITORIUM', color: 'lavender' },
  { time: '07:30 PM', title: 'Afterglow Live', type: 'MUSIC · MAIN STAGE', color: 'yellow' },
];

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1000&q=85',
    alt: 'Crowd enjoying a live music performance',
    className: 'gallery-tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85',
    alt: 'Colorful concert lights over a festival crowd',
    className: 'gallery-wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85',
    alt: 'Students making art together at a workshop',
    className: 'gallery-small',
  },
  {
    src: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=85',
    alt: 'Festival stage lit up at night',
    className: 'gallery-small',
  },
  {
    src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85',
    alt: 'Friends dancing together under the lights',
    className: 'gallery-small',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedInterest, setSubmittedInterest] = useState('');
  const [guideOpen, setGuideOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  function handleRegister(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setSubmittedInterest(formData.get('eventInterest') || 'Live music');
    setSubmitted(true);
  }

  return (
    <>
      <div className="announcement">
        <span className="announcement-dot" />
        EARLY BIRD PASSES ARE LIVE
        <a href="#register">Get yours <ArrowUpRight size={13} /></a>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Afterglow home">
          afterglow<span className="wordmark-star">✳</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>The vibe</a>
          <a href="#lineup" onClick={closeMenu}>Lineup</a>
          <a href="#gallery" onClick={closeMenu}>Schedule</a>
          <a href="#schedule" onClick={closeMenu}>Gallery</a>
          <a href="#contact" onClick={closeMenu}>Find us</a>
        </nav>
        <a className="nav-cta" href="#register">Get your pass <ArrowUpRight size={15} /></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grain" />
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> RNSIT PRESENTS <span>— 2025</span></p>
            <h1>Find your<br /><span>frequency.</span></h1>
            <p className="hero-description">Three days of music, art, ideas, and the people who make campus feel like home.</p>
            <div className="hero-actions">
              <a className="button button-lime" href="#register">Save my spot <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#lineup">Explore the lineup <ArrowDownRight size={16} /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract festival artwork">
            <div className="hero-photo">
              <img src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=90" alt="Festival crowd with hands raised beneath stage lights" />
            </div>
            <div className="hero-sticker"><span>MAKE</span><span>SOME</span><strong>NOISE</strong><Sparkles size={16} /></div>
            <div className="hero-side-note">A LITTLE LOUDER<br />A LOT MORE YOU</div>
            <div className="hero-caption"><span>01 / 03</span><span>THE NIGHT IS YOURS</span></div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO FEEL IT</a>
          <div className="hero-date"><span>OCT</span><strong>17—19</strong><span>2025 · BENGALURU</span></div>
        </section>

        <section className="ticker" aria-label="Festival highlights">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <div className="ticker-set" key={index}>
                <span>GOOD MUSIC</span><Sparkles /><span>GOOD PEOPLE</span><Sparkles /><span>NO BAD DAYS</span><Sparkles /><span>AFTERGLOW 2025</span><Sparkles />
              </div>
            ))}
          </div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="section-index">01 <span>— THE VIBE</span></div>
          <div className="intro-content">
            <h2>Not just a fest.<br /><span>Your kind of chaos.</span></h2>
            <div className="intro-bottom">
              <p>For three days, our little corner of the world turns into a big, beautiful what-if. Come for the headliners. Stay for the happy accidents, the new friends, and the stories you’ll tell all semester.</p>
              <div className="intro-facts">
                <div><strong>03</strong><span>DAYS TO WANDER</span></div>
                <div><strong>24<span>+</span></strong><span>WAYS TO PLAY</span></div>
                <div><strong>01</strong><span>VERY GOOD YOU</span></div>
              </div>
            </div>
          </div>
          <div className="intro-doodle" aria-hidden="true">✳</div>
        </section>

        <section className="lineup section-pad" id="lineup">
          <div className="section-index">02 <span>— PICK YOUR MOMENT</span></div>
          <div className="section-heading">
            <div><p className="eyebrow">A LITTLE BIT OF EVERYTHING</p><h2>On the <span>playlist.</span></h2></div>
            <button className="outline-button" type="button" onClick={() => setGuideOpen(true)}>Get the festival guide <ArrowUpRight size={16} /></button>
          </div>
          <div className="event-grid">
            <article className="event-card card-peach">
              <div className="event-card-top"><span>01 / MAKE</span><span><Sparkles size={19} /></span></div>
              <div className="event-card-art art-collage"><div className="collage-shape shape-one" /><div className="collage-shape shape-two" /><div className="collage-shape shape-three" /><span>MAKE<br />A THING.</span></div>
              <div className="event-card-bottom"><h3>Hands-on & happy</h3><p>Printmaking, pottery, patches, and a little mess.</p><span className="event-tag">WORKSHOPS · ALL DAY</span></div>
            </article>
            <article className="event-card card-lavender">
              <div className="event-card-top"><span>02 / LISTEN</span><span><Music2 size={19} /></span></div>
              <div className="event-card-art art-music"><div className="record record-one" /><div className="record record-two" /><div className="record-label">SIDE<br />A</div><span className="music-star">✳</span></div>
              <div className="event-card-bottom"><h3>Turn it way up</h3><p>Local legends, future favorites, zero skips.</p><span className="event-tag">LIVE MUSIC · MAIN STAGE</span></div>
            </article>
            <article className="event-card card-mint">
              <div className="event-card-top"><span>03 / TASTE</span><span>✳</span></div>
              <div className="event-card-art art-food"><span className="food-circle">GOOD<br />STUFF</span><div className="food-squiggle">〰</div><span className="food-note">made<br />with love</span></div>
              <div className="event-card-bottom"><h3>Follow your nose</h3><p>Food trucks, tiny treats, big opinions.</p><span className="event-tag">FOOD · THE QUAD</span></div>
            </article>
          </div>
          <a className="all-events-link" href="#schedule">See everything happening <ArrowRight size={16} /></a>
        </section>

        <section className="schedule section-pad" id="schedule">
          <div className="schedule-stamp">THREE<br />DAYS<br /><span>∞</span><br />MEMORIES</div>
          <div className="section-index">03 <span>— SAVE THE DATE</span></div>
          <div className="section-heading schedule-heading">
            <div><p className="eyebrow">YOUR WEEKEND, SORTED</p><h2>The good stuff,<br /><span>on the clock.</span></h2></div>
            <div className="schedule-date"><CalendarDays size={17} /><span>FRIDAY, OCT 17</span></div>
          </div>
          <div className="schedule-list">
            {events.map((event, index) => (
              <article className="schedule-row" key={event.title}>
                <span className="schedule-number">0{index + 1}</span>
                <span className={`schedule-color ${event.color}`} />
                <span className="schedule-time"><Clock3 size={15} />{event.time}</span>
                <h3>{event.title}</h3>
                <span className="schedule-type">{event.type}</span>
                <ArrowUpRight className="schedule-arrow" size={18} />
              </article>
            ))}
          </div>
          <div className="schedule-footer"><span>THINGS CHANGE. CHECK BACK FOR THE LATEST.</span><a className="text-link" href="#register">Save your spot <ArrowRight size={15} /></a></div>
        </section>

        <section className="gallery section-pad" id="gallery">
          <div className="section-index">04 <span>— LITTLE FLASHBACK</span></div>
          <div className="section-heading gallery-heading">
            <div><p className="eyebrow">LAST YEAR WAS A FEELING</p><h2>Proof we <span>were here.</span></h2></div>
            <p>Good days, blurry nights, and the best kind of camera roll.</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <figure className={`gallery-image ${image.className}`} key={image.alt}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <figcaption>AFTERGLOW ’24 <span>0{index + 1}</span></figcaption>
              </figure>
            ))}
            <div className="gallery-note">SAME PLACE.<br /><span>NEW STORIES.</span><ArrowDownRight size={24} /></div>
          </div>
        </section>

        <section className="register section-pad" id="register">
          <div className="register-decoration" aria-hidden="true">✳</div>
          <div className="register-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> OCT 17—19 · BENGALURU</p>
            <h2>Be there<br />when it <span>happens.</span></h2>
            <p>It’s free to get in. It’s priceless to be there.</p>
            <div className="pass-note"><Ticket size={17} /><span>YOUR PASS = 3 DAYS OF GOOD TIMES</span></div>
          </div>
          <form className="register-form" onSubmit={handleRegister}>
            {submitted ? (
              <div className="success-message" role="status"><span className="success-icon"><Check size={23} /></span><h3>You’re on the list.</h3><p>Your first updates will be about {submittedInterest}. Keep an eye on your inbox for the good stuff.</p></div>
            ) : (
              <>
                <span className="form-step">01 — GET ON THE LIST</span>
                <h3>Save your spot.</h3>
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" placeholder="How should we call you?" required />
                <label htmlFor="email">Email address</label>
                <input id="email" name="email" type="email" placeholder="you@somewhere.com" required />
                <label className="select-label" htmlFor="interest">What are you most excited for?</label>
                <div className="select-wrap"><select id="interest" name="interest" defaultValue="live-music"><option value="live-music">Live music</option><option value="workshops">Workshops & making</option><option value="food">Food & good company</option><option value="everything">Honestly, everything</option></select><ChevronDown size={16} /></div>
                <button className="button button-lime submit-button" type="submit">Count me in <ArrowUpRight size={17} /></button>
                <p className="form-privacy">No spam. Just the good stuff, occasionally.</p>
              </>
            )}
          </form>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-index">05 <span>— COME FIND US</span></div>
          <div className="contact-row">
            <div><p className="eyebrow">RIGHT WHERE YOU LEFT US</p><h2>Meet us<br /><span>on the quad.</span></h2></div>
            <div className="contact-details">
              <p><MapPin size={17} /> RNS Institute of Technology<br /><span>Rajarajeshwari Nagar, Bengaluru, Karnataka</span></p>
              <p><CalendarDays size={17} /> October 17—19, 2025<br /><span>Doors open at 10 AM daily</span></p>
              <a className="button button-outline" href="https://www.google.com/maps/dir/?api=1&destination=RNS+Institute+of+Technology%2C+Rajarajeshwari+Nagar%2C+Bengaluru%2C+Karnataka" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="map-card">
            <div className="map-grid" />
            <div className="map-road road-a" /><div className="map-road road-b" /><div className="map-road road-c" />
            <div className="map-building building-a">LIBRARY</div><div className="map-building building-b">STUDENT<br />UNION</div><div className="map-building building-c">ARTS<br />HALL</div>
            <div className="map-pin"><MapPin size={20} fill="currentColor" /><span>YOU’RE HERE</span></div>
            <div className="map-label">RNS INSTITUTE OF TECHNOLOGY<br /><span>RAJARAJESHWARI NAGAR, BENGALURU</span></div>
          </div>
        </section>
      </main>

        {guideOpen && (
          <div className="guide-backdrop">
            <section className="guide-dialog" role="dialog" aria-modal="true" aria-labelledby="guide-title">
              <p className="eyebrow"><span className="eyebrow-line" /> YOUR WEEKEND, IN A NUTSHELL</p>
              <h2 id="guide-title">The little<br /><span>field guide.</span></h2>
              <p className="guide-intro">Three days. One campus. A hundred good reasons to stay a little longer.</p>
              <div className="guide-details">
                <div><CalendarDays size={16} /><span>OCTOBER 17—19, 2025</span></div>
                <div><Clock3 size={16} /><span>GATES OPEN AT 10 AM</span></div>
                <div><MapPin size={16} /><span>RNS INSTITUTE OF TECHNOLOGY</span></div>
              </div>
            </section>
          </div>
        )}

      <footer className="site-footer">
        <div className="footer-top"><a className="wordmark" href="#home">afterglow<span className="wordmark-star">✳</span></a><p>Made with too much coffee<br />and a lot of campus love.</p><a className="social-link" href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={18} /></a></div>
        <div className="footer-bottom"><span>© 2025 AFTERGLOW FEST · BENGALURU</span><a href="#home">BACK TO THE TOP ↑</a><span>MADE FOR THE MOMENT ✳</span></div>
      </footer>
    </>
  );
}

export default App;

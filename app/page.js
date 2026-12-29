import Script from 'next/script';

/* eslint-disable @next/next/no-img-element */
// Static markup. All behaviour (gate, music, date, RSVP) is in public/invitation.js.
export default function Invitation() {
  return (
    <>
      <main>
        <audio id="music" loop preload="none"></audio>

        <section className="scene hero" id="hero">
          <div className="court" aria-hidden="true">
            <div className="lamps"></div>
            <img className="couple" src="/img/couple.webp" alt="" />
          </div>
          <div className="leaf left" aria-hidden="true"></div>
          <div className="leaf right" aria-hidden="true"></div>
          <div className="flames" aria-hidden="true"><i></i><i></i></div>
          <div className="petals" id="petals" aria-hidden="true"></div>
          <div className="hero-copy">
            <img className="mono" src="/img/monogram.webp" alt="H &amp; S" />
            <p className="eyebrow">Wedding invitation</p>
            <p className="cover-names">Hareesh <i>&amp;</i> Surayya</p>
            <button type="button" className="btn" id="open">Open invitation</button>
            <h1 hidden>Hareesh<span>&amp;</span>Surayya</h1>
            <small className="cue" hidden>Scroll to celebrate with us</small>
          </div>
        </section>

        <section className="scene date-scene" id="date">
          <div className="panel date-panel reveal">
            <small className="eyebrow">Save the date</small>
            <div className="stage" id="stage">
              <span className="date-value" aria-live="polite" id="dateValue"></span>
              <span className="door left" aria-hidden="true"></span>
              <span className="door right" aria-hidden="true"></span>
              <button type="button" className="seal" id="seal" aria-label="Reveal the wedding date"><b>H&amp;S</b><small>Tap to reveal</small></button>
            </div>
            <div className="after" id="after" hidden>
              <p className="date-city">Sunday, 5 PM to 8 PM</p>
              <div className="count" aria-label="Wedding countdown">
                <div><strong data-u="d">00</strong><span>days</span></div>
                <div><strong data-u="h">00</strong><span>hours</span></div>
                <div><strong data-u="m">00</strong><span>minutes</span></div>
                <div><strong data-u="s">00</strong><span>seconds</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="scene card-scene">
          <article className="card reveal">
            <span className="crest" aria-hidden="true">H&amp;S</span>
            <p className="eyebrow">A promise of a lifetime</p>
            <p className="headline">A love story,<br />written for forever</p>
            <blockquote>With the blessings of our families, we cordially invite you to join the reception of our wedding. Your presence and prayers will make our day truly special.</blockquote>
            <h2>Hareesh <i>&amp;</i> Surayya</h2>
            <img className="card-couple" src="/img/couple.webp" alt="Illustration of Hareesh and Surayya holding hands" loading="lazy" />
            <div className="meta"><strong id="cardDate">Date revealed above</strong><span>St. Joseph Hall, Amala Nagar</span></div>
          </article>
        </section>

        <section className="scene venue">
          <div className="panel venue-copy reveal">
            <small className="eyebrow">The destination</small>
            <h2>St. Joseph Hall</h2>
            <p>Amala Nagar, Thrissur</p>
            <div className="map">
              <iframe src="https://www.google.com/maps?q=10.5646983,76.1645976&z=16&output=embed" title="Map showing St. Joseph Hall, Amala Nagar" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
              <span className="pin" aria-hidden="true"></span>
            </div>
            <a className="btn" href="https://maps.app.goo.gl/tNB2L1dm9a1aSY1H6" target="_blank" rel="noreferrer">Open directions</a>
          </div>
        </section>

        <section className="scene rsvp" id="rsvp">
          <div className="stars" aria-hidden="true"></div>
          <div className="panel form-shell reveal">
            <p className="eyebrow">RSVP</p>
            <h2>We Request Your Presence</h2>
            <p className="intro">Kindly confirm your attendance so the families can prepare every detail with care.</p>
            <div className="steps" id="steps" aria-hidden="true"></div>
            <form id="form" noValidate></form>
          </div>
        </section>

        <section className="scene share">
          <div className="stars" aria-hidden="true"></div>
          <div className="share-box reveal">
            <small className="eyebrow">Share the moment</small>
            <h2>#HareeshSurayya</h2>
            <p>Share your favourite moments from the celebration and tag the couple.</p>
          </div>
          <a className="btn" href="https://www.instagram.com/create/story/" target="_blank" rel="noreferrer">Post a story</a>
        </section>

        <section className="scene closing">
          <div className="stars" aria-hidden="true"></div>
          <div className="closing-copy reveal">
            <p>We cannot wait to celebrate this special day with you. Thank you for being part of our story and for blessing us as we begin our forever.</p>
            <h2>Hareesh <i>&amp;</i> Surayya</h2>
            <p className="love">With love, gratitude, and blessings.</p>
          </div>
        </section>

        <button type="button" className="audio" id="audio" aria-pressed="true" hidden>Music on</button>
      </main>
      <Script src="/invitation.js" strategy="afterInteractive" />
    </>
  );
}

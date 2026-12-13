import React, { useEffect, useRef, useState } from "react";
import "./style.css";

const wedding = {
  bride: "Ankita",
  groom: "Kaushik",
  date: "07",
  month: "FEBRUARY",
  year: "2027",
  groomFull: "Chi. Kaushik Sharma",
  brideFull: "Kum. Ankita Verma",
  groomParents: "Son of Shri Ramesh Chandra Sharma & Smt. Sunita Sharma",
  brideParents: "Daughter of Shri Rajesh Kumar Verma & Smt. Meera Verma",
  groomGrandparents:
    "Grandson of Late Shri Pandit Brij Mohan Sharma & Late Smt. Kamla Devi Sharma",
  brideGrandparents:
    "Granddaughter of Late Shri Hari Prasad Verma & Late Smt. Shanti Devi Verma",
  city: "Jaipur, Rajasthan",
  note: "We can’t wait to celebrate this special day with you. Thank you for being part of our journey."
};

const photos = {
  cover: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=90",
  groom: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLeJeQLn9e3SnIWhrmlLjyct9Zl5IS5Rv5uTFcmWb5hQ&s=10",
  bride: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFlW-fhs5oxcMpPf8SrlN_P79xV5gllJPyDCHGGoe_Tw&s=10",
  story1: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85",
  story2: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85",
  story3: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL18xISskdkYkz7wZVJ7cqWVRMoEjIbmORa6L920U95Q&s=10",
  story4: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=900&q=85",
  story5: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85",
  story6: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=85"
};

const events = [
  {
    name: "Ring Ceremony",
    place: "Sharma Residence, Jaipur",
    date: "Thursday, 5 February 2027",
    time: "7:00 PM",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9G6fH_Cnod415hG3EUSJJ7x6DcdVNZPzHfISpNlxsrA&s=10",
    icon: "💍"
  },
  {
    name: "Mehendi",
    place: "Sharma Residence, Jaipur",
    date: "Friday, 6 February 2027",
    time: "11:00 AM",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCjWhNA8mME9k-YE1SNN6YWGoMZxl4NgVNnt7Pb5h_KA&s=10",
    icon: "🌿"
  },
  {
    name: "Haldi",
    place: "Sharma Residence, Jaipur",
    date: "Friday, 6 February 2027",
    time: "4:00 PM",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL18xISskdkYkz7wZVJ7cqWVRMoEjIbmORa6L920U95Q&s=10",
    icon: "🌼"
  },
  {
    name: "Sangeet",
    place: "The Grand Palace, Jaipur",
    date: "Friday, 6 February 2027",
    time: "7:30 PM",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFCE0u-Gu_ZXnX1ned4pgHPtZZvWQrZ1yw5GGZ18K8jw&s=10",
    icon: "🎶"
  },
  {
    name: "Vivaah",
    place: "The Grand Palace, Jaipur",
    date: "Saturday, 7 February 2027",
    time: "8:00 PM",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQer7Lj6IwRWIpMLC_-Uv5Qa9yJ8J-x7-GzHAUo3_jHng&s=10",
    icon: "🪷"
  },
  {
    name: "Reception",
    place: "Royal Banquet Hall, Jaipur",
    date: "Sunday, 8 February 2027",
    time: "8:00 PM",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
    icon: "🥂"
  }
];

const story = [
  {
    tag: "#howitstarted",
    image: photos.story1,
    text: "Every beautiful story has a beginning."
  },
  {
    tag: "#adventures",
    image: photos.story2,
    text: "Some stories begin with grand gestures. Ours started with a simple conversation."
  },
  {
    tag: "#thelittlethings",
    image: photos.story3,
    text: "The little moments became our favourite memories."
  },
  {
    tag: "#everyday",
    image: photos.story4,
    text: "Friendship grew into something more, and we realized life's best moments were the ones we shared together."
  },
  {
    tag: "#foreverbegins",
    image: photos.story5,
    text: "Every day brought us closer to forever."
  },
  {
    tag: "#usforever",
    image: photos.story6,
    text: "And now, a beautiful new chapter begins."
  }
];

const family = [
  "Shri Suresh Sharma & Family (Chacha-Chachi)",
  "Shri Manoj Sharma & Family (Tau-Tai)",
  "Smt. Asha Gupta & Family (Bua)",
  "Shri Rajendra Mehta & Family (Mama-Mami)"
];

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="section-title reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <div className="title-ornament">
        <span />
        ✧ ❀ ✧
        <span />
      </div>
    </div>
  );
}

function App() {
  const [opened, setOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const audioRef = useRef(null);

  useEffect(() => {
    const weddingTime = new Date("2027-02-07T00:00:00+05:30").getTime();

    const updateCountdown = () => {
      const distance = Math.max(0, weddingTime - Date.now());

      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60)
      });
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!opened) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, [opened]);

  const openInvitation = async () => {
    if (isOpening || opened) return;

    setIsOpening(true);
    document.body.classList.add("invitation-open");

    if (audioRef.current) {
      try {
        audioRef.current.volume = 0.45;
        await audioRef.current.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    }

    window.setTimeout(() => {
      setOpened(true);
      document.getElementById("home")?.scrollIntoView({
        behavior: "smooth"
      });
    }, 1550);
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      try {
        await audio.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    }
  };

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const revealDate = () => setDateRevealed(true);

  return (
    <>
      <audio ref={audioRef} src="/music.mp3" loop preload="auto" />

      {!opened && (
        <div className="royal-opening">
          <div className="palace-background" />

          <div className="palace-top-decoration">
            <span>✧</span>
            <span>❀</span>
            <span>✧</span>
          </div>

          <div className="palace-arch">
            <div className="arch-inner">
              <div className="gate-content">
                <p className="sanskrit">॥ श्री गणेशाय नमः ॥</p>
                <div className="gold-divider">✧ ❀ ✧</div>
                <p className="gate-small">A ROYAL CELEBRATION OF LOVE</p>

                <h1>
                  {wedding.bride}
                  <span>&</span>
                  {wedding.groom}
                </h1>

                <p className="gate-date">
                  {wedding.date} {wedding.month} {wedding.year}
                </p>

                <div className="gold-divider">❧ ✦ ❧</div>

                <p className="gate-invite">
                  YOU ARE CORDIALLY INVITED
                  <br />
                  TO WITNESS OUR BEAUTIFUL BEGINNING
                </p>

                <button
                  className="open-royal-button"
                  onClick={openInvitation}
                  disabled={isOpening}
                  aria-label="Tap to open wedding invitation"
                >
                  <span>✧</span>
                  {isOpening ? "OPENING..." : "TAP TO OPEN"}
                  <span>✧</span>
                </button>

                <p className="gate-bottom">WITH LOVE & BLESSINGS</p>
              </div>
            </div>

            <div className="gate-panel gate-left">
              <div className="gate-pattern">
                <div className="gate-medallion">❀</div>
                <div className="gate-lines" />
                <div className="gate-medallion bottom">✧</div>
              </div>
              <div className="gate-handle">✦</div>
            </div>

            <div className="gate-panel gate-right">
              <div className="gate-pattern">
                <div className="gate-medallion">❀</div>
                <div className="gate-lines" />
                <div className="gate-medallion bottom">✧</div>
              </div>
              <div className="gate-handle">✦</div>
            </div>
          </div>

          <div className="opening-bottom-text">
            <span>✧</span> A ROYAL WEDDING INVITATION <span>✧</span>
          </div>

          <div className="opening-petals">
            {Array.from({ length: 22 }).map((_, index) => (
              <span
                key={index}
                style={{
                  left: `${(index * 37) % 100}%`,
                  animationDelay: `${(index % 8) * 0.7}s`,
                  animationDuration: `${7 + (index % 5)}s`
                }}
              >
                {index % 2 === 0 ? "✿" : "❀"}
              </span>
            ))}
          </div>
        </div>
      )}

      <main className={`site ${opened ? "site-visible" : ""}`}>
        <nav className="floating-nav">
          <div className="nav-brand">
            A <span>&</span> K
          </div>

          <div className="nav-links">
            <button onClick={() => scrollTo("home")}>HOME</button>
            <button onClick={() => scrollTo("couple")}>COUPLE</button>
            <button onClick={() => scrollTo("story")}>STORY</button>
            <button onClick={() => scrollTo("events")}>EVENTS</button>
          </div>

          <button
            className={`music-button ${musicOn ? "music-playing" : ""}`}
            onClick={toggleMusic}
            aria-label="Toggle background music"
          >
            {musicOn ? "♫ MUSIC ON" : "♫ MUSIC"}
          </button>
        </nav>

        <section className="hero-section" id="home">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <div className="hero-particles">
            {Array.from({ length: 18 }).map((_, index) => (
              <span key={index} style={{ "--particle-index": index }}>
                ✧
              </span>
            ))}
          </div>

          <div className="hero-content reveal">
            <p className="hero-kicker">॥ श्री गणेशाय नमः ॥</p>
            <div className="hero-ornament">❧ ✧ ❧</div>
            <p className="hero-small">THE WEDDING CELEBRATION OF</p>

            <h1>
              {wedding.bride}
              <span>&</span>
              {wedding.groom}
            </h1>

            <p className="hero-description">
              Together with our families, we invite you to celebrate the beginning
              of our forever.
            </p>

            <div className="hero-date">
              <span>{wedding.date}</span>
              <div>
                <strong>{wedding.month}</strong>
                <small>{wedding.year}</small>
              </div>
            </div>

            <p className="hero-location">{wedding.city}</p>

            <div className="countdown-wrap">
              <p>COUNTING DOWN TO FOREVER</p>
              <div className="countdown">
                <div>
                  <strong>{countdown.days}</strong>
                  <span>DAYS</span>
                </div>
                <div>
                  <strong>{String(countdown.hours).padStart(2, "0")}</strong>
                  <span>HOURS</span>
                </div>
                <div>
                  <strong>{String(countdown.minutes).padStart(2, "0")}</strong>
                  <span>MINUTES</span>
                </div>
                <div>
                  <strong>{String(countdown.seconds).padStart(2, "0")}</strong>
                  <span>SECONDS</span>
                </div>
              </div>
            </div>

            <button
              className="hero-scroll-button"
              onClick={() => scrollTo("couple")}
            >
              DISCOVER OUR STORY ↓
            </button>
          </div>

          <div className="hero-bottom">TOGETHER WITH OUR FAMILIES</div>
          <div className="hero-corner left">❧</div>
          <div className="hero-corner right">❧</div>
        </section>

        <section className="couple-section section-pad" id="couple">
          <SectionTitle eyebrow="TWO HEARTS · TWO FAMILIES" title="The Royal Couple" />

          <div className="couple-grid">
            <div className="person-card reveal">
              <div className="person-photo">
                <img
                  src={photos.groom}
                  alt="Groom"
                  loading="eager"
                  onError={event => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = photos.cover;
                  }}
                />
                <span className="photo-number">01</span>
                <div className="photo-frame">✧</div>
              </div>

              <p className="person-label">THE GROOM</p>
              <h2>{wedding.groomFull}</h2>
              <p>{wedding.groomParents}</p>
              <p className="grandparents">{wedding.groomGrandparents}</p>
            </div>

            <div className="couple-symbol reveal">♡</div>

            <div className="person-card reveal">
              <div className="person-photo">
                <img
                  src={photos.bride}
                  alt="Bride"
                  loading="eager"
                  onError={event => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = photos.cover;
                  }}
                />
                <span className="photo-number">02</span>
                <div className="photo-frame">✧</div>
              </div>

              <p className="person-label">THE BRIDE</p>
              <h2>{wedding.brideFull}</h2>
              <p>{wedding.brideParents}</p>
              <p className="grandparents">{wedding.brideGrandparents}</p>
            </div>
          </div>

          <div className="couple-bottom-ornament">❧ ❦ ❧</div>
        </section>

        <section className="date-section" id="date">
          <div className="date-bg" />

          <div className="date-content reveal">
            <p className="eyebrow light">A MOMENT TO CHERISH FOREVER</p>
            <h2>Save the Date</h2>
            <div className="date-ornament">✧ ❀ ✧</div>

            {!dateRevealed ? (
              <div className="scroll-date-wrap">
                <div className="scroll-top" />
                <div className="scroll-paper">
                  <p>THE AUSPICIOUS DAY</p>
                  <span>Our Forever Begins</span>
                  <button className="reveal-date-button" onClick={revealDate}>
                    OPEN THE ROYAL SCROLL ✧
                  </button>
                </div>
                <div className="scroll-bottom" />
              </div>
            ) : (
              <div className="revealed-date">
                <div className="revealed-ornament">❧</div>
                <div className="date-number">{wedding.date}</div>
                <div className="date-month">
                  <strong>{wedding.month}</strong>
                  <small>{wedding.year}</small>
                </div>
                <div className="revealed-ornament">❧</div>
              </div>
            )}

            <p className="date-caption">{wedding.city}</p>
          </div>
        </section>

        <section className="story-section section-pad" id="story">
          <SectionTitle
            eyebrow="A JOURNEY WRITTEN IN THE STARS"
            title="Our Beautiful Story"
          />

          <p className="section-intro">
            A thousand memories, a million smiles, and one beautiful story.
          </p>

          <div className="story-grid">
            {story.map((item, index) => (
              <div
                className={`story-card story-${index + 1} reveal`}
                key={item.tag}
              >
                <div className="story-image">
                  <img
                    src={item.image}
                    alt={item.tag}
                    loading="lazy"
                    onError={event => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = photos.cover;
                    }}
                  />
                  <span className="story-index">0{index + 1}</span>
                </div>
                <h3>{item.tag}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <p className="swipe-note">
            A STORY WRITTEN IN LITTLE MOMENTS · ✧
          </p>
        </section>

        <section className="events-section section-pad" id="events">
          <SectionTitle
            eyebrow="CELEBRATE EVERY MOMENT WITH US"
            title="The Royal Ceremonies"
          />

          <p className="section-intro">
            Your presence will make every moment more special.
          </p>

          <div className="rope-scroll">
            <div className="rope-track">
              <div className="golden-rope">
                <span className="rope-decoration">✧</span>
              </div>

              {events.map((event, index) => (
                <article
                  className="rope-event reveal"
                  key={event.name}
                  style={{ "--event-index": index }}
                >
                  <div className="rope-connector">
                    <span className="rope-knot">✧</span>
                  </div>

                  <div className="rope-card">
                    <div className="rope-card-top">
                      <span className="rope-event-number">0{index + 1}</span>
                      <span className="rope-event-icon">{event.icon}</span>
                    </div>

                    <div className="rope-event-image">
                      <img
                        src={event.image}
                        alt={event.name}
                        loading="lazy"
                        onError={imageEvent => {
                          imageEvent.currentTarget.onerror = null;
                          imageEvent.currentTarget.src = photos.cover;
                        }}
                      />
                    </div>

                    <div className="rope-event-info">
                      <p className="rope-label">THE CELEBRATION</p>
                      <h3>{event.name}</h3>
                      <div className="rope-divider">✧ ❀ ✧</div>

                      <p className="rope-detail">
                        <span>▦</span>
                        {event.date}
                      </p>
                      <p className="rope-detail">
                        <span>◷</span>
                        {event.time}
                      </p>
                      <p className="rope-detail">
                        <span>⌖</span>
                        {event.place}
                      </p>

                      <a
                        className="rope-map-link"
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          event.place
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        VIEW LOCATION <span>↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <p className="rope-scroll-hint">
            <span>←</span> SCROLL TO EXPLORE ALL CELEBRATIONS <span>→</span>
          </p>
        </section>

        <section className="compliments-section" id="compliments">
          <div className="compliments-inner reveal">
            <p className="eyebrow light">WITH LOVE AND BLESSINGS</p>
            <h2>With Best Compliments From</h2>
            <div className="compliment-divider">✧ ❀ ✧</div>

            <div className="family-list">
              {family.map((person, index) => (
                <p key={index}>{person}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="note-section section-pad">
          <SectionTitle
            eyebrow="A FEW WORDS FROM OUR HEARTS"
            title="A Note From Us"
          />

          <div className="note-card reveal">
            <span className="quote-mark">“</span>
            <p>{wedding.note}</p>
            <div className="note-signature">
              {wedding.bride} & {wedding.groom}
            </div>
            <span className="note-flower">❀</span>
          </div>
        </section>

        <footer className="footer-section">
          <div
            className="footer-photo"
            style={{ backgroundImage: `url(${photos.cover})` }}
          />
          <div className="footer-overlay" />

          <div className="footer-content reveal">
            <p className="eyebrow light">
              WE WOULD BE HONOURED BY YOUR PRESENCE
            </p>
            <div className="footer-ornament">❧ ✧ ❧</div>

            <h2>
              Your Presence
              <br />
              Means the World to Us
            </h2>

            <p className="footer-names">
              {wedding.bride} & {wedding.groom}
            </p>
            <p className="footer-date">
              {wedding.date} {wedding.month} {wedding.year}
            </p>

            <button className="back-top" onClick={() => scrollTo("home")}>
              BACK TO TOP ↑
            </button>
          </div>

          <div className="footer-bottom">
            MADE WITH LOVE · A ROYAL WEDDING INVITATION
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
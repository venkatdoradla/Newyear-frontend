
import { useEffect, useState } from "react";
import "./App.css";
import { getWish } from "./services/wishService";

function App() {
  const [showLetter, setShowLetter] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [wishIndex, setWishIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [randomWish, setRandomWish] = useState("");
  const [showMemory, setShowMemory] = useState(false);

  // Backend wish data
  const [backendWish, setBackendWish] = useState(null);
  const [backendError, setBackendError] = useState(false);

  const wishes = [
    "May your smile shine brighter every day! ❤️",
    "May 2027 bring you endless happiness! 🌹",
    "May all your beautiful dreams come true! ✨"
  ];

  const jarWishes = [
    "May every morning bring you a new reason to smile! 🌸",
    "May your dreams become beautiful realities! ✨",
    "May happiness follow you everywhere! ❤️",
    "May you always find courage to chase your dreams! 🌹",
    "May 2027 be full of unforgettable memories! 💕",
    "Never forget how amazing you are! 💗"
  ];

  // Connect to Spring Boot backend
  useEffect(() => {
    getWish()
      .then(data => {
        setBackendWish(data);
      })
      .catch(error => {
        console.error("Backend error:", error);
        setBackendError(true);
      });
  }, []);

  // 5-second countdown
  useEffect(() => {
    let seconds = 5;
    setTimeLeft(5);

    const timer = setInterval(() => {
      seconds--;

      if (seconds <= 0) {
        setTimeLeft(0);
        clearInterval(timer);
      } else {
        setTimeLeft(seconds);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Open love letter
  const openLetter = () => {
    setShowLetter(true);

    setTimeout(() => {
      document.getElementById("letter")?.scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  };

  // Open mystery gift
  const openSecret = () => {
    setShowSecret(true);

    setTimeout(() => {
      document.getElementById("ending")?.scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  };

  // Wish jar
  const openWishJar = () => {
    const random = Math.floor(Math.random() * jarWishes.length);
    setRandomWish(jarWishes[random]);
  };

  return (
    <div className="website">

      {/* Floating hearts */}
      <div className="floating-hearts">
        {Array.from({ length: 25 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 8) * 1.2}s`,
              animationDuration: `${7 + (i % 5)}s`
            }}
          >
            {i % 3 === 0 ? "💗" : i % 3 === 1 ? "❤️" : "💕"}
          </span>
        ))}
      </div>

      {/* Opening fireworks */}
      <div className="hero-image">
        <img
          src="/hero-heart-fireworks.webp"
          alt="Heart shaped fireworks"
        />
      </div>

      {/* Welcome section */}
      <section className="welcome">
        <h2>Oye Bhavya garuuu! ❤️</h2>

        <p>
          I have created something special just for you...
        </p>

        <div className="countdown">
          <h2>⏳ Your Surprise Begins In...</h2>

          {timeLeft > 0 ? (
            <div className="timer">
              <div className="timer-box">
                <strong>{timeLeft}</strong>
                <span>Seconds</span>
              </div>
            </div>
          ) : (
            <h3>🎆 Happy New Year nanaaaaa! ❤️</h3>
          )}
        </div>

        <button className="surprise-btn" onClick={openLetter}>
          💌 Open Your Surprise
        </button>

        <p className="made-by">
          A little surprise made with love by Ram.
        </p>
      </section>

      {/* Love letter */}
      {showLetter && (
        <section className="letter" id="letter">
          <div className="envelope">💌</div>

          <h2>A Letter For You</h2>

          <p>Dear Bhavya,</p>

          <p className="typing-message">
            Naa life lo nuvvu chaala special nanaa❤️.
            Nuvvu naa life loki raavadam naa adrushtam.
            Ee year full happy undalani korukuntunna.
            Nee prathi kalani nijam cheskovali.
            Nee santhoshame naa santhosham. ❤️🥹
          </p>

          <p>
            2027 lo naaku pedda korikalu emi levu bangaram... ❤️
            Nee cheyyi pattukuni, nee pakkana undi,
            nee prathi santhoshamlo bhaagam avvalani undhi. 🥹💕
            Enni samvatsaraalu maarina, naa life lo nee place
            maatram eppatiki maaradhu.
            Nuvvu naa life lo oka beautiful feeling. ❤️😘
          </p>

          <h3>Keep smiling, Bhavya! ❤️</h3>

          <button className="secret-btn" onClick={openSecret}>
            🎁 Open Your Mystery Gift
          </button>
        </section>
      )}

      {/* Mystery gift and final surprise */}
      {showSecret && (
        <section className="ending" id="ending">
          <div className="celebration">
            🎆 🎇 ✨ 🎆 🎇
          </div>

          <h2>🎁 A Little Secret</h2>
          <h3>You are special to me! 💖</h3>

          <img
            src="/ending-heart-fireworks.webp"
            alt="Pink heart fireworks"
          />

          {/* Spring Boot backend message */}
          <div className="wish-card">
            <h2>💌 A Special Message For You</h2>

            {backendWish ? (
              <>
                <p>{backendWish.message}</p>
                <h3>{backendWish.from}</h3>
                <p>{backendWish.secret}</p>
              </>
            ) : backendError ? (
              <p>"You are a very special person in my life. "
                            + "I wish you happiness today and always.  ❤️</p>
            ) : (
              <p>Loading your special surprise... ❤️</p>
            )}
          </div>

          

          <h1>Happy New Year, Bhavya! 🎆</h1>
          <h2>With love, Ram ❤️</h2>

          <p className="final-message">
            May your 2027 be as beautiful as your smile! 💗
          </p>
        </section>
      )}

      {/* Memory corner */}
      <section className="memories">
        <h1>📸 A Little Memory Corner</h1>

        <p>
          Some memories are too precious to be shown immediately. ❤️
        </p>

        {!showMemory ? (
          <div className="memory-reveal">
            <div className="memory-icon">🎀</div>

            <h2>A Little Surprise For You, Bhavya!</h2>

            <p>
              There is a beautiful little memory waiting for you...
            </p>

            <button
              className="surprise-btn"
              onClick={() => setShowMemory(true)}
            >
              💗 Reveal Your Memory
            </button>
          </div>
        ) : (
          <div className="memory-card childhood-card">
            <div className="photo-frame">
              <img
                src="/images/bhavya-childhood.jpeg"
                alt="Bhavya childhood picture"
              />
            </div>

            <h3>Little Bhavya 🌸</h3>

            <p>
              A beautiful little smile that grew into
              someone special. ❤️
            </p>

            <p className="photo-caption">
              Forever precious, forever special! 💗
            </p>
          </div>
        )}
      </section>

      {/* Wish jar */}
      <section className="wish-jar">
        <h1>🫙 A Jar Full Of Wishes</h1>

        <p>
          Every click brings a new wish for you, Bhavya!
        </p>

        <div className="jar">💖</div>

        <button onClick={openWishJar}>
          Pick Your Lucky Wish ✨
        </button>

        {randomWish && (
          <div className="revealed-message">
            <h3>Your Special Wish ❤️</h3>
            <p>{randomWish}</p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer>
        Made with endless love ❤️ by Ram
      </footer>

    </div>
  );
}

export default App;

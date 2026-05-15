import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState("");
  const [showZodiac, setShowZodiac] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: true,
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const movies = [
    {
      title: "The Raid",
      image: "/theraid.jpg",
      rating: "★★★★★",
    },
    {
      title: "Sand Castle",
      image: "/sandcastle.jpg",
      rating: "★★★★☆",
    },
    {
      title: "Foxtrot Six",
      image: "/foxtrotsix.jpg",
      rating: "★★★★☆",
    },
    {
      title: "Top Gun",
      image: "/topgun.jpg",
      rating: "★★★★★",
    },
    {
      title: "13 Hours",
      image: "/thirteenhours.jpg",
      rating: "★★★★★",
    },
  ];

  return (
    <div className="app">
      <div className="container">
        {/* HEADER */}
        <div className="top-bar">
          <div className="brand">⚡ GILANG PROFILE</div>
          <div className="clock">{time}</div>
        </div>

        {/* HERO */}
        <div className="hero">
          <p className="welcome">WELCOME TO MY PREMIUM PROFILE</p>
          <h1>MY PROFILE</h1>
        </div>

        {/* PROFILE CARD */}
        <div className="profile-card">
          <div className="profile-left">
            <img src="/profile.jpeg" alt="Profile" className="profile-img" />
          </div>

          <div className="profile-right">
            <h2>PERSONAL INFO</h2>

            <div className="info-grid">
              <div className="info-item">
                <span>👤 Nama</span>
                <strong>Gilang Prasutio</strong>
              </div>

              <div className="info-item">
                <span>💼 Pekerjaan</span>
                <strong>TNI</strong>
              </div>

              <div className="info-item">
                <span>🎓 Status</span>
                <strong>Mahasiswa UTB</strong>
              </div>

              <div className="info-item">
                <span>🎂 Tanggal Lahir</span>
                <strong>02 Maret 2005</strong>
              </div>

              <div className="info-item">
                <span>🆔 NIM</span>
                <strong>23552011153</strong>
              </div>

              <div className="info-item">
                <span>📍 Alamat</span>
                <strong>Bandung</strong>
              </div>
            </div>

            <button
              className="zodiac-btn"
              onClick={() => setShowZodiac(true)}
            >
              CHECK MY ZODIAC
            </button>
          </div>
        </div>

        {/* MOVIES */}
        <div className="movies-section">
          <h2>🎬 FAVORITE MOVIES</h2>

          <div className="movies-grid">
            {movies.map((movie, index) => (
              <div className="movie-card" key={index}>
                <img src={movie.image} alt={movie.title} />
                <h3>{movie.title}</h3>
                <p>{movie.rating}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className="footer">
          ⚡ Created By Gilang | React + Vite ⚡
        </div>
      </div>

      {/* ZODIAC MODAL */}
      {showZodiac && (
        <div className="zodiac-overlay">
          <div className="zodiac-modal">
            <h2>♓ YOUR ZODIAC</h2>
            <p>PISCES</p>
            <button onClick={() => setShowZodiac(false)}>CLOSE</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
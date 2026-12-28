"use client";
import { useEffect, useState } from "react";
import Sky from "./Sky";
import { config } from "./config";

const units = [
  ["Өдөр", 86400],
  ["Цаг", 3600],
  ["Минут", 60],
  ["Секунд", 1],
];

export default function Home() {
  const [left, setLeft] = useState(null);
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(0);
  const [flipped, setFlipped] = useState({});
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    // Туршихад: хаягийн ард ?test=10 гэж бичвэл 10 секундийн дараа 12 цаг болно
    const test = Number(new URLSearchParams(location.search).get("test"));
    const end = test > 0 ? Date.now() + test * 1000 : new Date(config.target).getTime();
    const tick = () => setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!open || typed >= config.letter.length) return;
    const id = setTimeout(() => setTyped(typed + 1), 35);
    return () => clearTimeout(id);
  }, [open, typed]);

  const done = left === 0;
  let rest = left ?? 0;

  return (
    <main>
      <Sky burst={burst} party={done} />
      <div className="lights" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => <i key={i} style={{ "--i": i }} />)}
      </div>

      <header>
        <p className="name">{config.herName},</p>
        <h1>{done ? "Шинэ жилийн мэнд! 🎉" : "Шинэ жил хүртэл"}</h1>
      </header>

      {!done && (
        <div className="timer" role="timer">
          {units.map(([label, size]) => {
            const value = Math.floor(rest / size);
            rest %= size;
            return (
              <div className="ball" key={label}>
                <strong>{left === null ? "--" : String(value).padStart(2, "0")}</strong>
                <span>{label}</span>
              </div>
            );
          })}
        </div>
      )}

      <section>
        {!open ? (
          <button className="envelope" onClick={() => { setOpen(true); setBurst(burst + 1); }}>
            💌 <span>Чамд захиа ирлээ. Дараад нээгээрэй</span>
          </button>
        ) : (
          <div className="letter">
            <p>{config.letter.slice(0, typed)}</p>
            {typed >= config.letter.length && <p className="sign">— {config.myName}</p>}
          </div>
        )}
      </section>

      <section>
        <h2>Чамд хайртай шалтгаанууд</h2>
        <div className="cards">
          {config.reasons.map((r, i) => (
            <button
              key={i}
              className={flipped[i] ? "card on" : "card"}
              aria-pressed={!!flipped[i]}
              onClick={() => setFlipped({ ...flipped, [i]: !flipped[i] })}
            >
              <span className="face front" aria-hidden={!!flipped[i]}>{r.front}</span>
              <span className="face back" aria-hidden={!flipped[i]}>{r.back}</span>
            </button>
          ))}
        </div>
      </section>

      <button className="boom" onClick={() => setBurst(burst + 1)}>Салют буудах 🎆</button>
    </main>
  );
}

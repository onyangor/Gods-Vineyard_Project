// Home page cover: photos fade one after another and ALWAYS fill the whole cover (no empty bars, no blurred sides).
// The welcome text (the children passed in from Home.jsx) is always visible without scrolling:
//   - on phones/tablets it sits in a green band right under the photo
//   - on laptops/desktops it sits in a panel on the left, beside the photo (never over anyone's face)
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { slideSeconds } from "../data/site";

// WHERE EACH PHOTO IS ANCHORED when it has to be trimmed to fill the cover.
// "center top" keeps heads in view and is used unless you list the photo below.
// Key = the file name in src/assets/hero. Value = "center top", "center 40%", "center bottom"...
// (0% = top of the photo, 100% = bottom). Add a line only for photos that look wrong.
const DEFAULT_FOCUS = "center top";
const FOCUS = {
  "02-friends-on-the-sofa.jpg": "center 55%", // faces sit lower in this photo
};

// Every picture in src/assets/hero becomes a slide automatically (see the README.txt in that folder).
const files = import.meta.glob("../assets/hero/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", { eager: true, query: "?url", import: "default" });
const heroSlides = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b)) // file-name order
  .map(([path, image]) => {
    const file = path.split("/").pop(); // e.g. 01-church-family.jpg
    const name = file.replace(/\.[^.]+$/, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
    return {
      image,
      alt: name.charAt(0).toUpperCase() + name.slice(1), // description for screen readers
      focus: FOCUS[file] || DEFAULT_FOCUS,
    };
  });

// One picture. CSS (.hero-img in index.css) makes it fill the cover.
function Slide({ slide, active }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null; // missing file: the green background shows instead
  return (
    <div className={`hero-slide ${active ? "is-active" : ""}`}>
      <img
        className="hero-img"
        src={slide.image}
        alt={active ? slide.alt : ""}
        aria-hidden={!active}
        style={{ "--focus": slide.focus }}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export default function HeroCarousel({ children }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  // Move to the next picture every few seconds (slideSeconds is set in src/data/site.js)
  useEffect(() => {
    if (paused || reduceMotion || count < 2) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), slideSeconds * 1000);
    return () => clearInterval(timer); // restarts whenever you click a control
  }, [paused, reduceMotion, count, index]);

  const go = (n) => setIndex((n + count) % count);

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Church photos">
      <div className="hero-stage">
        {heroSlides.map((s, i) => <Slide key={s.image} slide={s} active={i === index} />)}

        {/* Arrows, dots and pause button */}
        {count > 1 && (
          <div className="hero-controls">
            <button onClick={() => go(index - 1)} aria-label="Previous picture"><ChevronLeft size={20} /></button>
            <div className="dots">
              {heroSlides.map((s, i) => (
                <button key={s.image} className={i === index ? "on" : ""} onClick={() => go(i)} aria-label={`Show picture ${i + 1}`} aria-current={i === index} />
              ))}
            </div>
            <button onClick={() => go(index + 1)} aria-label="Next picture"><ChevronRight size={20} /></button>
            <button onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
        )}
      </div>

      {/* Welcome text from Home.jsx */}
      <div className="hero-caption">
        <div className="container">{children}</div>
      </div>
    </section>
  );
}

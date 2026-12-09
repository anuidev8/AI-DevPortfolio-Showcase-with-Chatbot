"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { buildSlides } from "./slides";
import "./presentation.css";

/**
 * On-screen deck for AI After Hours: Rooftop Podcast Edition.
 * Built from the approved preview at design/aah-presentation/index.html, which is the spec.
 *
 * → / Space / Enter / clicker: next · ← / Backspace: back · Home / End · G: index · F: fullscreen.
 * A click on any picture or video opens it whole, full screen; a click or Esc closes it.
 * M or the sound button turns video sound on or off for the whole deck.
 * The URL hash (#1 … #33) opens a slide directly, so a slide can be shared or reloaded.
 */
export default function RooftopPresentation({ fontClassName = "" }: { fontClassName?: string }) {
  const slides = useMemo(buildSlides, []);
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  // Bumped on every move so the slide cut and the magenta blade replay. 0 = first paint, no cut.
  const [move, setMove] = useState(0);
  const [scale, setScale] = useState(1);
  const [gridOpen, setGridOpen] = useState(false);
  const [hint, setHint] = useState(true);
  // The picture or video opened full screen, or null.
  const [zoom, setZoom] = useState<{ src: string; video: boolean; time: number } | null>(null);
  const curRef = useRef(0);

  // Sound for every video, on or off for the whole deck (button, M, or a click on a film). Starts off.
  const [sound, setSound] = useState(false);
  const soundRef = useRef(false);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;

  // Videos that should be heard now: the one opened full screen, otherwise those on the slide on screen.
  const audible = () =>
    document.querySelectorAll<HTMLVideoElement>(zoomRef.current?.video ? ".aah-deck #zoom video" : ".aah-deck section.on video");

  const showSound = (on: boolean) =>
    document.querySelectorAll(".aah-deck .film").forEach((f) => {
      f.classList.toggle("live", on);
      const label = f.querySelector(".snd");
      if (label) label.textContent = on ? "Sonido activado" : "Sonido: M o clic";
    });

  const toggleSound = useCallback(() => {
    const on = !soundRef.current;
    soundRef.current = on;
    setSound(on);
    showSound(on);
    // A click or key press is a user gesture, so Chrome lets the video play with sound from here.
    audible().forEach((v) => {
      delete v.dataset.blocked;
      v.muted = !on;
      if (v.paused) v.play().catch(() => {});
    });
  }, []);

  const go = useCallback(
    (target: number) => {
      const n = Math.max(0, Math.min(slides.length - 1, target));
      const from = curRef.current;
      if (n === from) return;
      curRef.current = n;
      setDir(n > from ? 1 : -1);
      setPrev(from);
      setCur(n);
      setMove((m) => m + 1);
      history.replaceState(null, "", `#${n + 1}`);
    },
    [slides.length],
  );

  // The slide that is cut away stays visible under the new one until the cut ends.
  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), 650);
    return () => clearTimeout(t);
  }, [prev, move]);

  // Open the slide named in the hash.
  useEffect(() => {
    const n = (parseInt(location.hash.slice(1), 10) || 1) - 1;
    const start = Math.max(0, Math.min(slides.length - 1, n));
    curRef.current = start;
    setCur(start);
  }, [slides.length]);

  // Only the slide on screen plays its videos. Each arrival starts them from the top; a watchdog keeps
  // them playing, since a re-render can swap in a fresh, paused element. While a video is open full
  // screen, the slide's videos wait. If Chrome refuses sound, the video plays muted instead.
  useEffect(() => {
    const sync = (restart: boolean) =>
      document.querySelectorAll<HTMLElement>(".aah-deck section.slide").forEach((section, i) => {
        section.querySelectorAll("video").forEach((v) => {
          if (i !== cur || zoomRef.current?.video) {
            if (!v.paused) v.pause();
            v.muted = true;
            return;
          }
          if (restart) v.currentTime = 0;
          if (!v.dataset.blocked) v.muted = !soundRef.current;
          if (!v.paused) return;
          v.play().catch((e: Error) => {
            if (e.name !== "NotAllowedError") return;
            v.dataset.blocked = "1";
            v.muted = true;
            v.play().catch(() => {});
          });
        });
      });
    showSound(soundRef.current);
    sync(true);
    const t = setInterval(() => sync(false), 500);
    return () => clearInterval(t);
  }, [cur, move]);

  // Fit the 1920×1080 stage to the window.
  useEffect(() => {
    const fit = () => setScale(Math.min(innerWidth / 1920, innerHeight / 1080));
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setHint(false), 5000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // While a picture is open, any key that would move closes it instead.
      if (zoom) {
        if (e.key === "m" || e.key === "M") return toggleSound();
        if (["Escape", "ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", " ", "Enter", "Backspace", "PageDown", "PageUp"].includes(e.key)) {
          e.preventDefault();
          setZoom(null);
        }
        return;
      }
      if (e.key === "g" || e.key === "G") return setGridOpen((o) => !o);
      if (e.key === "Escape") return setGridOpen(false);
      if (gridOpen) return;
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        go(curRef.current + 1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        go(curRef.current - 1);
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(slides.length - 1);
      else if (e.key === "m" || e.key === "M") toggleSound();
      else if (e.key === "f" || e.key === "F") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [go, gridOpen, slides.length, toggleSound, zoom]);

  // Right two-thirds of the screen → next, left third → back. Links (the QR codes) open instead,
  // and a click on a speaker's film turns its sound on or off.
  const onStageClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("a")) return;
    if (target.closest(".film")) return toggleSound();
    const media = target.closest<HTMLImageElement | HTMLVideoElement>("section.on.content img, section.on.content video");
    if (media) {
      const video = media instanceof HTMLVideoElement;
      return setZoom({ src: media.currentSrc || media.src, video, time: video ? media.currentTime : 0 });
    }
    go(e.clientX > innerWidth / 3 ? curRef.current + 1 : curRef.current - 1);
  };

  return (
    <div className={`aah-deck ${fontClassName}`} lang="es">
      <div id="viewport" onClick={onStageClick}>
        <div id="stage" aria-live="polite" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
          {slides.map((s, i) => {
            const on = i === cur;
            const cls = ["slide", s.cls, on && "on", i === prev && "leaving", on && move > 0 && "enter", on && move > 0 && dir < 0 && "back"]
              .filter(Boolean)
              .join(" ");
            return (
              <section
                // Remounting the slide on every arrival replays its entrance.
                key={on ? `${i}-${move}` : i}
                className={cls}
                aria-hidden={!on}
                aria-label={`${i + 1} de ${slides.length}: ${s.label}`}
                dangerouslySetInnerHTML={{ __html: s.html }}
              />
            );
          })}
          {move > 0 && <div id="blade" key={move} className={dir < 0 ? "go back" : "go"} data-motion="slide-cut" />}
        </div>
      </div>
      {zoom && (
        <div id="zoom" role="dialog" aria-label="Imagen a pantalla completa" onClick={() => setZoom(null)} data-interaction="zoom-close">
          {zoom.video ? (
            <video
              src={zoom.src}
              muted={!sound}
              loop
              playsInline
              autoPlay
              onLoadedMetadata={(e) => (e.currentTarget.currentTime = zoom.time)}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={zoom.src} alt="" />
          )}
          <span className="close">Esc o clic para cerrar</span>
        </div>
      )}
      {(zoom?.video || (!zoom && slides[cur]?.html.includes("<video"))) && (
        <button
          id="sound"
          className={sound ? "on" : undefined}
          aria-pressed={sound}
          data-interaction="sound-toggle"
          onClick={(e) => {
            e.stopPropagation();
            toggleSound();
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
            {sound ? (
              <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
          {sound ? "Sonido activado" : "Sin sonido"}
          <kbd>M</kbd>
        </button>
      )}
      <div id="progress" style={{ width: `${((cur + 1) / slides.length) * 100}%` }} />
      <div id="hint" style={{ opacity: hint ? 1 : 0 }}>← → para avanzar · G índice · F pantalla completa</div>
      <nav id="grid" className={gridOpen ? "open" : undefined} aria-label="Índice de diapositivas">
        <h2>
          AI After <span>Hours</span> · Índice
        </h2>
        <ol>
          {slides.map((s, i) => (
            <li key={i}>
              <button
                className={i === cur ? "cur" : undefined}
                autoFocus={gridOpen && i === cur}
                onClick={() => {
                  setGridOpen(false);
                  go(i);
                }}
              >
                <small>
                  {String(i + 1).padStart(2, "0")} {s.group ? `· ${s.group}` : ""}
                </small>
                {s.label}
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

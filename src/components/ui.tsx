"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Sun, Menu, ArrowUpRight, Copy } from "lucide-react";
import { personal, localAsset, validLinkedin } from "@/data/personal";
export function Header({ cvAvailable = false }: { cvAvailable?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-15% 0px -60% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, []);
  return (
    <header>
      <Link className="brand" href="/#home" aria-label="MTO home">
        M<span>↗</span>O
      </Link>
      <button
        ref={ref}
        className="mobile-toggle"
        aria-label="Toggle navigation"
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        <Menu />
      </button>
      <nav
        id="navigation"
        className={open ? "open" : ""}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            ref.current?.focus();
          }
        }}
      >
        {["Home", "About", "Skills", "Projects", "Education", "Contact"].map(
          (x) => (
            <a
              key={x}
              aria-current={active === x.toLowerCase() ? "location" : undefined}
              href={`/#${x.toLowerCase()}`}
              onClick={() => setOpen(false)}
            >
              {x}
            </a>
          ),
        )}
        {cvAvailable && <a href="/resume">View CV</a>}
      </nav>
      <button
        aria-label="Toggle colour theme"
        onClick={() => {
          const t =
            document.documentElement.dataset.theme === "light"
              ? "dark"
              : "light";
          document.documentElement.dataset.theme = t;
          try {
            localStorage.setItem("theme", t);
          } catch {}
        }}
      >
        <Sun size={19} />
      </button>
    </header>
  );
}
export function Clock() {
  const [time, setTime] = useState("Africa / Lagos");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()) + " WAT",
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return <span>{time}</span>;
}
export function Portrait() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="portrait">
      {localAsset(personal.photoSrc) && !failed ? (
        <Image
          width={480}
          height={600}
          sizes="(max-width:640px) 90vw, 450px"
          src={personal.photoSrc}
          alt={personal.name}
          onError={() => setFailed(true)}
        />
      ) : (
        <Image
          loading="eager"
          width={240}
          height={300}
          src="/mto-dark.svg"
          alt="Original MTO monogram"
        />
      )}
      <small>PERSON / PROCESS / POSSIBILITY</small>
    </div>
  );
}
export function CopyEmail() {
  const [status, setStatus] = useState("Copy email");
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(personal.email);
          setStatus("Email copied");
        } catch {
          setStatus("Copy unavailable — select the email");
        }
      }}
    >
      <Copy size={16} />
      <span aria-live="polite">{status}</span>
    </button>
  );
}
export function Gallery({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="zoom" onClick={() => dialog.current?.showModal()}>
        Enlarge concept <ArrowUpRight size={16} />
      </button>
      {children}
      <dialog ref={dialog}>
        <button autoFocus onClick={() => dialog.current?.close()}>
          Close preview ×
        </button>
        {children}
      </dialog>
    </>
  );
}
export function Socials() {
  return (
    <div className="social">
      <a href={personal.github}>GitHub ↗</a>
      <a href={`mailto:${personal.email}`}>Email ↗</a>
      {validLinkedin(personal.linkedinUrl) && (
        <a href={personal.linkedinUrl}>LinkedIn ↗</a>
      )}
    </div>
  );
}

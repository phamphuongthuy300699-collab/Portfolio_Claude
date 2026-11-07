"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { author } from "@/content/author";
import Icon from "./Icon";
import Magnetic from "./Magnetic";
import styles from "./Studio.module.css";

const words = ["работают.", "продают.", "запоминаются.", "экономят часы."];

const cards = [
  {
    id: "edcrm",
    src: "/media/projects/edcrm-result.webp",
    label: "CRM для учебного центра",
    w: 1400,
    h: 788,
  },
  {
    id: "english-lab",
    src: "/media/projects/english-lab-result.webp",
    label: "Платформа уроков",
    w: 1400,
    h: 788,
  },
  {
    id: "rehab",
    src: "/media/projects/rehab-summary.webp",
    label: "Размещение гостей",
    w: 1400,
    h: 788,
  },
  {
    id: "gastro",
    src: "/media/projects/gastro.webp",
    label: "Меню ресторана",
    w: 432,
    h: 768,
  },
];

const services = [
  "Сайты-визитки",
  "Лендинги",
  "Корпоративные сайты",
  "CRM-системы",
  "Telegram Mini Apps",
  "Интерактивные меню",
  "Платформы для обучения",
  "Автоматизация процессов",
  "Обучение команд ИИ",
];

export default function StudioHero() {
  const root = useRef<HTMLElement>(null);
  const [word, setWord] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setWord((w) => (w + 1) % words.length),
      2600,
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    let target = { x: 0, y: 0, sx: 0, sy: 0 };
    const current = { x: 0, y: 0 };
    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      el.style.setProperty("--px", current.x.toFixed(4));
      el.style.setProperty("--py", current.y.toFixed(4));
      el.style.setProperty("--sx", `${target.sx}px`);
      el.style.setProperty("--sy", `${target.sy}px`);
      if (
        Math.abs(target.x - current.x) > 0.001 ||
        Math.abs(target.y - current.y) > 0.001
      ) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target = {
        x: ((e.clientX - r.left) / r.width) * 2 - 1,
        y: ((e.clientY - r.top) / r.height) * 2 - 1,
        sx: e.clientX - r.left,
        sy: e.clientY - r.top,
      };
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => {
      target = { ...target, x: 0, y: 0 };
      if (!frame) frame = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={root} className={styles.hero} id="about">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />
      <div className={`wrap ${styles.heroInner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.kicker}`}>
            <span className={styles.dot} aria-hidden="true" />
            Сергей Федоренко · разработчик и преподаватель ИИ
          </p>
          <h1 className={styles.title}>
            <span className={styles.srOnly}>
              Делаю сайты и сервисы, которые работают на ваш бизнес.
            </span>
            <span aria-hidden="true" className={styles.line}>
              <span style={{ animationDelay: "80ms" }}>Делаю сайты</span>
            </span>
            <span aria-hidden="true" className={styles.line}>
              <span style={{ animationDelay: "180ms" }}>
                и сервисы, которые
              </span>
            </span>
            <span aria-hidden="true" className={styles.line}>
              <span style={{ animationDelay: "280ms" }}>
                <em key={word} className={styles.word}>
                  {words[word]}
                </em>
              </span>
            </span>
          </h1>
          <p className={styles.lead}>
            Проектирую и разрабатываю сайты, CRM и веб-приложения под ваш
            процесс — от первой встречи до запуска. А потом объясняю команде,
            как этим пользоваться, — это моя вторая профессия.
          </p>
          <div className={styles.ctaRow}>
            <Magnetic>
              <Link className={styles.cta} href="/contact?type=development">
                Обсудить проект
                <span className={styles.ctaIcon}>
                  <Icon size={20} />
                </span>
              </Link>
            </Magnetic>
            <Link className={styles.ghost} href="#live-menu">
              Попробовать вживую
              <Icon name="down" size={18} />
            </Link>
          </div>
          <div className={styles.author}>
            <Image
              src={author.portrait}
              alt=""
              width={96}
              height={96}
              sizes="48px"
              priority
            />
            <p>
              <strong>Работаете напрямую с автором.</strong>
              <span>Без менеджеров-посредников · Липецк, очно и онлайн</span>
            </p>
          </div>
        </div>
        <div className={styles.stage} aria-label="Проекты в портфолио">
          <div className={styles.stack}>
            {cards.map((c, i) => (
              <Link
                key={c.id}
                href={`/cases/${c.id}`}
                className={`${styles.card} ${styles[`card${i}`]}`}
                style={{ animationDelay: `${420 + i * 120}ms` }}
              >
                <Image
                  src={c.src}
                  alt=""
                  width={c.w}
                  height={c.h}
                  sizes="(max-width: 700px) 70vw, 32vw"
                  priority={i < 2}
                />
                <span className={styles.cardLabel}>
                  {c.label}
                  <Icon size={14} />
                </span>
              </Link>
            ))}
          </div>
          <p className={styles.stageNote}>
            <b>4</b> продукта — каждый можно открыть прямо на сайте
          </p>
        </div>
      </div>
      <div className={styles.marquee}>
        <ul className={styles.track} aria-label="Что я делаю">
          {services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <ul className={styles.track} aria-hidden="true">
          {services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

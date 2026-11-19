"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { author } from "@/content/author";
import Icon from "./Icon";
import Magnetic from "./Magnetic";
import styles from "./Studio.module.css";

const cards = [
  {
    href: "/cases/edcrm",
    src: "/media/projects/edcrm-result.webp",
    label: "CRM для учебного центра",
    w: 1400,
    h: 788,
  },
  {
    href: "/speaking",
    src: author.speaking.image,
    label: "Мастер-класс · 15.09.2026",
    w: 1600,
    h: 1067,
  },
  {
    href: "/cases/rehab",
    src: "/media/projects/rehab-summary.webp",
    label: "Размещение и процедуры",
    w: 1400,
    h: 788,
  },
  {
    href: "/cases/gastro",
    src: "/media/projects/gastro.webp",
    label: "Меню ресторана",
    w: 432,
    h: 768,
  },
];

const method = [
  "Разобраться в задаче",
  "Показать рабочий пример",
  "Дать попробовать",
  "Объяснить, как проверить",
];

const services = [
  "CRM-системы",
  "Веб-сервисы",
  "Сайты под процесс",
  "Telegram Mini Apps",
  "Автоматизация процессов",
  "Мастер-классы по ИИ",
  "Обучение команд",
  "Выступления с демонстрацией",
];

export default function StudioHero() {
  const root = useRef<HTMLElement>(null);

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
            Сергей Федоренко · Липецк · очно и онлайн
          </p>
          <h1 className={styles.title}>
            Разрабатываю сервисы для бизнеса и обучаю команды{" "}
            <em className={styles.word}>применять ИИ.</em>
          </h1>
          <p className={styles.lead}>
            CRM, веб-сервисы и автоматизация рабочих процессов. Практические
            занятия и выступления по ИИ.
          </p>
          <div className={styles.ctaRow}>
            <Magnetic>
              <Link className={styles.cta} href="/cases">
                Посмотреть проекты
                <span className={styles.ctaIcon}>
                  <Icon size={20} />
                </span>
              </Link>
            </Magnetic>
            <Link className={styles.ctaSecondary} href="/training">
              Подобрать обучение
              <Icon size={18} />
            </Link>
            <Link className={styles.ghost} href="/speaking">
              Пригласить на выступление
              <Icon size={18} />
            </Link>
          </div>
          <div className={styles.method}>
            <Image
              src={author.portrait}
              alt=""
              width={96}
              height={96}
              sizes="48px"
            />
            <div>
              <p>Один метод — в разработке и в обучении</p>
              <ol>
                {method.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <div className={styles.stage}>
          <div className={styles.stack}>
            {cards.map((c, i) => (
              <Link
                key={c.href}
                href={c.href}
                className={`${styles.card} ${styles[`card${i}`]}`}
                style={{ animationDelay: `${420 + i * 120}ms` }}
              >
                <Image
                  src={c.src}
                  alt=""
                  width={c.w}
                  height={c.h}
                  sizes="(max-width: 700px) 70vw, 32vw"
                  preload={i === 0}
                  loading={i < 2 ? "eager" : undefined}
                />
                <span className={styles.cardLabel}>
                  {c.label}
                  <Icon size={14} />
                </span>
              </Link>
            ))}
          </div>
          <p className={styles.stageNote}>
            Настоящие интерфейсы проектов и кадр с мастер-класса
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

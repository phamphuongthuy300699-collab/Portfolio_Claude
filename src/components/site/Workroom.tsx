"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import TrackedLink from "@/components/shared/TrackedLink";
import { offers } from "@/content/offers";
import WorkroomScene from "./WorkroomScene";
import Icon from "./Icon";
import MethodTag from "./MethodTag";
import styles from "./Workroom.module.css";
const names = ["Разработка", "Обучение", "Выступления"];
const routeText = [
  "CRM, веб-сервис или Telegram Mini App под ваш процесс. Начинаем с разбора задачи и плана пилота.",
  "Очный мастер-класс в Липецке или занятие онлайн. Практика на согласованных задачах команды.",
  "Доклад с демонстрацией или мастер-класс с практикой — под аудиторию вашего мероприятия.",
];
const details = [
  {
    lead: "Чтобы процесс работал.",
    text: "Связываю заявки, людей и действия в одном инструменте. Результат можно увидеть в интерфейсе и попробовать самому.",
    steps: ["Задача", "Рабочий сценарий", "Продукт"],
  },
  {
    lead: "Чтобы команда умела сама.",
    text: "Разбираем вашу задачу, пробуем инструменты и проверяем результат. Участники забирают понятный способ работы.",
    steps: ["Пример", "Практика", "Проверка"],
  },
  {
    lead: "Чтобы стало понятно и интересно.",
    text: "Показываю ИИ на реальных сценариях. Подбираю тему и формат, которые помогут вашей аудитории перейти к действию.",
    steps: ["Тема", "Демонстрация", "Обсуждение"],
  },
];
export default function Workroom() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const armed = useRef<number | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const previous = useRef(active);
  useEffect(() => {
    if (previous.current === active) return;
    previous.current = active;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const animation = panel.current?.animate(
      [
        { opacity: 0.4, transform: "translateY(6px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 200, easing: "cubic-bezier(0.23,1,0.32,1)" },
    );
    return () => animation?.cancel();
  }, [active]);
  const detail = details[active];
  return (
    <section className={styles.room} aria-label="Рабочая мастерская">
      <div className="wrap">
        <div className={styles.topline}>
          <span>Рабочая мастерская</span>
          <span>От вопроса — к действию</span>
        </div>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <MethodTag step={1} />
            <h2 data-reveal="mask">
              Три направления.
              <br />
              <em className="h-accent">Один подход.</em>
            </h2>
            <div
              className={styles.detail}
              ref={panel}
              aria-live="polite"
              aria-atomic="true"
            >
              <h3>{detail.lead}</h3>
              <p>{detail.text}</p>
              <div className={styles.steps}>
                {detail.steps.map((s, i) => (
                  <span key={s}>
                    {i > 0 && <Icon name="right" size={16} />} {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.objects}>
            <WorkroomScene
              active={active}
              onSelect={(index) => {
                if (index === active && armed.current === index)
                  router.push(offers[index].href);
                else {
                  armed.current = index;
                  setActive(index);
                }
              }}
            />
            <div
              className={styles.tabs}
              role="group"
              aria-label="Направления работы"
            >
              {names.map((name, i) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={active === i}
                  onClick={() => {
                    armed.current = i;
                    setActive(i);
                  }}
                >
                  <span className={styles.indicator} />
                  {name}
                </button>
              ))}
            </div>
            <p className={styles.hint}>
              Выберите предмет на столе, чтобы прочитать подробнее.
            </p>
          </div>
        </div>
        <ul className={styles.routes} aria-label="Перейти к направлению">
          {offers.map((o, i) => (
            <li key={o.id} data-active={i === active || undefined}>
              <TrackedLink
                href={o.href}
                event="service_select"
                topic={o.id}
                placement="home"
              >
                <small>{names[i]}</small>
                <strong>{o.title}</strong>
                <span>{routeText[i]}</span>
                <em>
                  {o.action}
                  <Icon size={18} />
                </em>
              </TrackedLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { CSSProperties } from "react";
import TrackedLink from "@/components/shared/TrackedLink";
import { offers } from "@/content/offers";
import { projectFilms } from "@/content/media";
import StudioHero from "@/components/site/StudioHero";
import Magnetic from "@/components/site/Magnetic";
import PhoneScene from "@/components/site/PhoneScene";
import ProjectViewer from "@/components/site/ProjectViewer";
import ProjectFilm from "@/components/site/ProjectFilm";
import AuthorProof from "@/components/site/AuthorProof";
import PracticeObject from "@/components/site/PracticeObject";
import Icon from "@/components/site/Icon";
import styles from "@/components/site/Growth.module.css";
import studio from "@/components/site/Studio.module.css";
export const metadata = { alternates: { canonical: "/" } };

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const process = [
  [
    "Разбор задачи",
    "Обсуждаем, кто будет пользоваться сайтом или сервисом, как сейчас устроена работа и что будет считаться результатом.",
  ],
  [
    "Структура и прототип",
    "Показываю структуру и ключевые экраны до разработки — решения принимаем на макете, а не переделываем в коде.",
  ],
  [
    "Разработка",
    "Собираю продукт, показываю промежуточные версии и проверяю на реальных сценариях, а не на пустых формах.",
  ],
  [
    "Запуск и передача",
    "Публикую, передаю доступы и объясняю команде, как с этим работать. Обучение — моя вторая профессия.",
  ],
];

export default function Home() {
  return (
    <>
      <StudioHero />

      <section className={`wrap ${studio.services}`} aria-labelledby="svc">
        <div className={studio.head}>
          <span className={studio.index}>01</span>
          <h2 id="svc" data-reveal="mask">
            Чем могу
            <br />
            <em>быть полезен.</em>
          </h2>
        </div>
        <ul className={studio.serviceList}>
          {offers.map((o, i) => (
            <li key={o.id} data-reveal style={delay(i * 90)}>
              <TrackedLink
                href={o.href}
                className={studio.service}
                event="service_select"
                topic={o.id}
                placement="home"
              >
                <span className={studio.serviceNum}>0{i + 1}</span>
                <h3>{o.title}</h3>
                <span className={studio.serviceText}>
                  <small>{o.note}</small>
                  {o.text}
                </span>
                <span className={studio.serviceArrow} aria-hidden="true">
                  <Icon />
                </span>
              </TrackedLink>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.projects} id="work">
        <div className="wrap">
          <div className={studio.head}>
            <span className={studio.index}>02</span>
            <h2 data-reveal="mask">
              Работы, которые
              <br />
              <em>можно открыть.</em>
            </h2>
            <Link href="/cases">
              Все проекты
              <Icon />
            </Link>
          </div>
          <div className={styles.featureProject}>
            <div data-reveal>
              <p className="eyebrow">Образование · управление центром</p>
              <h2>
                Из заявки —<br />
                <em>в учебную группу.</em>
              </h2>
              <p>
                Ученики, родители и работа администратора связаны одним
                сценарием. Посмотрите, как устроен переход от заявки к
                зачислению.
              </p>
              <div className={styles.journey}>
                <span>Заявка</span>
                <Icon name="right" />
                <span>Ученик</span>
                <Icon name="right" />
                <span>Группа</span>
              </div>
              <div className="actions">
                <ProjectViewer
                  id="edcrm"
                  title="CRM для образовательных центров"
                  className="text-link"
                />
                <Link href="/cases/edcrm" className="subtle-link">
                  О проекте
                  <Icon />
                </Link>
              </div>
            </div>
            <div data-reveal="scale" style={delay(120)}>
              <ProjectFilm id="edcrm" placement="home" />
            </div>
          </div>
        </div>
      </section>

      <section className={`wrap ${styles.moreProjects}`}>
        <div className={styles.projectPair}>
          {projectFilms
            .filter((p) => ["rehab", "english-lab"].includes(p.id))
            .map((p, i) => (
              <article key={p.id} data-reveal style={delay(i * 140)}>
                <ProjectFilm id={p.id} placement="home" />
                <p className="eyebrow">
                  {p.id === "rehab"
                    ? "Размещение и расписание"
                    : "Образование и материалы"}
                </p>
                <h2>{p.title}</h2>
                <p>{p.line}</p>
                <div className="actions">
                  <ProjectViewer
                    id={p.id}
                    title={p.line}
                    className="text-link"
                  />
                  <Link href={`/cases/${p.id}`} className="subtle-link">
                    О проекте
                    <Icon />
                  </Link>
                </div>
              </article>
            ))}
        </div>
      </section>

      <section className={styles.restaurant}>
        <div className={`wrap ${styles.restaurantGrid}`}>
          <div className="hero-device">
            <PhoneScene interactive />
          </div>
          <div data-reveal>
            <p className="eyebrow">Гостевой сервис · интерактивное меню</p>
            <h2>
              Продукт, который
              <br />
              <em>можно потрогать.</em>
            </h2>
            <p>
              Листайте разделы, знакомьтесь с блюдами и собирайте свой выбор.
              Внутри телефона — работающее меню.
            </p>
            <div className="actions">
              <ProjectViewer
                id="gastro"
                title="Интерактивное меню для ресторана"
                label="Открыть меню"
                className="button"
              />
              <Link href="/cases/gastro" className="text-link">
                Видео и подробности
                <Icon />
              </Link>
            </div>
            <p className={styles.caption}>
              Нажмите «Управлять меню», чтобы попробовать прямо в телефоне.
            </p>
          </div>
        </div>
      </section>

      <section className={studio.process} aria-labelledby="proc">
        <div className="wrap">
          <div className={studio.head}>
            <span className={studio.index}>03</span>
            <h2 id="proc" data-reveal="mask">
              Как проходит
              <br />
              <em>работа.</em>
            </h2>
            <Link href="/solutions">
              Подробнее для бизнеса
              <Icon />
            </Link>
          </div>
          <ol className={studio.steps}>
            {process.map(([title, text], i) => (
              <li key={title} data-reveal style={delay(i * 140)}>
                <b>Шаг 0{i + 1}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className={studio.processNote} data-reveal>
            <p>
              Разработчик, который умеет объяснять: после запуска команда{" "}
              <em>понимает, как пользоваться</em> тем, что получила.
            </p>
            <Link className="text-link" href="/contact?type=development">
              Обсудить задачу
              <Icon />
            </Link>
          </div>
        </div>
      </section>

      <AuthorProof index="04" />
      <PracticeObject />

      <section className={studio.closing} aria-labelledby="cta">
        <div className={`wrap ${studio.closingGrid}`}>
          <div>
            <p className="eyebrow">Разработка · обучение · выступления</p>
            <h2 id="cta" data-reveal="mask">
              Расскажите о задаче —
              <br />
              <em>предложу решение.</em>
            </h2>
            <p data-reveal style={delay(120)}>
              Опишите процесс, команду или идею сайта. Отвечу лично и предложу
              первый понятный шаг — без обязательств.
            </p>
            <div className={studio.closingLinks} data-reveal style={delay(200)}>
              <Link href="/contact?type=development">Нужен сайт</Link>
              <Link href="/contact?type=development">Нужна CRM</Link>
              <Link href="/contact?type=training">Обучить команду</Link>
              <Link href="/contact?type=speaking">Выступление</Link>
            </div>
          </div>
          <Magnetic strength={0.35}>
            <Link className={studio.orb} href="/contact">
              Обсудить
              <br />
              проект
              <Icon size={28} />
            </Link>
          </Magnetic>
        </div>
      </section>
    </>
  );
}

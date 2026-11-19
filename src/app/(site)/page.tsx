import Link from "next/link";
import type { CSSProperties } from "react";
import StudioHero from "@/components/site/StudioHero";
import Workroom from "@/components/site/Workroom";
import ProjectStage from "@/components/site/ProjectStage";
import LessonLab from "@/components/site/LessonLab";
import SpeakingProof from "@/components/site/SpeakingProof";
import LiveProduct from "@/components/site/LiveProduct";
import Magnetic from "@/components/site/Magnetic";
import Icon from "@/components/site/Icon";
import styles from "@/components/site/Editorial.module.css";
import studio from "@/components/site/Studio.module.css";
export const metadata = { alternates: { canonical: "/" } };

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/*
 * Order follows the brief: who and what (hero) → three directions →
 * products (show an example) → exercise (check the result) → stage proof →
 * hands-on restaurant demo as an industry example → contact by topic.
 */
export default function Home() {
  return (
    <>
      <StudioHero />
      <Workroom />
      <ProjectStage />
      <LessonLab home />
      <SpeakingProof />
      <LiveProduct />
      <section className={studio.closing} aria-labelledby="cta">
        <div className={`wrap ${studio.closingGrid}`}>
          <div>
            <p className="eyebrow">Разработка · обучение · выступления</p>
            <h2 id="cta" data-reveal="mask">
              Расскажите о задаче —
              <br />
              <em>начнём с неё.</em>
            </h2>
            <p data-reveal style={delay(120)}>
              Опишите процесс, команду или мероприятие. Шаблон сообщения
              подстроится под тему, его можно изменить перед отправкой.
            </p>
            <div className={studio.closingLinks} data-reveal style={delay(200)}>
              <Link href="/contact?type=development">Нужен сайт</Link>
              <Link href="/contact?type=automation">Нужна CRM</Link>
              <Link href="/contact?type=training">Обучить команду</Link>
              <Link href="/contact?type=speaking">Выступление</Link>
            </div>
          </div>
          <Magnetic strength={0.35}>
            <Link className={studio.orb} href="/contact">
              Обсудить
              <br />
              задачу
              <Icon size={28} />
            </Link>
          </Magnetic>
        </div>
        <div className="wrap">
          <Link className={`${styles.pocketLink} ${studio.pocket}`} href="/app">
            <small>Хотите сначала попробовать сами?</small>
            <strong>
              Практика и материалы в приложении
              <Icon size={20} />
            </strong>
          </Link>
        </div>
      </section>
    </>
  );
}

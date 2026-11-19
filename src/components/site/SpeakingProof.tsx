import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { author } from "@/content/author";
import styles from "./Editorial.module.css";
export default function SpeakingProof() {
  const s = author.speaking;
  return (
    <section className={styles.proof} aria-labelledby="speaking-proof">
      <div className={`wrap ${styles.proofGrid}`}>
        <div className={styles.proofPhotos} data-reveal="scale">
          <Image
            src={s.image}
            alt="Сергей Федоренко на сцене мастер-класса «Hermes Agent» в Липецке"
            width={1600}
            height={1067}
            sizes="(max-width:700px) 90vw,58vw"
          />
          <figure>
            <Image
              src="/images/author/audience.webp"
              alt="Участники слёта социальных предпринимателей в зале"
              width={1200}
              height={800}
              sizes="(max-width:700px) 42vw,24vw"
            />
            <figcaption>Зал «Казаки России», 15 сентября 2026</figcaption>
          </figure>
        </div>
        <div className={styles.proofCopy}>
          <p className={styles.smallLabel}>
            Выступление · подтверждённый пример
          </p>
          <h2 id="speaking-proof" data-reveal="mask">
            Показываю то,
            <br />
            <em className="h-accent">с чем работаю сам.</em>
          </h2>
          <p>
            {s.format} «{s.title}» на межрегиональном слёте социальных
            предпринимателей.
          </p>
          <dl className={styles.proofFacts}>
            <div>
              <dt>Когда</dt>
              <dd>
                {s.date}, {s.time} · {s.duration}
              </dd>
            </div>
            <div>
              <dt>Где</dt>
              <dd>
                {s.venue}, {s.place}
              </dd>
            </div>
            <div>
              <dt>Для кого</dt>
              <dd>{s.audience}</dd>
            </div>
          </dl>
          <div className={styles.proofActions}>
            <Link className={styles.whiteAction} href="/speaking">
              Пригласить на выступление
              <Icon />
            </Link>
            <Link className={styles.proofLink} href="/training">
              Нужна практика для команды? Обучение
              <Icon size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

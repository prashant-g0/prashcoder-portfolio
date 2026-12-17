"use client";

import { useEffect, useRef } from "react";
import {
  journeyAchievements,
  journeyEducation,
} from "@/data/prash/journey";
import styles from "./work.module.css";

const educationYears = journeyEducation.flatMap((item) =>
  Array.from(
    { length: item.endYear - item.startYear + 1 },
    (_, index) => item.startYear + index,
  ),
);

const timelineYears = Array.from(
  new Set([
    ...educationYears,
    ...journeyAchievements.map((item) => item.year),
  ]),
).sort((a, b) => b - a);

const mobileEntries = [
  ...journeyEducation.map((education) => ({
    key: `education-${education.id}`,
    year: education.endYear,
    type: "education" as const,
    education,
  })),
  ...journeyAchievements.map((achievement) => ({
    key: `achievement-${achievement.id}`,
    year: achievement.year,
    type: "achievement" as const,
    achievement,
  })),
].sort((a, b) => b.year - a.year || (a.type === "education" ? -1 : 1));

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function Grade({ value, unit }: { value: number; unit: "CGPA" | "%" }) {
  return (
    <span className={styles.grade}>
      <strong>{value}</strong>
      <span>{unit === "CGPA" ? "CGPA" : "Score"}</span>
    </span>
  );
}

export default function JourneyTimeline() {
  const desktopAxisRef = useRef<HTMLOListElement>(null);
  const mobileAxisRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const visibleLineEnd = window.scrollY + window.innerHeight * 0.68;

      [desktopAxisRef.current, mobileAxisRef.current].forEach((axis) => {
        if (!axis || axis.getBoundingClientRect().height === 0) return;

        const axisRect = axis.getBoundingClientRect();
        const axisTop = axisRect.top + window.scrollY;
        const lineProgress = clamp(
          (visibleLineEnd - axisTop) / Math.max(1, axisRect.height),
        );
        axis.style.setProperty("--journey-progress", String(lineProgress));

        Array.from(axis.children).forEach((child) => {
          const row = child as HTMLLIElement;
          const rowRect = row.getBoundingClientRect();
          const nodeCenter = rowRect.top + window.scrollY + rowRect.height / 2;
          const nodeProgress = clamp((visibleLineEnd - nodeCenter + 18) / 36);
          row
            .querySelector("time")
            ?.style.setProperty("--node-progress", `${nodeProgress * 100}%`);
        });
      });
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      className={styles.journey}
      id="about"
      aria-labelledby="achievements"
    >
      <div className={styles.journeyHeading}>
        <div>
          <p className="eyebrow">The Journey</p>
          <h2 id="achievements">Education and achievements.</h2>
        </div>
        <p>Learning, teaching, and building over time.</p>
      </div>

      <div className={styles.journeyDesktop}>
        <div className={styles.journeyLabels} aria-hidden="true">
          <span>Education</span>
          <span>Year</span>
          <span>Achievements</span>
        </div>
        <ol className={styles.journeyAxis} ref={desktopAxisRef}>
          {timelineYears.map((year) => {
            const educationForYear = journeyEducation.filter(
              (item) => year >= item.startYear && year <= item.endYear,
            );
            const achievementsForYear = journeyAchievements.filter(
              (item) => item.year === year,
            );

            return (
              <li className={styles.journeyRow} key={year}>
                <div className={styles.educationCell}>
                  {educationForYear.map((item) => (
                    <div className={styles.educationSpan} key={item.id}>
                      <span
                        className={`${styles.educationLine} ${
                          year === item.endYear ? styles.educationLineTop : ""
                        } ${
                          year === item.startYear ? styles.educationLineBottom : ""
                        }`}
                        aria-hidden="true"
                      />
                      {year === item.endYear ? (
                        <article className={styles.educationEntry}>
                          <div>
                            <p className={styles.educationPeriod}>
                              {item.startYear}–{item.endYear}
                            </p>
                            <h3>{item.institution}</h3>
                            <p className={styles.educationDegree}>
                              {item.degree} · {item.field}
                            </p>
                          </div>
                          <Grade {...item.grade} />
                        </article>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className={styles.journeyYear}>
                  <time dateTime={String(year)}>{year}</time>
                </div>

                <div className={styles.achievementCell}>
                  {achievementsForYear.length ? (
                    <ul className={styles.achievementList}>
                      {achievementsForYear.map((achievement) => (
                        <li
                          className={`${styles.achievement} ${
                            achievement.featured ? styles.featuredAchievement : ""
                          }`}
                          key={achievement.id}
                        >
                          <span className={styles.achievementNode} aria-hidden="true" />
                          <div>
                            <p className={styles.achievementPosition}>
                              {achievement.position}
                              {achievement.detail ? ` · ${achievement.detail}` : ""}
                            </p>
                            <h3>{achievement.event}</h3>
                            <p className={styles.achievementDescription}>
                              {achievement.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className={styles.journeyMobile}>
        <ol className={styles.mobileTimeline} ref={mobileAxisRef}>
          {mobileEntries.map((entry) => (
            <li
              className={`${styles.mobileEntry} ${
                entry.type === "achievement" && entry.achievement.featured
                  ? styles.featuredAchievement
                  : ""
              }`}
              key={entry.key}
            >
              <time dateTime={String(entry.year)}>{entry.year}</time>
              {entry.type === "education" ? (
                <article>
                  <p className={styles.mobileType}>
                    Education · {entry.education.startYear}–{entry.education.endYear}
                  </p>
                  <div className={styles.mobileEducationHeading}>
                    <h3>{entry.education.institution}</h3>
                    <Grade {...entry.education.grade} />
                  </div>
                  <p className={styles.educationDegree}>
                    {entry.education.degree} · {entry.education.field}
                  </p>
                </article>
              ) : (
                <article>
                  <p className={styles.mobileType}>
                    Achievement · {entry.achievement.position}
                    {entry.achievement.detail
                      ? ` · ${entry.achievement.detail}`
                      : ""}
                  </p>
                  <h3>{entry.achievement.event}</h3>
                  <p className={styles.achievementDescription}>
                    {entry.achievement.description}
                  </p>
                </article>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

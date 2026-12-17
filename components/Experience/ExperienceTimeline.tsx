"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { workExperiences, type WorkExperience } from "@/data/prash/work";
import Modal from "@/components/UI/Modal";
import Reveal from "@/components/UI/Reveal";
import CodingProfiles from "@/components/Profiles/CodingProfiles";
import Certifications from "@/components/Experience/Certifications";
import JourneyTimeline from "@/components/Experience/JourneyTimeline";
import StackGlobe from "@/components/Experience/StackGlobe";

export default function ExperienceTimeline() {
  const [selected, setSelected] = useState<WorkExperience | null>(null);

  return (
    <section id="experience" className="section-shell experience-section">
      <div className="experience-profile-row">
        <CodingProfiles compact />
      </div>
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Building, teaching, and improving.</h2>
        </div>
      </Reveal>

      <div className="timeline">
        {workExperiences.map((item, index) => (
          <Reveal mode="left" delay={index * 55} key={item.id}>
            <article className="timeline-entry">
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-period">
                {item.startMonth} {item.startYear} -{" "}
                {item.isCurrent
                  ? "Present"
                  : `${item.endMonth} ${item.endYear}`}
              </div>
              <div className="timeline-copy">
                <p className="timeline-org">
                  {item.orgName} / {item.workType}
                </p>
                <h3>{item.role}</h3>
                <p>{item.contributions[0]}</p>
                <button
                  type="button"
                  className="contribution-button"
                  onClick={() => setSelected(item)}
                >
                  View contributions <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Certifications />
      <JourneyTimeline />
      <StackGlobe />

      <Modal
        open={Boolean(selected)}
        title={
          selected
            ? `${selected.role} at ${selected.orgName}`
            : "Experience details"
        }
        onClose={() => setSelected(null)}
      >
        {selected ? (
          <div className="experience-modal-content">
            <p className="eyebrow">
              {selected.orgName} / {selected.workType}
            </p>
            <h2>{selected.role}</h2>
            <p className="experience-duration">
              {selected.startMonth} {selected.startYear} -{" "}
              {selected.isCurrent
                ? "Present"
                : `${selected.endMonth} ${selected.endYear}`}
            </p>
            <h3>Technologies</h3>
            <div className="modal-tech-list">
              {selected.technologiesUsed.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
            <h3>Contributions</h3>
            <ol className="experience-contributions">
              {selected.contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ol>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}

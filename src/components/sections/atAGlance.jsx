"use client";
import React from "react";
import { RiDownloadLine } from "@remixicon/react";
import Reveal from "@/components/motion/Reveal";
import SplitReveal from "@/components/motion/SplitReveal";
import Magnetic from "@/components/motion/Magnetic";
import { JOB_TITLE, REGION } from "@/utlits/data/site";

// L'essentiel en 10 secondes pour un recruteur. Faits uniquement repris du
// parcours (experienceData / educationData) : à tenir à jour avec eux.
const FACTS = [
  { label: "Poste recherché", value: `${JOB_TITLE}, salarié` },
  { label: "Région", value: `${REGION} (basé dans la région lausannoise)` },
  { label: "Actuellement", value: "Software Engineer & Community Manager, Bobst Régie Immobilière SA" },
  { label: "Formation", value: "Bachelor en ingénierie des médias, HEIG-VD (2023 – 2026)" },
  { label: "Apprentissage", value: "CFC de médiamaticien chez Swisscom, maturité professionnelle" },
];

const AtAGlance = () => {
  return (
    <section className="resume-area" aria-labelledby="en-bref">
      <div className="container">
        <Reveal>
          <div className="single-resume at-a-glance">
            <SplitReveal as="h2" by="chars" id="en-bref">
              En bref
            </SplitReveal>
            <dl className="at-a-glance__list">
              {FACTS.map((fact) => (
                <div className="at-a-glance__row" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="hero-btns">
              <Magnetic>
                <a
                  href="/docs/DanielVale_CurriculumVitae.pdf"
                  className="theme-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="cv-telechargement"
                  data-umami-event-source="en-bref"
                >
                  Télécharger mon CV{" "}
                  <i>
                    <RiDownloadLine size={16} />
                  </i>
                </a>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AtAGlance;

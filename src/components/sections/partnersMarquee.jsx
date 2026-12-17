"use client";
import React from "react";
import Image from "next/image";
import { partnersData } from "@/utlits/data/partnersData";
import VelocityMarquee from "@/components/motion/VelocityMarquee";

const PartnersMarquee = () => {
  return (
    <div className="about-content-part-bottom">
      <h2>Ils m'ont fait confiance</h2>
      <div className="company-list">
        <VelocityMarquee speed={45} className="partners-marquee">
          {partnersData.map((partner) => (
            <Image
              key={partner.name}
              src={partner.logo}
              alt={partner.name}
              // Largeur d'affichage déduite du ratio réel du fichier
              width={Math.round((partner.height * partner.ratio[0]) / partner.ratio[1])}
              height={partner.height}
              className="partner-logo"
            />
          ))}
        </VelocityMarquee>
      </div>
    </div>
  );
};

export default PartnersMarquee;

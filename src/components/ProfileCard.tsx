import { FaAws, FaEnvelope, FaUniversity } from "react-icons/fa";
import { SiReact, SiSpringboot } from "react-icons/si";
import { profile } from "../data/profile";
import { DolphinAvatar } from "./PixelDolphin";

export function ProfileCard() {
  return (
    <section className="profile-card" aria-label="프로필">
      <DolphinAvatar size={220} />
      <ul className="profile-card__info">
        <li>
          <FaUniversity aria-hidden="true" />
          <span>{profile.school.replace(" 2학년", "")}</span>
        </li>
        <li>
          <FaEnvelope aria-hidden="true" />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li className="profile-card__stack" aria-label="주요 기술: React, Spring Boot, AWS">
          <SiReact aria-hidden="true" title="React" />
          <SiSpringboot aria-hidden="true" title="Spring Boot" />
          <FaAws aria-hidden="true" title="AWS" />
        </li>
      </ul>
    </section>
  );
}

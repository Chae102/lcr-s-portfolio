import { useState } from "react";
import { FaAws, FaEnvelope, FaUniversity } from "react-icons/fa";
import { SiNotion, SiReact, SiSpringboot } from "react-icons/si";
import { profile } from "../data/profile";
import { DolphinAvatar } from "./PixelDolphin";

export function ProfileCard() {
  // GitHub 프로필 사진을 그대로 쓰고, 불러오지 못하면 픽셀 돌고래로 대신한다
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section className="profile-card" aria-label="프로필">
      {photoFailed ? (
        <DolphinAvatar size={220} />
      ) : (
        <img
          className="profile-card__photo"
          src={`https://github.com/${profile.handle}.png?size=440`}
          width={220}
          height={220}
          alt={`${profile.handle} 프로필 사진`}
          onError={() => setPhotoFailed(true)}
        />
      )}
      <ul className="profile-card__info">
        <li>
          <FaUniversity aria-hidden="true" />
          <span>{profile.school.replace(" 2학년", "")}</span>
        </li>
        <li>
          <FaEnvelope aria-hidden="true" />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <SiNotion aria-hidden="true" />
          <a href={profile.notionPortfolioUrl} target="_blank" rel="noreferrer">
            Notion 포트폴리오
          </a>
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

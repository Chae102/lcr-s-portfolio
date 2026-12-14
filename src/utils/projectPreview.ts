import type { Project } from "../data/projects";
import { getYouTubeThumbnailUrl } from "./youtube";

/** 프로젝트 목록 카드의 미리보기 이미지와 시연 영상 주소 */
export function getProjectPreview(project: Project) {
  const youtube = project.media?.find((item) => item.type === "youtube");
  const video = project.media?.find((item) => item.type === "youtube" || item.type === "video");
  const image = project.card.thumbnail ?? (youtube ? getYouTubeThumbnailUrl(youtube.src) : null);
  const fallbackImage = !project.card.thumbnail && youtube ? getYouTubeThumbnailUrl(youtube.src, "hq") : null;
  const demoUrl = project.card.demoUrl ?? video?.src ?? null;
  return { image, fallbackImage, demoUrl };
}

export function projectNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

/** "2명" → "팀 2명", "개인" → "개인" */
export function teamLabel(project: Project) {
  if (project.card.kind === "solo") return "개인";
  return /^\d/.test(project.members) ? `팀 ${project.members}` : project.members;
}

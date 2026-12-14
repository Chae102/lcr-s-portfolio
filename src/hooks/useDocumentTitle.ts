import { useEffect } from "react";

const SITE = "이채린 | Fullstack Developer";

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : SITE;
  }, [title]);
}

import type { PhotoKey } from "./photos";

export interface Place {
  name: string;
  address?: string;
  detail: string;
  url?: string;
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  places?: Place[];
  photo?: PhotoKey;
  tip?: string;
}

export interface Guide {
  slug: string;
  section: string;
  title: string;
  description: string;
  intro: string;
  photo: PhotoKey;
  sections: GuideSection[];
  faqs?: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  /** ISO date the facts were last checked. */
  updated: string;
}


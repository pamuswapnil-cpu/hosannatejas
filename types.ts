/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GuidanceStep {
  id: string;
  title: string;
  titleTelugu?: string;
  icon: string;
  shortDesc: string;
  longDesc: string;
  schedule: string;
  keyPractices: string[];
  warning?: string;
  imageUrl: string;
}

export interface SuccessStory {
  id: string;
  farmerName: string;
  location: string;
  acreage: string;
  beforeYield: string;
  afterYield: string;
  profitMultiplier: string;
  quote: string;
  quoteTelugu?: string;
  imageUrl: string;
  videoUrl?: string;
  diseaseResolved: string;
}

export interface AgriService {
  id: string;
  title: string;
  titleTelugu?: string;
  description: string;
  fullDetails: string;
  icon: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "farm" | "fruit" | "harvest" | "community";
  imageUrl: string;
}

export interface YouTubeVideo {
  id: string;
  youtubeId: string;
  title: string;
  category: "training" | "interview" | "farm-visit";
  duration: string;
  views: string;
}

export interface BlogItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: "disease" | "weather" | "market" | "agronomy";
  readTime: string;
  imageUrl: string;
  content: string;
}

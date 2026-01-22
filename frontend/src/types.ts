// src/types.ts
export interface StrapiImage {
  id: number;
  url: string; // v5 often returns the image object directly or slightly differently
  // If it's still nested in v5 for you, check the console log from step 1
}

export interface Course {
  id: number;
  documentId: string; // v5 uses documentId
  title: string;      // No more attributes wrapper
  description: string;
  price: number;
  slug: string;
  cover_image: StrapiImage | null; // Adjust based on your console log
}

export interface Lesson {
  id: number;
  documentId: string;
  title: string;
  type: 'video' | 'pdf' | 'link';
  video_url?: string; // Optional because it might be hidden if not paid
  duration_seconds?: number;
}

export interface Section {
  id: number;
  documentId: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

export interface CourseDetail extends Course {
  sections: Section[];
}
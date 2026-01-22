// src/types.ts
export interface StrapiImage {
  id: number;
  url: string;
}

export interface Course {
  id: number;
  documentId: string;
  title: string;
  description: string;
  price: number;
  slug: string;
  cover_image: StrapiImage | null;
}

export interface Lesson {
  id: number;
  documentId: string;
  title: string;
  type: 'video' | 'pdf' | 'link';
  video_url?: string;
  duration_seconds?: number;
}

export interface Section {
  id: number;
  documentId: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

export interface CourseDetailData extends Course {
  sections: Section[];
}
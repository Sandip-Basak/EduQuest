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
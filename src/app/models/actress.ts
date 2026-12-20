import { SearchFilter } from './blog';

export interface Photo {
  id: string;
  name: string;
}

export interface Actress {
  id: string;
  name: string;
  photo: Photo;
}

export interface Video {
  id: string;
  title: string;
  actress: Actress;
  photo: Photo;
  videoUrl: string;
  videoType: string;
  website: string;
  description: string | null;
  createdAt?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface VideoFilter extends SearchFilter {
  title: string;
  actress: string;
  categories: string[];
}

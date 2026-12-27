export enum UserRole {
  USER = 'ROLE_USER',
  ADMIN = 'ROLE_ADMIN',
}

export interface User {
  id: string;
  email: string;
  roles: UserRole[];
}

export interface CollectionResponse<T = unknown> {
  '@context': string;
  '@id': string;
  '@type': string;
  member: T[];
  totalItems: number;
}

export interface Article {
  id: string;
  title: string;
  link?: string;
  content?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface SearchFilter {
  page: number;
  scrollTop?: number;
}

export interface ArticleFilter extends SearchFilter {
  title: string;
  categories: string[];
}

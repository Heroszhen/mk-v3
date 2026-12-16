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
  link: string;
  createdAt: string;
}

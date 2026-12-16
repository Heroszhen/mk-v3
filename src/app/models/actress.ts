export interface Photo {
  id: string;
  name: string;
}

export interface Actress {
  id: string;
  name: string;
  Photo: Photo;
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
}


export interface Lesson {
  id: string;
  title: string;
  duration: string; // e.g., "15 mins"
}

export interface Course {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tutor: {
    name: string;
    avatarUrl: string;
  };
  price: number;
  imageUrl: string;
  lessons: Lesson[];
  rating: number;
  reviewCount: number;
}

export interface Tutor {
    name: string;
    email: string;
    bio: string;
    expertise: string;
    portfolioUrl?: string;
}

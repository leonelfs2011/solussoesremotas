
export interface Comment {
  id: string;
  author: string;
  avatar?: string;
  date: string;
  text: string;
  attachment?: string;
  topic: 'bug' | 'install' | 'general';
}

export interface Testimonial {
  id: number;
  author: string;
  role: string;
  text: string;
  avatar: string;
}

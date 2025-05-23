export interface Moment {
  id: string;
  content: string;
  image?: string;
  author: string;
  timestamp: number;
  isVisible: boolean;
  lifespan: number; // 存在时长（分钟）
}

export interface CreateMomentData {
  content: string;
  image?: string;
  author: string;
  lifespan: number;
}

import { v4 as uuidv4 } from 'uuid';
import type { Moment, CreateMomentData } from './types';

const STORAGE_KEY = 'floating-moments';

export class MomentStorage {
  static getMoments(): Moment[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const moments: Moment[] = JSON.parse(stored);
    const now = Date.now();
    
    // 过滤掉已过期的瞬间
    const validMoments = moments.filter(moment => {
      const expiryTime = moment.timestamp + (moment.lifespan * 60 * 1000);
      return now < expiryTime;
    });
    
    // 如果有过期的内容被清理，更新存储
    if (validMoments.length !== moments.length) {
      this.saveMoments(validMoments);
    }
    
    return validMoments;
  }
  
  static saveMoments(moments: Moment[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(moments));
  }
  
  static addMoment(data: CreateMomentData): Moment {
    const newMoment: Moment = {
      id: uuidv4(),
      content: data.content,
      image: data.image,
      author: data.author,
      timestamp: Date.now(),
      isVisible: true,
      lifespan: data.lifespan
    };
    
    const moments = this.getMoments();
    moments.unshift(newMoment); // 新的在前面
    this.saveMoments(moments);
    
    return newMoment;
  }
  
  static getRandomMoment(): Moment | null {
    const moments = this.getMoments().filter(m => m.isVisible);
    if (moments.length === 0) return null;
    
    const randomIndex = Math.floor(Math.random() * moments.length);
    return moments[randomIndex];
  }
  
  static getMomentsByTime(startTime: number, endTime: number): Moment[] {
    return this.getMoments().filter(moment => 
      moment.timestamp >= startTime && moment.timestamp <= endTime
    );
  }
  
  static getRecentMoments(limit: number = 10): Moment[] {
    return this.getMoments()
      .filter(m => m.isVisible)
      .slice(0, limit);
  }
}

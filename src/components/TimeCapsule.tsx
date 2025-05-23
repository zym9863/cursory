import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Archive } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale/zh-CN';
import { MomentCard } from './MomentCard';
import { MomentStorage } from '../storage';
import type { Moment } from '../types';

export const TimeCapsule: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(
    format(new Date(), 'yyyy-MM-dd')
  );
  const [moments, setMoments] = useState<Moment[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadMomentsForDate = (date: string) => {
    setIsLoading(true);
    
    const selectedDateTime = new Date(date);
    const startTime = selectedDateTime.getTime();
    const endTime = startTime + 24 * 60 * 60 * 1000; // 24小时后
    
    setTimeout(() => {
      const dateMoments = MomentStorage.getMomentsByTime(startTime, endTime);
      setMoments(dateMoments);
      setIsLoading(false);
    }, 300); // 添加一点延迟增加体验感
  };

  useEffect(() => {
    loadMomentsForDate(selectedDate);
  }, [selectedDate]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };

  const getDateDisplayText = () => {
    const date = new Date(selectedDate);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')) {
      return '今天';
    } else if (format(date, 'yyyy-MM-dd') === format(yesterday, 'yyyy-MM-dd')) {
      return '昨天';
    } else {
      return format(date, 'M月d日', { locale: zhCN });
    }
  };

  return (
    <div className="time-capsule">
      <div className="time-capsule-header">
        <h2>时间胶囊</h2>
        <p>回顾某个特定时刻，所有过客留下的痕迹</p>
      </div>
      
      <div className="date-selector">
        <Calendar size={20} />
        <input
          type="date"
          value={selectedDate}
          onChange={handleDateChange}
          max={format(new Date(), 'yyyy-MM-dd')}
          className="date-input"
        />
        <span className="date-display">{getDateDisplayText()}</span>
      </div>
      
      <div className="moments-container">
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="loading-indicator"
            >
              <Clock size={32} />
              <p>正在打开时间胶囊...</p>
            </motion.div>
          )}
          
          {!isLoading && moments.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="empty-capsule"
            >
              <Archive size={48} />
              <p>这一天没有过客留下足迹</p>
              <span>或许他们的瞬间已经消散在时间长河中</span>
            </motion.div>
          )}
          
          {!isLoading && moments.length > 0 && (
            <motion.div
              key="moments"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="moments-list"
            >
              <div className="moments-count">
                <span>找到了 {moments.length} 段{getDateDisplayText()}的回忆</span>
              </div>
              <div className="moments-grid">
                {moments.map((moment, index) => (
                  <motion.div
                    key={moment.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <MomentCard moment={moment} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale/zh-CN';
import { Clock, User } from 'lucide-react';
import type { Moment } from '../types';

interface MomentCardProps {
  moment: Moment;
  className?: string;
}

export const MomentCard: React.FC<MomentCardProps> = ({ moment, className = '' }) => {
  const timeAgo = formatDistanceToNow(new Date(moment.timestamp), {
    addSuffix: true,
    locale: zhCN
  });
  
  const expiryTime = moment.timestamp + (moment.lifespan * 60 * 1000);
  const timeLeft = formatDistanceToNow(new Date(expiryTime), {
    locale: zhCN
  });
  
  const progressPercent = Math.max(0, Math.min(100, 
    ((Date.now() - moment.timestamp) / (moment.lifespan * 60 * 1000)) * 100
  ));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`moment-card ${className}`}
      layout
    >
      <div className="moment-header">
        <div className="moment-author">
          <User size={14} />
          <span>{moment.author}</span>
        </div>
        <div className="moment-time">
          <Clock size={14} />
          <span>{timeAgo}</span>
        </div>
      </div>
      
      <div className="moment-content">
        <p>{moment.content}</p>
        {moment.image && (
          <div className="moment-image">
            <img src={moment.image} alt="moment" onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }} />
          </div>
        )}
      </div>
      
      <div className="moment-footer">
        <div className="lifespan-indicator">
          <div className="lifespan-bar">
            <motion.div 
              className="lifespan-progress"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="lifespan-text">还有{timeLeft}消散</span>
        </div>
      </div>
    </motion.div>
  );
};

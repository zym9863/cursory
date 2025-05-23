import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shuffle, Search } from 'lucide-react';
import { MomentCard } from './MomentCard';
import { MomentStorage } from '../storage';
import type { Moment } from '../types';

export const DriftBottle: React.FC = () => {
  const [currentMoment, setCurrentMoment] = useState<Moment | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const searchRandomMoment = async () => {
    setIsSearching(true);
    
    // 添加一点延迟来增加仪式感
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const randomMoment = MomentStorage.getRandomMoment();
    setCurrentMoment(randomMoment);
    setIsSearching(false);
  };

  const handleNewSearch = () => {
    setCurrentMoment(null);
    searchRandomMoment();
  };

  return (
    <div className="drift-bottle">
      <div className="drift-bottle-header">
        <h2>时光漂流瓶</h2>
        <p>在时间的河流中，捞起一段陌生人的瞬间感悟</p>
      </div>
      
      <div className="drift-bottle-content">
        <AnimatePresence mode="wait">
          {isSearching && (
            <motion.div
              key="searching"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="searching-indicator"
            >
              <div className="ripple-container">
                <div className="ripple"></div>
                <div className="ripple"></div>
                <div className="ripple"></div>
              </div>
              <p>在时光之海中搜寻...</p>
            </motion.div>
          )}
          
          {!isSearching && !currentMoment && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="empty-state"
            >
              <Search size={48} />
              <p>点击下方按钮，开始你的漂流之旅</p>
            </motion.div>
          )}
          
          {!isSearching && currentMoment && (
            <motion.div
              key="moment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <MomentCard moment={currentMoment} className="drifted-moment" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="drift-bottle-actions">
        <button 
          onClick={currentMoment ? handleNewSearch : searchRandomMoment}
          disabled={isSearching}
          className="drift-btn"
        >
          <Shuffle size={16} />
          {currentMoment ? '再捞一个' : '开始漂流'}
        </button>
      </div>
    </div>
  );
};

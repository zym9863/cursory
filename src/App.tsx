import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, Shuffle, Archive, Sparkles } from 'lucide-react';
import { CreateMoment } from './components/CreateMoment';
import { DriftBottle } from './components/DriftBottle';
import { TimeCapsule } from './components/TimeCapsule';
import { MomentStorage } from './storage';
import type { CreateMomentData } from './types';
import './App.css';

type ViewMode = 'home' | 'create' | 'drift' | 'capsule';

function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [totalMoments, setTotalMoments] = useState(0);

  useEffect(() => {
    const updateMomentsCount = () => {
      const moments = MomentStorage.getMoments();
      setTotalMoments(moments.length);
    };

    updateMomentsCount();
    
    // 每分钟更新一次，清理过期内容
    const interval = setInterval(updateMomentsCount, 60000);
    
    return () => clearInterval(interval);
  }, []);

  const handleCreateMoment = (data: CreateMomentData) => {
    MomentStorage.addMoment(data);
    setTotalMoments(prev => prev + 1);
    setCurrentView('home');
  };

  const handleCancelCreate = () => {
    setCurrentView('home');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'create':
        return (
          <CreateMoment 
            onSubmit={handleCreateMoment}
            onCancel={handleCancelCreate}
          />
        );
      case 'drift':
        return <DriftBottle />;
      case 'capsule':
        return <TimeCapsule />;
      default:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="home-view"
          >
            <div className="hero-section">
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="app-title"
              >
                <Sparkles className="title-icon" />
                浮光掠影
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="app-subtitle"
              >
                记录刹那感悟，邂逅陌生心声
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="app-description"
              >
                在这里，每个人都是过客<br/>
                留下此时此刻的所见所闻、所思所想<br/>
                然后让时间带走一切痕迹
              </motion.p>
            </div>
            
            <div className="stats-section">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="stats-card"
              >
                <span className="stats-number">{totalMoments}</span>
                <span className="stats-label">段瞬间正在漂流</span>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="action-grid"
            >
              <button
                onClick={() => setCurrentView('create')}
                className="action-card primary"
              >
                <PenTool size={24} />
                <span>记录此刻</span>
                <small>留下你的瞬间感悟</small>
              </button>
              
              <button
                onClick={() => setCurrentView('drift')}
                className="action-card secondary"
              >
                <Shuffle size={24} />
                <span>时光漂流</span>
                <small>随机邂逅他人心声</small>
              </button>
              
              <button
                onClick={() => setCurrentView('capsule')}
                className="action-card tertiary"
              >
                <Archive size={24} />
                <span>时间胶囊</span>
                <small>回顾过往的足迹</small>
              </button>
            </motion.div>
          </motion.div>
        );
    }
  };

  return (
    <div className="app">
      <nav className="app-nav">
        <button
          onClick={() => setCurrentView('home')}
          className={`nav-btn ${currentView === 'home' ? 'active' : ''}`}
        >
          <Sparkles size={16} />
          浮光掠影
        </button>
        
        <div className="nav-actions">
          {currentView !== 'home' && (
            <button
              onClick={() => setCurrentView('home')}
              className="back-btn"
            >
              返回
            </button>
          )}
        </div>
      </nav>
      
      <main className="app-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderCurrentView()}
          </motion.div>
        </AnimatePresence>
      </main>
      
      <footer className="app-footer">
        <p>每个瞬间都有它的生命周期，珍惜当下的每一次相遇</p>
      </footer>
    </div>
  );
}

export default App

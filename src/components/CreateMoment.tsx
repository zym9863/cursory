import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Image, Clock } from 'lucide-react';
import type { CreateMomentData } from '../types';

interface CreateMomentProps {
  onSubmit: (data: CreateMomentData) => void;
  onCancel: () => void;
}

export const CreateMoment: React.FC<CreateMomentProps> = ({ onSubmit, onCancel }) => {
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [image, setImage] = useState('');
  const [lifespan, setLifespan] = useState(60); // 默认1小时

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    onSubmit({
      content: content.trim(),
      image: image.trim() || undefined,
      author: author.trim() || '过客',
      lifespan
    });
    
    // 重置表单
    setContent('');
    setAuthor('');
    setImage('');
    setLifespan(60);
  };

  const lifespanOptions = [
    { value: 30, label: '30分钟' },
    { value: 60, label: '1小时' },
    { value: 180, label: '3小时' },
    { value: 360, label: '6小时' },
    { value: 720, label: '12小时' },
    { value: 1440, label: '1天' },
    { value: 4320, label: '3天' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="create-moment"
    >
      <div className="create-moment-header">
        <h3>记录此刻</h3>
        <button onClick={onCancel} className="close-btn">×</button>
      </div>
      
      <form onSubmit={handleSubmit} className="create-form">
        <div className="author-input">
          <input
            type="text"
            placeholder="你的昵称（可选，默认为'过客'）"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            maxLength={20}
          />
        </div>
        
        <div className="content-input">
          <textarea
            placeholder="记录下此时此刻的所见所闻、所思所想..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={500}
            rows={6}
            required
          />
          <div className="char-count">{content.length}/500</div>
        </div>
        
        <div className="image-input">
          <Image size={16} />
          <input
            type="url"
            placeholder="图片链接（可选）"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </div>
        
        <div className="lifespan-input">
          <Clock size={16} />
          <select 
            value={lifespan} 
            onChange={(e) => setLifespan(Number(e.target.value))}
          >
            {lifespanOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <span className="lifespan-hint">此瞬间将存在</span>
        </div>
        
        <div className="form-actions">
          <button type="button" onClick={onCancel} className="cancel-btn">
            取消
          </button>
          <button type="submit" className="submit-btn" disabled={!content.trim()}>
            <Send size={16} />
            投入时光之流
          </button>
        </div>
      </form>
    </motion.div>
  );
};

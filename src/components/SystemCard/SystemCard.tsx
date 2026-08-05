import React, { useState } from 'react';
import styles from './SystemCard.module.css';
import { SystemCardData } from '../../types/portal';
import { SystemLogo } from '../Illustrations/SystemLogos';
import { Star } from 'lucide-react';

interface SystemCardProps {
  data: SystemCardData;
  onUse?: (data: SystemCardData) => void;
  onToggleFavorite?: (id: string, isFav: boolean) => void;
}

export const SystemCard: React.FC<SystemCardProps> = ({
  data,
  onUse,
  onToggleFavorite,
}) => {
  const [favorited, setFavorited] = useState(data.isFavorite || false);

  const handleStarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextState = !favorited;
    setFavorited(nextState);
    onToggleFavorite?.(data.id, nextState);
  };

  const renderBadge = (badge?: string) => {
    if (!badge) return null;
    let badgeStyle = styles.badgeCommon;
    if (badge === '核心') badgeStyle = styles.badgeCore;
    if (badge === '上新') badgeStyle = styles.badgeNew;

    return <span className={`${styles.badge} ${badgeStyle}`}>{badge}</span>;
  };

  // Mini Card Variant
  if (data.isMini) {
    return (
      <div className={styles.miniCard} onClick={() => onUse?.(data)}>
        <div className={styles.miniLeft}>
          <SystemLogo type={data.iconType} size={36} />
          <div className={styles.miniText}>
            <div className={styles.titleRow}>
              <span className={styles.title}>{data.title}</span>
              {renderBadge(data.statusBadge)}
            </div>
            <span className={styles.description}>{data.description}</span>
          </div>
        </div>

        <button
          className={`${styles.starBtn} ${favorited ? styles.starActive : ''}`}
          onClick={handleStarClick}
          title={favorited ? '取消收藏' : '收藏系统'}
        >
          <Star size={18} fill={favorited ? '#FFB400' : 'none'} />
        </button>
      </div>
    );
  }

  // Full System Card Variant
  const btnClass = data.buttonVariant === 'dark' ? styles.btnDark : styles.btnLightBlue;

  return (
    <div className={styles.card}>
      {/* Top Row: Logo + Category Tag */}
      <div className={styles.topRow}>
        <SystemLogo type={data.iconType} size={40} />
        {data.categoryTag && (
          <span className={styles.categoryTag}>{data.categoryTag}</span>
        )}
      </div>

      {/* Middle Content */}
      <div className={styles.middleContent}>
        <div className={styles.titleRow}>
          <span className={styles.title}>{data.title}</span>
          {renderBadge(data.statusBadge)}
        </div>
        <p className={styles.description}>{data.description}</p>
      </div>

      {/* Bottom Action Row */}
      <div className={styles.bottomRow}>
        <button className={btnClass} onClick={() => onUse?.(data)}>
          {data.buttonText || '立即使用 ↗'}
        </button>

        <button
          className={`${styles.starBtn} ${favorited ? styles.starActive : ''}`}
          onClick={handleStarClick}
          title={favorited ? '取消收藏' : '收藏系统'}
        >
          <Star size={18} fill={favorited ? '#FFB400' : 'none'} />
        </button>
      </div>
    </div>
  );
};

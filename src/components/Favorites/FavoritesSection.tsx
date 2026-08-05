import React from 'react';
import styles from './FavoritesSection.module.css';
import { myFavoritesData } from '../../data/portalData';
import { SystemLogo } from '../Illustrations/SystemLogos';
import { Heart, ChevronRight, ArrowUpRight } from 'lucide-react';

import { FavoriteItem } from '../../types/portal';

interface FavoritesSectionProps {
  onCardClick?: (item: FavoriteItem) => void;
}

export const FavoritesSection: React.FC<FavoritesSectionProps> = ({ onCardClick }) => {
  return (
    <div className={styles.moduleCard}>
      {/* Header Row */}
      <div className={styles.headerRow}>
        <div className={styles.titleGroup}>
          <div className={styles.iconBadgeFav}>
            <Heart size={18} fill="#F53F3F" color="#F53F3F" />
          </div>
          <h2 className={styles.title}>我的收藏</h2>
          <span className={styles.countTag}>{myFavoritesData.length}</span>
        </div>
        <span className={styles.moreLink} onClick={() => alert('跳转到我的收藏列表')}>
          <span>更多</span>
          <ChevronRight size={14} />
        </span>
      </div>

      {/* Item Cards Grid */}
      <div className={styles.cardsGrid}>
        {myFavoritesData.map((item) => (
          <div
            key={item.id}
            className={styles.subCard}
            onClick={() => onCardClick?.(item)}
          >
            <div className={styles.cardLeft}>
              <SystemLogo type={item.iconType} size={32} />
              <span className={styles.cardTitle}>{item.title}</span>
            </div>
            <ArrowUpRight className={styles.hoverArrow} size={16} />
          </div>
        ))}
      </div>
    </div>
  );
};


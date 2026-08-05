import React from 'react';
import styles from './DepartmentSection.module.css';
import { myDepartmentData } from '../../data/portalData';
import { SystemLogo } from '../Illustrations/SystemLogos';
import { Building2, ChevronRight, ArrowUpRight } from 'lucide-react';

import { DepartmentItem } from '../../types/portal';

interface DepartmentSectionProps {
  onCardClick?: (item: DepartmentItem) => void;
}

export const DepartmentSection: React.FC<DepartmentSectionProps> = ({ onCardClick }) => {
  return (
    <div className={styles.moduleCard}>
      {/* Header Row */}
      <div className={styles.headerRow}>
        <div className={styles.titleGroup}>
          <div className={styles.iconBadgeDept}>
            <Building2 size={18} color="#2662F0" />
          </div>
          <h2 className={styles.title}>我的部门</h2>
          <span className={styles.countTag}>{myDepartmentData.length}</span>
        </div>
        <span className={styles.moreLink} onClick={() => alert('跳转到我的部门工具')}>
          <span>更多</span>
          <ChevronRight size={14} />
        </span>
      </div>

      {/* Item Cards Grid */}
      <div className={styles.cardsGrid}>
        {myDepartmentData.map((item) => (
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


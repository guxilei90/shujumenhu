import React from 'react';
import styles from './SystemEntranceTabs.module.css';
import { systemCategories } from '../../data/portalData';
import { BarChart2, Database, Server, Sparkles } from 'lucide-react';

interface SystemEntranceTabsProps {
  activeCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
}

export const SystemEntranceTabs: React.FC<SystemEntranceTabsProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'BarChart2': return <BarChart2 className={styles.tabIcon} />;
      case 'Database': return <Database className={styles.tabIcon} />;
      case 'Server': return <Server className={styles.tabIcon} />;
      case 'Sparkles': return <Sparkles className={styles.tabIcon} />;
      default: return <BarChart2 className={styles.tabIcon} />;
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>系统集合入口</h2>

      <div className={styles.tabsRow}>
        {systemCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <div
              key={cat.id}
              className={`${styles.tabPill} ${isActive ? styles.tabActive : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              {renderIcon(cat.icon)}
              <span>{cat.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

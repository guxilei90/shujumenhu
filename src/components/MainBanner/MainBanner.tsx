import React, { useState } from 'react';
import styles from './MainBanner.module.css';
import { BannerIllustration } from '../Illustrations/BannerIllustration';
import { Box, RefreshCw, Heart } from 'lucide-react';
import { MainBannerConfig } from '../../data/bannerConfig';

interface MainBannerProps {
  config: MainBannerConfig;
  onUseClick?: () => void;
}

export const MainBanner: React.FC<MainBannerProps> = ({ config, onUseClick }) => {
  const [isFavorited, setIsFavorited] = useState(false);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Box': return <Box size={24} />;
      case 'RefreshCw': return <RefreshCw size={24} />;
      default: return <Box size={24} />;
    }
  };

  return (
    <div className={styles.bannerContainer}>
      {/* Left Content */}
      <div className={styles.leftContent}>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.subtitle}>{config.subtitle}</p>

        {/* Features Row */}
        <div className={styles.featuresRow}>
          {config.features.map((feature, index) => (
            <React.Fragment key={index}>
              {index > 0 && <div className={styles.divider} />}
              <div className={styles.featureItem}>
                <div className={styles.featureIconBox}>
                  {getIconComponent(feature.icon)}
                </div>
                <div className={styles.featureTextGroup}>
                  <span className={styles.featureTitle}>{feature.text}</span>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Action Row */}
        <div className={styles.actionRow}>
          <button className={styles.primaryBtn} onClick={onUseClick}>
            <span>{config.buttonText}</span>
            <span style={{ fontSize: '18px', lineHeight: 1 }}>↗</span>
          </button>

          <button
            className={`${styles.favBtn} ${isFavorited ? styles.favBtnActive : ''}`}
            onClick={() => setIsFavorited(!isFavorited)}
            title={isFavorited ? '已收藏' : '收藏'}
          >
            <Heart size={20} fill={isFavorited ? '#F53F3F' : 'none'} />
          </button>
        </div>
      </div>

      {/* Right Illustration */}
      <div className={styles.rightIllustration}>
        {config.imageUrl ? (
          <img
            src={config.imageUrl}
            alt="banner装饰"
            style={{
              width: config.imageWidth || 400,
              height: config.imageHeight || 300,
              objectFit: 'contain',
              position: 'absolute',
              right: 0,
              bottom: 0,
            }}
          />
        ) : (
          <BannerIllustration />
        )}
      </div>
    </div>
  );
};

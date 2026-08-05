import React from 'react';
import styles from './HeroSection.module.css';
import { SectionDefinition, SystemCardData } from '../../types/portal';
import { SystemCard } from '../SystemCard/SystemCard';
import { DataAnalysisIllustration } from '../Illustrations/DataAnalysisIllustration';
import { DataAssetsIllustration } from '../Illustrations/DataAssetsIllustration';
import { CoreBusinessIllustration } from '../Illustrations/CoreBusinessIllustration';
import { AISmartIllustration } from '../Illustrations/AISmartIllustration';
import { CardConfig, SectionConfig, CategoryId, CustomCardData } from '../../data/bannerConfig';

interface HeroSectionProps {
  section: SectionDefinition;
  sectionConfig?: SectionConfig;
  cardOverrides?: Record<string, CardConfig>;
  cardCategoryOverride?: Record<string, CategoryId>;
  customCards?: CustomCardData[];
  onUseCard?: (card: SystemCardData) => void;
  onToggleFavorite?: (id: string, isFav: boolean) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  section,
  sectionConfig,
  cardOverrides = {},
  cardCategoryOverride = {},
  customCards = [],
  onUseCard,
  onToggleFavorite,
}) => {
  // 过滤属于当前分类的卡片（原始分类或被覆盖到当前分类的卡片）
  const sectionCards = section.cards.filter((c) => {
    const overrideCategory = cardCategoryOverride[c.id];
    return c.categoryId === section.categoryId || overrideCategory === section.categoryId;
  });

  // 过滤当前分类的自定义卡片
  const categoryCustomCards = customCards.filter(
    (c) => c.categoryId === section.categoryId
  );

  // 合并所有卡片
  const allCards = [...sectionCards, ...categoryCustomCards];

  const fullCards = allCards.filter((c) => !c.isMini && !(cardOverrides[c.id]?.isMini));
  const miniCards = allCards.filter((c) => c.isMini || cardOverrides[c.id]?.isMini);

  const renderIllustration = () => {
    // 如果有自定义图片，显示图片
    if (sectionConfig?.imageUrl) {
      return (
        <img
          src={sectionConfig.imageUrl}
          alt="section装饰"
          style={{
            width: sectionConfig.imageWidth || 300,
            height: sectionConfig.imageHeight || 200,
            objectFit: 'contain',
          }}
        />
      );
    }
    // 否则显示默认插图
    switch (section.illustrationType) {
      case 'analysis': return <DataAnalysisIllustration />;
      case 'assets': return <DataAssetsIllustration />;
      case 'business': return <CoreBusinessIllustration />;
      case 'ai': return <AISmartIllustration />;
      default: return <DataAnalysisIllustration />;
    }
  };

  return (
    <section className={styles.sectionContainer} id={section.id}>
      {/* Left Hero Graphic Card */}
      <div className={styles.heroCard} style={{ background: sectionConfig?.bgColor || section.bgColor }}>
        <div className={styles.heroTextGroup}>
          <h2 className={styles.heroTitle}>{sectionConfig?.title || section.title}</h2>
          <p className={styles.heroSubtitle}>{sectionConfig?.subtitle || section.subtitle}</p>
        </div>

        <div className={styles.heroIllustrationWrapper}>
          {renderIllustration()}
        </div>
      </div>

      {/* Right System Cards Grid */}
      <div className={styles.rightGridArea}>
        {/* Full Size System Cards */}
        {fullCards.length > 0 && (
          <div className={styles.fullCardsGrid}>
            {fullCards.map((card) => (
              <SystemCard
                key={card.id}
                data={card}
                onUse={onUseCard}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}

        {/* Mini Sub Cards */}
        {miniCards.length > 0 && (
          <div className={styles.miniCardsGrid}>
            {miniCards.map((card) => (
              <SystemCard
                key={card.id}
                data={card}
                onUse={onUseCard}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

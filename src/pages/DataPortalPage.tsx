import React, { useState, useEffect } from 'react';
import styles from './DataPortalPage.module.css';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import { MainBanner } from '../components/MainBanner/MainBanner';
import { FavoritesSection } from '../components/Favorites/FavoritesSection';
import { DepartmentSection } from '../components/Department/DepartmentSection';
import { SystemEntranceTabs } from '../components/SystemEntrance/SystemEntranceTabs';
import { HeroSection } from '../components/SystemSection/HeroSection';
import { SystemModal } from '../components/SystemModal/SystemModal';
import { portalSections, findSystemCardByTitle } from '../data/portalData';
import { loadBannerConfig, saveBannerConfig, BannerConfig, loadCustomCardsFromUrl } from '../data/bannerConfig';
import { SystemCardData } from '../types/portal';

export const DataPortalPage: React.FC = () => {
  const [activeMenuId, setActiveMenuId] = useState<string>('home');
  const [activeCategory, setActiveCategory] = useState<string | null>('analysis');
  const [selectedSystem, setSelectedSystem] = useState<SystemCardData | { title: string } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bannerConfig, setBannerConfig] = useState<BannerConfig>(() => {
    const config = loadBannerConfig();
    // 如果 URL 中有 addSystem 参数，添加自定义卡片
    const urlCards = loadCustomCardsFromUrl();
    if (urlCards.length > 0) {
      config.customCards = [...config.customCards, ...urlCards];
      saveBannerConfig(config);
    }
    return config;
  });

  // 监听 localStorage 变化以同步其他标签页的更改
  useEffect(() => {
    const handleStorageChange = () => {
      setBannerConfig(loadBannerConfig());
    };
    window.addEventListener('storage', handleStorageChange);
    // 也监听自定义事件，用于同标签页内的通信
    window.addEventListener('bannerConfigChanged', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('bannerConfigChanged', handleStorageChange);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleSidebarSelect = (id: string) => {
    setActiveMenuId(id);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'entrance') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'favorites') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      showToast(`导航页面: ${id}`);
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    setActiveCategory(categoryId);
    const targetSection = portalSections.find((s) => s.categoryId === categoryId);
    if (targetSection) {
      const el = document.getElementById(targetSection.id);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUseCard = (card: SystemCardData) => {
    setSelectedSystem(card);
  };

  const handleToggleFavorite = (id: string, isFav: boolean) => {
    showToast(isFav ? '已添加至我的收藏' : '已取消收藏');
  };

  return (
    <div className={styles.layout}>
      {/* Fixed Left Sidebar */}
      <Sidebar activeId={activeMenuId} onSelect={handleSidebarSelect} />

      {/* Right Main Column */}
      <div className={styles.mainWrapper}>
        <Header />

        {/* Content Canvas */}
        <main className={styles.contentCanvas}>
          {/* Main Top Banner */}
          <MainBanner
            config={bannerConfig.mainBanner}
            onUseClick={() => {
              const matched = findSystemCardByTitle('帆软 -数据报表平台');
              setSelectedSystem(
                matched || {
                  title: '使用数据报表平台',
                  description: '制作你的数据图表，支持多数据源接入与统一可视化分析看板',
                  iconType: 'blueF',
                }
              );
            }}
          />

          {/* Favorites & Department Side-by-Side Row */}
          <div className={styles.favoritesDeptRow} id="favorites-section">
            <div className={styles.favCol}>
              <FavoritesSection
                onCardClick={(item) => {
                  const matched = findSystemCardByTitle(item.title);
                  setSelectedSystem(
                    matched || {
                      id: item.id,
                      title: item.title,
                      iconType: item.iconType,
                      description: `${item.title} - 个人常用收藏模块`,
                      isFavorite: true,
                    }
                  );
                }}
              />
            </div>
            <div className={styles.deptCol}>
              <DepartmentSection
                onCardClick={(item) => {
                  const matched = findSystemCardByTitle(item.title);
                  setSelectedSystem(
                    matched || {
                      id: item.id,
                      title: item.title,
                      iconType: item.iconType,
                      description: `${item.title} - 部门共享专属数据应用`,
                    }
                  );
                }}
              />
            </div>
          </div>

          {/* System Aggregation Entrance Header & Tabs */}
          <div id="entrance-section">
            <SystemEntranceTabs
              activeCategory={activeCategory}
              onSelectCategory={handleCategorySelect}
            />
          </div>

          {/* Tool Sections (Data Analysis, Data Assets, Core Business, AI Applications) */}
          {portalSections.map((section) => (
            <HeroSection
              key={section.id}
              section={section}
              sectionConfig={bannerConfig.sections[section.categoryId]}
              cardOverrides={bannerConfig.cards}
              cardCategoryOverride={bannerConfig.cardCategoryOverride}
              customCards={bannerConfig.customCards}
              onUseCard={handleUseCard}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </main>
      </div>

      {/* System Details Drawer */}
      <SystemModal
        system={selectedSystem}
        onClose={() => setSelectedSystem(null)}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Toast Notification */}
      {toastMessage && <div className={styles.toast}>{toastMessage}</div>}
    </div>
  );
};

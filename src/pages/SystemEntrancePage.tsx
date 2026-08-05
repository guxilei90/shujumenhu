import React, { useState, useMemo } from 'react';
import styles from './SystemEntrancePage.module.css';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import { SystemModal } from '../components/SystemModal/SystemModal';
import { SystemLogo } from '../components/Illustrations/SystemLogos';
import { portalSections } from '../data/portalData';
import { SystemCardData } from '../types/portal';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Grid,
  List,
  Star,
  ExternalLink,
  ArrowLeft,
  Filter,
  BarChart2,
  Database,
  Server,
  Sparkles,
  Box,
  CheckCircle2,
  Clock
} from 'lucide-react';

export const SystemEntrancePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedSystem, setSelectedSystem] = useState<SystemCardData | { title: string } | null>(null);
  const [favoriteMap, setFavoriteMap] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    portalSections.forEach((sec) => {
      sec.cards.forEach((card) => {
        if (card.isFavorite) {
          initial[card.id] = true;
        }
      });
    });
    return initial;
  });

  // Flatten all cards from portalSections
  const allCards = useMemo(() => {
    const list: (SystemCardData & { sectionTitle: string; sectionId: string })[] = [];
    portalSections.forEach((section) => {
      section.cards.forEach((card) => {
        list.push({
          ...card,
          sectionTitle: section.title,
          sectionId: section.categoryId,
        });
      });
    });
    return list;
  }, []);

  // Filter logic
  const filteredCards = useMemo(() => {
    return allCards.filter((card) => {
      // Search
      const matchesSearch =
        searchQuery.trim() === '' ||
        card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (card.description && card.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (card.categoryTag && card.categoryTag.toLowerCase().includes(searchQuery.toLowerCase()));

      // Category
      const matchesCategory =
        selectedCategory === 'all' || card.categoryId === selectedCategory;

      // Tag / Status
      const matchesTag =
        selectedTag === 'all' ||
        (selectedTag === 'fav' && favoriteMap[card.id]) ||
        (card.statusBadge && card.statusBadge === selectedTag);

      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [allCards, searchQuery, selectedCategory, selectedTag, favoriteMap]);

  const toggleFav = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavoriteMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getIcon = (type?: string) => {
    switch (type) {
      case 'orangeF':
      case 'blueF':
        return <BarChart2 size={24} color="#2662F0" />;
      case 'orangeCylinder':
      case 'blueServer':
        return <Server size={24} color="#722ED1" />;
      case 'greenAi':
      case 'purpleDoc':
        return <Sparkles size={24} color="#00B42A" />;
      default:
        return <Database size={24} color="#FF7D00" />;
    }
  };

  return (
    <div className={styles.layout}>
      <Sidebar activeId="entrance" onSelect={() => {}} />

      <div className={styles.mainWrapper}>
        <Header />

        <main className={styles.contentCanvas}>
          {/* Breadcrumb Navigation */}
          <div className={styles.breadcrumbBar}>
            <button className={styles.backBtn} onClick={() => navigate('/')}>
              <ArrowLeft size={16} />
              <span>返回首页</span>
            </button>
            <span className={styles.breadcrumbDivider}>/</span>
            <span className={styles.breadcrumbCurrent}>系统集合入口</span>
          </div>

          {/* Hero Banner Header */}
          <div className={styles.entranceHeroBanner}>
            <div className={styles.bannerLeft}>
              <div className={styles.bannerBadge}>
                <Box size={16} />
                <span>全量应用概览</span>
              </div>
              <h1 className={styles.bannerTitle}>企业全域数据与业务系统集合</h1>
              <p className={styles.bannerSubtitle}>
                汇聚全公司数据分析、数据资产、核心业务及AI应用系统，支持快速检索、统一跳转与权限申请
              </p>
            </div>

            <div className={styles.statsRow}>
              <div className={styles.statPill}>
                <span className={styles.statVal}>20</span>
                <span className={styles.statLabel}>已接入系统</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statPill}>
                <span className={styles.statVal}>6</span>
                <span className={styles.statLabel}>分析工具</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statPill}>
                <span className={styles.statVal}>4</span>
                <span className={styles.statLabel}>数据资产</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statPill}>
                <span className={styles.statVal}>4</span>
                <span className={styles.statLabel}>AI应用</span>
              </div>
            </div>
          </div>

          {/* Search, Filter & View Controls */}
          <div className={styles.controlPanelCard}>
            {/* Top Search & Filter Bar */}
            <div className={styles.searchRow}>
              <div className={styles.searchInputWrapper}>
                <Search size={18} className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="搜索系统名称、功能介绍、类别标签..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                />
                {searchQuery && (
                  <button className={styles.clearSearchBtn} onClick={() => setSearchQuery('')}>
                    ✕
                  </button>
                )}
              </div>

              <div className={styles.viewModeGroup}>
                <button
                  className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewBtnActive : ''}`}
                  onClick={() => setViewMode('grid')}
                  title="网格视图"
                >
                  <Grid size={18} />
                </button>
                <button
                  className={`${styles.viewBtn} ${viewMode === 'list' ? styles.viewBtnActive : ''}`}
                  onClick={() => setViewMode('list')}
                  title="列表视图"
                >
                  <List size={18} />
                </button>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className={styles.filterTabsRow}>
              <div className={styles.categoryPills}>
                <button
                  className={`${styles.catPill} ${selectedCategory === 'all' ? styles.catPillActive : ''}`}
                  onClick={() => setSelectedCategory('all')}
                >
                  全部系统 ({allCards.length})
                </button>
                <button
                  className={`${styles.catPill} ${selectedCategory === 'analysis' ? styles.catPillActive : ''}`}
                  onClick={() => setSelectedCategory('analysis')}
                >
                  <BarChart2 size={14} />
                  <span>数据分析类 (6)</span>
                </button>
                <button
                  className={`${styles.catPill} ${selectedCategory === 'assets' ? styles.catPillActive : ''}`}
                  onClick={() => setSelectedCategory('assets')}
                >
                  <Database size={14} />
                  <span>数据资产类 (4)</span>
                </button>
                <button
                  className={`${styles.catPill} ${selectedCategory === 'business' ? styles.catPillActive : ''}`}
                  onClick={() => setSelectedCategory('business')}
                >
                  <Server size={14} />
                  <span>核心业务系统 (6)</span>
                </button>
                <button
                  className={`${styles.catPill} ${selectedCategory === 'ai' ? styles.catPillActive : ''}`}
                  onClick={() => setSelectedCategory('ai')}
                >
                  <Sparkles size={14} />
                  <span>AI智能应用 (4)</span>
                </button>
              </div>

              {/* Status Filter Dropdown or Pills */}
              <div className={styles.tagFilterGroup}>
                <span className={styles.tagLabel}><Filter size={13} /> 标签：</span>
                <button
                  className={`${styles.tagPillBtn} ${selectedTag === 'all' ? styles.tagPillActive : ''}`}
                  onClick={() => setSelectedTag('all')}
                >
                  全部
                </button>
                <button
                  className={`${styles.tagPillBtn} ${selectedTag === '常用' ? styles.tagPillActive : ''}`}
                  onClick={() => setSelectedTag('常用')}
                >
                  常用
                </button>
                <button
                  className={`${styles.tagPillBtn} ${selectedTag === '核心' ? styles.tagPillActive : ''}`}
                  onClick={() => setSelectedTag('核心')}
                >
                  核心
                </button>
                <button
                  className={`${styles.tagPillBtn} ${selectedTag === '上新' ? styles.tagPillActive : ''}`}
                  onClick={() => setSelectedTag('上新')}
                >
                  上新
                </button>
                <button
                  className={`${styles.tagPillBtn} ${selectedTag === 'fav' ? styles.tagPillActive : ''}`}
                  onClick={() => setSelectedTag('fav')}
                >
                  ★ 已收藏
                </button>
              </div>
            </div>
          </div>

          {/* Cards Display Grid / List */}
          {filteredCards.length === 0 ? (
            <div className={styles.emptyCard}>
              <Search size={40} color="#C9CDD4" />
              <h3 className={styles.emptyTitle}>未找到相关系统</h3>
              <p className={styles.emptySub}>请尝试更改搜索关键词或重置筛选条件</p>
              <button
                className={styles.resetBtn}
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedTag('all');
                }}
              >
                重置筛选条件
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className={styles.systemCardsGrid}>
              {filteredCards.map((card) => {
                const isFav = !!favoriteMap[card.id];
                return (
                  <div
                    key={card.id}
                    className={styles.systemCard}
                    onClick={() => setSelectedSystem(card)}
                  >
                    <div className={styles.cardHeader}>
                      <div className={styles.iconBox}>
                        <SystemLogo type={card.iconType} size={36} />
                      </div>
                      <div className={styles.badgeFavRow}>
                        {card.statusBadge && (
                          <span className={styles.statusBadge}>{card.statusBadge}</span>
                        )}
                        <button
                          className={`${styles.favBtn} ${isFav ? styles.favActive : ''}`}
                          onClick={(e) => toggleFav(e, card.id)}
                          title={isFav ? '取消收藏' : '收藏'}
                        >
                          <Star size={16} fill={isFav ? '#FF7D00' : 'none'} color={isFav ? '#FF7D00' : '#86909C'} />
                        </button>
                      </div>
                    </div>

                    <h3 className={styles.cardTitle}>{card.title}</h3>
                    <p className={styles.cardDesc}>
                      {card.description || '提供数据可视化与智能化数据应用支撑'}
                    </p>

                    <div className={styles.cardFooter}>
                      <span className={styles.categoryTag}>
                        {card.categoryTag || card.sectionTitle}
                      </span>
                      <button
                        className={styles.useBtn}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSystem(card);
                        }}
                      >
                        <span>{card.buttonText || '立即使用 ↗'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={styles.systemListView}>
              {filteredCards.map((card) => {
                const isFav = !!favoriteMap[card.id];
                return (
                  <div
                    key={card.id}
                    className={styles.listRowItem}
                    onClick={() => setSelectedSystem(card)}
                  >
                    <div className={styles.listLeft}>
                      <SystemLogo type={card.iconType} size={36} />
                      <div>
                        <div className={styles.listTitleRow}>
                          <h4 className={styles.listTitle}>{card.title}</h4>
                          {card.statusBadge && (
                            <span className={styles.statusBadge}>{card.statusBadge}</span>
                          )}
                          <span className={styles.categoryTagInline}>
                            {card.categoryTag || card.sectionTitle}
                          </span>
                        </div>
                        <p className={styles.listDesc}>{card.description}</p>
                      </div>
                    </div>

                    <div className={styles.listRightActions}>
                      <button
                        className={`${styles.favBtnList} ${isFav ? styles.favActive : ''}`}
                        onClick={(e) => toggleFav(e, card.id)}
                      >
                        <Star size={16} fill={isFav ? '#FF7D00' : 'none'} color={isFav ? '#FF7D00' : '#86909C'} />
                        <span>{isFav ? '已收藏' : '收藏'}</span>
                      </button>
                      <button
                        className={styles.useBtnList}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSystem(card);
                        }}
                      >
                        <span>立即使用</span>
                        <ExternalLink size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* System Details Drawer */}
      <SystemModal
        system={selectedSystem}
        onClose={() => setSelectedSystem(null)}
      />
    </div>
  );
};

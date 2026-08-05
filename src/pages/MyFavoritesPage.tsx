import React, { useState, useMemo } from 'react';
import styles from './MyFavoritesPage.module.css';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import { SystemModal } from '../components/SystemModal/SystemModal';
import { SystemLogo } from '../components/Illustrations/SystemLogos';
import { portalSections } from '../data/portalData';
import { SystemCardData } from '../types/portal';
import { useNavigate } from 'react-router-dom';
import {
  FolderHeart,
  Star,
  Search,
  ExternalLink,
  ArrowLeft,
  Clock,
  Plus,
  BarChart2,
  Database,
  Server,
  Sparkles,
  Zap,
  TrendingUp,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const MyFavoritesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSystem, setSelectedSystem] = useState<SystemCardData | { title: string } | null>(null);

  // Initial favorites list
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    const ids: string[] = [];
    portalSections.forEach((sec) => {
      sec.cards.forEach((card) => {
        if (card.isFavorite) {
          ids.push(card.id);
        }
      });
    });
    return ids;
  });

  // All system cards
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

  // Filter favorited cards
  const favoritedCards = useMemo(() => {
    return allCards.filter((card) => favoriteIds.includes(card.id));
  }, [allCards, favoriteIds]);

  // Filtered by search & category
  const filteredFavorites = useMemo(() => {
    return favoritedCards.filter((card) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (card.description && card.description.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === 'all' || card.categoryId === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [favoritedCards, searchQuery, selectedCategory]);

  // Non-favorited cards for "Quick Add Recommendations"
  const recommendedCards = useMemo(() => {
    return allCards.filter((card) => !favoriteIds.includes(card.id)).slice(0, 4);
  }, [allCards, favoriteIds]);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (favoriteIds.includes(id)) {
      setFavoriteIds((prev) => prev.filter((item) => item !== id));
    } else {
      setFavoriteIds((prev) => [...prev, id]);
    }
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
      <Sidebar activeId="favorites" onSelect={() => {}} />

      <div className={styles.mainWrapper}>
        <Header />

        <main className={styles.contentCanvas}>
          {/* Breadcrumbs */}
          <div className={styles.breadcrumbBar}>
            <button className={styles.backBtn} onClick={() => navigate('/')}>
              <ArrowLeft size={16} />
              <span>返回首页</span>
            </button>
            <span className={styles.breadcrumbDivider}>/</span>
            <span className={styles.breadcrumbCurrent}>我的收藏</span>
          </div>

          {/* Top Banner */}
          <div className={styles.favHeroBanner}>
            <div className={styles.bannerLeft}>
              <div className={styles.bannerBadge}>
                <FolderHeart size={16} />
                <span>快捷高频入口</span>
              </div>
              <h1 className={styles.bannerTitle}>我的收藏系统与工作台卡片</h1>
              <p className={styles.bannerSubtitle}>
                一站式定制个人高频数据工具与业务看板，打造高效日常工作快捷入口
              </p>
            </div>

            <div className={styles.headerStatsBox}>
              <div className={styles.statCardInline}>
                <div className={styles.statIconBadgeBlue}>
                  <FolderHeart size={18} />
                </div>
                <div>
                  <div className={styles.statNum}>{favoritedCards.length}</div>
                  <div className={styles.statLabel}>已收藏系统</div>
                </div>
              </div>

              <div className={styles.statCardInline}>
                <div className={styles.statIconBadgePurple}>
                  <Zap size={18} />
                </div>
                <div>
                  <div className={styles.statNum}>32次/周</div>
                  <div className={styles.statLabel}>周访问总频次</div>
                </div>
              </div>

              <div className={styles.statCardInline}>
                <div className={styles.statIconBadgeGreen}>
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <div className={styles.statNum}>100%</div>
                  <div className={styles.statLabel}>权限正常</div>
                </div>
              </div>
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className={styles.toolbarCard}>
            <div className={styles.searchRow}>
              <div className={styles.searchInputWrapper}>
                <Search size={18} className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="在我的收藏中搜索系统名称、类别..."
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

              <button
                className={styles.addMoreBtn}
                onClick={() => navigate('/system-entrance')}
              >
                <Plus size={16} />
                <span>从系统集合中添加</span>
              </button>
            </div>

            {/* Category Pills */}
            <div className={styles.categoryPillsRow}>
              <button
                className={`${styles.catPill} ${selectedCategory === 'all' ? styles.catPillActive : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                全部收藏 ({favoritedCards.length})
              </button>
              <button
                className={`${styles.catPill} ${selectedCategory === 'analysis' ? styles.catPillActive : ''}`}
                onClick={() => setSelectedCategory('analysis')}
              >
                <BarChart2 size={14} />
                <span>数据分析类</span>
              </button>
              <button
                className={`${styles.catPill} ${selectedCategory === 'assets' ? styles.catPillActive : ''}`}
                onClick={() => setSelectedCategory('assets')}
              >
                <Database size={14} />
                <span>数据资产类</span>
              </button>
              <button
                className={`${styles.catPill} ${selectedCategory === 'business' ? styles.catPillActive : ''}`}
                onClick={() => setSelectedCategory('business')}
              >
                <Server size={14} />
                <span>核心业务系统</span>
              </button>
              <button
                className={`${styles.catPill} ${selectedCategory === 'ai' ? styles.catPillActive : ''}`}
                onClick={() => setSelectedCategory('ai')}
              >
                <Sparkles size={14} />
                <span>AI智能应用</span>
              </button>
            </div>
          </div>

          {/* Favorited Systems Grid */}
          {filteredFavorites.length === 0 ? (
            <div className={styles.emptyCard}>
              <FolderHeart size={44} color="#C9CDD4" />
              <h3 className={styles.emptyTitle}>暂无符合条件的收藏系统</h3>
              <p className={styles.emptySub}>你可以浏览全量系统集合，将高频使用的工具点亮黄色星标保存至此处</p>
              <button
                className={styles.browseBtn}
                onClick={() => navigate('/system-entrance')}
              >
                浏览系统集合入口
              </button>
            </div>
          ) : (
            <div className={styles.favoritesGrid}>
              {filteredFavorites.map((card) => (
                <div
                  key={card.id}
                  className={styles.favCard}
                  onClick={() => setSelectedSystem(card)}
                >
                  <div className={styles.cardTopRow}>
                    <SystemLogo type={card.iconType} size={36} />
                    <div className={styles.topRightActions}>
                      {card.statusBadge && (
                        <span className={styles.statusBadge}>{card.statusBadge}</span>
                      )}
                      <button
                        className={styles.unstarBtn}
                        onClick={(e) => toggleFavorite(e, card.id)}
                        title="取消收藏"
                      >
                        <Star size={18} fill="#FF7D00" color="#FF7D00" />
                      </button>
                    </div>
                  </div>

                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <p className={styles.cardDesc}>{card.description}</p>

                  <div className={styles.cardVisitRow}>
                    <Clock size={12} color="#86909C" />
                    <span>最近访问: 今天 11:20</span>
                  </div>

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
                      <span>立即使用</span>
                      <ExternalLink size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Recommendations Section */}
          <div className={styles.recommendSectionCard}>
            <div className={styles.recommendHeader}>
              <div>
                <h3 className={styles.recommendTitle}>💡 推荐添加收藏</h3>
                <p className={styles.recommendSub}>根据你的团队访问热度，为你推荐以下常用数据应用系统</p>
              </div>
              <button className={styles.linkTextBtn} onClick={() => navigate('/system-entrance')}>
                <span>查看全量系统</span>
                <ArrowLeft size={14} style={{ transform: 'rotate(180deg)' }} />
              </button>
            </div>

            <div className={styles.recommendGrid}>
              {recommendedCards.map((card) => (
                <div key={card.id} className={styles.recommendItemCard}>
                  <div className={styles.recLeft}>
                    <SystemLogo type={card.iconType} size={36} />
                    <div>
                      <h4 className={styles.recTitle}>{card.title}</h4>
                      <p className={styles.recDesc}>{card.description}</p>
                    </div>
                  </div>

                  <button
                    className={styles.addFavPillBtn}
                    onClick={(e) => toggleFavorite(e, card.id)}
                  >
                    <Star size={14} color="#FF7D00" />
                    <span>加收藏</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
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

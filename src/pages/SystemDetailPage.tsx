import React, { useState } from 'react';
import styles from './SystemDetailPage.module.css';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import { useParams, useNavigate } from 'react-router-dom';
import { findSystemCardByTitle, portalSections } from '../data/portalData';
import {
  ExternalLink,
  Star,
  CheckCircle2,
  Clock,
  Building,
  User,
  Phone,
  Mail,
  ArrowLeft,
  Share2,
  Bookmark,
  BarChart2,
  ShieldCheck,
  Server,
  Globe
} from 'lucide-react';

export const SystemDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isFav, setIsFav] = useState(true);

  // Search by ID or title match
  let matchedSystem = null;
  if (id) {
    const decodeId = decodeURIComponent(id);
    matchedSystem = findSystemCardByTitle(decodeId);
    if (!matchedSystem) {
      for (const section of portalSections) {
        const found = section.cards.find((c) => c.id === decodeId || c.title === decodeId);
        if (found) {
          matchedSystem = found;
          break;
        }
      }
    }
  }

  const sysTitle = matchedSystem?.title || (id ? decodeURIComponent(id) : '帆软分析平台');
  const sysDesc = matchedSystem?.description || '统一报表与数据可视化分析平台';
  const sysBadge = matchedSystem?.statusBadge || '常用';
  const categoryTag = matchedSystem?.categoryTag || '报表/分析/查询';

  return (
    <div className={styles.layout}>
      <Sidebar activeId="entrance" onSelect={() => {}} />

      <div className={styles.mainWrapper}>
        <Header />

        <main className={styles.contentCanvas}>
          {/* Top Breadcrumb & Back Bar */}
          <div className={styles.breadcrumbBar}>
            <button className={styles.backBtn} onClick={() => navigate(-1)}>
              <ArrowLeft size={16} />
              <span>返回系统大厅</span>
            </button>
            <span className={styles.breadcrumbDivider}>/</span>
            <span className={styles.breadcrumbCurrent}>系统详情 - {sysTitle}</span>
          </div>

          {/* Main Card Container */}
          <div className={styles.detailContainerCard}>
            {/* 1. Header Banner Box */}
            <div className={styles.headerCardBanner}>
              <div className={styles.headerTopRow}>
                <div className={styles.iconTitleBox}>
                  <div className={styles.systemIconBg}>
                    <BarChart2 size={36} color="#ffffff" />
                  </div>
                  <div className={styles.titleArea}>
                    <div className={styles.nameRow}>
                      <h1 className={styles.sysName}>{sysTitle}</h1>
                      <span className={styles.statusPillBadge}>{sysBadge}</span>
                    </div>
                    <p className={styles.sysSubtitle}>{sysDesc}</p>
                    <div className={styles.tagPillsRow}>
                      <span className={styles.tagPill}>数据分析</span>
                      <span className={styles.tagPill}>报表工具</span>
                      <span className={styles.tagPill}>可视化</span>
                      <span className={styles.tagPill}>BI平台</span>
                      <span className={styles.tagPill}>数据查询</span>
                    </div>
                  </div>
                </div>

                <div className={styles.headerActionsGroup}>
                  <button
                    className={styles.primaryActionBtn}
                    onClick={() => window.open('https://www.fanruan.com', '_blank')}
                  >
                    <span>立即使用</span>
                    <ExternalLink size={16} />
                  </button>
                  <button
                    className={`${styles.favoriteBtn} ${isFav ? styles.favActive : ''}`}
                    onClick={() => setIsFav(!isFav)}
                  >
                    <Star size={16} fill={isFav ? '#FF7D00' : 'none'} color={isFav ? '#FF7D00' : '#4E5969'} />
                    <span>{isFav ? '已收藏' : '收藏'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Content Sections Grid */}
            <div className={styles.sectionsGrid}>
              {/* Section 1: 系统介绍 */}
              <div className={styles.sectionBlock}>
                <h3 className={styles.sectionHeading}>系统介绍</h3>
                <p className={styles.introParagraph}>
                  {sysTitle}提供企业级数据报表制作、数据分析及可视化展示能力，支持业务人员快速创建分析报表，提高数据应用效率，助力企业数据驱动决策。拥有多源数据接入、智能可视化图表、自助式数据探索及敏捷权限管控等核心优势。
                </p>
              </div>

              {/* Section 2: 当前状态 */}
              <div className={styles.sectionBlock}>
                <h3 className={styles.sectionHeading}>当前状态</h3>
                <div className={styles.statusInfoGrid}>
                  <div className={styles.statusItem}>
                    <span className={styles.statusLabel}>运行状态</span>
                    <span className={styles.statusNormalText}>🟢 运行正常</span>
                  </div>
                  <div className={styles.statusItem}>
                    <span className={styles.statusLabel}>最近更新时间</span>
                    <span className={styles.statusVal}>2026-07-01</span>
                  </div>
                  <div className={styles.statusItem}>
                    <span className={styles.statusLabel}>服务对象</span>
                    <span className={styles.statusVal}>财务部、投顾部门等</span>
                  </div>
                </div>
              </div>

              {/* Section 3: 基础信息 */}
              <div className={styles.sectionBlock}>
                <h3 className={styles.sectionHeading}>基础信息</h3>
                <div className={styles.infoFieldsGrid}>
                  <div className={styles.fieldRow}>
                    <span className={styles.fieldLabel}>系统类型</span>
                    <span className={styles.fieldValue}>数据分析平台</span>
                  </div>
                  <div className={styles.fieldRow}>
                    <span className={styles.fieldLabel}>建设部门</span>
                    <span className={styles.fieldValue}>数据中心</span>
                  </div>
                  <div className={styles.fieldRow}>
                    <span className={styles.fieldLabel}>访问方式</span>
                    <span className={styles.fieldValue}>浏览器访问 (Web)</span>
                  </div>
                  <div className={styles.fieldRow}>
                    <span className={styles.fieldLabel}>权限要求</span>
                    <span className={styles.fieldValue}>需申请开通使用</span>
                  </div>
                  <div className={styles.fieldRow}>
                    <span className={styles.fieldLabel}>上线时间</span>
                    <span className={styles.fieldValue}>2023-03-15</span>
                  </div>
                </div>
              </div>

              {/* Section 4: 联系信息 */}
              <div className={styles.sectionBlock}>
                <h3 className={styles.sectionHeading}>联系信息</h3>
                <div className={styles.contactGrid}>
                  <div className={styles.contactCard}>
                    <User size={18} color="#2662f0" />
                    <div>
                      <div className={styles.contactLabel}>负责人</div>
                      <div className={styles.contactValue}>张三</div>
                    </div>
                  </div>

                  <div className={styles.contactCard}>
                    <Phone size={18} color="#2662f0" />
                    <div>
                      <div className={styles.contactLabel}>联系电话</div>
                      <div className={styles.contactValue}>021-8888 8888</div>
                    </div>
                  </div>

                  <div className={styles.contactCard}>
                    <Mail size={18} color="#2662f0" />
                    <div>
                      <div className={styles.contactLabel}>联系邮箱</div>
                      <div className={styles.contactValue}>data@company.com</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Footer Action Bar */}
            <div className={styles.bottomFooterBar}>
              <button className={styles.cancelFooterBtn} onClick={() => navigate(-1)}>
                取消
              </button>
              <button
                className={styles.useFooterBtn}
                onClick={() => window.open('https://www.fanruan.com', '_blank')}
              >
                <span>立即使用</span>
                <ExternalLink size={16} />
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

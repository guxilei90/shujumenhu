import React, { useState } from 'react';
import styles from './SystemModal.module.css';
import { SystemCardData } from '../../types/portal';
import { SystemLogo } from '../Illustrations/SystemLogos';
import { X, Star, ArrowUpRight } from 'lucide-react';

interface SystemModalProps {
  system: SystemCardData | { id?: string; title: string; description?: string; iconType?: string; isFavorite?: boolean } | null;
  onClose: () => void;
  onToggleFavorite?: (id: string, isFav: boolean) => void;
  hasPermission?: boolean; // 权限状态
}

export const SystemModal: React.FC<SystemModalProps> = ({ system, onClose, onToggleFavorite, hasPermission = false }) => {
  if (!system) return null;

  const cardData = system as SystemCardData;
  const sysId = cardData.id || 'sys-default';
  const iconType = cardData.iconType || 'orangeF';
  const title = system.title;
  const description = system.description || '统一企业级数据管理与数据可视化平台';
  const badge = cardData.statusBadge || '常用';

  const [isFav, setIsFav] = useState<boolean>(!!cardData.isFavorite);

  const handleFavClick = () => {
    const nextFav = !isFav;
    setIsFav(nextFav);
    if (onToggleFavorite) {
      onToggleFavorite(sysId, nextFav);
    }
  };

  const handleUseSystem = () => {
    alert(`正在进入系统: ${title}`);
    onClose();
  };

  // Detailed info with sensible fallbacks matching exact mockup
  const details = cardData.details || {};
  const tags = details.tags || ['数据分析', '报表工具', '可视化', 'BI平台'];
  const intro =
    details.intro ||
    `${title}提供企业级数据报表制作、数据分析及可视化展示能力，支持业务人员快速创建分析报表，提高数据应用效率，助力企业数据驱动决策。`;
  const statusText = details.statusText || '运行正常';
  const lastUpdated = details.lastUpdated || '2026-07-01';
  const targetDepts = details.targetDepts || '财务部、投顾部门等';
  const systemType = details.systemType || cardData.categoryTag || '数据分析平台';
  const ownerDept = details.ownerDept || '数据中心';
  const accessMethod = details.accessMethod || '浏览器访问 (Web)';
  const accessRequirement = details.accessRequirement || '需申请开通使用';
  const launchDate = details.launchDate || '2023-03-15';
  const contactName = details.contactName || '张三';
  const contactPhone = details.contactPhone || '021-8888 8888';
  const contactEmail = details.contactEmail || 'data@company.com';

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className={styles.drawerHeader}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h3 className={styles.headerTitle}>系统详情</h3>
            <a
              href={`/#/system-detail/${encodeURIComponent(title)}`}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: '12px', color: '#2662F0', textDecoration: 'none' }}
            >
              打开独立详情页 ↗
            </a>
          </div>
          <button className={styles.closeBtn} onClick={onClose} title="关闭">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Drawer Body */}
        <div className={styles.drawerBody}>
          {/* Top Profile Banner Box */}
          <div className={styles.profileBox}>
            <div className={styles.profileTopRow}>
              <div className={styles.logoWrapper}>
                <SystemLogo type={iconType} size={48} />
              </div>
              <div className={styles.profileInfo}>
                <div className={styles.titleRow}>
                  <h4 className={styles.sysTitle}>{title}</h4>
                  {badge && <span className={styles.badgeTag}>{badge}</span>}
                </div>
                <p className={styles.sysDesc}>{description}</p>
              </div>
            </div>

            {/* Tags Pills */}
            <div className={styles.tagsRow}>
              {tags.map((tag, idx) => (
                <span key={idx} className={styles.tagPill}>
                  {tag}
                </span>
              ))}
            </div>

            {/* Profile Action Buttons */}
            <div className={styles.profileActions}>
              <button className={styles.primaryUseBtn} onClick={handleUseSystem}>
                <span>{hasPermission ? '立即使用' : '申请使用'}</span>
                <ArrowUpRight size={16} />
              </button>

              <button
                className={`${styles.favBtn} ${isFav ? styles.favBtnActive : ''}`}
                onClick={handleFavClick}
              >
                <Star size={16} fill={isFav ? '#FF7D00' : 'none'} color={isFav ? '#FF7D00' : '#1D2129'} />
                <span>{isFav ? '已收藏' : '收藏'}</span>
              </button>
            </div>
          </div>

          {/* Section 1: 系统介绍 */}
          <div className={styles.sectionBlock}>
            <h5 className={styles.sectionHeading}>系统介绍</h5>
            <p className={styles.introText}>{intro}</p>
          </div>

          {/* Section 2: 当前状态 */}
          <div className={styles.sectionBlock}>
            <h5 className={styles.sectionHeading}>当前状态</h5>
            <div className={styles.statusCard}>
              <div className={styles.statusRow}>
                <div className={styles.statusLeft}>
                  <span className={styles.greenDot} />
                  <span className={styles.statusText}>{statusText}</span>
                </div>
                <div className={styles.infoRow} style={{ gap: '6px' }}>
                  <span className={styles.infoLabel}>最近更新</span>
                  <span className={styles.infoVal}>{lastUpdated}</span>
                </div>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>服务对象</span>
                <span className={styles.infoVal}>{targetDepts}</span>
              </div>
            </div>
          </div>

          {/* Section 3: 基本信息 */}
          <div className={styles.sectionBlock}>
            <h5 className={styles.sectionHeading}>基本信息</h5>
            <div className={styles.infoList}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>系统类型</span>
                <span className={styles.infoVal}>{systemType}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>建设部门</span>
                <span className={styles.infoVal}>{ownerDept}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>访问方式</span>
                <span className={styles.infoVal}>{accessMethod}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>权限要求</span>
                <span className={styles.infoVal}>{accessRequirement}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>上线时间</span>
                <span className={styles.infoVal}>{launchDate}</span>
              </div>
            </div>
          </div>

          {/* Section 4: 联系信息 */}
          <div className={styles.sectionBlock}>
            <h5 className={styles.sectionHeading}>联系信息</h5>
            <div className={styles.infoList}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>负责人</span>
                <span className={styles.infoVal}>{contactName}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>联系电话</span>
                <span className={styles.infoVal}>{contactPhone}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>联系邮箱</span>
                <span className={styles.infoVal}>{contactEmail}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className={styles.drawerFooter}>
          <button className={styles.cancelBtn} onClick={onClose}>
            取消
          </button>
          <button className={styles.footerUseBtn} onClick={handleUseSystem}>
            <span>{hasPermission ? '立即使用' : '申请使用'}</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import styles from './PersonalCenterPage.module.css';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import { SystemModal } from '../components/SystemModal/SystemModal';
import { SystemLogo } from '../components/Illustrations/SystemLogos';
import { findSystemCardByTitle } from '../data/portalData';
import { SystemCardData } from '../types/portal';
import { useNavigate } from 'react-router-dom';
import {
  Bookmark,
  ChevronRight,
  ShieldCheck,
  FileText,
  Bell,
  Clock,
  ChevronDown,
  Sparkles,
  Edit3,
  BadgeCheck,
  BarChart2,
  Database,
  Folder,
  Share2,
  Bot,
  Layers,
  FileCheck,
  User,
  ArrowLeft,
  UserCheck
} from 'lucide-react';

export const PersonalCenterPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedSystem, setSelectedSystem] = useState<SystemCardData | { title: string } | null>(null);
  const [showAllPerms, setShowAllPerms] = useState(false);

  const handleAppClick = (title: string) => {
    const matched = findSystemCardByTitle(title);
    setSelectedSystem(
      matched || {
        title,
        description: `${title} - 快捷系统访问`,
      }
    );
  };

  return (
    <div className={styles.layout}>
      <Sidebar activeId="user-center" onSelect={() => {}} />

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
            <span className={styles.breadcrumbCurrent}>个人中心</span>
          </div>

          {/* Top Row: Left User Profile Card + Right My Applications & My Permissions */}
          <div className={styles.topGrid}>
            {/* Left: User Profile & Usage Stats Card */}
            <div className={styles.userProfileCard}>
              <div className={styles.profileBanner}>
                <button className={styles.editProfileBtn} title="编辑资料">
                  <Edit3 size={14} />
                </button>
                <div className={styles.bannerDecor1} />
                <div className={styles.bannerDecor2} />
                <div className={styles.bannerDecor3} />
                <div className={styles.bannerDecor4} />
                <div className={styles.bannerDecor5} />
              </div>

              {/* Dark Vector Icon Avatar (Replaces photo) */}
              <div className={styles.userAvatarWrapper}>
                <div className={styles.userAvatarDarkCircle}>
                  <User size={36} color="#ffffff" />
                </div>
              </div>

              <div className={styles.userInfoBox}>
                <div className={styles.userNameRow}>
                  <h2 className={styles.userName}>张云雅</h2>
                  <BadgeCheck size={18} className={styles.verifiedIcon} />
                </div>
                <p className={styles.userRole}>数据分析专家</p>
                <p className={styles.userDept}>投顾业务部 | 员工编号：EMP-8029</p>
              </div>

              <div className={styles.portalUsageBox}>
                <h4 className={styles.usageTitle}>门户使用概览</h4>
                <div className={styles.statCardsRow}>
                  <div className={styles.statCard}>
                    <div className={styles.statIconBadgeBlue}>
                      <Bookmark size={18} />
                    </div>
                    <div>
                      <div className={styles.statValue}>12</div>
                      <div className={styles.statLabel}>收藏系统</div>
                    </div>
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statIconBadgeGreen}>
                      <ShieldCheck size={18} />
                    </div>
                    <div>
                      <div className={styles.statValue}>6</div>
                      <div className={styles.statLabel}>已通权限</div>
                    </div>
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statIconBadgeOrange}>
                      <Clock size={18} />
                    </div>
                    <div>
                      <div className={styles.statValue}>2</div>
                      <div className={styles.statLabel}>审批中</div>
                    </div>
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statIconBadgePurple}>
                      <BarChart2 size={18} />
                    </div>
                    <div>
                      <div className={styles.statValue}>8</div>
                      <div className={styles.statLabel}>最近访问</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: My Applications & My Permissions */}
            <div className={styles.rightTopCol}>
              {/* Card 1: 我的应用 */}
              <div className={styles.cardBlock}>
                <div className={styles.cardHeader}>
                  <div className={styles.headerLeft}>
                    <Bookmark size={18} className={styles.headerIconBlue} />
                    <h3 className={styles.cardTitle}>我的应用</h3>
                  </div>
                  <button className={styles.viewMoreBtn}>
                    <span>全部收藏 (8)</span>
                    <ChevronRight size={16} />
                  </button>
                </div>

                <div className={styles.appListRow}>
                  <div
                    className={styles.appCard}
                    onClick={() => handleAppClick('帆软-分析平台')}
                  >
                    <SystemLogo type="orangeF" size={36} />
                    <span className={styles.appName}>帆软-分析平台</span>
                    <span className={styles.appVisitTime}>最近访问: 今天 10:32</span>
                  </div>

                  <div
                    className={styles.appCard}
                    onClick={() => handleAppClick('财务主数据')}
                  >
                    <SystemLogo type="orangeF" size={36} />
                    <span className={styles.appName}>财务主数据</span>
                    <span className={styles.appVisitTime}>最近访问: 昨天 16:20</span>
                  </div>

                  <div
                    className={styles.appCard}
                    onClick={() => handleAppClick('财务管理系统FMS')}
                  >
                    <SystemLogo type="blueChart" size={36} />
                    <span className={styles.appName}>财务管理系统FMS</span>
                    <span className={styles.appVisitTime}>最近访问: 07-25 14:18</span>
                  </div>

                  <div
                    className={styles.appCard}
                    onClick={() => handleAppClick('数据资产管控平台')}
                  >
                    <SystemLogo type="greenDoc" size={36} />
                    <span className={styles.appName}>数据资产管控平台</span>
                    <span className={styles.appVisitTime}>最近访问: 07-24 11:05</span>
                  </div>

                  <div
                    className={styles.appCard}
                    onClick={() => handleAppClick('智能问答')}
                  >
                    <SystemLogo type="greenAi" size={36} />
                    <span className={styles.appName}>智能问答</span>
                    <span className={styles.appVisitTime}>最近访问: 07-23 09:30</span>
                  </div>
                </div>
              </div>

              {/* Card 2: 我的权限 */}
              <div className={styles.cardBlock}>
                <div className={styles.cardHeader}>
                  <div className={styles.headerLeft}>
                    <ShieldCheck size={18} className={styles.headerIconBlue} />
                    <h3 className={styles.cardTitle}>我的权限</h3>
                  </div>
                  <button className={styles.viewMoreBtn}>
                    <span>全部系统权限</span>
                    <ChevronRight size={16} />
                  </button>
                </div>

                <div className={styles.permissionsGrid}>
                  {/* Status 1: 已开通 */}
                  <div className={styles.permCol}>
                    <div className={styles.permColHeader}>
                      <span className={styles.dotGreen} />
                      <span className={styles.permColTitle}>已开通 (6)</span>
                    </div>

                    <div className={styles.permList}>
                      <div className={styles.permItemRow}>
                        <div className={styles.permItemLeft}>
                          <SystemLogo type="orangeF" size={24} />
                          <span className={styles.permSysName}>帆软-分析平台</span>
                        </div>
                        <span className={styles.permExpiry}>有效期至: 2026-12-31</span>
                        <span className={styles.dotGreenMini} />
                      </div>

                      <div className={styles.permItemRow}>
                        <div className={styles.permItemLeft}>
                          <SystemLogo type="orangeF" size={24} />
                          <span className={styles.permSysName}>财务主数据</span>
                        </div>
                        <span className={styles.permExpiry}>有效期至: 2026-12-31</span>
                        <span className={styles.dotGreenMini} />
                      </div>

                      <div className={styles.permItemRow}>
                        <div className={styles.permItemLeft}>
                          <SystemLogo type="blueChart" size={24} />
                          <span className={styles.permSysName}>财务管理系统FMS</span>
                        </div>
                        <span className={styles.permExpiry}>有效期至: 2026-12-31</span>
                        <span className={styles.dotGreenMini} />
                      </div>

                      {showAllPerms && (
                        <>
                          <div className={styles.permItemRow}>
                            <div className={styles.permItemLeft}>
                              <SystemLogo type="greenDoc" size={24} />
                              <span className={styles.permSysName}>数据资产管控平台</span>
                            </div>
                            <span className={styles.permExpiry}>有效期至: 2026-12-31</span>
                            <span className={styles.dotGreenMini} />
                          </div>
                          <div className={styles.permItemRow}>
                            <div className={styles.permItemLeft}>
                              <SystemLogo type="greenAi" size={24} />
                              <span className={styles.permSysName}>智能问答</span>
                            </div>
                            <span className={styles.permExpiry}>有效期至: 2026-12-31</span>
                            <span className={styles.dotGreenMini} />
                          </div>
                        </>
                      )}

                      <button
                        className={styles.expandToggleBtn}
                        onClick={() => setShowAllPerms(!showAllPerms)}
                      >
                        <span>{showAllPerms ? '收起' : '展开全部'}</span>
                        <ChevronDown size={14} className={showAllPerms ? styles.rotate180 : ''} />
                      </button>
                    </div>
                  </div>

                  {/* Right side of Permissions: 审批中 + 未开通 */}
                  <div className={styles.permRightSubGrid}>
                    {/* Status 2: 审批中 */}
                    <div className={styles.permColSub}>
                      <div className={styles.permColHeader}>
                        <span className={styles.dotOrange} />
                        <span className={styles.permColTitle}>审批中 (2)</span>
                      </div>

                      <div className={styles.permList}>
                        <div className={styles.permItemRowCompact}>
                          <div className={styles.permItemLeft}>
                            <div className={`${styles.miniIconBox} ${styles.bgBlue}`}>
                              <Layers size={14} color="#ffffff" />
                            </div>
                            <span className={styles.permSysName}>数据治理平台</span>
                          </div>
                          <span className={styles.permTimeText}>申请时间: 2026-07-26</span>
                        </div>

                        <div className={styles.permItemRowCompact}>
                          <div className={styles.permItemLeft}>
                            <div className={`${styles.miniIconBox} ${styles.bgPurple}`}>
                              <FileCheck size={14} color="#ffffff" />
                            </div>
                            <span className={styles.permSysName}>合同智能审查系统</span>
                          </div>
                          <span className={styles.permTimeText}>申请时间: 2026-07-25</span>
                        </div>
                      </div>
                    </div>

                    {/* Status 3: 未开通 */}
                    <div className={styles.permColSubBottom}>
                      <div className={styles.permColHeader}>
                        <span className={styles.dotGray} />
                        <span className={styles.permColTitle}>未开通 (3)</span>
                      </div>
                      <button className={styles.applyMoreBtn}>
                        <span>申请更多权限</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Left My Applications Table + Right System Notifications */}
          <div className={styles.bottomGrid}>
            {/* Card 3: 我的申请 */}
            <div className={styles.cardBlock}>
              <div className={styles.cardHeader}>
                <div className={styles.headerLeft}>
                  <FileText size={18} className={styles.headerIconBlue} />
                  <h3 className={styles.cardTitle}>我的申请</h3>
                </div>
                <button className={styles.viewMoreBtn}>
                  <span>全部申请</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className={styles.tableResponsive}>
                <table className={styles.appTable}>
                  <thead>
                    <tr>
                      <th>申请系统</th>
                      <th>申请时间 ↕</th>
                      <th>状态</th>
                      <th style={{ textAlign: 'right' }}>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={styles.sysNameTd}>数据治理平台</td>
                      <td className={styles.timeTd}>2026-07-26</td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles.badgePending}`}>
                          审批中
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button className={styles.actionBtn}>查看</button>
                      </td>
                    </tr>
                    <tr>
                      <td className={styles.sysNameTd}>财务主数据</td>
                      <td className={styles.timeTd}>2026-07-20</td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles.badgeApproved}`}>
                          已通过
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button className={styles.actionBtn}>查看</button>
                      </td>
                    </tr>
                    <tr>
                      <td className={styles.sysNameTd}>AI智能应用平台</td>
                      <td className={styles.timeTd}>2026-07-18</td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles.badgeApproved}`}>
                          已通过
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button className={styles.actionBtn}>查看</button>
                      </td>
                    </tr>
                    <tr>
                      <td className={styles.sysNameTd}>中后台数据资产</td>
                      <td className={styles.timeTd}>2026-07-15</td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles.badgeRejected}`}>
                          已拒绝
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button className={styles.actionBtn}>查看</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Card 4: 系统通知 */}
            <div className={styles.cardBlock}>
              <div className={styles.cardHeader}>
                <div className={styles.headerLeft}>
                  <Bell size={18} className={styles.headerIconBlue} />
                  <h3 className={styles.cardTitle}>系统通知</h3>
                </div>
                <button className={styles.viewMoreBtn}>
                  <span>全部通知</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className={styles.notificationList}>
                <div className={styles.notifItem}>
                  <div className={`${styles.notifIconBox} ${styles.notifBgBlue}`}>
                    <Bell size={16} color="#2662F0" />
                  </div>
                  <div className={styles.notifContent}>
                    <div className={styles.notifTitleRow}>
                      <h5 className={styles.notifHeading}>
                        帆软分析平台将于今晚22:00-23:00进行系统维护
                      </h5>
                      <span className={styles.notifTime}>10:30</span>
                    </div>
                    <p className={styles.notifDesc}>
                      维护期间可能影响使用，请提前做好工作安排。
                    </p>
                  </div>
                </div>

                <div className={styles.notifItem}>
                  <div className={`${styles.notifIconBox} ${styles.notifBgPurple}`}>
                    <Database size={16} color="#722ED1" />
                  </div>
                  <div className={styles.notifContent}>
                    <div className={styles.notifTitleRow}>
                      <h5 className={styles.notifHeading}>数据资产平台新增财务指标库</h5>
                      <span className={styles.notifTime}>昨天 15:20</span>
                    </div>
                    <p className={styles.notifDesc}>
                      已新增2024年Q2财务指标数据，点击查看详情。
                    </p>
                  </div>
                </div>

                <div className={styles.notifItem}>
                  <div className={`${styles.notifIconBox} ${styles.notifBgGreen}`}>
                    <Sparkles size={16} color="#00B42A" />
                  </div>
                  <div className={styles.notifContent}>
                    <div className={styles.notifTitleRow}>
                      <h5 className={styles.notifHeading}>财务管理系统FMS功能更新通知</h5>
                      <span className={styles.notifTime}>07-24 09:15</span>
                    </div>
                    <p className={styles.notifDesc}>
                      新增预算分析模块，提升预算管理效率。
                    </p>
                  </div>
                </div>

                <button className={styles.moreNotifBtn}>
                  <span>查看更多</span>
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Detail Drawer */}
      <SystemModal
        system={selectedSystem}
        onClose={() => setSelectedSystem(null)}
      />
    </div>
  );
};

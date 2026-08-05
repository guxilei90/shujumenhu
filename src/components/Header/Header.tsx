import React from 'react';
import styles from './Header.module.css';
import { Bell, Search, LogOut, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = () => {
    const path = location.pathname;
    if (path.startsWith('/personal-center')) return 'personal';
    if (path.startsWith('/portal-operation')) return 'operation';
    return 'home';
  };

  const activeTab = getActiveTab();

  return (
    <header className={styles.header}>
      {/* Navigation Tabs */}
      <div className={styles.leftTabs}>
        <div
          className={`${styles.tabItem} ${activeTab === 'home' ? styles.tabActive : ''}`}
          onClick={() => navigate('/')}
        >
          首页
        </div>
        <div
          className={`${styles.tabItem} ${activeTab === 'personal' ? styles.tabActive : ''}`}
          onClick={() => navigate('/personal-center')}
        >
          个人中心
        </div>
        <div
          className={`${styles.tabItem} ${activeTab === 'operation' ? styles.tabActive : ''}`}
          onClick={() => navigate('/portal-operation')}
        >
          <span>门户运营</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className={styles.rightControls}>
        <div className={styles.iconBtn} title="搜索系统或资产">
          <Search size={18} />
        </div>

        <div className={styles.iconBtn} title="消息通知">
          <Bell size={18} />
          <span className={styles.badgeNum}>12</span>
        </div>

        <div className={styles.userProfileBtn} onClick={() => navigate('/personal-center')} title="个人中心 (张云雅)">
          <div className={styles.darkAvatarCircle}>
            <User size={15} color="#ffffff" />
          </div>
          <span className={styles.userNameHeader}>张云雅</span>
        </div>

        <div className={styles.logoutBtn} onClick={() => alert('已安全退出账号')}>
          <LogOut size={16} />
          <span>退出</span>
        </div>
      </div>
    </header>
  );
};

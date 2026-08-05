import React from 'react';
import styles from './Sidebar.module.css';
import { sidebarMenuGroups } from '../../data/portalData';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Box, 
  FolderHeart, 
  Users, 
  Menu as MenuIcon, 
  Wrench, 
  FileText,
  User
} from 'lucide-react';

interface SidebarProps {
  activeId?: string;
  onSelect?: (id: string) => void;
  collapsed?: boolean;
  onToggle?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeId, onSelect }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleItemClick = (id: string) => {
    if (id === 'home') {
      navigate('/');
    } else if (id === 'entrance') {
      navigate('/system-entrance');
    } else if (id === 'favorites') {
      navigate('/my-favorites');
    } else if (id === 'user-center' || id === 'personal') {
      navigate('/personal-center');
    } else if (id === 'user-mgmt') {
      navigate('/system/user-management');
    } else if (id === 'menu-mgmt') {
      navigate('/system/menu-management');
    } else if (id === 'sys-maintenance') {
      navigate('/system/sys-maintenance');
    } else if (id === 'operation-logs') {
      navigate('/system/operation-logs');
    }

    if (onSelect) {
      onSelect(id);
    }
  };

  const isItemActive = (itemId: string) => {
    const path = location.pathname;
    if (itemId === 'home' && path === '/') return true;
    if (itemId === 'entrance' && path === '/system-entrance') return true;
    if (itemId === 'favorites' && path === '/my-favorites') return true;
    if (itemId === 'user-mgmt' && path === '/system/user-management') return true;
    if (itemId === 'menu-mgmt' && path === '/system/menu-management') return true;
    if (itemId === 'sys-maintenance' && path === '/system/sys-maintenance') return true;
    if (itemId === 'operation-logs' && path === '/system/operation-logs') return true;
    if (activeId === itemId) return true;
    return false;
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'LayoutDashboard': return <LayoutDashboard className={styles.navIcon} />;
      case 'Box': return <Box className={styles.navIcon} />;
      case 'FolderHeart': return <FolderHeart className={styles.navIcon} />;
      case 'Users': return <Users className={styles.navIcon} />;
      case 'Menu': return <MenuIcon className={styles.navIcon} />;
      case 'Wrench': return <Wrench className={styles.navIcon} />;
      case 'FileText': return <FileText className={styles.navIcon} />;
      default: return <LayoutDashboard className={styles.navIcon} />;
    }
  };

  return (
    <aside className={styles.sidebar}>
      {/* Logo Header */}
      <div className={styles.userContainer} onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <img
          src="https://minimax-algeng-chat-tts.oss-cn-wulanchabu.aliyuncs.com/ccv2%2F2026-08-04%2FMiniMax-M2.7%2F2046762778588353085%2Ff3e872f3cf6c9f4c9b975db1133e795293292ce0d0230dc4fcc51291f74d3d62..png?Expires=1785906795&OSSAccessKeyId=LTAI5tGLnRTkBjLuYPjNcKQ8&Signature=C9CwHTd7z%2FRHe9plhVAlqBxZxnQ%3D"
          alt="天风证券"
          className={styles.logoImg}
        />
        <span className={styles.userName}>天风证券数据门户</span>
      </div>

      {/* Navigation Sections */}
      <nav className={styles.navSection}>
        {sidebarMenuGroups.map((group, groupIdx) => (
          <React.Fragment key={groupIdx}>
            {group.groupName && (
              <div className={styles.groupTitle}>{group.groupName}</div>
            )}
            {group.items.map((item) => {
              const isActive = isItemActive(item.id);
              return (
                <div
                  key={item.id}
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                  onClick={() => handleItemClick(item.id)}
                >
                  {renderIcon(item.icon)}
                  <span>{item.title}</span>
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </nav>
    </aside>
  );
};


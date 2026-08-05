/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { DataPortalPage } from './pages/DataPortalPage';
import { PersonalCenterPage } from './pages/PersonalCenterPage';
import { PortalOperationPage } from './pages/PortalOperationPage';
import { SystemDetailPage } from './pages/SystemDetailPage';
import { SystemEntrancePage } from './pages/SystemEntrancePage';
import { MyFavoritesPage } from './pages/MyFavoritesPage';
import { UserManagementPage } from './pages/UserManagementPage';
import { MenuManagementPage } from './pages/MenuManagementPage';
import { SystemMaintenancePage } from './pages/SystemMaintenancePage';
import { OperationLogsPage } from './pages/OperationLogsPage';

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<DataPortalPage />} />
        <Route path="/system-entrance" element={<SystemEntrancePage />} />
        <Route path="/my-favorites" element={<MyFavoritesPage />} />
        <Route path="/personal-center" element={<PersonalCenterPage />} />
        <Route path="/portal-operation" element={<PortalOperationPage />} />
        <Route path="/system-detail/:id" element={<SystemDetailPage />} />

        {/* System Management Sub-menus */}
        <Route path="/system/user-management" element={<UserManagementPage />} />
        <Route path="/system/menu-management" element={<MenuManagementPage />} />
        <Route path="/system/sys-maintenance" element={<SystemMaintenancePage />} />
        <Route path="/system/operation-logs" element={<OperationLogsPage />} />

        <Route path="*" element={<DataPortalPage />} />
      </Routes>
    </HashRouter>
  );
}



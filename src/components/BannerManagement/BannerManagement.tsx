import React, { useState, useEffect } from 'react';
import styles from './BannerManagement.module.css';
import { BannerIllustration } from '../Illustrations/BannerIllustration';
import { DataAnalysisIllustration } from '../Illustrations/DataAnalysisIllustration';
import { DataAssetsIllustration } from '../Illustrations/DataAssetsIllustration';
import { CoreBusinessIllustration } from '../Illustrations/CoreBusinessIllustration';
import { AISmartIllustration } from '../Illustrations/AISmartIllustration';
import { BannerConfig, loadBannerConfig, saveBannerConfig, defaultBannerConfig } from '../../data/bannerConfig';
import { Image, Layout } from 'lucide-react';

type TabType = 'main' | 'sections';

const CATEGORY_LABELS: Record<string, string> = {
  analysis: '数据分析类',
  assets: '数据资产类',
  business: '数据系统类',
  ai: '智能应用类',
};

const BG_COLORS = [
  'linear-gradient(180deg, #F0F6FF 0%, #EBF2FF 100%)',
  'linear-gradient(180deg, #EFF4FF 0%, #E8F0FE 100%)',
  'linear-gradient(180deg, #F4F3FF 0%, #EDEAFF 100%)',
  'linear-gradient(180deg, #EEF7FE 0%, #E6F3FE 100%)',
  'linear-gradient(180deg, #FFF7E6 0%, #FFF3CC 100%)',
  'linear-gradient(180deg, #F6FFED 0%, #E8F8D4 100%)',
];

export const BannerManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('main');
  const [config, setConfig] = useState<BannerConfig>(() => loadBannerConfig());
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setConfig(loadBannerConfig());
  }, []);

  const handleSave = () => {
    saveBannerConfig(config);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
    window.dispatchEvent(new Event('bannerConfigChanged'));
  };

  const handleReset = () => {
    if (confirm('确定要重置所有配置吗？此操作不可恢复。')) {
      saveBannerConfig(defaultBannerConfig);
      setConfig(defaultBannerConfig);
      window.dispatchEvent(new Event('bannerConfigChanged'));
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }
  };

  const updateMainBanner = (field: string, value: string | number) => {
    setConfig((prev) => ({
      ...prev,
      mainBanner: { ...prev.mainBanner, [field]: value },
    }));
  };

  const updateSection = (categoryId: string, field: string, value: string | number) => {
    setConfig((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [categoryId]: { ...prev.sections[categoryId as keyof typeof prev.sections], [field]: value },
      },
    }));
  };

  const renderIllustration = (type: string) => {
    switch (type) {
      case 'analysis': return <DataAnalysisIllustration />;
      case 'assets': return <DataAssetsIllustration />;
      case 'business': return <CoreBusinessIllustration />;
      case 'ai': return <AISmartIllustration />;
      default: return <DataAnalysisIllustration />;
    }
  };

  return (
    <div className={styles.container}>
      {/* Tab Navigation */}
      <div className={styles.tabNav}>
        <button
          className={`${styles.tabBtn} ${activeTab === 'main' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('main')}
        >
          <Image size={16} style={{ marginRight: 6 }} />
          主 Banner
        </button>
        <button
          className={`${styles.tabBtn} ${activeTab === 'sections' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('sections')}
        >
          <Layout size={16} style={{ marginRight: 6 }} />
          分类配置
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'main' && (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>
            <Image size={18} />
            首页主 Banner 配置
          </h3>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Banner 标题</label>
            <input
              type="text"
              className={styles.formInput}
              value={config.mainBanner.title}
              onChange={(e) => updateMainBanner('title', e.target.value)}
              placeholder="输入 Banner 标题"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Banner 副标题</label>
            <input
              type="text"
              className={styles.formInput}
              value={config.mainBanner.subtitle}
              onChange={(e) => updateMainBanner('subtitle', e.target.value)}
              placeholder="输入 Banner 副标题"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>按钮文字</label>
            <input
              type="text"
              className={styles.formInput}
              value={config.mainBanner.buttonText}
              onChange={(e) => updateMainBanner('buttonText', e.target.value)}
              placeholder="如：立即使用"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>装饰图片 URL（透明 PNG）</label>
            <input
              type="text"
              className={styles.formInput}
              value={config.mainBanner.imageUrl || ''}
              onChange={(e) => updateMainBanner('imageUrl', e.target.value)}
              placeholder="输入图片地址，如 https://example.com/banner.png"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>图片宽度 (px)</label>
              <input
                type="number"
                className={styles.formInput}
                value={config.mainBanner.imageWidth || 400}
                onChange={(e) => updateMainBanner('imageWidth', parseInt(e.target.value) || 400)}
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>图片高度 (px)</label>
              <input
                type="number"
                className={styles.formInput}
                value={config.mainBanner.imageHeight || 300}
                onChange={(e) => updateMainBanner('imageHeight', parseInt(e.target.value) || 300)}
              />
            </div>
          </div>

          {config.mainBanner.imageUrl && (
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>图片预览</label>
              <img
                src={config.mainBanner.imageUrl}
                alt="预览"
                style={{
                  maxWidth: config.mainBanner.imageWidth || 400,
                  maxHeight: config.mainBanner.imageHeight || 300,
                  objectFit: 'contain',
                }}
              />
            </div>
          )}

          {/* Preview */}
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>效果预览</label>
            <div style={{
              background: 'linear-gradient(180deg, #F0F6FF 0%, #EBF2FF 100%)',
              borderRadius: 12,
              padding: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 40,
              minHeight: 200,
              position: 'relative',
            }}>
              <div style={{ flex: 1, zIndex: 1 }}>
                <h2 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px 0', color: '#1d2129' }}>
                  {config.mainBanner.title}
                </h2>
                <p style={{ fontSize: 14, color: '#4e5969', margin: '0 0 16px 0' }}>
                  {config.mainBanner.subtitle}
                </p>
                <div style={{ display: 'flex', gap: 20 }}>
                  {config.mainBanner.features.map((f, i) => (
                    <span key={i} style={{ fontSize: 13, color: '#4e5969' }}>{f.text}</span>
                  ))}
                </div>
                <button style={{
                  marginTop: 16,
                  padding: '10px 20px',
                  background: '#1d2129',
                  color: '#fff',
                  borderRadius: 8,
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                }}>
                  {config.mainBanner.buttonText} ↗
                </button>
              </div>
              {config.mainBanner.imageUrl ? (
                <img
                  src={config.mainBanner.imageUrl}
                  alt="装饰"
                  style={{
                    width: config.mainBanner.imageWidth || 400,
                    height: config.mainBanner.imageHeight || 300,
                    objectFit: 'contain',
                    position: 'absolute',
                    right: 0,
                    bottom: 0,
                    zIndex: 0,
                  }}
                />
              ) : (
                <div style={{ opacity: 0.8, zIndex: 1 }}>
                  <BannerIllustration />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sections' && (
        <div className={styles.sectionsGrid}>
          {(Object.keys(config.sections) as Array<keyof typeof config.sections>).map((categoryId) => (
            <div key={categoryId} className={styles.sectionCard}>
              <div className={styles.sectionCardTitle}>
                {CATEGORY_LABELS[categoryId]}
                <span className={styles.badge}>{categoryId}</span>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>标题</label>
                <input
                  type="text"
                  className={styles.formInput}
                  value={config.sections[categoryId].title}
                  onChange={(e) => updateSection(categoryId, 'title', e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>副标题</label>
                <input
                  type="text"
                  className={styles.formInput}
                  value={config.sections[categoryId].subtitle}
                  onChange={(e) => updateSection(categoryId, 'subtitle', e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>背景颜色</label>
                <div className={styles.colorPicker}>
                  {BG_COLORS.map((color, i) => (
                    <div
                      key={i}
                      className={`${styles.colorOption} ${config.sections[categoryId].bgColor === color ? styles.colorOptionSelected : ''}`}
                      style={{ background: color }}
                      onClick={() => updateSection(categoryId, 'bgColor', color)}
                      title={`方案 ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>装饰图片 URL（透明 PNG）</label>
                <input
                  type="text"
                  className={styles.formInput}
                  value={config.sections[categoryId].imageUrl || ''}
                  onChange={(e) => updateSection(categoryId, 'imageUrl', e.target.value)}
                  placeholder="输入图片地址"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>宽度</label>
                  <input
                    type="number"
                    className={styles.formInput}
                    value={config.sections[categoryId].imageWidth || 300}
                    onChange={(e) => updateSection(categoryId, 'imageWidth', parseInt(e.target.value) || 300)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>高度</label>
                  <input
                    type="number"
                    className={styles.formInput}
                    value={config.sections[categoryId].imageHeight || 200}
                    onChange={(e) => updateSection(categoryId, 'imageHeight', parseInt(e.target.value) || 200)}
                  />
                </div>
              </div>

              {config.sections[categoryId].imageUrl && (
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>图片预览</label>
                  <img
                    src={config.sections[categoryId].imageUrl}
                    alt="预览"
                    style={{
                      maxWidth: config.sections[categoryId].imageWidth || 300,
                      maxHeight: config.sections[categoryId].imageHeight || 200,
                      objectFit: 'contain',
                    }}
                  />
                </div>
              )}

              {/* Mini Preview */}
              <div style={{
                background: config.sections[categoryId].bgColor,
                borderRadius: 8,
                padding: 12,
                marginTop: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                minHeight: 80,
                position: 'relative',
              }}>
                {config.sections[categoryId].imageUrl ? (
                  <img
                    src={config.sections[categoryId].imageUrl}
                    alt="装饰"
                    style={{
                      width: config.sections[categoryId].imageWidth || 300,
                      height: config.sections[categoryId].imageHeight || 200,
                      objectFit: 'contain',
                      position: 'absolute',
                      right: 12,
                      bottom: 12,
                    }}
                  />
                ) : (
                  <div style={{ width: 48, height: 48, opacity: 0.6 }}>
                    {renderIllustration(config.sections[categoryId].illustrationType)}
                  </div>
                )}
                <div style={{ zIndex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1d2129' }}>
                    {config.sections[categoryId].title}
                  </div>
                  <div style={{ fontSize: 11, color: '#86909c' }}>
                    {config.sections[categoryId].subtitle}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className={styles.actions}>
        <button className={styles.btnPrimary} onClick={handleSave}>
          保存配置
        </button>
        <button className={styles.btnSecondary} onClick={handleReset}>
          重置为默认
        </button>
      </div>

      {showSuccess && (
        <div className={styles.successMsg}>
          ✅ 配置已保存，刷新页面后生效
        </div>
      )}
    </div>
  );
};

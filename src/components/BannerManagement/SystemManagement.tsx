import React, { useState, useEffect } from 'react';
import styles from './BannerManagement.module.css';
import { BannerConfig, loadBannerConfig, saveBannerConfig, CategoryId, CustomCardData, TagType, RunStatus } from '../../data/bannerConfig';
import { portalSections } from '../../data/portalData';
import { Plus, Search, Trash2, ChevronDown, ChevronRight, Settings, Sparkles, Edit2 } from 'lucide-react';

const CATEGORY_LABELS: Record<string, string> = {
  analysis: '数据分析类',
  assets: '数据资产类',
  business: '数据系统类',
  ai: 'AI智能应用类',
};

const DEFAULT_INTRO = '提供企业级数据报表制作、数据分析及可视化展示能力，支持业务人员快速创建分析报表，提高数据应用效率，助力企业数据驱动决策。拥有多源数据接入、智能可视化图表，自助式数据探索及敏捷权限管控等核心优势。';

const DEFAULT_SYSTEM_TYPE = '数据分析平台';
const DEFAULT_BUILD_DEPT = '数据中心';
const DEFAULT_ACCESS_METHOD = '浏览器访问 (Web)';
const DEFAULT_PERMISSION = '需申请开通使用';
const DEFAULT_SERVICE_OBJECT = '财务部、投顾部门等';
const DEFAULT_RUN_STATUS: RunStatus = '运行正常';
const DEFAULT_MANAGER = '张三';
const DEFAULT_CONTACT_PHONE = '021-8888 8888';
const DEFAULT_CONTACT_EMAIL = 'data@company.com';

const getDefaultFormData = (overrides?: Partial<CustomCardData>): CustomCardData => ({
	  title: '',
	  description: '',
	  categoryId: 'analysis',
	  accessUrl: '',
	  iconType: 'default',
	  isMini: false,
	  introText: '',
	  runStatus: DEFAULT_RUN_STATUS,
	  lastUpdateTime: new Date().toISOString().split('T')[0],
	  serviceObject: DEFAULT_SERVICE_OBJECT,
	  systemType: DEFAULT_SYSTEM_TYPE,
	  buildDepartment: DEFAULT_BUILD_DEPT,
	  accessMethod: DEFAULT_ACCESS_METHOD,
	  permissionRequired: DEFAULT_PERMISSION,
	  onlineTime: '2023-03-15',
	  ...overrides,
	} as CustomCardData);

export const SystemManagement: React.FC = () => {
  const [config, setConfig] = useState<BannerConfig>(() => loadBannerConfig());
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCard, setEditingCard] = useState<CustomCardData | null>(null);
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());

  // 新增系统表单状态
  const [newSystem, setNewSystem] = useState<CustomCardData>(getDefaultFormData());

  useEffect(() => {
    setConfig(loadBannerConfig());
  }, []);

  const handleSave = () => {
    saveBannerConfig(config);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
    window.dispatchEvent(new Event('bannerConfigChanged'));
  };

  const toggleCardSize = (cardId: string) => {
    setConfig((prev) => ({
      ...prev,
      cards: {
        ...prev.cards,
        [cardId]: { id: cardId, isMini: !prev.cards[cardId]?.isMini },
      },
    }));
  };

  const updateCardCategory = (cardId: string, categoryId: CategoryId) => {
    setConfig((prev) => ({
      ...prev,
      cardCategoryOverride: {
        ...prev.cardCategoryOverride,
        [cardId]: categoryId,
      },
    }));
  };

  const deleteCustomCard = (cardId: string) => {
    if (!confirm('确定要删除这个系统吗？')) return;
    setConfig((prev) => ({
      ...prev,
      customCards: prev.customCards.filter((c) => c.id !== cardId),
    }));
  };

  const updateSystemDetail = (cardId: string, detail: Partial<CustomCardData>) => {
    setConfig((prev) => ({
      ...prev,
      systemDetailOverride: {
        ...prev.systemDetailOverride,
        [cardId]: {
          ...prev.systemDetailOverride?.[cardId],
          ...detail,
        },
      },
    }));
  };

  const handleAddSystem = () => {
    if (!newSystem.title.trim()) {
      alert('请输入系统名称');
      return;
    }
    const card: CustomCardData = {
      id: `custom-${Date.now()}`,
      title: newSystem.title,
      description: newSystem.description,
      categoryId: newSystem.categoryId,
      accessUrl: newSystem.accessUrl,
      iconType: newSystem.iconType,
      statusBadge: newSystem.statusBadge,
      isMini: newSystem.isMini,
      introText: newSystem.introText,
      runStatus: newSystem.runStatus,
      lastUpdateTime: newSystem.lastUpdateTime,
      serviceObject: newSystem.serviceObject,
      systemType: newSystem.systemType,
      buildDepartment: newSystem.buildDepartment,
      accessMethod: newSystem.accessMethod,
      permissionRequired: newSystem.permissionRequired,
      onlineTime: newSystem.onlineTime,
      manager: newSystem.manager,
      contactPhone: newSystem.contactPhone,
      contactEmail: newSystem.contactEmail,
    };
    setConfig((prev) => ({
      ...prev,
      customCards: [...prev.customCards, card],
    }));
    setShowAddModal(false);
    setNewSystem(getDefaultFormData());
  };

  const handleUpdateSystem = () => {
    if (!editingCard || !editingCard.title.trim()) {
      alert('请输入系统名称');
      return;
    }
    // 如果是自定义卡片，更新 customCards
    setConfig((prev) => {
      const isCustom = prev.customCards.some((c) => c.id === editingCard.id);
      if (isCustom) {
        return {
          ...prev,
          customCards: prev.customCards.map((c) => (c.id === editingCard.id ? editingCard : c)),
        };
      }
      return prev;
    });
    // 同时更新 systemDetailOverride（覆盖任何卡片的详情）
    updateSystemDetail(editingCard.id, editingCard);
    setEditingCard(null);
  };

  const handleEditCard = (card: { id: string; title: string; description: string; [key: string]: any }) => {
    // 从 systemDetailOverride 获取已保存的覆盖数据
    const savedOverride = config.systemDetailOverride?.[card.id] || {};
    // 对于自定义卡片，从 customCards 加载完整数据
    const customCard = config.customCards.find((c) => c.id === card.id);
    // 从 portalSections 查找原始卡片数据
    let portalCard: any = null;
    for (const section of portalSections) {
      const found = section.cards.find((c) => c.id === card.id);
      if (found) { portalCard = found; break; }
    }
    const baseCard = customCard || portalCard || card;
    setEditingCard({
      ...baseCard,
      ...savedOverride,
    } as CustomCardData);
  };

  const handleAIGenerateIntro = (setForm: React.Dispatch<React.SetStateAction<CustomCardData>>) => {
    setForm((prev) => ({ ...prev, introText: DEFAULT_INTRO }));
  };

  const getCardCategory = (cardId: string, originalCategory: CategoryId): CategoryId => {
    return config.cardCategoryOverride?.[cardId] || originalCategory;
  };

  const getAllCards = () => {
    const allCards: Array<{
      id: string;
      title: string;
      description: string;
      originalCategory: CategoryId;
      isCustom: boolean;
      isMini?: boolean;
    }> = [];

    const seen = new Set<string>();
    portalSections.forEach((section) => {
      section.cards.forEach((card) => {
        if (!seen.has(card.id)) {
          seen.add(card.id);
          allCards.push({
            id: card.id,
            title: card.title,
            description: card.description,
            originalCategory: card.categoryId as CategoryId,
            isCustom: false,
            isMini: card.isMini,
          });
        }
      });
    });

    config.customCards.forEach((card) => {
      allCards.push({
        id: card.id,
        title: card.title,
        description: card.description,
        originalCategory: card.categoryId,
        isCustom: true,
        isMini: card.isMini,
      });
    });

    return allCards;
  };

  const toggleCategoryCollapse = (categoryId: string) => {
    setCollapsedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  const filteredCards = searchQuery
    ? getAllCards().filter((c) =>
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h3 className={styles.cardTitle}>
              <Settings size={18} />
              系统管理
            </h3>
            <p style={{ fontSize: 13, color: '#86909c', margin: 0 }}>
              统一管理系统卡片的大小、归属分类，以及添加新系统
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Plus size={15} />
            <span>新增系统</span>
          </button>
        </div>

        {/* Search */}
        <div className={styles.searchBox} style={{ maxWidth: 400 }}>
          <Search size={16} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="搜索系统名称..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      {/* System List */}
      {searchQuery && filteredCards ? (
        // 搜索结果视图
        <div className={styles.card}>
          <h4 style={{ margin: '0 0 12px 0', fontSize: 14, fontWeight: 600 }}>
            搜索结果 ({filteredCards.length} 个)
          </h4>
          <div className={styles.cardList}>
            {filteredCards.map((card) => {
              const currentCategory = getCardCategory(card.id, card.originalCategory);
              const isMini = config.cards[card.id]?.isMini ?? card.isMini;
              return (
                <div key={card.id} className={styles.cardListItem}>
                  <div className={styles.cardInfo}>
                    <div>
                      <div className={styles.cardTitle}>
                        {card.title}
                        {card.isCustom && (
                          <span style={{
                            fontSize: 10,
                            fontWeight: 500,
                            padding: '1px 4px',
                            borderRadius: 3,
                            background: '#e8f0ff',
                            color: '#2662f0',
                            marginLeft: 6,
                          }}>
                            自定义
                          </span>
                        )}
                      </div>
                      <div className={styles.cardDesc}>{card.description}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <select
                      className={styles.selectInput}
                      value={currentCategory}
                      onChange={(e) => updateCardCategory(card.id, e.target.value as CategoryId)}
                      style={{ minWidth: 120 }}
                    >
                      {(Object.keys(CATEGORY_LABELS) as Array<keyof typeof CATEGORY_LABELS>).map((cat) => (
                        <option key={cat} value={cat}>{CATEGORY_LABELS[cat]}</option>
                      ))}
                    </select>
                    <span className={`${styles.toggleLabel} ${!isMini ? styles.toggleLabelActive : ''}`}>
                      {isMini ? '小卡' : '大卡'}
                    </span>
                    <div
                      className={`${styles.toggle} ${!isMini ? styles.toggleActive : ''}`}
                      onClick={() => toggleCardSize(card.id)}
                    >
                      <div className={styles.toggleKnob} />
                    </div>
                    <button
                      onClick={() => handleEditCard(card)}
                      className="px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center gap-1"
                    >
                      <Edit2 size={13} />
                    </button>
                    {card.isCustom && (
                      <button
                        onClick={() => deleteCustomCard(card.id)}
                        className="px-2 py-1 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors flex items-center gap-1"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        // 分类视图
        (Object.keys(CATEGORY_LABELS) as Array<keyof typeof CATEGORY_LABELS>).map((categoryId) => {
          const allCards = getAllCards();
          const cardsInCategory = allCards.filter(
            (card) => getCardCategory(card.id, card.originalCategory) === categoryId
          );
          const isCollapsed = collapsedCategories.has(categoryId);

          return (
            <div key={categoryId} className={styles.card}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  marginBottom: isCollapsed ? 0 : 12,
                }}
                onClick={() => toggleCategoryCollapse(categoryId)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {isCollapsed ? <ChevronRight size={18} /> : <ChevronDown size={18} />}
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#1d2129' }}>
                    {CATEGORY_LABELS[categoryId]}
                  </span>
                  <span style={{
                    fontSize: 11,
                    fontWeight: 500,
                    padding: '2px 8px',
                    borderRadius: 10,
                    background: '#2662f0',
                    color: '#fff',
                  }}>
                    {cardsInCategory.length}
                  </span>
                </div>
              </div>

              {!isCollapsed && (
                <div className={styles.cardList}>
                  {cardsInCategory.map((card) => {
                    const isOverridden = config.cardCategoryOverride?.[card.id] !== undefined;
                    const isMini = config.cards[card.id]?.isMini ?? card.isMini;
                    return (
                      <div key={card.id} className={styles.cardListItem}>
                        <div className={styles.cardInfo}>
                          <div>
                            <div className={styles.cardTitle}>
                              {card.title}
                              {card.isCustom && (
                                <span style={{
                                  fontSize: 10,
                                  fontWeight: 500,
                                  padding: '1px 4px',
                                  borderRadius: 3,
                                  background: '#e8f0ff',
                                  color: '#2662f0',
                                  marginLeft: 6,
                                }}>
                                  自定义
                                </span>
                              )}
                              {isOverridden && !card.isCustom && (
                                <span style={{
                                  fontSize: 10,
                                  fontWeight: 500,
                                  padding: '1px 4px',
                                  borderRadius: 3,
                                  background: '#fff3cd',
                                  color: '#856404',
                                  marginLeft: 6,
                                }}>
                                  已调整
                                </span>
                              )}
                            </div>
                            <div className={styles.cardDesc}>{card.description}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <select
                            className={styles.selectInput}
                            value={getCardCategory(card.id, card.originalCategory)}
                            onChange={(e) => updateCardCategory(card.id, e.target.value as CategoryId)}
                            style={{ minWidth: 120 }}
                          >
                            {(Object.keys(CATEGORY_LABELS) as Array<keyof typeof CATEGORY_LABELS>).map((cat) => (
                              <option key={cat} value={cat}>{CATEGORY_LABELS[cat]}</option>
                            ))}
                          </select>
                          <span className={`${styles.toggleLabel} ${!isMini ? styles.toggleLabelActive : ''}`}>
                            {isMini ? '小卡' : '大卡'}
                          </span>
                          <div
                            className={`${styles.toggle} ${!isMini ? styles.toggleActive : ''}`}
                            onClick={() => toggleCardSize(card.id)}
                          >
                            <div className={styles.toggleKnob} />
                          </div>
                          <button
                            onClick={() => handleEditCard(card)}
                            className="px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Edit2 size={13} />
                          </button>
                          {card.isCustom && (
                            <button
                              onClick={() => deleteCustomCard(card.id)}
                              className="px-2 py-1 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors flex items-center gap-1"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })
      )}

      {/* Actions */}
      <div className={styles.actions}>
        <button className={styles.btnPrimary} onClick={handleSave}>
          保存配置
        </button>
      </div>

      {showSuccess && (
        <div className={styles.successMsg}>
          ✅ 配置已保存，刷新页面后生效
        </div>
      )}

      {/* Add System Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 16,
            padding: 24,
            width: 560,
            maxHeight: '85vh',
            overflow: 'auto',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>新增系统</h3>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>✕</button>
            </div>

            {/* 基础信息 */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1d2129', marginBottom: 12 }}>基础信息</div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>系统名称 *</label>
                <input type="text" className={styles.formInput} value={newSystem.title}
                  onChange={(e) => setNewSystem({ ...newSystem, title: e.target.value })} placeholder="请输入系统名称" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>访问地址 URL</label>
                <input type="text" className={styles.formInput} value={newSystem.accessUrl}
                  onChange={(e) => setNewSystem({ ...newSystem, accessUrl: e.target.value })} placeholder="https://example.com" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>所属分类 *</label>
                  <select className={styles.selectInput} value={newSystem.categoryId}
                    onChange={(e) => setNewSystem({ ...newSystem, categoryId: e.target.value as CategoryId })} style={{ width: '100%' }}>
                    {(Object.keys(CATEGORY_LABELS) as Array<keyof typeof CATEGORY_LABELS>).map((cat) => (
                      <option key={cat} value={cat}>{CATEGORY_LABELS[cat]}</option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>标签</label>
                  <select className={styles.selectInput} value={newSystem.statusBadge || 'none'}
                    onChange={(e) => setNewSystem({ ...newSystem, statusBadge: e.target.value as TagType || undefined })} style={{ width: '100%' }}>
                    <option value="none">无</option>
                    <option value="常用">常用</option>
                    <option value="核心">核心</option>
                    <option value="上新">上新</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 系统介绍 */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#1d2129' }}>系统介绍</div>
                <button onClick={() => handleAIGenerateIntro(setNewSystem)}
                  style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px', background: '#e8f0ff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 12, color: '#3866f2' }}>
                  <Sparkles size={12} /> AI 生成
                </button>
              </div>
              <div className={styles.formGroup}>
                <textarea className={styles.formTextarea} value={newSystem.introText}
                  onChange={(e) => setNewSystem({ ...newSystem, introText: e.target.value })} placeholder="请输入系统介绍，或点击上方 AI 生成按钮自动填充" rows={3} />
              </div>
            </div>

            {/* 当前状态 */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1d2129', marginBottom: 12 }}>当前状态</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>运行状态</label>
                  <select className={styles.selectInput} value={newSystem.runStatus || DEFAULT_RUN_STATUS}
                    onChange={(e) => setNewSystem({ ...newSystem, runStatus: e.target.value as RunStatus })} style={{ width: '100%' }}>
                    <option value="运行正常">运行正常</option>
                    <option value="运行异常">运行异常</option>
                    <option value="维护中">维护中</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>最近更新时间</label>
                  <input type="date" className={styles.formInput} value={newSystem.lastUpdateTime || ''}
                    onChange={(e) => setNewSystem({ ...newSystem, lastUpdateTime: e.target.value })} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>服务对象</label>
                <input type="text" className={styles.formInput} value={newSystem.serviceObject || ''}
                  onChange={(e) => setNewSystem({ ...newSystem, serviceObject: e.target.value })} placeholder="如：财务部、投顾部门等" />
              </div>
            </div>

            {/* 基础信息 */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1d2129', marginBottom: 12 }}>基础信息</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>系统类型</label>
                  <input type="text" className={styles.formInput} value={newSystem.systemType || ''}
                    onChange={(e) => setNewSystem({ ...newSystem, systemType: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>建设部门</label>
                  <input type="text" className={styles.formInput} value={newSystem.buildDepartment || ''}
                    onChange={(e) => setNewSystem({ ...newSystem, buildDepartment: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>访问方式</label>
                  <input type="text" className={styles.formInput} value={newSystem.accessMethod || ''}
                    onChange={(e) => setNewSystem({ ...newSystem, accessMethod: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>权限要求</label>
                  <input type="text" className={styles.formInput} value={newSystem.permissionRequired || ''}
                    onChange={(e) => setNewSystem({ ...newSystem, permissionRequired: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>上线时间</label>
                  <input type="date" className={styles.formInput} value={newSystem.onlineTime || ''}
                    onChange={(e) => setNewSystem({ ...newSystem, onlineTime: e.target.value })} />
                </div>
              </div>
            </div>

            {/* 联系信息 */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1d2129', marginBottom: 12 }}>联系信息（选填）</div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>负责人</label>
                <input type="text" className={styles.formInput} value={newSystem.manager || ''}
                  onChange={(e) => setNewSystem({ ...newSystem, manager: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>联系电话</label>
                  <input type="text" className={styles.formInput} value={newSystem.contactPhone || ''}
                    onChange={(e) => setNewSystem({ ...newSystem, contactPhone: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>联系邮箱</label>
                  <input type="text" className={styles.formInput} value={newSystem.contactEmail || ''}
                    onChange={(e) => setNewSystem({ ...newSystem, contactEmail: e.target.value })} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button onClick={() => setShowAddModal(false)} className={styles.btnSecondary} style={{ flex: 1 }}>
                取消
              </button>
              <button onClick={handleAddSystem} className={styles.btnPrimary} style={{ flex: 1 }}>
                确认添加
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 编辑系统弹窗 */}
      {editingCard && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 16,
            padding: 24,
            width: 560,
            maxHeight: '85vh',
            overflow: 'auto',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>编辑系统</h3>
              <button onClick={() => setEditingCard(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>✕</button>
            </div>

            {/* 基础信息 */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1d2129', marginBottom: 12 }}>基础信息</div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>系统名称 *</label>
                <input type="text" className={styles.formInput} value={editingCard.title}
                  onChange={(e) => setEditingCard({ ...editingCard, title: e.target.value })} placeholder="请输入系统名称" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>访问地址 URL</label>
                <input type="text" className={styles.formInput} value={editingCard.accessUrl || ''}
                  onChange={(e) => setEditingCard({ ...editingCard, accessUrl: e.target.value })} placeholder="https://example.com" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>所属分类 *</label>
                  <select className={styles.selectInput} value={editingCard.categoryId}
                    onChange={(e) => setEditingCard({ ...editingCard, categoryId: e.target.value as CategoryId })} style={{ width: '100%' }}>
                    {(Object.keys(CATEGORY_LABELS) as Array<keyof typeof CATEGORY_LABELS>).map((cat) => (
                      <option key={cat} value={cat}>{CATEGORY_LABELS[cat]}</option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>标签</label>
                  <select className={styles.selectInput} value={editingCard.statusBadge || 'none'}
                    onChange={(e) => setEditingCard({ ...editingCard, statusBadge: e.target.value as TagType || undefined })} style={{ width: '100%' }}>
                    <option value="none">无</option>
                    <option value="常用">常用</option>
                    <option value="核心">核心</option>
                    <option value="上新">上新</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 系统介绍 */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#1d2129' }}>系统介绍</div>
                <button onClick={() => handleAIGenerateIntro(setEditingCard as any)}
                  style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px', background: '#e8f0ff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 12, color: '#3866f2' }}>
                  <Sparkles size={12} /> AI 生成
                </button>
              </div>
              <div className={styles.formGroup}>
                <textarea className={styles.formTextarea} value={editingCard.introText || ''}
                  onChange={(e) => setEditingCard({ ...editingCard, introText: e.target.value })} placeholder="请输入系统介绍" rows={3} />
              </div>
            </div>

            {/* 当前状态 */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1d2129', marginBottom: 12 }}>当前状态</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>运行状态</label>
                  <select className={styles.selectInput} value={editingCard.runStatus || DEFAULT_RUN_STATUS}
                    onChange={(e) => setEditingCard({ ...editingCard, runStatus: e.target.value as RunStatus })} style={{ width: '100%' }}>
                    <option value="运行正常">运行正常</option>
                    <option value="运行异常">运行异常</option>
                    <option value="维护中">维护中</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>最近更新时间</label>
                  <input type="date" className={styles.formInput} value={editingCard.lastUpdateTime || ''}
                    onChange={(e) => setEditingCard({ ...editingCard, lastUpdateTime: e.target.value })} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>服务对象</label>
                <input type="text" className={styles.formInput} value={editingCard.serviceObject || ''}
                  onChange={(e) => setEditingCard({ ...editingCard, serviceObject: e.target.value })} />
              </div>
            </div>

            {/* 基础信息 */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1d2129', marginBottom: 12 }}>基础信息</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>系统类型</label>
                  <input type="text" className={styles.formInput} value={editingCard.systemType || ''}
                    onChange={(e) => setEditingCard({ ...editingCard, systemType: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>建设部门</label>
                  <input type="text" className={styles.formInput} value={editingCard.buildDepartment || ''}
                    onChange={(e) => setEditingCard({ ...editingCard, buildDepartment: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>访问方式</label>
                  <input type="text" className={styles.formInput} value={editingCard.accessMethod || ''}
                    onChange={(e) => setEditingCard({ ...editingCard, accessMethod: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>权限要求</label>
                  <input type="text" className={styles.formInput} value={editingCard.permissionRequired || ''}
                    onChange={(e) => setEditingCard({ ...editingCard, permissionRequired: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>上线时间</label>
                  <input type="date" className={styles.formInput} value={editingCard.onlineTime || ''}
                    onChange={(e) => setEditingCard({ ...editingCard, onlineTime: e.target.value })} />
                </div>
              </div>
            </div>

            {/* 联系信息 */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1d2129', marginBottom: 12 }}>联系信息（选填）</div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>负责人</label>
                <input type="text" className={styles.formInput} value={editingCard.manager || ''}
                  onChange={(e) => setEditingCard({ ...editingCard, manager: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>联系电话</label>
                  <input type="text" className={styles.formInput} value={editingCard.contactPhone || ''}
                    onChange={(e) => setEditingCard({ ...editingCard, contactPhone: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>联系邮箱</label>
                  <input type="text" className={styles.formInput} value={editingCard.contactEmail || ''}
                    onChange={(e) => setEditingCard({ ...editingCard, contactEmail: e.target.value })} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button onClick={() => setEditingCard(null)} className={styles.btnSecondary} style={{ flex: 1 }}>
                取消
              </button>
              <button onClick={handleUpdateSystem} className={styles.btnPrimary} style={{ flex: 1 }}>
                保存修改
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

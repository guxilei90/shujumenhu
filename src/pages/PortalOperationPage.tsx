import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './PortalOperationPage.module.css';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import {
  Users,
  BarChart3,
  UserCheck,
  Box,
  Database,
  KeyRound,
  ShieldCheck,
  Bot,
  Calendar,
  Download,
  AlertTriangle,
  TrendingUp,
  Activity,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  ArrowLeft,
  UserCheck as UserCheckIcon
} from 'lucide-react';

export const PortalOperationPage: React.FC = () => {
  const navigate = useNavigate();
  const [accessTimeTab, setAccessTimeTab] = useState<'today' | '7days' | '30days'>('today');
  const [hoveredTrendPoint, setHoveredTrendPoint] = useState<{ x: number; y: number; val: string; time: string } | null>(
    { x: 260, y: 70, val: '3,152', time: '11:00' }
  );

  return (
    <div className={styles.layout}>
      <Sidebar activeId="portal-operation" onSelect={() => {}} />

      <div className={styles.mainWrapper}>
        <Header />

        <main className={styles.contentCanvas}>
          {/* Breadcrumb Navigation + Page Header Actions */}
          <div className={styles.breadcrumbBar}>
            <div className={styles.breadcrumbNav}>
              <button className={styles.backBtn} onClick={() => navigate('/')}>
                <ArrowLeft size={16} />
                <span>返回首页</span>
              </button>
              <span className={styles.breadcrumbDivider}>/</span>
              <span className={styles.breadcrumbCurrent}>门户运营中心</span>
            </div>
            <div className={styles.headerActions}>
              <button className={styles.datePickerBtn}>
                <Calendar size={14} />
                <span>2026-06-03</span>
              </button>
              <button className={styles.exportReportBtn} onClick={() => alert('正在导出2026-06-03运营日报...')}>
                <Download size={14} />
                <span>导出日报</span>
              </button>
            </div>
          </div>

          {/* Section 1: Top 8 Metric Cards */}
          <div className={styles.metricCardsGrid}>
            {/* Card 1 */}
            <div
              className={`${styles.metricCard} cursor-pointer hover:border-blue-300 hover:shadow-sm transition-all`}
              onClick={() => navigate('/system/user-management')}
              title="点击查看用户管理"
            >
              <div className={styles.metricHeader}>
                <span className={styles.metricTitle}>今日访问用户</span>
                <div className={`${styles.iconCircle} ${styles.bgBlue}`}>
                  <Users size={16} color="#2662F0" />
                </div>
              </div>
              <div className={styles.metricValue}>12,356</div>
              <div className={styles.metricCompare}>
                <span>较昨日</span>
                <span className={styles.trendUp}>↑ 12.5%</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className={styles.metricCard}>
              <div className={styles.metricHeader}>
                <span className={styles.metricTitle}>今日访问次数</span>
                <div className={`${styles.iconCircle} ${styles.bgPurple}`}>
                  <BarChart3 size={16} color="#722ED1" />
                </div>
              </div>
              <div className={styles.metricValue}>38,562</div>
              <div className={styles.metricCompare}>
                <span>较昨日</span>
                <span className={styles.trendUp}>↑ 18.6%</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className={styles.metricCard}>
              <div className={styles.metricHeader}>
                <span className={styles.metricTitle}>活跃用户数(30天)</span>
                <div className={`${styles.iconCircle} ${styles.bgCyan}`}>
                  <UserCheck size={16} color="#13C2C2" />
                </div>
              </div>
              <div className={styles.metricValue}>56,789</div>
              <div className={styles.metricCompare}>
                <span>较上周期</span>
                <span className={styles.trendUp}>↑ 8.2%</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className={styles.metricCard}>
              <div className={styles.metricHeader}>
                <span className={styles.metricTitle}>系统接入数量</span>
                <div className={`${styles.iconCircle} ${styles.bgBlue}`}>
                  <Box size={16} color="#2662F0" />
                </div>
              </div>
              <div className={styles.metricValue}>48</div>
              <div className={styles.metricCompare}>
                <span>较昨日</span>
                <span className={styles.trendFlat}>—</span>
              </div>
            </div>

            {/* Card 5 */}
            <div
              className={`${styles.metricCard} cursor-pointer hover:border-blue-300 hover:shadow-sm transition-all`}
              onClick={() => navigate('/system/user-management')}
              title="点击查看权限审批中心"
            >
              <div className={styles.metricHeader}>
                <span className={styles.metricTitle}>权限申请数量</span>
                <div className={`${styles.iconCircle} ${styles.bgPurple}`}>
                  <KeyRound size={16} color="#722ED1" />
                </div>
              </div>
              <div className={styles.metricValue}>16</div>
              <div className={styles.metricCompare}>
                <span>较昨日</span>
                <span className={styles.trendUp}>↑ 23.1%</span>
              </div>
            </div>

            {/* Card 7 */}
            <div className={styles.metricCard}>
              <div className={styles.metricHeader}>
                <span className={styles.metricTitle}>系统健康状态</span>
                <div className={`${styles.iconCircle} ${styles.bgGreen}`}>
                  <ShieldCheck size={16} color="#00B42A" />
                </div>
              </div>
              <div className={`${styles.metricValue} ${styles.textGreen}`}>正常</div>
              <div className={styles.metricCompare}>
                <span className={styles.textWarn}>2个异常系统</span>
              </div>
            </div>

            {/* Card 8 */}
            <div className={styles.metricCard}>
              <div className={styles.metricHeader}>
                <span className={styles.metricTitle}>AI应用调用次数</span>
                <div className={`${styles.iconCircle} ${styles.bgBlue}`}>
                  <Bot size={16} color="#2662F0" />
                </div>
              </div>
              <div className={styles.metricValue}>2,568</div>
              <div className={styles.metricCompare}>
                <span>较昨日</span>
                <span className={styles.trendUp}>↑ 15.3%</span>
              </div>
            </div>
          </div>

          {/* Section 2: 访问趋势分析 & 系统运行监控 */}
          <div className={styles.twoColumnGrid}>
            {/* 访问趋势分析 Card */}
            <div className={styles.sectionCard}>
              <div className={styles.cardHeaderRow}>
                <h3 className={styles.cardTitle}>访问趋势分析</h3>
                <div className={styles.pillTabsGroup}>
                  <button
                    className={`${styles.pillTab} ${accessTimeTab === 'today' ? styles.pillTabActive : ''}`}
                    onClick={() => setAccessTimeTab('today')}
                  >
                    今日
                  </button>
                  <button
                    className={`${styles.pillTab} ${accessTimeTab === '7days' ? styles.pillTabActive : ''}`}
                    onClick={() => setAccessTimeTab('7days')}
                  >
                    近7天
                  </button>
                  <button
                    className={`${styles.pillTab} ${accessTimeTab === '30days' ? styles.pillTabActive : ''}`}
                    onClick={() => setAccessTimeTab('30days')}
                  >
                    近30天
                  </button>
                </div>
              </div>

              <div className={styles.trendContentGrid}>
                {/* SVG Line Chart on top */}
                <div className={styles.chartContainer}>
                  <svg className={styles.svgChart} viewBox="0 0 450 180">
                    <defs>
                      <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3866f2" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#3866f2" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Y Grid Lines */}
                    <line x1="40" y1="20" x2="430" y2="20" stroke="#f0f2f5" strokeWidth="1" />
                    <text x="30" y="24" fontSize="10" fill="#86909c" textAnchor="end">5,000</text>

                    <line x1="40" y1="55" x2="430" y2="55" stroke="#f0f2f5" strokeWidth="1" />
                    <text x="30" y="59" fontSize="10" fill="#86909c" textAnchor="end">4,000</text>

                    <line x1="40" y1="90" x2="430" y2="90" stroke="#f0f2f5" strokeWidth="1" />
                    <text x="30" y="94" fontSize="10" fill="#86909c" textAnchor="end">3,000</text>

                    <line x1="40" y1="125" x2="430" y2="125" stroke="#f0f2f5" strokeWidth="1" />
                    <text x="30" y="129" fontSize="10" fill="#86909c" textAnchor="end">2,000</text>

                    <line x1="40" y1="155" x2="430" y2="155" stroke="#e5e6eb" strokeWidth="1" />
                    <text x="30" y="159" fontSize="10" fill="#86909c" textAnchor="end">1,000</text>

                    {/* X Labels */}
                    <text x="50" y="172" fontSize="10" fill="#86909c">00:00</text>
                    <text x="110" y="172" fontSize="10" fill="#86909c">04:00</text>
                    <text x="175" y="172" fontSize="10" fill="#86909c">08:00</text>
                    <text x="240" y="172" fontSize="10" fill="#86909c">12:00</text>
                    <text x="300" y="172" fontSize="10" fill="#86909c">16:00</text>
                    <text x="360" y="172" fontSize="10" fill="#86909c">20:00</text>
                    <text x="420" y="172" fontSize="10" fill="#86909c">24:00</text>

                    {/* Gradient Fill under path */}
                    <path
                      d="M 50,150 L 80,115 L 115,130 L 150,85 L 185,50 L 220,58 L 260,45 L 295,70 L 330,110 L 365,80 L 400,100 L 400,155 L 50,155 Z"
                      fill="url(#trendGradient)"
                    />

                    {/* Main Line */}
                    <path
                      d="M 50,150 L 80,115 L 115,130 L 150,85 L 185,50 L 220,58 L 260,45 L 295,70 L 330,110 L 365,80 L 400,100"
                      fill="none"
                      stroke="#3866f2"
                      strokeWidth="2.5"
                    />

                    {/* Data Points */}
                    <circle cx="50" cy="150" r="3.5" fill="#ffffff" stroke="#3866f2" strokeWidth="2" />
                    <circle cx="80" cy="115" r="3.5" fill="#ffffff" stroke="#3866f2" strokeWidth="2" />
                    <circle cx="115" cy="130" r="3.5" fill="#ffffff" stroke="#3866f2" strokeWidth="2" />
                    <circle cx="150" cy="85" r="3.5" fill="#ffffff" stroke="#3866f2" strokeWidth="2" />
                    <circle cx="185" cy="50" r="3.5" fill="#ffffff" stroke="#3866f2" strokeWidth="2" />
                    <circle cx="220" cy="58" r="3.5" fill="#ffffff" stroke="#3866f2" strokeWidth="2" />
                    {/* Active highlight point at 11:00 */}
                    <circle cx="260" cy="45" r="5" fill="#3866f2" stroke="#ffffff" strokeWidth="2" />
                    <circle cx="295" cy="70" r="3.5" fill="#ffffff" stroke="#3866f2" strokeWidth="2" />
                    <circle cx="330" cy="110" r="3.5" fill="#ffffff" stroke="#3866f2" strokeWidth="2" />
                    <circle cx="365" cy="80" r="3.5" fill="#ffffff" stroke="#3866f2" strokeWidth="2" />
                    <circle cx="400" cy="100" r="3.5" fill="#ffffff" stroke="#3866f2" strokeWidth="2" />

                    {/* Hover Popover Box */}
                    {hoveredTrendPoint && (
                      <g transform={`translate(${hoveredTrendPoint.x - 45}, ${hoveredTrendPoint.y + 10})`}>
                        <rect width="90" height="38" rx="6" fill="#1d2129" opacity="0.9" />
                        <text x="45" y="15" fontSize="10" fill="#e5e6eb" textAnchor="middle">
                          {hoveredTrendPoint.time}
                        </text>
                        <text x="45" y="30" fontSize="11" fontWeight="bold" fill="#ffffff" textAnchor="middle">
                          访问人数 {hoveredTrendPoint.val}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>

                {/* Bottom Lists: 用户部门TOP5 & 热门应用TOP5 Side-by-Side */}
                <div className={styles.topListsRow}>
                  {/* 用户部门TOP5 */}
                  <div className={styles.subListBlock}>
                    <h5 className={styles.subListTitle}>用户部门 TOP 5</h5>
                    <div className={styles.rankList}>
                      <div className={styles.rankRow}>
                        <span className={`${styles.rankBadge} ${styles.rank1}`}>1</span>
                        <span className={styles.rankName}>财富管理中心</span>
                        <span className={styles.rankVal}>5,620</span>
                      </div>
                      <div className={styles.rankRow}>
                        <span className={`${styles.rankBadge} ${styles.rank2}`}>2</span>
                        <span className={styles.rankName}>投资管理部</span>
                        <span className={styles.rankVal}>4,210</span>
                      </div>
                      <div className={styles.rankRow}>
                        <span className={`${styles.rankBadge} ${styles.rank3}`}>3</span>
                        <span className={styles.rankName}>风险管理部</span>
                        <span className={styles.rankVal}>3,820</span>
                      </div>
                      <div className={styles.rankRow}>
                        <span className={styles.rankBadge}>4</span>
                        <span className={styles.rankName}>企业融资委员会</span>
                        <span className={styles.rankVal}>3,160</span>
                      </div>
                      <div className={styles.rankRow}>
                        <span className={styles.rankBadge}>5</span>
                        <span className={styles.rankName}>信息技术部</span>
                        <span className={styles.rankVal}>2,548</span>
                      </div>
                    </div>
                  </div>

                  {/* 热门应用TOP5 */}
                  <div className={styles.subListBlock}>
                    <h5 className={styles.subListTitle}>热门应用 TOP 5</h5>
                    <div className={styles.rankList}>
                      <div className={styles.rankRow}>
                        <span className={`${styles.rankBadge} ${styles.rank1}`}>1</span>
                        <span className={styles.rankName}>财务管理系统FMS</span>
                        <span className={styles.rankVal}>8,920</span>
                      </div>
                      <div className={styles.rankRow}>
                        <span className={`${styles.rankBadge} ${styles.rank2}`}>2</span>
                        <span className={styles.rankName}>帆软分析平台</span>
                        <span className={styles.rankVal}>7,602</span>
                      </div>
                      <div className={styles.rankRow}>
                        <span className={`${styles.rankBadge} ${styles.rank3}`}>3</span>
                        <span className={styles.rankName}>数据资产平台</span>
                        <span className={styles.rankVal}>6,504</span>
                      </div>
                      <div className={styles.rankRow}>
                        <span className={styles.rankBadge}>4</span>
                        <span className={styles.rankName}>智能问答</span>
                        <span className={styles.rankVal}>5,208</span>
                      </div>
                      <div className={styles.rankRow}>
                        <span className={styles.rankBadge}>5</span>
                        <span className={styles.rankName}>资金转移定价FTP</span>
                        <span className={styles.rankVal}>3,860</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 系统运行监控 Card */}
            <div className={styles.sectionCard}>
              <h3 className={styles.cardTitle}>系统运行监控</h3>

              <div className={styles.donutArea}>
                <div className={styles.donutChartWrapper}>
                  <svg className={styles.donutSvg} viewBox="0 0 160 160">
                    {/* Donut slices using strokeDasharray */}
                    {/* Circle perimeter = 2 * PI * 60 = 376.99 */}
                    {/* Normal 95.8% -> 361.1 */}
                    <circle
                      cx="80"
                      cy="80"
                      r="60"
                      fill="none"
                      stroke="#3bba82"
                      strokeWidth="16"
                      strokeDasharray="361.1 377"
                      transform="rotate(-90 80 80)"
                    />
                    {/* Exception 4.2% -> 15.8 */}
                    <circle
                      cx="80"
                      cy="80"
                      r="60"
                      fill="none"
                      stroke="#f87938"
                      strokeWidth="16"
                      strokeDasharray="15.8 377"
                      strokeDashoffset="-361.1"
                      transform="rotate(-90 80 80)"
                    />
                    {/* Maintenance 2.1% -> 7.9 */}
                    <circle
                      cx="80"
                      cy="80"
                      r="60"
                      fill="none"
                      stroke="#f87938"
                      strokeWidth="16"
                      strokeDasharray="7.9 377"
                      strokeDashoffset="-376.9"
                      transform="rotate(-90 80 80)"
                    />
                  </svg>
                  <div className={styles.donutCenter}>
                    <span className={styles.donutCenterSub}>总系统数</span>
                    <span className={styles.donutCenterVal}>48</span>
                  </div>
                </div>

                <div className={styles.donutLegendCol}>
                  <div className={styles.legendRow}>
                    <span className={`${styles.legendDot} ${styles.dotGreen}`} />
                    <span className={styles.legendLabel}>正常运行</span>
                    <span className={styles.legendVal}>46 (95.8%)</span>
                  </div>
                  <div className={styles.legendRow}>
                    <span className={`${styles.legendDot} ${styles.dotRed}`} />
                    <span className={styles.legendLabel}>异常</span>
                    <span className={styles.legendVal}>2 (4.2%)</span>
                  </div>
                  <div className={styles.legendRow}>
                    <span className={`${styles.legendDot} ${styles.dotOrange}`} />
                    <span className={styles.legendLabel}>维护中</span>
                    <span className={styles.legendVal}>1 (2.1%)</span>
                  </div>
                </div>
              </div>

              {/* 系统健康列表 Table */}
              <div className={styles.healthTableBlock}>
                <h5 className={styles.subListTitle}>系统健康列表</h5>
                <table className={styles.healthTable}>
                  <thead>
                    <tr>
                      <th>系统名称</th>
                      <th>状态</th>
                      <th>响应时间</th>
                      <th style={{ textAlign: 'right' }}>最近检测</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={styles.sysNameTd}>数据资产平台</td>
                      <td>
                        <span className={styles.statusBadgeOrange}>
                          <span className={styles.dotOrangeMini} />
                          偏慢
                        </span>
                      </td>
                      <td className={styles.textWarnBold}>850ms</td>
                      <td style={{ textAlign: 'right' }} className={styles.timeTd}>10秒前</td>
                    </tr>
                    <tr>
                      <td className={styles.sysNameTd}>智能问答</td>
                      <td>
                        <span className={styles.statusBadgeRed}>
                          <span className={styles.dotRedMini} />
                          异常
                        </span>
                      </td>
                      <td className={styles.textRedBold}>超时</td>
                      <td style={{ textAlign: 'right' }} className={styles.timeTd}>10秒前</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Section 3: 权限运营中心 & 资源运营分析 */}
          <div className={styles.twoColumnGrid}>
            {/* 权限运营中心 Card */}
            <div className={styles.sectionCard}>
              <h3 className={styles.cardTitle}>权限运营中心</h3>

              {/* 4 Mini Metrics */}
              <div className={styles.permMiniCardsGrid}>
                <div className={styles.permMiniCard}>
                  <span className={styles.permMiniLabel}>待审批</span>
                  <span className={styles.permMiniVal}>18</span>
                </div>
                <div className={styles.permMiniCard}>
                  <span className={styles.permMiniLabel}>已通过</span>
                  <span className={styles.permMiniVal}>562</span>
                </div>
                <div className={styles.permMiniCard}>
                  <span className={styles.permMiniLabel}>已拒绝</span>
                  <span className={styles.permMiniVal}>23</span>
                </div>
                <div className={styles.permMiniCard}>
                  <span className={styles.permMiniLabel}>逾期权限</span>
                  <span className={styles.permMiniVal}>45</span>
                </div>
              </div>

              <div className={styles.permContentGrid}>
                {/* 权限趋势 (近30天) Line Chart */}
                <div className={styles.permChartWrapper}>
                  <div className={styles.permChartHeader}>
                    <span className={styles.subListTitle}>权限趋势 (近30天)</span>
                    <div className={styles.chartLegend}>
                      <span className={styles.legendItem}><span className={styles.dotBlueInline} /> 申请量</span>
                      <span className={styles.legendItem}><span className={styles.dotGreenInline} /> 开通量</span>
                      <span className={styles.legendItem}><span className={styles.dotOrangeInline} /> 回收量</span>
                    </div>
                  </div>

                  <svg className={styles.svgPermChart} viewBox="0 0 280 140" preserveAspectRatio="none">
                    <line x1="20" y1="20" x2="270" y2="20" stroke="#f0f2f5" strokeWidth="1" />
                    <line x1="20" y1="50" x2="270" y2="50" stroke="#f0f2f5" strokeWidth="1" />
                    <line x1="20" y1="80" x2="270" y2="80" stroke="#f0f2f5" strokeWidth="1" />
                    <line x1="20" y1="110" x2="270" y2="110" stroke="#f0f2f5" strokeWidth="1" />

                    <text x="15" y="24" fontSize="8" fill="#86909c" textAnchor="end">120</text>
                    <text x="15" y="54" fontSize="8" fill="#86909c" textAnchor="end">90</text>
                    <text x="15" y="84" fontSize="8" fill="#86909c" textAnchor="end">60</text>
                    <text x="15" y="114" fontSize="8" fill="#86909c" textAnchor="end">30</text>

                    {/* X Labels */}
                    <text x="25" y="128" fontSize="8" fill="#86909c">05-05</text>
                    <text x="70" y="128" fontSize="8" fill="#86909c">05-10</text>
                    <text x="115" y="128" fontSize="8" fill="#86909c">05-15</text>
                    <text x="160" y="128" fontSize="8" fill="#86909c">05-20</text>
                    <text x="205" y="128" fontSize="8" fill="#86909c">05-25</text>
                    <text x="245" y="128" fontSize="8" fill="#86909c">06-03</text>

                    {/* Line 1: 申请量 (Blue) */}
                    <path
                      d="M 25,80 L 60,65 L 90,80 L 125,50 L 160,75 L 190,70 L 220,60 L 255,40"
                      fill="none"
                      stroke="#3866f2"
                      strokeWidth="2"
                    />
                    {/* Line 2: 开通量 (Green) */}
                    <path
                      d="M 25,95 L 60,80 L 90,90 L 125,68 L 160,88 L 190,82 L 220,72 L 255,55"
                      fill="none"
                      stroke="#3bba82"
                      strokeWidth="2"
                    />
                    {/* Line 3: 回收量 (Orange) */}
                    <path
                      d="M 25,115 L 60,105 L 90,110 L 125,98 L 160,105 L 190,102 L 220,95 L 255,88"
                      fill="none"
                      stroke="#f87938"
                      strokeWidth="1.8"
                      strokeDasharray="3 3"
                    />
                  </svg>
                </div>

                {/* 申请最多系统TOP5 */}
                <div className={styles.permRightCol}>
                  <h5 className={styles.subListTitle}>申请最多系统TOP5</h5>
                  <div className={styles.rankListCompact}>
                    <div className={styles.rankRow}>
                      <span className={`${styles.rankBadge} ${styles.rank1}`}>1</span>
                      <span className={styles.rankName}>财务管理系统FMS</span>
                      <span className={styles.rankVal}>128</span>
                    </div>
                    <div className={styles.rankRow}>
                      <span className={`${styles.rankBadge} ${styles.rank2}`}>2</span>
                      <span className={styles.rankName}>数据资产平台</span>
                      <span className={styles.rankVal}>96</span>
                    </div>
                    <div className={styles.rankRow}>
                      <span className={`${styles.rankBadge} ${styles.rank3}`}>3</span>
                      <span className={styles.rankName}>帆软分析平台</span>
                      <span className={styles.rankVal}>78</span>
                    </div>
                    <div className={styles.rankRow}>
                      <span className={styles.rankBadge}>4</span>
                      <span className={styles.rankName}>核心业务系统</span>
                      <span className={styles.rankVal}>62</span>
                    </div>
                    <div className={styles.rankRow}>
                      <span className={styles.rankBadge}>5</span>
                      <span className={styles.rankName}>智能问答</span>
                      <span className={styles.rankVal}>45</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* 资源运营分析 Card */}
            <div className={styles.sectionCard}>
              <div className={styles.cardHeaderRow}>
                <h3 className={styles.cardTitle}>资源运营分析</h3>
              </div>

              <div className={styles.resourceGrid}>
                {/* 左侧指标 */}
                <div className={styles.resMetricCol}>
                  <div className={styles.resMetricBox}>
                    <div className={styles.resIconBox}>
                      <BarChart3 size={20} color="#3866f2" />
                    </div>
                    <span className={styles.resMetricLabel}>使用次数</span>
                    <span className={styles.resMetricVal}>18,562</span>
                    <span className={styles.trendUp}>较昨日 ↑ 16.3%</span>
                  </div>
                </div>

                {/* 热门应用TOP5 */}
                <div className={styles.resBarCol}>
                  <h5 className={styles.subListTitle}>热门应用TOP5</h5>
                  <div className={styles.barList}>
                    <div className={styles.barItem}>
                      <div className={styles.barLabelRow}>
                        <span className={styles.barName}>帆软分析平台</span>
                        <span className={styles.barVal}>7,602</span>
                      </div>
                      <div className={styles.barTrack}>
                        <div className={styles.barFill} style={{ width: '90%' }} />
                      </div>
                    </div>
                    <div className={styles.barItem}>
                      <div className={styles.barLabelRow}>
                        <span className={styles.barName}>财务主题库</span>
                        <span className={styles.barVal}>3,856</span>
                      </div>
                      <div className={styles.barTrack}>
                        <div className={styles.barFill} style={{ width: '52%' }} />
                      </div>
                    </div>
                    <div className={styles.barItem}>
                      <div className={styles.barLabelRow}>
                        <span className={styles.barName}>公司驾驶舱</span>
                        <span className={styles.barVal}>2,885</span>
                      </div>
                      <div className={styles.barTrack}>
                        <div className={styles.barFill} style={{ width: '42%' }} />
                      </div>
                    </div>
                    <div className={styles.barItem}>
                      <div className={styles.barLabelRow}>
                        <span className={styles.barName}>网易-OB平台</span>
                        <span className={styles.barVal}>2,102</span>
                      </div>
                      <div className={styles.barTrack}>
                        <div className={styles.barFill} style={{ width: '32%' }} />
                      </div>
                    </div>
                    <div className={styles.barItem}>
                      <div className={styles.barLabelRow}>
                        <span className={styles.barName}>MiniCispWeb</span>
                        <span className={styles.barVal}>1,256</span>
                      </div>
                      <div className={styles.barTrack}>
                        <div className={styles.barFill} style={{ width: '20%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: 今日运营简报 & 运营趋势总览(近7天) */}
          <div className={styles.twoColumnGrid}>
            {/* 今日运营简报 Card */}
            <div className={styles.sectionCard}>
              <div className={styles.cardHeaderRow}>
                <h3 className={styles.cardTitle}>今日运营简报</h3>
                <span className={styles.reportDateBadge}>2026-06-03 运营日报</span>
              </div>

              <div className={styles.reportContentLayout}>
                {/* Executive AI Analytics Illustration Card */}
                <div className={styles.executiveReportCard}>
                  <div className={styles.execCardGlow} />
                  <div className={styles.execCardTop}>
                    <div className={styles.reportOverlayTag}>
                      <Sparkles size={13} color="#ffffff" />
                      <span>AI 简报引擎</span>
                    </div>
                    <span className={styles.execCardBadge}>实时计算中</span>
                  </div>

                  <div className={styles.execCardCenter}>
                    <div className={styles.execCardMetricGroup}>
                      <span className={styles.execMetricValue}>98.5%</span>
                      <span className={styles.execMetricLabel}>全站系统可用率</span>
                    </div>
                    
                    {/* Dynamic Vector Wave Chart */}
                    <svg className={styles.execWaveSvg} viewBox="0 0 160 50">
                      <path
                        d="M0,35 Q30,15 60,30 T120,10 T160,25 L160,50 L0,50 Z"
                        fill="url(#execGlowGrad)"
                      />
                      <path
                        d="M0,35 Q30,15 60,30 T120,10 T160,25"
                        fill="none"
                        stroke="#3866f2"
                        strokeWidth="2.5"
                      />
                      <defs>
                        <linearGradient id="execGlowGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3866f2" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#3866f2" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>

                  <div className={styles.execCardFooter}>
                    <div className={styles.execFooterChip}>
                      <Activity size={12} color="#3bba82" />
                      <span>48 系统联动</span>
                    </div>
                    <div className={styles.execFooterChip}>
                      <Bot size={12} color="#2662F0" />
                      <span>AI 模型校验</span>
                    </div>
                  </div>
                </div>

                {/* Right Bullet Briefings */}
                <div className={styles.briefingBullets}>
                  <div className={styles.bulletRow}>
                    <span className={styles.bulletDot} />
                    <p>
                      今日门户访问量较昨日增长 <strong className={styles.textHighlight}>12%</strong>，主要增长来源于{' '}
                      <strong>财富管理中心</strong>。
                    </p>
                  </div>

                  <div className={styles.bulletRow}>
                    <span className={styles.bulletDot} />
                    <p>
                      热门应用：<strong>财务管理系统FMS</strong> 访问量最高，达{' '}
                      <strong className={styles.textHighlight}>8,920</strong> 次。
                    </p>
                  </div>

                  <div className={styles.bulletRow}>
                    <span className={styles.bulletDot} />
                    <p>
                      系统异常：<strong>数据资产平台</strong> 上午10:30 出现响应延迟，目前已恢复至正常。
                    </p>
                  </div>

                  <div className={styles.bulletRow}>
                    <span className={styles.bulletDot} />
                    <p>
                      权限情况：新增权限申请 <strong>16</strong> 项，已审批通过 <strong>12</strong> 项。
                    </p>
                  </div>

                  <div className={styles.bulletRow}>
                    <span className={styles.bulletDot} />
                    <p>
                      AI应用：智能问答今日调用 <strong className={styles.textHighlight}>2,568</strong> 次，较昨日增长 15.3%。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 运营趋势总览 (近7天) Card */}
            <div className={styles.sectionCard}>
              <h3 className={styles.cardTitle}>运营趋势总览 (近7天)</h3>

              <div className={styles.sparkGrid}>
                {/* Spark Module 1 */}
                <div className={styles.sparkCard}>
                  <div className={styles.sparkTop}>
                    <span className={styles.sparkLabel}>访问用户数</span>
                    <span className={styles.sparkVal}>78,432</span>
                    <span className={styles.sparkTrendUp}>↑ 14.6%</span>
                  </div>
                  <svg className={styles.sparkSvg} viewBox="0 0 140 32">
                    <path
                      d="M 0,25 L 20,20 L 40,24 L 60,15 L 80,18 L 100,10 L 120,12 L 140,5"
                      fill="none"
                      stroke="#3866f2"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* Spark Module 2 */}
                <div className={styles.sparkCard}>
                  <div className={styles.sparkTop}>
                    <span className={styles.sparkLabel}>访问次数</span>
                    <span className={styles.sparkVal}>245,671</span>
                    <span className={styles.sparkTrendUp}>↑ 18.7%</span>
                  </div>
                  <svg className={styles.sparkSvg} viewBox="0 0 140 32">
                    <path
                      d="M 0,22 L 20,18 L 40,25 L 60,12 L 80,16 L 100,8 L 120,15 L 140,4"
                      fill="none"
                      stroke="#8046fe"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* Spark Module 3 */}
                <div className={styles.sparkCard}>
                  <div className={styles.sparkTop}>
                    <span className={styles.sparkLabel}>活跃用户数</span>
                    <span className={styles.sparkVal}>56,789</span>
                    <span className={styles.sparkTrendUp}>↑ 9.3%</span>
                  </div>
                  <svg className={styles.sparkSvg} viewBox="0 0 140 32">
                    <path
                      d="M 0,20 L 20,22 L 40,16 L 60,18 L 80,12 L 100,15 L 120,8 L 140,6"
                      fill="none"
                      stroke="#8046fe"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* Spark Module 4 */}
                <div className={styles.sparkCard}>
                  <div className={styles.sparkTop}>
                    <span className={styles.sparkLabel}>系统异常数</span>
                    <span className={styles.sparkVal}>5</span>
                    <span className={styles.sparkTrendDown}>↓ 37.5%</span>
                  </div>
                  <svg className={styles.sparkSvg} viewBox="0 0 140 32">
                    <path
                      d="M 0,8 L 20,12 L 40,6 L 60,15 L 80,20 L 100,18 L 120,25 L 140,28"
                      fill="none"
                      stroke="#f87938"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* Spark Module 5 */}
                <div className={styles.sparkCard}>
                  <div className={styles.sparkTop}>
                    <span className={styles.sparkLabel}>权限申请数</span>
                    <span className={styles.sparkVal}>112</span>
                    <span className={styles.sparkTrendUp}>↑ 21.6%</span>
                  </div>
                  <svg className={styles.sparkSvg} viewBox="0 0 140 32">
                    <path
                      d="M 0,24 L 20,22 L 40,18 L 60,20 L 80,14 L 100,16 L 120,10 L 140,6"
                      fill="none"
                      stroke="#8046fe"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* Spark Module 6 */}
                <div className={styles.sparkCard}>
                  <div className={styles.sparkTop}>
                    <span className={styles.sparkLabel}>AI调用次数</span>
                    <span className={styles.sparkVal}>12,568</span>
                    <span className={styles.sparkTrendUp}>↑ 16.2%</span>
                  </div>
                  <svg className={styles.sparkSvg} viewBox="0 0 140 32">
                    <path
                      d="M 0,26 L 20,20 L 40,22 L 60,14 L 80,18 L 100,12 L 120,8 L 140,5"
                      fill="none"
                      stroke="#3bba82"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

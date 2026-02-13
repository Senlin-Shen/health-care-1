import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatsCard from './components/StatsCard';
import ReportList from './components/ReportList';
import HealthAlert from './components/HealthAlert';
import SimpleChart from './components/SimpleChart';
import ReportDetailModal from './components/ReportDetailModal';
import { Activity, Droplet, Shield, AlertTriangle, Upload, Plus, Users, UserPlus } from 'lucide-react';
import { HealthStats, LabReport, LabReportDetail, MetricTrend } from './types';
import { fetchStats, fetchReports, uploadFiles, fetchReportDetail, fetchTrends } from './services/api';

const App: React.FC = () => {
  // Navigation State
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // User State
  const [userName, setUserName] = useState("点击设置姓名");

  // Data State (Initialize as null to avoid hypothetical numbers)
  const [stats, setStats] = useState<HealthStats | null>(null);
  const [reports, setReports] = useState<LabReport[]>([]);
  const [trends, setTrends] = useState<MetricTrend[]>([]);
  
  // UI State
  const [uploading, setUploading] = useState(false);
  const [hasData, setHasData] = useState(false); // Track if we have loaded data at least once
  
  // Modal State
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [reportDetail, setReportDetail] = useState<LabReportDetail | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle opening modal
  React.useEffect(() => {
    if (selectedReportId) {
      const loadDetail = async () => {
        try {
          const detail = await fetchReportDetail(selectedReportId);
          setReportDetail(detail);
          setIsModalOpen(true);
        } catch (error) {
          console.error("Failed to load report detail", error);
        }
      };
      loadDetail();
    } else {
      setReportDetail(null);
      setIsModalOpen(false);
    }
  }, [selectedReportId]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setUploading(true);
      try {
        const filesArray = Array.from(event.target.files) as File[];
        // 1. Upload the files
        const newReports = await uploadFiles(filesArray);
        setReports(prev => [...newReports, ...prev]);

        // 2. Simulate "Analysis" trigger - Fetch the stats and trends AFTER upload
        // This satisfies "don't show numbers until input"
        if (!hasData) {
            const [statsData, trendsData] = await Promise.all([
                fetchStats(),
                fetchTrends()
            ]);
            setStats(statsData);
            setTrends(trendsData);
            setHasData(true);
        }

      } catch (error) {
        console.error("Upload failed", error);
      } finally {
        setUploading(false);
        event.target.value = '';
      }
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedReportId(null);
  };

  const getTabLabel = (tab: string) => {
      switch(tab) {
          case 'dashboard': return '仪表盘';
          case 'reports': return '智能验单';
          case 'trends': return '趋势分析';
          case 'family': return '家人档案';
          default: return 'TOrch';
      }
  };

  const renderDashboard = () => (
    <>
      {/* Empty State / Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          label="身体质量指数 (BMI)"
          value={stats?.bmi ?? '--'}
          icon={Activity}
          colorClass="text-blue-600 bg-blue-100"
          subtext={stats ? "正常范围" : "待录入"}
        />
        <StatsCard
          label="最近空腹血糖"
          value={stats?.bloodSugar ?? '--'}
          unit={stats ? "mmol/L" : ""}
          icon={Droplet}
          colorClass="text-rose-500 bg-rose-100"
          subtext={stats ? "较上月 +0.4" : "待录入"}
        />
        <StatsCard
          label="综合免疫评分"
          value={stats?.immunityScore ?? '--'}
          icon={Shield}
          colorClass="text-emerald-500 bg-emerald-100"
          subtext={stats ? "优秀" : "待录入"}
        />
        <StatsCard
          label="健康风险评级"
          value={stats?.riskLevel ?? '--'}
          icon={AlertTriangle}
          colorClass="text-amber-500 bg-amber-100"
          subtext={stats ? "需关注" : "待录入"}
        />
      </div>

      {/* Function Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[500px]">
        {/* Left: Report Pipeline (Widget Mode) */}
        <div className="lg:col-span-2 h-full">
          <ReportList reports={reports} onViewReport={setSelectedReportId} />
        </div>

        {/* Right: AI Alert */}
        <div className="lg:col-span-1 h-full">
          {stats ? (
             <HealthAlert />
          ) : (
            <div className="bg-slate-100 rounded-xl border border-slate-200 h-full flex flex-col items-center justify-center p-6 text-center text-slate-400">
                <Shield className="w-12 h-12 mb-3 text-slate-300" />
                <p>暂无健康预警</p>
                <p className="text-sm mt-1">上传体检报告后生成</p>
            </div>
          )}
        </div>
      </div>
    </>
  );

  const renderReports = () => (
    <div className="h-full flex flex-col">
       <div className="mb-6 flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">全部验单档案</h2>
                <p className="text-slate-500">共 {reports.length} 份报告</p>
            </div>
       </div>
       <div className="flex-1">
          <ReportList reports={reports} onViewReport={setSelectedReportId} />
       </div>
    </div>
  );

  const renderTrends = () => (
    <div className="space-y-8 animate-fadeIn pb-10">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">健康趋势分析</h2>
        <p className="text-slate-500">基于历史数据追踪关键指标变化</p>
      </div>
      
      {!hasData ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-slate-100 border-dashed">
             <Activity className="w-16 h-16 text-slate-200 mb-4" />
             <p className="text-slate-500 text-lg">暂无趋势数据</p>
             <p className="text-slate-400 text-sm mt-2">请先上传包含历史数据的体检报告</p>
          </div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
            {trends.map((trend, index) => (
            <div key={index} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-800">{trend.metric}</h3>
                <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">{trend.unit || '指数'}</span>
                </div>
                <SimpleChart 
                data={trend.history} 
                color={index === 0 ? '#ef4444' : index === 1 ? '#3b82f6' : '#10b981'} 
                />
            </div>
            ))}
        </div>
      )}
    </div>
  );

  const renderFamily = () => (
      <div className="animate-fadeIn">
          <div className="mb-8 flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">家人健康档案</h2>
                <p className="text-slate-500">管理家庭成员的健康数据权限</p>
            </div>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                <UserPlus className="w-4 h-4 mr-2" />
                添加成员
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Current User Card */}
              <div className="bg-white p-6 rounded-xl border-2 border-blue-500 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs px-2 py-1 rounded-bl-lg font-bold">当前</div>
                  <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                          <Users className="w-6 h-6" />
                      </div>
                      <div>
                          <h3 className="text-lg font-bold text-slate-800">{userName}</h3>
                          <p className="text-xs text-slate-500">本人</p>
                      </div>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600 mt-4 pt-4 border-t border-slate-100">
                      <span>报告数量</span>
                      <span className="font-bold">{reports.length}</span>
                  </div>
              </div>

              {/* Placeholder Family Member */}
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                          <Users className="w-6 h-6" />
                      </div>
                      <div>
                          <h3 className="text-lg font-bold text-slate-800">父亲</h3>
                          <p className="text-xs text-slate-500">关联档案</p>
                      </div>
                  </div>
                   <div className="flex justify-between text-sm text-slate-600 mt-4 pt-4 border-t border-slate-100">
                      <span>报告数量</span>
                      <span className="font-bold">0</span>
                  </div>
              </div>

               {/* Add New Placeholder */}
               <button className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:text-blue-500 transition-all h-full min-h-[160px]">
                  <Plus className="w-8 h-8 mb-2" />
                  <span className="text-sm font-medium">关联新成员</span>
               </button>
          </div>
      </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 ml-[260px] flex flex-col min-h-screen">
        <TopBar 
            currentTabLabel={getTabLabel(activeTab)} 
            userName={userName}
            onUserNameChange={setUserName}
        />

        <main className="flex-1 p-8 overflow-y-auto">
          {/* Global Header Actions (Upload) */}
          <div className="flex justify-end mb-4">
               {activeTab !== 'family' && (
                <label className={`cursor-pointer inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all shadow-sm ${uploading ? 'opacity-70 cursor-not-allowed' : ''}`}>
                    {uploading ? (
                    <Activity className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                    <Upload className="w-4 h-4 mr-2" />
                    )}
                    {uploading ? '分析中...' : '上传报告'}
                    <input
                    type="file"
                    className="hidden"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    accept=".pdf,.jpg,.png,.jpeg"
                    multiple
                    />
                </label>
               )}
          </div>

          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'reports' && renderReports()}
          {activeTab === 'trends' && renderTrends()}
          {activeTab === 'family' && renderFamily()}

        </main>
      </div>

      <ReportDetailModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        report={reportDetail} 
      />
    </div>
  );
};

export default App;
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatsCard from './components/StatsCard';
import ReportList from './components/ReportList';
import HealthAlert from './components/HealthAlert';
import { Activity, Droplet, Shield, AlertTriangle, Upload } from 'lucide-react';
import { HealthStats, LabReport } from './types';
import { fetchStats, fetchReports, uploadFile } from './services/api';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<HealthStats | null>(null);
  const [reports, setReports] = useState<LabReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [statsData, reportsData] = await Promise.all([
          fetchStats(),
          fetchReports()
        ]);
        setStats(statsData);
        setReports(reportsData);
      } catch (error) {
        console.error("Failed to load initial data", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setUploading(true);
      try {
        const newReport = await uploadFile(event.target.files[0]);
        setReports(prev => [newReport, ...prev]);
      } catch (error) {
        console.error("Upload failed", error);
      } finally {
        setUploading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 ml-[260px] flex flex-col min-h-screen">
        <TopBar />

        <main className="flex-1 p-8 overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
               <h1 className="text-2xl font-bold text-slate-800">欢迎回来, Dr. Zhang</h1>
               <p className="text-slate-500 mt-1">今日健康数据概览与智能分析</p>
            </div>
            <div className="flex space-x-3">
              <label className={`cursor-pointer inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all shadow-sm ${uploading ? 'opacity-70 cursor-not-allowed' : ''}`}>
                {uploading ? (
                  <Activity className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Upload className="w-4 h-4 mr-2" />
                )}
                {uploading ? '上传中...' : '上传新报告'}
                <input
                  type="file"
                  className="hidden"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  accept=".pdf,.jpg,.png,.jpeg"
                />
              </label>
            </div>
          </div>

          {/* Section A: Core Stats */}
          {loading ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-pulse">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-32 bg-slate-200 rounded-xl"></div>
                ))}
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                label="身体质量指数 (BMI)"
                value={stats?.bmi ?? '-'}
                icon={Activity}
                colorClass="text-blue-600 bg-blue-100"
                subtext="正常范围"
              />
              <StatsCard
                label="最近空腹血糖"
                value={stats?.bloodSugar ?? '-'}
                unit="mmol/L"
                icon={Droplet}
                colorClass="text-rose-500 bg-rose-100"
                subtext="较上月 +0.4"
              />
              <StatsCard
                label="综合免疫评分"
                value={stats?.immunityScore ?? '-'}
                icon={Shield}
                colorClass="text-emerald-500 bg-emerald-100"
                subtext="优秀"
              />
              <StatsCard
                label="健康风险评级"
                value={stats?.riskLevel ?? '-'}
                icon={AlertTriangle}
                colorClass="text-amber-500 bg-amber-100"
                subtext="需关注"
              />
            </div>
          )}

          {/* Section B: Function Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[500px]">
            {/* Left: Report Pipeline */}
            <div className="lg:col-span-2 h-full">
              <ReportList reports={reports} />
            </div>

            {/* Right: AI Alert */}
            <div className="lg:col-span-1 h-full">
              <HealthAlert />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
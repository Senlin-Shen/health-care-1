import React from 'react';
import { AlertCircle, ArrowRight, Zap } from 'lucide-react';

const HealthAlert: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl shadow-lg p-6 text-white flex flex-col h-full relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400 opacity-20 rounded-full blur-xl"></div>

      <div className="flex items-center space-x-2 mb-4 relative z-10">
        <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-sm">
          <Zap className="w-5 h-5 text-yellow-300" />
        </div>
        <h3 className="text-lg font-bold tracking-wide">AI 健康预警</h3>
      </div>

      <div className="flex-1 relative z-10">
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/10 mb-4">
          <div className="flex items-start space-x-3">
             <AlertCircle className="w-5 h-5 text-yellow-300 mt-0.5 flex-shrink-0" />
             <div>
               <p className="font-medium text-white text-sm mb-1">空腹血糖偏高风险</p>
               <p className="text-indigo-100 text-xs leading-relaxed">
                 根据最新的生化全项分析，您的空腹血糖值 (5.2) 虽在正常范围内，但较上月上升了 0.4。建议减少高GI食物摄入，并增加每周有氧运动时长。
               </p>
             </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-indigo-100 border-b border-white/10 pb-2">
            <span>预测风险等级</span>
            <span className="font-medium text-white">低风险 (稳定)</span>
          </div>
          <div className="flex items-center justify-between text-sm text-indigo-100">
             <span>下一次建议复查</span>
             <span className="font-medium text-white">2023-11-24</span>
          </div>
        </div>
      </div>

      <button className="mt-6 w-full py-3 bg-white text-blue-700 rounded-lg text-sm font-bold flex items-center justify-center hover:bg-blue-50 transition-colors relative z-10 shadow-sm">
        生成详细干预方案
        <ArrowRight className="w-4 h-4 ml-2" />
      </button>
    </div>
  );
};

export default HealthAlert;
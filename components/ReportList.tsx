import React from 'react';
import { FileText, Image as ImageIcon, CheckCircle2, Loader2, Eye, Download } from 'lucide-react';
import { LabReport } from '../types';

interface ReportListProps {
  reports: LabReport[];
  onViewReport: (id: string) => void;
}

const ReportList: React.FC<ReportListProps> = ({ reports, onViewReport }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col h-full">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-slate-800">智能验单流水线</h3>
          <p className="text-sm text-slate-500 mt-1">实时解析上传的体检报告与化验单</p>
        </div>
        <button className="text-sm font-medium text-blue-600 hover:text-blue-700">查看全部</button>
      </div>

      <div className="flex-1 overflow-auto">
        {reports.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-400">
            <p>暂无报告记录</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">文件信息</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">上传日期</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">状态</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className={`p-2 rounded-lg mr-3 ${report.type === 'pdf' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                        {report.type === 'pdf' ? <FileText className="w-5 h-5" /> : <ImageIcon className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-800">{report.fileName}</p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate max-w-[140px]">
                           {report.keyMetrics.join(', ')}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">
                    {report.uploadDate}
                  </td>
                  <td className="px-6 py-4">
                    {report.status === 'structured' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        已结构化
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                        <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                        处理中
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => onViewReport(report.id)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="查看详情"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => onViewReport(report.id)} 
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="导出数据"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ReportList;
import React from 'react';
import { X, Download, FileText, Calendar, Activity } from 'lucide-react';
import { LabReportDetail } from '../types';

interface ReportDetailModalProps {
  report: LabReportDetail | null;
  isOpen: boolean;
  onClose: () => void;
}

const ReportDetailModal: React.FC<ReportDetailModalProps> = ({ report, isOpen, onClose }) => {
  if (!isOpen || !report) return null;

  const handleExport = () => {
    // Generate CSV content
    const header = "指标名称,数值,单位,参考范围,状态\n";
    const rows = report.items.map(item => 
      `"${item.name}",${item.value},${item.unit},"${item.refRange}",${item.status}`
    ).join("\n");
    
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + header + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `report_${report.id}_data.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center space-x-4">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">{report.fileName}</h2>
              <div className="flex items-center text-sm text-slate-500 space-x-3 mt-1">
                <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {report.uploadDate}</span>
                <span className="flex items-center"><Activity className="w-3 h-3 mr-1" /> {report.items.length} 项指标已解析</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 bg-white">
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">指标名称</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">数值</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">单位</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">参考范围</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {report.items.map((item, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3 font-medium text-slate-700">{item.name}</td>
                    <td className="px-6 py-3 font-bold text-slate-800">{item.value}</td>
                    <td className="px-6 py-3 text-slate-500 text-sm">{item.unit}</td>
                    <td className="px-6 py-3 text-slate-500 text-sm">{item.refRange}</td>
                    <td className="px-6 py-3">
                      {item.status === 'normal' && (
                        <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-emerald-100 text-emerald-800">正常</span>
                      )}
                      {item.status === 'high' && (
                        <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-800">偏高</span>
                      )}
                      {item.status === 'low' && (
                        <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">偏低</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
          <p className="text-xs text-slate-400">数据由 AI 自动结构化生成，请以原始报告为准。</p>
          <button 
            onClick={handleExport}
            className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
          >
            <Download className="w-4 h-4 mr-2" />
            导出 CSV 数据
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailModal;
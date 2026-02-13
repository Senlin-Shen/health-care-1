export interface HealthStats {
  bmi: number;
  bloodSugar: number;
  immunityScore: number;
  riskLevel: '低' | '中' | '高';
}

export interface LabReport {
  id: string;
  fileName: string;
  uploadDate: string;
  status: 'structured' | 'processing' | 'failed';
  keyMetrics: string[];
  type: 'pdf' | 'image';
}

export interface ReportItem {
  name: string;
  value: string;
  unit: string;
  refRange: string;
  status: 'normal' | 'high' | 'low';
}

export interface LabReportDetail extends LabReport {
  items: ReportItem[];
}

export interface TrendPoint {
  date: string;
  value: number;
}

export interface MetricTrend {
  metric: string;
  unit: string;
  history: TrendPoint[];
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
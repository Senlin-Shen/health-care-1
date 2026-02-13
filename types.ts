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

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
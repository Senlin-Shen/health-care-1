import axios from 'axios';
import { HealthStats, LabReport, LabReportDetail, MetricTrend } from '../types';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 5000,
});

// Mock data for fallback
const MOCK_STATS: HealthStats = {
  bmi: 22.4,
  bloodSugar: 5.2,
  immunityScore: 88,
  riskLevel: '低'
};

const MOCK_REPORTS: LabReport[] = [
  {
    id: '1',
    fileName: '血常规检查报告.pdf',
    uploadDate: '2023-10-24',
    status: 'structured',
    keyMetrics: ['白细胞', '红细胞', '血小板'],
    type: 'pdf'
  },
  {
    id: '2',
    fileName: '生化全项.jpg',
    uploadDate: '2023-10-25',
    status: 'processing',
    keyMetrics: ['待解析...'],
    type: 'image'
  },
  {
    id: '3',
    fileName: '尿液分析.pdf',
    uploadDate: '2023-10-26',
    status: 'structured',
    keyMetrics: ['尿蛋白', '比重', '酸碱度'],
    type: 'pdf'
  },
  {
    id: '4',
    fileName: '甲状腺功能.pdf',
    uploadDate: '2023-10-27',
    status: 'structured',
    keyMetrics: ['TSH', 'T3', 'T4'],
    type: 'pdf'
  }
];

const MOCK_DETAIL: LabReportDetail = {
  ...MOCK_REPORTS[0],
  items: [
    { name: "白细胞计数 (WBC)", value: "6.8", unit: "10^9/L", refRange: "3.5-9.5", status: "normal" },
    { name: "红细胞计数 (RBC)", value: "4.5", unit: "10^12/L", refRange: "4.0-5.5", status: "normal" },
    { name: "血红蛋白 (Hb)", value: "135", unit: "g/L", refRange: "120-160", status: "normal" },
    { name: "血小板计数 (PLT)", value: "280", unit: "10^9/L", refRange: "100-300", status: "normal" },
    { name: "中性粒细胞比率", value: "75.0", unit: "%", refRange: "40-75", status: "high" },
    { name: "淋巴细胞比率", value: "20.0", unit: "%", refRange: "20-50", status: "low" },
  ]
};

const MOCK_TRENDS: MetricTrend[] = [
  {
    metric: "空腹血糖",
    unit: "mmol/L",
    history: [
      { date: "2023-05", value: 4.8 },
      { date: "2023-06", value: 4.9 },
      { date: "2023-07", value: 5.1 },
      { date: "2023-08", value: 5.0 },
      { date: "2023-09", value: 5.2 },
      { date: "2023-10", value: 5.3 },
    ]
  },
  {
    metric: "BMI",
    unit: "",
    history: [
      { date: "2023-05", value: 23.1 },
      { date: "2023-06", value: 23.0 },
      { date: "2023-07", value: 22.8 },
      { date: "2023-08", value: 22.6 },
      { date: "2023-09", value: 22.5 },
      { date: "2023-10", value: 22.4 },
    ]
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchStats = async (): Promise<HealthStats> => {
  try {
    const response = await api.get<HealthStats>('/stats');
    return response.data;
  } catch (error) {
    console.warn('Backend unavailable, returning mock stats data.');
    await delay(500);
    return MOCK_STATS;
  }
};

export const fetchReports = async (): Promise<LabReport[]> => {
  try {
    const response = await api.get<LabReport[]>('/reports');
    return response.data;
  } catch (error) {
    console.warn('Backend unavailable, returning mock reports data.');
    await delay(800);
    return MOCK_REPORTS;
  }
};

export const fetchReportDetail = async (id: string): Promise<LabReportDetail> => {
  try {
    const response = await api.get<LabReportDetail>(`/reports/${id}`);
    return response.data;
  } catch (error) {
    console.warn('Backend unavailable, returning mock detail data.');
    await delay(600);
    return { ...MOCK_DETAIL, id };
  }
};

export const fetchTrends = async (): Promise<MetricTrend[]> => {
  try {
    const response = await api.get<MetricTrend[]>('/trends');
    return response.data;
  } catch (error) {
    console.warn('Backend unavailable, returning mock trends data.');
    await delay(700);
    return MOCK_TRENDS;
  }
};

export const uploadFiles = async (files: File[]): Promise<LabReport[]> => {
  try {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });
    
    const response = await api.post<LabReport[]>('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error) {
    console.warn('Backend unavailable, simulating upload.');
    await delay(1500);
    return files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      fileName: file.name,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'processing',
      keyMetrics: ['解析中...'],
      type: file.name.endsWith('.pdf') ? 'pdf' : 'image'
    }));
  }
};
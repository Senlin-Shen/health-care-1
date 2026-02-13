import axios from 'axios';
import { HealthStats, LabReport } from '../types';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 5000,
});

// Mock data for fallback when backend is not running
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

// Helper to delay response for realism in mock mode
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

export const uploadFile = async (file: File): Promise<LabReport> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post<LabReport>('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error) {
    console.warn('Backend unavailable, simulating upload.');
    await delay(1500);
    return {
      id: Math.random().toString(36).substr(2, 9),
      fileName: file.name,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'processing',
      keyMetrics: ['解析中...'],
      type: file.name.endsWith('.pdf') ? 'pdf' : 'image'
    };
  }
};
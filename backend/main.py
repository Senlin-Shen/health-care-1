from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import date, timedelta
import random

app = FastAPI(title="TOrch API")

# Enable CORS for frontend
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class HealthStats(BaseModel):
    bmi: float
    bloodSugar: float
    immunityScore: int
    riskLevel: str

class LabReport(BaseModel):
    id: str
    fileName: str
    uploadDate: str
    status: str
    keyMetrics: List[str]
    type: str

class ReportItem(BaseModel):
    name: string
    value: string
    unit: string
    refRange: string
    status: str

class LabReportDetail(LabReport):
    items: List[ReportItem]

class TrendPoint(BaseModel):
    date: str
    value: float

class MetricTrend(BaseModel):
    metric: str
    unit: str
    history: List[TrendPoint]

# Endpoints
@app.get("/api/stats", response_model=HealthStats)
async def get_stats():
    return HealthStats(
        bmi=22.4,
        bloodSugar=5.2,
        immunityScore=88,
        riskLevel="低"
    )

@app.get("/api/reports", response_model=List[LabReport])
async def get_reports():
    return [
        LabReport(
            id="1",
            fileName="血常规检查报告.pdf",
            uploadDate="2023-10-24",
            status="structured",
            keyMetrics=["白细胞", "红细胞", "血小板"],
            type="pdf"
        ),
        LabReport(
            id="2",
            fileName="生化全项.jpg",
            uploadDate="2023-10-25",
            status="processing",
            keyMetrics=["待解析..."],
            type="image"
        ),
        LabReport(
            id="3",
            fileName="尿液分析.pdf",
            uploadDate="2023-10-26",
            status="structured",
            keyMetrics=["尿蛋白", "比重", "酸碱度"],
            type="pdf"
        )
    ]

@app.post("/api/upload", response_model=List[LabReport])
async def upload_files(files: List[UploadFile] = File(...)):
    uploaded_reports = []
    for file in files:
        file_type = "pdf" if file.filename.endswith(".pdf") else "image"
        # Simulate ID generation
        new_id = str(random.randint(10000, 99999))
        report = LabReport(
            id=new_id,
            fileName=file.filename,
            uploadDate=str(date.today()),
            status="processing",
            keyMetrics=["解析中..."],
            type=file_type
        )
        uploaded_reports.append(report)
    return uploaded_reports

@app.get("/api/reports/{report_id}", response_model=LabReportDetail)
async def get_report_detail(report_id: str):
    # Mock data for report details
    base_info = LabReport(
        id=report_id,
        fileName="血常规检查报告.pdf",
        uploadDate="2023-10-24",
        status="structured",
        keyMetrics=["白细胞", "红细胞"],
        type="pdf"
    )
    
    items = [
        ReportItem(name="白细胞计数 (WBC)", value="6.8", unit="10^9/L", refRange="3.5-9.5", status="normal"),
        ReportItem(name="红细胞计数 (RBC)", value="4.5", unit="10^12/L", refRange="4.0-5.5", status="normal"),
        ReportItem(name="血红蛋白 (Hb)", value="135", unit="g/L", refRange="120-160", status="normal"),
        ReportItem(name="血小板计数 (PLT)", value="280", unit="10^9/L", refRange="100-300", status="normal"),
        ReportItem(name="中性粒细胞比率", value="75.0", unit="%", refRange="40-75", status="high"),
        ReportItem(name="淋巴细胞比率", value="20.0", unit="%", refRange="20-50", status="low"),
    ]
    
    return LabReportDetail(**base_info.dict(), items=items)

@app.get("/api/trends", response_model=List[MetricTrend])
async def get_trends():
    today = date.today()
    dates = [(today - timedelta(days=i*30)).isoformat() for i in range(5, -1, -1)]
    
    return [
        MetricTrend(
            metric="空腹血糖",
            unit="mmol/L",
            history=[
                TrendPoint(date=dates[0], value=4.8),
                TrendPoint(date=dates[1], value=4.9),
                TrendPoint(date=dates[2], value=5.1),
                TrendPoint(date=dates[3], value=5.0),
                TrendPoint(date=dates[4], value=5.2),
                TrendPoint(date=dates[5], value=5.3),
            ]
        ),
        MetricTrend(
            metric="BMI",
            unit="",
            history=[
                TrendPoint(date=dates[0], value=23.1),
                TrendPoint(date=dates[1], value=23.0),
                TrendPoint(date=dates[2], value=22.8),
                TrendPoint(date=dates[3], value=22.6),
                TrendPoint(date=dates[4], value=22.5),
                TrendPoint(date=dates[5], value=22.4),
            ]
        ),
        MetricTrend(
            metric="收缩压",
            unit="mmHg",
            history=[
                TrendPoint(date=dates[0], value=128),
                TrendPoint(date=dates[1], value=125),
                TrendPoint(date=dates[2], value=122),
                TrendPoint(date=dates[3], value=120),
                TrendPoint(date=dates[4], value=118),
                TrendPoint(date=dates[5], value=120),
            ]
        )
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

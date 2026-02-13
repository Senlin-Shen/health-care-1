from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from datetime import date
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

@app.post("/api/upload", response_model=LabReport)
async def upload_file(file: UploadFile = File(...)):
    # Simulate processing delay
    file_type = "pdf" if file.filename.endswith(".pdf") else "image"
    
    return LabReport(
        id=str(random.randint(1000, 9999)),
        fileName=file.filename,
        uploadDate=str(date.today()),
        status="processing",
        keyMetrics=["解析中..."],
        type=file_type
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

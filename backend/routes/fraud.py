from fastapi import APIRouter
import random

router = APIRouter(prefix="/fraud", tags=["Fraud"])

@router.get("/score/{case_id}")
def fraud_score(case_id: str):
    score = random.uniform(0, 100)
    label = "Low" if score > 80 else "Medium" if score > 50 else "High"
    return {"case_id": case_id, "risk_score": round(score, 2), "risk_label": label}

from fastapi import APIRouter, HTTPException
from schemas import CaseCreate, CaseOut
import uuid

router = APIRouter(prefix="/cases", tags=["Cases"])

# In-memory store
CASES = {}

@router.post("/", response_model=CaseOut)
def create_case(payload: CaseCreate):
    case_id = str(uuid.uuid4())
    case = {
        "id": case_id,
        "applicant_type": payload.applicant_type,
        "status": "draft",
        "risk_score": None,
        "risk_label": None,
    }
    CASES[case_id] = case
    return case

@router.get("/{case_id}", response_model=CaseOut)
def get_case(case_id: str):
    case = CASES.get(case_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    return case

@router.post("/{case_id}/submit")
def submit_case(case_id: str):
    case = CASES.get(case_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    case["status"] = "submitted"
    return {"message": f"Case {case_id} submitted successfully"}

from pydantic import BaseModel
from typing import Optional

class CaseCreate(BaseModel):
    applicant_type: str

class CaseOut(BaseModel):
    id: str
    applicant_type: str
    status: str
    risk_score: Optional[float] = None
    risk_label: Optional[str] = None

from fastapi import APIRouter
import re

router = APIRouter(prefix="/privacy", tags=["Privacy"])

@router.post("/scan")
def privacy_scan(data: dict):
    text = " ".join(str(v) for v in data.values())
    pii_matches = re.findall(r"\b\d{3}-\d{2}-\d{4}\b", text)  # detects SSNs
    return {
        "pii_detected": len(pii_matches) > 0,
        "matches": pii_matches,
    }

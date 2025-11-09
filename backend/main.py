from fastapi import FastAPI
from routes import cases, fraud, privacy
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Secure Onboarding Hub (No DB)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(cases.router)
app.include_router(fraud.router)
app.include_router(privacy.router)

@app.get("/")
def root():
    return {"message": "Backend running without database!"}

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import analyze, advanced, parse, skills

app = FastAPI(title="HireUp AI Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze.router, prefix="/api")
app.include_router(advanced.router, prefix="/api/advanced")
app.include_router(parse.router, prefix="/api")
app.include_router(skills.router, prefix="/api/advanced")

@app.get("/")
def read_root():
    return {"message": "Welcome to HireUp AI Service API"}

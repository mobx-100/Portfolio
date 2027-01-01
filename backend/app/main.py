from fastapi import FastAPI
from app.api.v1.router import api_router
from app.core.config import settings
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title=settings.PROJECT_NAME,debug=settings.DEBUG)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://portfolio-f18l-git-main-mob100.vercel.app",
        "https://portfolio-f18l.vercel.app",
        "https://portfolio-xi-nine-29.vercel.app",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    api_router,
    prefix=settings.API_V1_PREFIX
)


@app.get("/")
def root():
    return {"message": "Portfolio API is running"}
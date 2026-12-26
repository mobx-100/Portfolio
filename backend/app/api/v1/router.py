from fastapi import APIRouter
from app.api.v1.endpoints import projects, profile, education, experience,skills,contact


api_router = APIRouter()

api_router.include_router(
    projects.router,
    prefix="/projects",
    tags=["Projects"]
)

api_router.include_router(
    profile.router,
    prefix="/profile",
    tags=["Profile"]
)

api_router.include_router(
    education.router,
    prefix="/education",
    tags=["Education"]
)
api_router.include_router(
    experience.router,
    prefix="/experience",
    tags=["Experience"]
)
api_router.include_router(
    skills.router,
    prefix="/skills",
    tags=["Skills"]
)
api_router.include_router(
    contact.router,
    prefix="/contact",
    tags=["Contact"]
)

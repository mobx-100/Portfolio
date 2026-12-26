from fastapi import APIRouter, HTTPException
from app.data.portfolio import projects
from app.schemas.project import Project

router = APIRouter()


@router.get("/", response_model=list[Project])
def get_projects():
    return projects


@router.get("/{slug}", response_model=Project)
def get_project(slug: str):
    for project in projects:
        if project["slug"] == slug:
            return project

    raise HTTPException(
        status_code=404,
        detail="Project not found"
    )

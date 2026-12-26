from fastapi import APIRouter
from app.data.portfolio import skills
from app.schemas.skill import Skill

router = APIRouter()


@router.get("/", response_model=list[Skill])
def get_skills():
    return skills
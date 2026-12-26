from fastapi import APIRouter
from app.data.portfolio import experience
from app.schemas.experience import Experience

router = APIRouter()


@router.get("/", response_model=list[Experience])
def get_experience():
    return experience
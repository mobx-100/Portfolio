from fastapi import APIRouter
from app.data.portfolio import profile
from app.schemas.profile import Profile

router = APIRouter()


@router.get("/", response_model=Profile)
def get_profile():
    return profile
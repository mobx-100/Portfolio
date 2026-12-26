from fastapi import APIRouter
from app.data.portfolio import education
from app.schemas.education import Education

router = APIRouter()


@router.get("/", response_model=list[Education])
def get_education():
    return education
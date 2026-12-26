from pydantic import BaseModel


class Education(BaseModel):
    institution: str
    degree: str
    field: str
    start_date: str
    end_date: str | None = None
    grade: str | None = None
    location: str | None = None
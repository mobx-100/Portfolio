from pydantic import BaseModel


class Experience(BaseModel):
    organization: str
    role: str
    category: str
    start_date: str
    end_date: str | None = None
    description: list[str]
    location: str | None = None
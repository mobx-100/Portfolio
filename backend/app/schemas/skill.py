from pydantic import BaseModel


class Skill(BaseModel):
    category: str
    items: list[str]
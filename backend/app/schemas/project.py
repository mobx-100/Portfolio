from pydantic import BaseModel, HttpUrl

class Project(BaseModel):
    title: str
    slug: str
    description: str
    tech_stack: list[str]
    github_url: HttpUrl
    live_url: HttpUrl | None = None
    image_url: HttpUrl | None = None
    featured: bool = False
from pydantic import BaseModel, HttpUrl, EmailStr


class Profile(BaseModel):
    name: str
    role: str
    bio: str
    email: EmailStr
    github: HttpUrl
    linkedin: HttpUrl
    resume_url: HttpUrl | None = None
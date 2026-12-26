from fastapi import APIRouter, HTTPException
from app.schemas.contact import ContactCreate
from app.services.contact_service import send_contact_email
import logging

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/")
def submit_contact(contact: ContactCreate):
    try:
        send_contact_email(contact)
        return {"message": "Email sent successfully"}

    except Exception:
        logger.exception("Failed to send contact email")
        raise HTTPException(
            status_code=500,
            detail="Failed to send contact email"
        )
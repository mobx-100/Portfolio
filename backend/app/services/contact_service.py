from email.message import EmailMessage
from app.core.config import settings
import smtplib

def create_contact_email(contact):
    message = EmailMessage()

    message["Subject"] = f"Portfolio Contact: {contact.subject}"
    message["From"] = settings.SMTP_USER
    message["To"] = settings.CONTACT_RECEIVER
    message["Reply-To"] = contact.email

    message.set_content(
        f"""
        Name: {contact.name}
        Email: {contact.email}

        Message:
        {contact.message}
        """
    )

    return message

def send_contact_email(contact):
    message = create_contact_email(contact)

    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
        server.starttls()
        server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        server.send_message(message)
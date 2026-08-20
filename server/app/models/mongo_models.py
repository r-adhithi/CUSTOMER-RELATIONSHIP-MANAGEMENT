from datetime import datetime
from typing import Optional, Dict, Any

class ActivityLogSchema:
    @staticmethod
    def format_log(user_id: int, user_email: str, action: str, entity_type: str, entity_id: str, details: Optional[Dict[str, Any]] = None):
        return {
            "user_id": user_id,
            "user_email": user_email,
            "action": action,
            "entity_type": entity_type,
            "entity_id": str(entity_id),
            "details": details or {},
            "timestamp": datetime.utcnow()
        }

class NotificationSchema:
    @staticmethod
    def format_notification(recipient_id: int, title: str, message: str, type: str = "INFO", link: Optional[str] = None):
        return {
            "recipient_id": recipient_id,
            "title": title,
            "message": message,
            "type": type, # INFO, WARNING, SUCCESS, ERROR
            "link": link,
            "is_read": False,
            "created_at": datetime.utcnow()
        }

class EmailLogSchema:
    @staticmethod
    def format_email_log(to_email: str, subject: str, template: str, status: str = "SENT", error: Optional[str] = None):
        return {
            "to_email": to_email,
            "subject": subject,
            "template": template,
            "status": status,
            "error": error,
            "sent_at": datetime.utcnow()
        }

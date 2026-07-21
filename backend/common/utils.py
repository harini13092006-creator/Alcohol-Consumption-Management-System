"""Utility helpers: audit logging and Aadhaar encryption."""
import base64
import hashlib

from cryptography.fernet import Fernet
from django.conf import settings

from common.audit import AuditLog


def get_fernet() -> Fernet:
    """Derive a Fernet key from the configured encryption secret."""
    key_material = settings.AADHAAR_ENCRYPTION_KEY.encode()
    digest = hashlib.sha256(key_material).digest()
    return Fernet(base64.urlsafe_b64encode(digest))


def encrypt_aadhaar(aadhaar: str) -> str:
    return get_fernet().encrypt(aadhaar.encode()).decode()


def decrypt_aadhaar(encrypted: str) -> str:
    return get_fernet().decrypt(encrypted.encode()).decode()


def mask_aadhaar(aadhaar: str) -> str:
    """Return last-4 masked Aadhaar for display."""
    digits = "".join(c for c in aadhaar if c.isdigit())
    return f"XXXX-XXXX-{digits[-4:]}" if len(digits) >= 4 else "XXXX-XXXX-XXXX"


def log_audit(user, action, entity_type, entity_id="", description="", metadata=None, ip=None):
    AuditLog.objects.create(
        user=user,
        action=action,
        entity_type=entity_type,
        entity_id=str(entity_id),
        description=description,
        metadata=metadata or {},
        ip_address=ip,
    )

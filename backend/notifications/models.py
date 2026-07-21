from django.conf import settings
from django.db import models


class Notification(models.Model):
    class Type(models.TextChoices):
        PURCHASE_APPROVED = "purchase_approved", "Purchase Approved"
        PURCHASE_REJECTED = "purchase_rejected", "Purchase Rejected"
        LIMIT_WARNING = "limit_warning", "Limit Warning"
        REWARD_EARNED = "reward_earned", "Reward Earned"
        HEALTH_REMINDER = "health_reminder", "Health Reminder"
        GOVERNMENT = "government", "Government Announcement"
        COMPLIANCE = "compliance", "Compliance Warning"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="notifications",
    )
    notification_type = models.CharField(max_length=30, choices=Type.choices)
    title = models.CharField(max_length=200)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

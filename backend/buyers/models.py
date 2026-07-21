"""Buyer profile, limits, and consumption tracking."""
from decimal import Decimal

from django.conf import settings
from django.db import models


class BuyerProfile(models.Model):
    class VerificationStatus(models.TextChoices):
        PENDING = "pending", "Pending"
        VERIFIED = "verified", "Verified"
        REJECTED = "rejected", "Rejected"

    class RiskLevel(models.TextChoices):
        LOW = "low", "Low"
        MEDIUM = "medium", "Medium"
        HIGH = "high", "High"

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="buyer_profile",
    )
    aadhaar_encrypted = models.TextField(blank=True)
    aadhaar_masked = models.CharField(max_length=20, default="XXXX-XXXX-XXXX")
    verification_status = models.CharField(
        max_length=20,
        choices=VerificationStatus.choices,
        default=VerificationStatus.PENDING,
    )
    qr_token = models.CharField(max_length=64, unique=True, blank=True)
    reward_points = models.PositiveIntegerField(default=0)
    health_score = models.PositiveIntegerField(default=100)
    risk_level = models.CharField(
        max_length=10,
        choices=RiskLevel.choices,
        default=RiskLevel.LOW,
    )
    daily_units_consumed = models.DecimalField(max_digits=6, decimal_places=2, default=Decimal("0"))
    weekly_units_consumed = models.DecimalField(max_digits=6, decimal_places=2, default=Decimal("0"))
    monthly_units_consumed = models.DecimalField(max_digits=6, decimal_places=2, default=Decimal("0"))
    is_suspended = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Buyer: {self.user.get_full_name()}"


class AlcoholLimit(models.Model):
    """Government-configurable consumption limits."""
    daily_limit = models.DecimalField(max_digits=5, decimal_places=2, default=Decimal("4.00"))
    monthly_limit = models.DecimalField(max_digits=6, decimal_places=2, default=Decimal("14.00"))
    age_min = models.PositiveIntegerField(default=21)
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Alcohol limits"

    def __str__(self):
        return f"Daily {self.daily_limit} / Monthly {self.monthly_limit}"

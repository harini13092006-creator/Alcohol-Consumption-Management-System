"""Licensed seller profile and compliance tracking."""
from django.conf import settings
from django.db import models


class SellerProfile(models.Model):
    class ApprovalStatus(models.TextChoices):
        PENDING = "pending", "Pending"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="seller_profile",
    )
    license_number = models.CharField(max_length=50, unique=True)
    shop_name = models.CharField(max_length=200)
    address = models.TextField(blank=True)
    approval_status = models.CharField(
        max_length=20,
        choices=ApprovalStatus.choices,
        default=ApprovalStatus.APPROVED,
    )
    compliance_score = models.PositiveIntegerField(default=100)
    reward_points = models.PositiveIntegerField(default=0)
    government_rating = models.DecimalField(max_digits=3, decimal_places=1, default=5.0)
    today_sales_count = models.PositiveIntegerField(default=0)
    verified_customers_count = models.PositiveIntegerField(default=0)
    rejected_purchases_count = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.shop_name} ({self.license_number})"

"""Purchase records and alcohol product catalog."""
from decimal import Decimal

from django.conf import settings
from django.db import models

from buyers.models import BuyerProfile
from sellers.models import SellerProfile


class AlcoholProduct(models.Model):
    class Category(models.TextChoices):
        BEER = "beer", "Beer"
        WINE = "wine", "Wine"
        WHISKY = "whisky", "Whisky"
        RUM = "rum", "Rum"
        VODKA = "vodka", "Vodka"
        BRANDY = "brandy", "Brandy"
        OTHER = "other", "Other"

    category = models.CharField(max_length=20, choices=Category.choices)
    brand = models.CharField(max_length=100)
    volume_ml = models.PositiveIntegerField()
    alcohol_percent = models.DecimalField(max_digits=5, decimal_places=2)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.brand} ({self.category})"


class Purchase(models.Model):
    class Status(models.TextChoices):
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"
        PENDING = "pending", "Pending"

    buyer = models.ForeignKey(BuyerProfile, on_delete=models.CASCADE, related_name="purchases")
    seller = models.ForeignKey(SellerProfile, on_delete=models.CASCADE, related_name="purchases")
    product = models.ForeignKey(AlcoholProduct, on_delete=models.SET_NULL, null=True, blank=True)
    category = models.CharField(max_length=20)
    brand = models.CharField(max_length=100)
    volume_ml = models.PositiveIntegerField()
    alcohol_percent = models.DecimalField(max_digits=5, decimal_places=2)
    quantity = models.PositiveIntegerField(default=1)
    alcohol_units = models.DecimalField(max_digits=6, decimal_places=2)
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal("0"))
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    status_color = models.CharField(max_length=10, default="green")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.brand} — {self.status}"

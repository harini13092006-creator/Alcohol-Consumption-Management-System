"""Purchase flow — calculate units, check limits, approve/reject."""
from decimal import Decimal

from buyers import services as buyer_services
from buyers.models import BuyerProfile
from common.services.alcohol_calculator import calculate_alcohol_units, purchase_status_color
from common.utils import log_audit
from notifications.services import create_notification
from purchases.models import AlcoholProduct, Purchase
from sellers.models import SellerProfile


def preview_purchase(buyer_profile: BuyerProfile, volume_ml: int, alcohol_percent: float, quantity: int) -> dict:
    units_per_item = calculate_alcohol_units(volume_ml, alcohol_percent)
    total_units = units_per_item * quantity
    limits = buyer_services.get_active_limits()
    remaining_daily = max(limits.daily_limit - buyer_profile.daily_units_consumed, Decimal("0"))
    remaining_monthly = max(limits.monthly_limit - buyer_profile.monthly_units_consumed, Decimal("0"))
    color = purchase_status_color(remaining_daily, remaining_monthly, total_units)
    allowed = color != "red" and buyer_profile.verification_status == BuyerProfile.VerificationStatus.VERIFIED
    return {
        "alcohol_units": total_units,
        "remaining_daily": remaining_daily,
        "remaining_monthly": remaining_monthly,
        "status_color": color,
        "purchase_allowed": allowed,
        "units_per_item": units_per_item,
    }


def create_purchase(seller_user, buyer_profile: BuyerProfile, data: dict, approve: bool) -> Purchase:
    preview = preview_purchase(
        buyer_profile,
        data["volume_ml"],
        float(data["alcohol_percent"]),
        data.get("quantity", 1),
    )
    seller_profile = SellerProfile.objects.get(user=seller_user)
    status = Purchase.Status.APPROVED if approve and preview["purchase_allowed"] else Purchase.Status.REJECTED
    purchase = Purchase.objects.create(
        buyer=buyer_profile,
        seller=seller_profile,
        category=data["category"],
        brand=data["brand"],
        volume_ml=data["volume_ml"],
        alcohol_percent=data["alcohol_percent"],
        quantity=data.get("quantity", 1),
        alcohol_units=preview["alcohol_units"],
        amount=data.get("amount", Decimal("0")),
        status=status,
        status_color=preview["status_color"] if approve else "red",
    )
    if status == Purchase.Status.APPROVED:
        buyer_services.update_consumption(buyer_profile, preview["alcohol_units"])
        seller_profile.today_sales_count += 1
        seller_profile.verified_customers_count += 1
        create_notification(
            buyer_profile.user,
            "purchase_approved",
            "Purchase Approved",
            f"Your purchase of {data['brand']} was approved.",
        )
    else:
        seller_profile.rejected_purchases_count += 1
        create_notification(
            buyer_profile.user,
            "purchase_rejected",
            "Purchase Rejected",
            f"Your purchase of {data['brand']} was rejected.",
        )
    seller_profile.save()
    log_audit(seller_user, "purchase", "Purchase", purchase.id, f"Purchase {status}")
    return purchase

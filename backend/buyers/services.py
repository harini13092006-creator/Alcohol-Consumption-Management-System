"""Buyer business logic — dashboard stats, Aadhaar mock verification, QR refresh."""
import secrets
from decimal import Decimal

from buyers.models import AlcoholLimit, BuyerProfile
from common.utils import log_audit


def get_active_limits() -> AlcoholLimit:
    limit = AlcoholLimit.objects.filter(is_active=True).first()
    if not limit:
        limit = AlcoholLimit.objects.create()
    return limit


def get_or_create_profile(user) -> BuyerProfile:
    profile, _ = BuyerProfile.objects.get_or_create(user=user)
    if not profile.qr_token:
        profile.qr_token = secrets.token_urlsafe(32)
        profile.save(update_fields=["qr_token"])
    return profile


def get_dashboard_stats(user) -> dict:
    profile = get_or_create_profile(user)
    limits = get_active_limits()
    remaining_daily = max(limits.daily_limit - profile.daily_units_consumed, Decimal("0"))
    remaining_monthly = max(limits.monthly_limit - profile.monthly_units_consumed, Decimal("0"))
    return {
        "welcome_name": user.first_name or user.get_full_name(),
        "today_units": profile.daily_units_consumed,
        "weekly_units": profile.weekly_units_consumed,
        "monthly_units": profile.monthly_units_consumed,
        "remaining_daily_limit": remaining_daily,
        "remaining_monthly_limit": remaining_monthly,
        "risk_level": profile.risk_level,
        "reward_points": profile.reward_points,
        "health_score": profile.health_score,
        "verification_status": profile.verification_status,
    }


def submit_aadhaar_verification(user, aadhaar_number: str) -> BuyerProfile:
    """Mock verification — auto-approves for MVP."""
    profile = get_or_create_profile(user)
    profile.verification_status = BuyerProfile.VerificationStatus.VERIFIED
    profile.save(update_fields=["verification_status"])
    log_audit(user, "verify", "Buyer", profile.id, "Aadhaar mock verification approved")
    return profile


def refresh_qr_token(user) -> str:
    profile = get_or_create_profile(user)
    profile.qr_token = secrets.token_urlsafe(32)
    profile.save(update_fields=["qr_token"])
    return profile.qr_token


def update_consumption(profile: BuyerProfile, units: Decimal):
    profile.daily_units_consumed += units
    profile.weekly_units_consumed += units
    profile.monthly_units_consumed += units
    limits = get_active_limits()
    if profile.monthly_units_consumed > limits.monthly_limit * Decimal("0.8"):
        profile.risk_level = BuyerProfile.RiskLevel.HIGH
    elif profile.monthly_units_consumed > limits.monthly_limit * Decimal("0.5"):
        profile.risk_level = BuyerProfile.RiskLevel.MEDIUM
    else:
        profile.risk_level = BuyerProfile.RiskLevel.LOW
    profile.save()

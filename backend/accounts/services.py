"""Authentication business logic — registration, login, OTP (kept out of views)."""
import random
from datetime import timedelta

from django.contrib.auth import authenticate
from django.utils import timezone
from rest_framework_simplejwt.tokens import RefreshToken

from accounts.models import OTPRecord, User
from buyers.models import BuyerProfile
from common.utils import encrypt_aadhaar, log_audit
from sellers.models import SellerProfile


def generate_otp(phone: str, purpose: str = "login") -> str:
    code = f"{random.randint(100000, 999999)}"
    OTPRecord.objects.create(
        phone=phone,
        code=code,
        purpose=purpose,
        expires_at=timezone.now() + timedelta(minutes=10),
    )
    return code


def verify_otp(phone: str, code: str, purpose: str = "login") -> bool:
    record = (
        OTPRecord.objects.filter(
            phone=phone, code=code, purpose=purpose, is_used=False,
            expires_at__gte=timezone.now(),
        )
        .order_by("-created_at")
        .first()
    )
    if not record:
        return False
    record.is_used = True
    record.save(update_fields=["is_used"])
    return True


def get_tokens_for_user(user: User) -> dict:
    refresh = RefreshToken.for_user(user)
    return {
        "refresh": str(refresh),
        "access": str(refresh.access_token),
        "role": user.role,
    }


def register_buyer(data: dict) -> User:
    aadhaar_encrypted = encrypt_aadhaar(data.pop("aadhaar_number"))
    password = data.pop("password")
    user = User.objects.create_user(
        username=data["phone"],
        phone=data["phone"],
        email=data.get("email", ""),
        first_name=data["full_name"].split()[0],
        last_name=" ".join(data["full_name"].split()[1:]),
        role=User.Role.BUYER,
        date_of_birth=data["date_of_birth"],
        gender=data.get("gender", ""),
    )
    user.set_password(password)
    user.save()
    BuyerProfile.objects.create(
        user=user,
        aadhaar_encrypted=aadhaar_encrypted,
        aadhaar_masked=data.get("aadhaar_masked", "XXXX-XXXX-XXXX"),
    )
    log_audit(user, "create", "Buyer", user.id, "Buyer registered")
    return user


def register_seller(data: dict) -> User:
    password = data.pop("password")
    user = User.objects.create_user(
        username=data["license_number"],
        phone=data.get("phone", ""),
        email=data.get("email", ""),
        first_name=data.get("shop_name", "Seller"),
        role=User.Role.SELLER,
    )
    user.set_password(password)
    user.save()
    SellerProfile.objects.create(
        user=user,
        license_number=data["license_number"],
        shop_name=data.get("shop_name", ""),
        address=data.get("address", ""),
    )
    log_audit(user, "create", "Seller", user.id, "Seller registered")
    return user


def login_with_password(identifier: str, password: str, role: str) -> User | None:
    try:
        if role == User.Role.SELLER:
            seller = SellerProfile.objects.select_related("user").get(
                license_number=identifier
            )
            user = seller.user
        else:
            user = User.objects.get(phone=identifier, role=role)
    except (User.DoesNotExist, SellerProfile.DoesNotExist):
        return None
    if user.check_password(password):
        return user
    return None


def login_with_otp(phone: str, otp: str, role: str) -> User | None:
    if not verify_otp(phone, otp):
        return None
    try:
        return User.objects.get(phone=phone, role=role)
    except User.DoesNotExist:
        return None

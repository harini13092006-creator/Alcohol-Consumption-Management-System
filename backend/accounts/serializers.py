"""DRF serializers for auth endpoints — validation only, no business logic."""
from rest_framework import serializers

from accounts.models import User
from common.utils import mask_aadhaar


class SendOTPSerializer(serializers.Serializer):
    phone = serializers.CharField(max_length=15)
    purpose = serializers.CharField(max_length=20, default="login")


class VerifyOTPSerializer(serializers.Serializer):
    phone = serializers.CharField(max_length=15)
    otp = serializers.CharField(max_length=6)
    role = serializers.ChoiceField(choices=User.Role.choices)


class BuyerRegisterSerializer(serializers.Serializer):
    full_name = serializers.CharField(max_length=150)
    date_of_birth = serializers.DateField()
    gender = serializers.ChoiceField(choices=User.Gender.choices, required=False)
    phone = serializers.CharField(max_length=15)
    email = serializers.EmailField(required=False, allow_blank=True)
    aadhaar_number = serializers.CharField(min_length=12, max_length=12)
    password = serializers.CharField(min_length=8, write_only=True)
    confirm_password = serializers.CharField(min_length=8, write_only=True)
    accept_terms = serializers.BooleanField()

    def validate_aadhaar_number(self, value):
        if not value.isdigit() or len(value) != 12:
            raise serializers.ValidationError("Aadhaar must be 12 digits.")
        return value

    def validate(self, attrs):
        if attrs["password"] != attrs["confirm_password"]:
            raise serializers.ValidationError({"confirm_password": "Passwords do not match."})
        if not attrs["accept_terms"]:
            raise serializers.ValidationError({"accept_terms": "You must accept the terms."})
        if User.objects.filter(phone=attrs["phone"]).exists():
            raise serializers.ValidationError({"phone": "Phone number already registered."})
        attrs["aadhaar_masked"] = mask_aadhaar(attrs["aadhaar_number"])
        return attrs


class SellerRegisterSerializer(serializers.Serializer):
    license_number = serializers.CharField(max_length=50)
    shop_name = serializers.CharField(max_length=200)
    phone = serializers.CharField(max_length=15, required=False, allow_blank=True)
    email = serializers.EmailField(required=False, allow_blank=True)
    address = serializers.CharField(required=False, allow_blank=True)
    password = serializers.CharField(min_length=8, write_only=True)


class PasswordLoginSerializer(serializers.Serializer):
    identifier = serializers.CharField(help_text="Phone for buyer/gov, license for seller")
    password = serializers.CharField(write_only=True)
    role = serializers.ChoiceField(choices=User.Role.choices)


class UserSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id", "username", "full_name", "phone", "email",
            "role", "date_of_birth", "gender", "is_phone_verified", "date_joined",
        ]
        read_only_fields = fields

    def get_full_name(self, obj):
        return obj.get_full_name() or obj.username

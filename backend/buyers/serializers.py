from rest_framework import serializers

from buyers.models import AlcoholLimit, BuyerProfile


class BuyerProfileSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(source="user.get_full_name", read_only=True)
    phone = serializers.CharField(source="user.phone", read_only=True)
    email = serializers.EmailField(source="user.email", read_only=True)

    class Meta:
        model = BuyerProfile
        fields = [
            "id", "full_name", "phone", "email", "aadhaar_masked",
            "verification_status", "qr_token", "reward_points",
            "health_score", "risk_level", "daily_units_consumed",
            "weekly_units_consumed", "monthly_units_consumed",
        ]
        read_only_fields = fields


class DashboardSerializer(serializers.Serializer):
    welcome_name = serializers.CharField()
    today_units = serializers.DecimalField(max_digits=6, decimal_places=2)
    weekly_units = serializers.DecimalField(max_digits=6, decimal_places=2)
    monthly_units = serializers.DecimalField(max_digits=6, decimal_places=2)
    remaining_daily_limit = serializers.DecimalField(max_digits=6, decimal_places=2)
    remaining_monthly_limit = serializers.DecimalField(max_digits=6, decimal_places=2)
    risk_level = serializers.CharField()
    reward_points = serializers.IntegerField()
    health_score = serializers.IntegerField()
    verification_status = serializers.CharField()


class AadhaarVerifySerializer(serializers.Serializer):
    aadhaar_number = serializers.CharField(min_length=12, max_length=12)


class AlcoholLimitSerializer(serializers.ModelSerializer):
    class Meta:
        model = AlcoholLimit
        fields = ["id", "daily_limit", "monthly_limit", "age_min", "is_active", "updated_at"]

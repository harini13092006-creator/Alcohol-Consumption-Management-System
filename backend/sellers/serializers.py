from rest_framework import serializers

from sellers.models import SellerProfile


class SellerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = SellerProfile
        fields = [
            "id", "license_number", "shop_name", "address", "approval_status",
            "compliance_score", "reward_points", "government_rating",
            "today_sales_count", "verified_customers_count", "rejected_purchases_count",
        ]
        read_only_fields = fields


class SellerDashboardSerializer(serializers.Serializer):
    shop_name = serializers.CharField()
    today_sales = serializers.IntegerField()
    verified_customers = serializers.IntegerField()
    rejected_purchases = serializers.IntegerField()
    compliance_score = serializers.IntegerField()
    reward_points = serializers.IntegerField()
    government_rating = serializers.DecimalField(max_digits=3, decimal_places=1)
    approval_status = serializers.CharField()

from rest_framework import serializers

from purchases.models import AlcoholProduct, Purchase


class PurchaseSerializer(serializers.ModelSerializer):
    shop_name = serializers.CharField(source="seller.shop_name", read_only=True)
    buyer_name = serializers.CharField(source="buyer.user.get_full_name", read_only=True)

    class Meta:
        model = Purchase
        fields = [
            "id", "buyer_name", "shop_name", "category", "brand",
            "volume_ml", "alcohol_percent", "quantity", "alcohol_units",
            "amount", "status", "status_color", "created_at",
        ]
        read_only_fields = fields


class CreatePurchaseSerializer(serializers.Serializer):
    buyer_qr_token = serializers.CharField()
    category = serializers.ChoiceField(choices=AlcoholProduct.Category.choices)
    brand = serializers.CharField(max_length=100)
    volume_ml = serializers.IntegerField(min_value=1)
    alcohol_percent = serializers.DecimalField(max_digits=5, decimal_places=2)
    quantity = serializers.IntegerField(min_value=1, default=1)
    amount = serializers.DecimalField(max_digits=10, decimal_places=2, required=False, default=0)
    approve = serializers.BooleanField(default=True)


class CalculateUnitsSerializer(serializers.Serializer):
    volume_ml = serializers.IntegerField(min_value=1)
    alcohol_percent = serializers.DecimalField(max_digits=5, decimal_places=2)
    quantity = serializers.IntegerField(min_value=1, default=1)

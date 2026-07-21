from rest_framework import status
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from buyers.models import BuyerProfile
from common.permissions import IsBuyer, IsSeller
from common.services.alcohol_calculator import calculate_alcohol_units
from purchases import services
from purchases.models import Purchase
from purchases.serializers import (
    CalculateUnitsSerializer,
    CreatePurchaseSerializer,
    PurchaseSerializer,
)


class CalculateUnitsView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = CalculateUnitsSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        d = serializer.validated_data
        units = calculate_alcohol_units(d["volume_ml"], float(d["alcohol_percent"]))
        total = units * d["quantity"]
        return Response({"units_per_item": units, "total_units": total})


class CreatePurchaseView(APIView):
    permission_classes = [IsAuthenticated, IsSeller]

    def post(self, request):
        serializer = CreatePurchaseSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        try:
            buyer_profile = BuyerProfile.objects.get(qr_token=data["buyer_qr_token"])
        except BuyerProfile.DoesNotExist:
            return Response(
                {"detail": "Invalid QR token.", "code": "invalid_qr"},
                status=status.HTTP_404_NOT_FOUND,
            )
        purchase = services.create_purchase(
            request.user, buyer_profile, data, data["approve"]
        )
        return Response(PurchaseSerializer(purchase).data, status=status.HTTP_201_CREATED)


class BuyerPurchaseHistoryView(ListAPIView):
    permission_classes = [IsAuthenticated, IsBuyer]
    serializer_class = PurchaseSerializer

    def get_queryset(self):
        profile = BuyerProfile.objects.get(user=self.request.user)
        return Purchase.objects.filter(buyer=profile).select_related("seller")


class SellerTransactionListView(ListAPIView):
    permission_classes = [IsAuthenticated, IsSeller]
    serializer_class = PurchaseSerializer

    def get_queryset(self):
        from sellers.models import SellerProfile
        profile = SellerProfile.objects.get(user=self.request.user)
        return Purchase.objects.filter(seller=profile).select_related("buyer__user")

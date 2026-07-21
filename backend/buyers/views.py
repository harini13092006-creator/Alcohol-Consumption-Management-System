from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from buyers import services
from buyers.models import BuyerProfile
from buyers.serializers import (
    AadhaarVerifySerializer,
    BuyerProfileSerializer,
    DashboardSerializer,
)
from common.permissions import IsBuyer


class DashboardView(APIView):
    permission_classes = [IsAuthenticated, IsBuyer]

    def get(self, request):
        stats = services.get_dashboard_stats(request.user)
        return Response(DashboardSerializer(stats).data)


class ProfileView(APIView):
    permission_classes = [IsAuthenticated, IsBuyer]

    def get(self, request):
        profile = services.get_or_create_profile(request.user)
        return Response(BuyerProfileSerializer(profile).data)


class AadhaarVerifyView(APIView):
    permission_classes = [IsAuthenticated, IsBuyer]

    def post(self, request):
        serializer = AadhaarVerifySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        profile = services.submit_aadhaar_verification(
            request.user, serializer.validated_data["aadhaar_number"]
        )
        return Response(BuyerProfileSerializer(profile).data)


class RefreshQRView(APIView):
    permission_classes = [IsAuthenticated, IsBuyer]

    def post(self, request):
        token = services.refresh_qr_token(request.user)
        return Response({"qr_token": token, "detail": "QR refreshed."})

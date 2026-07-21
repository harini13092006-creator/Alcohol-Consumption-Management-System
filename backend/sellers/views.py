from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from common.permissions import IsSeller
from sellers import services
from sellers.serializers import SellerDashboardSerializer, SellerProfileSerializer


class SellerDashboardView(APIView):
    permission_classes = [IsAuthenticated, IsSeller]

    def get(self, request):
        stats = services.get_dashboard_stats(request.user)
        return Response(SellerDashboardSerializer(stats).data)


class SellerProfileView(APIView):
    permission_classes = [IsAuthenticated, IsSeller]

    def get(self, request):
        profile = services.get_or_create_profile(request.user)
        return Response(SellerProfileSerializer(profile).data)

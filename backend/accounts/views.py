"""Auth API views — thin controllers delegating to services."""
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenRefreshView

from accounts import services
from accounts.serializers import (
    BuyerRegisterSerializer,
    PasswordLoginSerializer,
    SellerRegisterSerializer,
    SendOTPSerializer,
    UserSerializer,
    VerifyOTPSerializer,
)
from common.utils import log_audit


class SendOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = SendOTPSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        code = services.generate_otp(
            serializer.validated_data["phone"],
            serializer.validated_data.get("purpose", "login"),
        )
        payload = {"detail": "OTP sent successfully.", "code": "otp_sent"}
        if request.data.get("debug"):
            payload["otp"] = code  # MVP only — remove in production
        return Response(payload)


class OTPLoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = VerifyOTPSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = services.login_with_otp(
            serializer.validated_data["phone"],
            serializer.validated_data["otp"],
            serializer.validated_data["role"],
        )
        if not user:
            return Response(
                {"detail": "Invalid OTP or user not found.", "code": "invalid_otp"},
                status=status.HTTP_401_UNAUTHORIZED,
            )
        log_audit(user, "login", "User", user.id, "OTP login", ip=request.META.get("REMOTE_ADDR"))
        tokens = services.get_tokens_for_user(user)
        return Response({**tokens, "user": UserSerializer(user).data})


class PasswordLoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = PasswordLoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = services.login_with_password(
            serializer.validated_data["identifier"],
            serializer.validated_data["password"],
            serializer.validated_data["role"],
        )
        if not user:
            return Response(
                {"detail": "Invalid credentials.", "code": "invalid_credentials"},
                status=status.HTTP_401_UNAUTHORIZED,
            )
        log_audit(user, "login", "User", user.id, "Password login", ip=request.META.get("REMOTE_ADDR"))
        tokens = services.get_tokens_for_user(user)
        return Response({**tokens, "user": UserSerializer(user).data})


class BuyerRegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = BuyerRegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = services.register_buyer(serializer.validated_data)
        tokens = services.get_tokens_for_user(user)
        return Response(
            {**tokens, "user": UserSerializer(user).data},
            status=status.HTTP_201_CREATED,
        )


class SellerRegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = SellerRegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = services.register_seller(serializer.validated_data)
        tokens = services.get_tokens_for_user(user)
        return Response(
            {**tokens, "user": UserSerializer(user).data},
            status=status.HTTP_201_CREATED,
        )


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)

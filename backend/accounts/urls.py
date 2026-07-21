from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from accounts.views import (
    BuyerRegisterView,
    MeView,
    OTPLoginView,
    PasswordLoginView,
    SellerRegisterView,
    SendOTPView,
)

urlpatterns = [
    path("otp/send/", SendOTPView.as_view(), name="send-otp"),
    path("otp/verify/", OTPLoginView.as_view(), name="otp-login"),
    path("login/", PasswordLoginView.as_view(), name="password-login"),
    path("register/buyer/", BuyerRegisterView.as_view(), name="register-buyer"),
    path("register/seller/", SellerRegisterView.as_view(), name="register-seller"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("me/", MeView.as_view(), name="me"),
]

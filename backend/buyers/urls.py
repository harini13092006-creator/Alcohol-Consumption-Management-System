from django.urls import path

from buyers.views import AadhaarVerifyView, DashboardView, ProfileView, RefreshQRView

urlpatterns = [
    path("dashboard/", DashboardView.as_view(), name="buyer-dashboard"),
    path("profile/", ProfileView.as_view(), name="buyer-profile"),
    path("aadhaar/verify/", AadhaarVerifyView.as_view(), name="aadhaar-verify"),
    path("qr/refresh/", RefreshQRView.as_view(), name="qr-refresh"),
]

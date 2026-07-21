from django.urls import path

from sellers.views import SellerDashboardView, SellerProfileView

urlpatterns = [
    path("dashboard/", SellerDashboardView.as_view(), name="seller-dashboard"),
    path("profile/", SellerProfileView.as_view(), name="seller-profile"),
]

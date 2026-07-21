"""Root URL router — mounts all API modules under /api/v1/."""
from django.contrib import admin
from django.urls import include, path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
    path("api/docs/", SpectacularSwaggerView.as_view(url_name="schema"), name="swagger"),
    path("api/v1/auth/", include("accounts.urls")),
    path("api/v1/buyers/", include("buyers.urls")),
    path("api/v1/sellers/", include("sellers.urls")),
    path("api/v1/government/", include("government.urls")),
    path("api/v1/purchases/", include("purchases.urls")),
    path("api/v1/rewards/", include("rewards.urls")),
    path("api/v1/notifications/", include("notifications.urls")),
    path("api/v1/analytics/", include("analytics.urls")),
    path("api/v1/qr/", include("qr_verification.urls")),
]

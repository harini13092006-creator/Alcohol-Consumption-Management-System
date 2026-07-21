from django.urls import path

from notifications.views import MarkReadView, NotificationListView

urlpatterns = [
    path("", NotificationListView.as_view(), name="notifications"),
    path("<int:pk>/read/", MarkReadView.as_view(), name="notification-read"),
]

from notifications.models import Notification


def create_notification(user, notification_type: str, title: str, message: str) -> Notification:
    return Notification.objects.create(
        user=user,
        notification_type=notification_type,
        title=title,
        message=message,
    )

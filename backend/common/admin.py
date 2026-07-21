from django.contrib import admin

from common.audit import AuditLog
from common.models import District, State

admin.site.register(State)
admin.site.register(District)
admin.site.register(AuditLog)

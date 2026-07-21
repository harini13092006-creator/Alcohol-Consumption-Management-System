from django.contrib import admin

from buyers.models import AlcoholLimit, BuyerProfile

admin.site.register(BuyerProfile)
admin.site.register(AlcoholLimit)

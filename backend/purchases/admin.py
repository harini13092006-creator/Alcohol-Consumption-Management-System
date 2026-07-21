from django.contrib import admin

from purchases.models import AlcoholProduct, Purchase

admin.site.register(AlcoholProduct)
admin.site.register(Purchase)

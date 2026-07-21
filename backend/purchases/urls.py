from django.urls import path

from purchases.views import (
    BuyerPurchaseHistoryView,
    CalculateUnitsView,
    CreatePurchaseView,
    SellerTransactionListView,
)

urlpatterns = [
    path("calculate/", CalculateUnitsView.as_view(), name="calculate-units"),
    path("create/", CreatePurchaseView.as_view(), name="create-purchase"),
    path("history/", BuyerPurchaseHistoryView.as_view(), name="buyer-history"),
    path("transactions/", SellerTransactionListView.as_view(), name="seller-transactions"),
]

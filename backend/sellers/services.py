from sellers.models import SellerProfile


def get_or_create_profile(user) -> SellerProfile:
    return SellerProfile.objects.get(user=user)


def get_dashboard_stats(user) -> dict:
    profile = get_or_create_profile(user)
    return {
        "shop_name": profile.shop_name,
        "today_sales": profile.today_sales_count,
        "verified_customers": profile.verified_customers_count,
        "rejected_purchases": profile.rejected_purchases_count,
        "compliance_score": profile.compliance_score,
        "reward_points": profile.reward_points,
        "government_rating": profile.government_rating,
        "approval_status": profile.approval_status,
    }

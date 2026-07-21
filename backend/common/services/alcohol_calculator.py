"""
Canonical alcohol unit calculator.

Formula (server-side only):
  Alcohol Units = (Volume in ml × Alcohol % × 0.789) / 1000
"""
from decimal import Decimal, ROUND_HALF_UP


def calculate_alcohol_units(volume_ml: float, alcohol_percent: float) -> Decimal:
    volume = Decimal(str(volume_ml))
    abv = Decimal(str(alcohol_percent))
    units = (volume * abv * Decimal("0.789")) / Decimal("1000")
    return units.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def purchase_status_color(remaining_daily: Decimal, remaining_monthly: Decimal, units: Decimal) -> str:
    """Return green / yellow / red based on limit proximity."""
    if units > remaining_daily or units > remaining_monthly:
        return "red"
    daily_threshold = remaining_daily * Decimal("0.2")
    monthly_threshold = remaining_monthly * Decimal("0.2")
    if units > daily_threshold or units > monthly_threshold:
        return "yellow"
    return "green"

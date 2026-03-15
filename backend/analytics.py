from datetime import date, timedelta
from typing import List, Dict, Any
from uuid import UUID

def calculate_plan_fact(
    start_date: date,
    end_date: date,
    total_planned_volume: float,
    reports: List[Dict[str, Any]],
    current_date: date = None
) -> Dict[str, Any]:
    """
    Calculates plan vs fact metrics.

    Args:
        start_date: Planned start date.
        end_date: Planned end date.
        total_planned_volume: Total volume to be completed.
        reports: List of report dictionaries (date, volume).
        current_date: Date to calculate status for (default: today).

    Returns:
        Dictionary with status metrics.
    """
    if current_date is None:
        current_date = date.today()

    # 1. Calculate Planned Volume to Date (Linear approximation)
    total_days = (end_date - start_date).days + 1
    if total_days <= 0:
        total_days = 1 # Avoid division by zero

    days_passed = (current_date - start_date).days + 1

    if days_passed < 0:
        planned_cumulative = 0.0
    elif days_passed > total_days:
        planned_cumulative = total_planned_volume
    else:
        planned_cumulative = (days_passed / total_days) * total_planned_volume

    # 2. Calculate Actual Volume
    actual_cumulative = sum(r['volume'] for r in reports if r['date'] <= current_date)

    # 3. Deviation
    deviation_volume = actual_cumulative - planned_cumulative
    deviation_percent = (deviation_volume / total_planned_volume) * 100 if total_planned_volume else 0

    # 4. Forecast
    avg_speed = actual_cumulative / days_passed if days_passed > 0 else 0
    remaining_volume = total_planned_volume - actual_cumulative

    if avg_speed > 0:
        days_to_complete = remaining_volume / avg_speed
        forecast_days = int(days_to_complete)
        forecast_date = current_date + timedelta(days=forecast_days)
    else:
        forecast_days = None
        forecast_date = None

    return {
        "planned_cumulative": round(planned_cumulative, 2),
        "actual_cumulative": round(actual_cumulative, 2),
        "deviation_volume": round(deviation_volume, 2),
        "deviation_percent": round(deviation_percent, 2),
        "status": "Ahead" if deviation_volume >= 0 else "Behind",
        "completion_percent": round((actual_cumulative / total_planned_volume) * 100, 1) if total_planned_volume else 0,
        "forecast_days": forecast_days,
        "forecast_date": forecast_date.isoformat() if forecast_date else None
    }

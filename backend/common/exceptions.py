"""Consistent API error responses: { detail, code }."""
from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is not None:
        data = response.data
        if isinstance(data, dict):
            if "detail" not in data:
                if "non_field_errors" in data:
                    response.data = {
                        "detail": data["non_field_errors"][0],
                        "code": "validation_error",
                    }
                elif len(data) == 1:
                    key = next(iter(data))
                    errors = data[key]
                    detail = errors[0] if isinstance(errors, list) else str(errors)
                    response.data = {"detail": detail, "code": key}
                else:
                    response.data = {"detail": "Validation failed.", "code": "validation_error", "errors": data}
            elif "code" not in response.data:
                response.data["code"] = "error"
    return response

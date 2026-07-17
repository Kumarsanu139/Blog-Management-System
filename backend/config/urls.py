from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)


def api_root(request):
    return JsonResponse(
        {
            "message": "Blog Management System API",
            "docs": "See the README for available endpoints.",
            "auth": {
                "login": "/api/auth/login/",
                "refresh": "/api/auth/refresh/",
            },
        }
    )


urlpatterns = [
    path("", api_root, name="api-root"),
    path("admin/", admin.site.urls),
    # Auth
    path("api/auth/login/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/auth/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    # Apps
    path("api/accounts/", include("accounts.urls")),
    path("api/", include("blog.urls")),
]

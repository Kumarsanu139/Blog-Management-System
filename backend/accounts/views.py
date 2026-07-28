from django.contrib.auth.models import User
from rest_framework import generics, permissions

from .permissions import IsAdminUser
from .serializers import UserCreateSerializer, UserSerializer


class UserListCreateView(generics.ListCreateAPIView):
    """
    GET  -> list users (admin only)
    POST -> create a user (admin only)
    """

    queryset = User.objects.all().order_by("id")
    permission_classes = [IsAdminUser]

    def get_serializer_class(self):
        if self.request.method == "POST":
            return UserCreateSerializer
        return UserSerializer


class CurrentUserView(generics.RetrieveAPIView):
    """Return the currently authenticated user's profile."""

    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user

from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions

from .models import Comment, Post
from .permissions import IsAuthorOrReadOnly
from .serializers import (
    CommentSerializer,
    PostDetailSerializer,
    PostListSerializer,
)


class PostListCreateView(generics.ListCreateAPIView):
    """
    GET  -> list all posts (any authenticated user).
    POST -> create a post (author set to the current user).
    """

    queryset = Post.objects.select_related("author").all()
    serializer_class = PostListSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


class PostDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Retrieve, update, or delete a single post (author-only writes)."""

    queryset = Post.objects.select_related("author").prefetch_related(
        "comments__author"
    )
    serializer_class = PostDetailSerializer
    permission_classes = [permissions.IsAuthenticated, IsAuthorOrReadOnly]


class CommentListCreateView(generics.ListCreateAPIView):
    """
    GET  -> list comments for a given post.
    POST -> add a comment to a given post.
    """

    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_post(self):
        return get_object_or_404(Post, pk=self.kwargs["post_id"])

    def get_queryset(self):
        return Comment.objects.filter(post_id=self.kwargs["post_id"]).select_related(
            "author"
        )

    def perform_create(self, serializer):
        serializer.save(author=self.request.user, post=self.get_post())


class CommentDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Retrieve, update, or delete a single comment (author-only writes)."""

    queryset = Comment.objects.select_related("author")
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated, IsAuthorOrReadOnly]

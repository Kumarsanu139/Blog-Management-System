from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.test import APITestCase

from blog.models import Comment, Post


class BlogPermissionTests(APITestCase):
    def setUp(self):
        self.alice = User.objects.create_user("alice", password="password123")
        self.bob = User.objects.create_user("bob", password="password123")
        self.post = Post.objects.create(
            author=self.alice, title="Alice post", content="body"
        )

    def auth(self, user):
        self.client.force_authenticate(user=user)

    def test_authentication_required(self):
        res = self.client.get("/api/posts/")
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_user_can_create_post(self):
        self.auth(self.alice)
        res = self.client.post(
            "/api/posts/", {"title": "New", "content": "hello"}
        )
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(res.data["author"], self.alice.id)

    def test_non_author_cannot_delete_post(self):
        self.auth(self.bob)
        res = self.client.delete(f"/api/posts/{self.post.id}/")
        self.assertEqual(res.status_code, status.HTTP_403_FORBIDDEN)

    def test_author_can_delete_own_post(self):
        self.auth(self.alice)
        res = self.client.delete(f"/api/posts/{self.post.id}/")
        self.assertEqual(res.status_code, status.HTTP_204_NO_CONTENT)

    def test_user_can_comment_on_any_post(self):
        self.auth(self.bob)
        res = self.client.post(
            f"/api/posts/{self.post.id}/comments/", {"content": "nice"}
        )
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(res.data["author"], self.bob.id)

    def test_non_author_cannot_edit_comment(self):
        comment = Comment.objects.create(
            post=self.post, author=self.alice, content="mine"
        )
        self.auth(self.bob)
        res = self.client.patch(
            f"/api/comments/{comment.id}/", {"content": "hacked"}
        )
        self.assertEqual(res.status_code, status.HTTP_403_FORBIDDEN)


class AdminUserTests(APITestCase):
    def setUp(self):
        self.admin = User.objects.create_user(
            "admin", password="password123", is_staff=True
        )
        self.user = User.objects.create_user("regular", password="password123")

    def test_non_admin_cannot_create_user(self):
        self.client.force_authenticate(user=self.user)
        res = self.client.post(
            "/api/accounts/users/",
            {"username": "x", "password": "Testpass123"},
        )
        self.assertEqual(res.status_code, status.HTTP_403_FORBIDDEN)

    def test_admin_can_create_user(self):
        self.client.force_authenticate(user=self.admin)
        res = self.client.post(
            "/api/accounts/users/",
            {"username": "created", "password": "Testpass123"},
        )
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(username="created").exists())

"""
Populate the database with demo users, posts, and comments.

Usage:
    python manage.py seed_demo
"""

from django.contrib.auth.models import User
from django.core.management.base import BaseCommand

from blog.models import Comment, Post


class Command(BaseCommand):
    help = "Create demo users, posts, and comments for quick testing."

    def handle(self, *args, **options):
        # --- Admin ---
        admin, created = User.objects.get_or_create(
            username="admin",
            defaults={"email": "admin@example.com", "is_staff": True, "is_superuser": True},
        )
        if created:
            admin.set_password("admin123")
            admin.save()
            self.stdout.write(self.style.SUCCESS("Created superuser 'admin' / 'admin123'"))

        # --- Regular users ---
        demo_users = {}
        for name in ("alice", "bob"):
            user, created = User.objects.get_or_create(
                username=name, defaults={"email": f"{name}@example.com"}
            )
            if created:
                user.set_password("password123")
                user.save()
                self.stdout.write(self.style.SUCCESS(f"Created user '{name}' / 'password123'"))
            demo_users[name] = user

        # --- Posts & comments ---
        if not Post.objects.exists():
            p1 = Post.objects.create(
                author=demo_users["alice"],
                title="Getting started with Django REST Framework",
                content="DRF makes building APIs fast and clean. Here are my notes...",
            )
            p2 = Post.objects.create(
                author=demo_users["bob"],
                title="Why I like React with Vite",
                content="Vite gives instant HMR and a tiny config. A quick walkthrough...",
            )
            Comment.objects.create(
                post=p1, author=demo_users["bob"], content="Great write-up, thanks!"
            )
            Comment.objects.create(
                post=p2, author=demo_users["alice"], content="Vite is genuinely fast."
            )
            self.stdout.write(self.style.SUCCESS("Created demo posts and comments."))

        self.stdout.write(self.style.SUCCESS("Seeding complete."))

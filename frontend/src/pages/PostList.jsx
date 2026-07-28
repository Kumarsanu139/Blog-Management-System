import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import { PostCardSkeleton, StatSkeleton } from "../components/ui/Skeleton.jsx";

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    client
      .get("/posts/")
      .then((res) => setPosts(res.data.results ?? res.data))
      .catch(() => setError("Failed to load posts."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between items-center pb-2">
          <div className="space-y-2">
            <div className="h-8 w-48 bg-border-base animate-pulse rounded-lg" />
            <div className="h-4 w-72 bg-border-base animate-pulse rounded-lg" />
          </div>
          <div className="h-10 w-24 bg-border-base animate-pulse rounded-lg" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatSkeleton />
          <StatSkeleton />
          <StatSkeleton />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          <PostCardSkeleton />
          <PostCardSkeleton />
          <PostCardSkeleton />
          <PostCardSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto my-12 text-center">
        <div className="p-4 rounded-2xl border border-red-200 bg-red-50 dark:bg-red-950/20 text-state-error mb-4 font-semibold text-sm">
          {error}
        </div>
        <Button variant="secondary" onClick={() => window.location.reload()}>
          Retry Loading
        </Button>
      </div>
    );
  }

  const totalComments = posts.reduce((sum, post) => sum + (post.comment_count || 0), 0);

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-text-base">
            Latest Posts
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Review your blog activity in one quick dashboard view.
          </p>
        </div>
        <Link to="/posts/new">
          <Button variant="primary" size="md">
            <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
            Create Post
          </Button>
        </Link>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="flex items-center gap-4 bg-bg-surface border-border-base">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <strong className="block text-2xl font-extrabold text-text-base">
              {posts.length}
            </strong>
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Published Posts
            </span>
          </div>
        </Card>

        <Card className="flex items-center gap-4 bg-bg-surface border-border-base">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div>
            <strong className="block text-2xl font-extrabold text-text-base">
              {totalComments}
            </strong>
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Total Comments
            </span>
          </div>
        </Card>

        <Card className="flex items-center gap-4 bg-bg-surface border-border-base">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <strong className="block text-2xl font-extrabold text-text-base">
              Live
            </strong>
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              System Online
            </span>
          </div>
        </Card>
      </div>

      {/* Main post grid feed */}
      {posts.length === 0 ? (
        <EmptyState
          title="No posts yet"
          description="It looks like there aren't any blog posts created in this system yet."
          action={
            <Link to="/posts/new">
              <Button variant="primary">Create First Post</Button>
            </Link>
          }
          icon="posts"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link to={`/posts/${post.id}`} key={post.id} className="group">
              <Card hoverable className="h-full flex flex-col justify-between group-hover:border-indigo-500/30">
                <div className="space-y-3">
                  {/* Post Title */}
                  <h2 className="text-xl font-bold tracking-tight text-text-base group-hover:text-brand-primary transition-colors">
                    {post.title}
                  </h2>
                  {/* Post excerpt preview */}
                  <p className="text-sm text-text-secondary line-clamp-3">
                    {post.content}
                  </p>
                </div>
                
                {/* Meta details footer inside card */}
                <div className="flex items-center justify-between text-xs text-text-muted font-medium pt-4 mt-4 border-t border-border-base/50">
                  <div className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary font-bold text-[9px]">
                      {post.author_username ? post.author_username[0].toUpperCase() : "U"}
                    </div>
                    <span>by @{post.author_username}</span>
                  </div>
                  <span className="flex items-center gap-1">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    {post.comment_count || 0} comments
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

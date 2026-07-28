import { Link } from "react-router-dom";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto py-12 animate-fadeIn">
      <Card className="text-center space-y-4 border border-border-base">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary text-2xl font-bold">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-text-base">Page Not Found</h1>
          <p className="text-sm text-text-secondary">
            The page you are trying to access does not exist or has been moved.
          </p>
        </div>
        <Link to="/">
          <Button variant="primary">Back to Home</Button>
        </Link>
      </Card>
    </div>
  );
}

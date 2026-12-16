import { useNavigate } from "@tanstack/react-router";
import { LoginForm } from "src/features/auth/components/LoginForm";

export function LoginScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6">
        <div className="mb-6 space-y-1">
          <h1 className="text-xl font-semibold">Meal AI</h1>
          <p className="text-sm text-muted-foreground">Sign in to continue.</p>
        </div>

        <LoginForm onSuccess={() => navigate({ to: "/", replace: true })} />
      </div>
    </div>
  );
}
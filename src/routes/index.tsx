import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/auth-store";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  const isAuth = useAuthStore((s) => s.isAuthenticated);
  const hydrate = useAuthStore((s) => s.hydrate);
  useEffect(() => {
    hydrate();
    setReady(true);
  }, [hydrate]);
  if (!ready) {
    return <div className="flex min-h-screen items-center justify-center bg-background" />;
  }
  return <Navigate to={isAuth ? "/dashboard" : "/login"} />;
}

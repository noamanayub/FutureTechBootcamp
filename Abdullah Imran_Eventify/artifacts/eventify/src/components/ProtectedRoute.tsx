import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireRole?: "user" | "organizer" | "admin";
}

export function ProtectedRoute({ children, requireRole }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/login");
    }

    if (!isLoading && user && requireRole) {
      if (requireRole === "admin" && user.role !== "admin") {
        setLocation("/dashboard");
      }
      if (requireRole === "organizer" && user.role !== "organizer" && user.role !== "admin") {
        setLocation("/dashboard");
      }
    }
  }, [user, isLoading, requireRole, setLocation]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (requireRole === "admin" && user.role !== "admin") {
    return null;
  }

  if (requireRole === "organizer" && user.role !== "organizer" && user.role !== "admin") {
    return null;
  }

  return <>{children}</>;
}

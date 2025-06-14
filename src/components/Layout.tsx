'use client';

import { Navigation } from "@/components/Navigation";
import { User } from "@generated/prisma";

interface LayoutProps {
  user: User
  children: React.ReactNode;
}

export function Layout({ children, user }: LayoutProps) {

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />
      <main className="container mx-auto py-6">
        {children}
      </main>
    </div>
  );
}
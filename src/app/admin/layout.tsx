
"use client";

import { useEffect, useState } from 'react';
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";
import { useRouter } from 'next/navigation';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { Skeleton } from '@/components/ui/skeleton';

const ADMIN_EMAIL = "mehedihasan15939@gmail.com";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      const currentUser = session?.user ?? null;
      if (currentUser && currentUser.email === ADMIN_EMAIL) {
        setUser(currentUser);
        setIsAuthorized(true);
      } else {
        router.push('/login');
        setIsAuthorized(false);
      }
      setLoading(false);
    });

    // Initial check
    (async () => {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
       if (currentUser && currentUser.email === ADMIN_EMAIL) {
        setUser(currentUser);
        setIsAuthorized(true);
      } else {
        router.push('/login');
        setIsAuthorized(false);
      }
      setLoading(false);
    })();


    return () => {
      subscription.unsubscribe();
    };
  }, [router]);

  if (loading) {
    return (
        <div className="flex min-h-screen w-full bg-muted/40">
            <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex p-2 gap-4">
                <Skeleton className="h-9 w-9 rounded-full" />
                <Skeleton className="h-8 w-8 rounded-lg" />
                <Skeleton className="h-8 w-8 rounded-lg" />
                <Skeleton className="h-8 w-8 rounded-lg" />
            </aside>
            <main className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14 flex-1 p-4">
                 <Skeleton className="h-screen w-full" />
            </main>
        </div>
    );
  }

  if (!isAuthorized) {
    return null; 
  }

  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <AdminSidebar />
      <main className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14 flex-1">
        {children}
      </main>
    </div>
  )
}

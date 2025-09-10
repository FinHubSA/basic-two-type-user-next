"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function RefreshSessionOnce() {
  const { getToken } = useAuth();
  const router = useRouter();

  useEffect(() => {
    (async () => {
      // Force a fresh JWT so middleware sees the new role claim immediately
      await getToken({ skipCache: true });
      router.replace("/"); // or wherever you want to land
      router.refresh();
    })();
  }, [getToken, router]);

  return null;
}
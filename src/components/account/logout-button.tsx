"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { LoaderCircle, LogOut } from "lucide-react";
import { logout } from "@/lib/magento/customer-actions";

export function LogoutButton() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await logout();
          // Košík i pokladna patřily účtu: zahodit, ať se nic neukáže hostovi
          queryClient.clear();
          router.replace("/");
        })
      }
      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[10px] border bg-card px-3.5 text-sm font-medium transition hover:bg-soft disabled:opacity-50"
    >
      {pending ? (
        <LoaderCircle className="size-4 animate-spin" aria-hidden />
      ) : (
        <LogOut className="size-4" aria-hidden />
      )}
      Odhlásit se
    </button>
  );
}

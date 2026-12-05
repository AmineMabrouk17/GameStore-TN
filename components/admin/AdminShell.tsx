"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ExternalLink, LayoutDashboard, LogOut } from "lucide-react";
import Brand from "@/components/Brand";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { Button } from "@/components/ui";
import { api } from "@/lib/client-api";
import { toast } from "sonner";

interface AdminShellProps {
  username: string;
  children: ReactNode;
}

export default function AdminShell({ username, children }: AdminShellProps) {
  const t = useTranslations("nav");
  const ta = useTranslations("admin");
  const auth = useTranslations("auth");
  const tc = useTranslations("common");
  const router = useRouter();
  const pathname = usePathname();

  async function handleLogout() {
    try {
      await api.post("/api/auth/logout", {});
      toast.success(auth("loggedOut"));
      router.replace("/admin/login");
      router.refresh();
    } catch {
      toast.error(tc("error"));
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="flex items-center gap-3">
              <Brand size="sm" />
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-white/30 sm:inline">
                / {ta("dashboard")}
              </span>
            </Link>
            <Link
              href="/admin/dashboard"
              aria-current={pathname === "/admin/dashboard" ? "page" : undefined}
              className="hidden items-center gap-1.5 rounded-[10px] border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70 min-[420px]:flex"
            >
              <LayoutDashboard className="size-3.5 shrink-0" aria-hidden />
              {ta("products")}
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-[11px] font-medium text-white/35 md:inline">
              @{username}
            </span>
            <LocaleSwitcher />
            <Link href="/" target="_blank">
              <Button variant="secondary" size="sm">
                <ExternalLink className="size-3.5" aria-hidden />
                <span className="hidden md:inline">{t("viewStore")}</span>
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="size-3.5" aria-hidden />
              <span className="hidden md:inline">{auth("logout")}</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-8 sm:px-8">{children}</main>
    </div>
  );
}

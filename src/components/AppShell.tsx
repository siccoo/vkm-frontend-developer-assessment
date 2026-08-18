"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  Menu,
  X,
  School,
  ChevronRight,
} from "lucide-react";


const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/classes", label: "Classes", icon: School },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  
  return (
    <div className="min-h-screen">
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between bg-white border-b border-slate-200 px-4 h-16">
        <div className="flex items-center gap-2 font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#3658d8] text-white">
            <GraduationCap size={20} />
          </span>
          VKM Admin
        </div>
        <button
          aria-label="Open navigation"
          onClick={() => setOpen(true)}
          className="p-2"
        >
          <Menu />
        </button>
      </div>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 lg:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            className="h-full w-72 bg-white p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2 font-bold">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#3658d8] text-white">
                  <GraduationCap size={20} />
                </span>
                VKM Admin
              </div>
              <button onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>
            <Nav pathname={pathname} onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-5 lg:block">
        <Brand />
        <Nav pathname={pathname} />
        <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-slate-50 p-4 text-xs text-slate-500">
          <p className="font-semibold text-slate-700">School Administration</p>
          <p className="mt-1">Manage students and classes in one place.</p>
        </div>
      </aside>
      <main className="min-h-screen lg:ml-64">
        <header className="hidden lg:flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
          <div>
            <p className="text-sm text-slate-500">School Administration</p>
            <h1 className="text-lg font-bold">Student Management</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-[#e9edff] grid place-items-center text-sm font-bold text-[#3658d8]">
              SA
            </div>
            <span className="text-sm font-semibold">School Admin</span>
          </div>
        </header>
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
function Brand() {
  return (
    <div className="mb-10 flex items-center gap-2 font-bold text-lg">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#3658d8] text-white">
        <GraduationCap />
      </span>
      <span>VKM Admin</span>
    </div>
  );
}
function Nav({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="space-y-2">
      {nav.map(({ href, label, icon: Icon }) => {
        const active =
          href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? "bg-[#eef2ff] text-[#3658d8]" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
          >
            <Icon size={19} />
            <span>{label}</span>
            <ChevronRight size={15} className="ml-auto opacity-50" />
          </Link>
        );
      })}
    </nav>
  );
}

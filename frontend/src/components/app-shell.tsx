"use client";

import type { ReactNode } from "react";
import Link from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Banknote, 
  History, 
  LogOut, 
  Search, 
  Bell, 
  User as UserIcon 
} from "lucide-react";

import { useSession } from "@/lib/session-context";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/loans", label: "Loans", icon: Banknote },
  { href: "/repayments", label: "Repayments", icon: History },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, logout } = useSession();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-header">
           <div className="brand-title">Sneat</div>
        </div>

        <nav className="nav-list">
          {navigation.map((item) => (
            <a
              key={item.href}
              className={`nav-link ${pathname.startsWith(item.href) ? "active" : ""}`}
              href={item.href}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t">
           <button 
             className="nav-link w-full text-left" 
             onClick={handleLogout} 
             style={{ border: "none", background: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "12px" }}
           >
             <LogOut size={18} />
             <span>Log out</span>
           </button>
        </div>
      </aside>

      <div className="flex flex-col min-h-screen">
        <header className="header bg-white shadow-sm flex items-center justify-between px-6 py-4 sticky top-0 z-10" style={{ height: "64px", background: "white", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 1.5rem", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-4" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
             <Search size={20} className="text-muted" />
             <input 
               type="text" 
               placeholder="Search (Ctrl+/)" 
               className="bg-transparent border-none outline-none text-sm" 
               style={{ border: "none", background: "transparent", fontSize: "0.875rem", outline: "none" }}
             />
          </div>
          <div className="flex items-center gap-4" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
             <Bell size={20} className="text-muted" />
             <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold" style={{ width: "2rem", height: "2rem", borderRadius: "9999px", background: "var(--primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {session?.user.fullName[0] ?? "J"}
             </div>
          </div>
        </header>
        <main className="main-panel flex-1">{children}</main>
      </div>
      <style jsx>{`
        .p-4 { padding: 1rem; }
        .mt-auto { margin-top: auto; }
        .border-t { border-top: 1px solid var(--line); }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .flex-1 { flex: 1; }
        .min-h-screen { min-height: 100vh; }
        .w-full { width: 100%; }
      `}</style>
    </div>
  );
}

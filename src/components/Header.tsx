import React from "react";
import { Camera, User, LogOut, Settings, Award } from "lucide-react";

interface HeaderProps {
  currentView: string;
  setView: (view: string) => void;
  user: any;
  onLogout: () => void;
}

export default function Header({ currentView, setView, user, onLogout }: HeaderProps) {
  const isAdmin = user && (user.email === "mandloirishabh4@gmail.com" || user.email === "admin@aiheadshotpro.com");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Icon Combo */}
        <button 
          id="btn-logo-home"
          onClick={() => setView("home")} 
          className="flex items-center gap-2 transition active:scale-95 group text-left cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-100 transition-transform group-hover:rotate-6">
            <Camera className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-xl font-extrabold tracking-tight uppercase text-slate-900">
              AI Headshot <span className="text-blue-600">Pro</span>
            </span>
            <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Ranked #1 portrait studio</span>
          </div>
        </button>

        {/* Navigation Elements */}
        <nav className="hidden md:flex items-center gap-8">
          <button 
            id="nav-link-home"
            onClick={() => setView("home")} 
            className={`text-xs font-black uppercase tracking-widest transition-colors hover:text-blue-600 ${currentView === "home" ? "text-blue-600" : "text-slate-500"}`}
          >
            Home
          </button>
          <button 
            id="nav-link-pricing"
            onClick={() => setView("pricing")} 
            className={`text-xs font-black uppercase tracking-widest transition-colors hover:text-blue-600 ${currentView === "pricing" ? "text-blue-600" : "text-slate-500"}`}
          >
            Pricing
          </button>
          <button 
            id="nav-link-faq"
            onClick={() => setView("faq")} 
            className={`text-xs font-black uppercase tracking-widest transition-colors hover:text-blue-600 ${currentView === "faq" ? "text-blue-600" : "text-slate-500"}`}
          >
            FAQ & Guide
          </button>
          <button 
            id="nav-link-contact"
            onClick={() => setView("contact")} 
            className={`text-xs font-black uppercase tracking-widest transition-colors hover:text-blue-600 ${currentView === "contact" ? "text-blue-600" : "text-slate-500"}`}
          >
            Contact
          </button>
        </nav>

        {/* Interactive Auth Actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {isAdmin && (
                <button
                  id="btn-nav-admin"
                  onClick={() => setView("admin")}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-widest transition border ${
                    currentView === "admin" 
                      ? "bg-amber-100 border-amber-200 text-amber-950" 
                      : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-100"
                  }`}
                >
                  <Award className="h-3.5 w-3.5" />
                  Admin
                </button>
              )}
              <button
                id="btn-nav-dashboard"
                onClick={() => setView("dashboard")}
                className={`flex items-center gap-1.5 text-xs font-black uppercase tracking-widest rounded-full px-5 py-2.5 transition ${
                  currentView === "dashboard" ? "bg-blue-600 text-white shadow-md shadow-blue-100" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <Settings className="h-4 w-4" />
                <span>My Studio</span>
              </button>
              <button
                id="btn-nav-logout"
                onClick={onLogout}
                className="rounded-full p-2.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                title="Log out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <button
              id="btn-nav-login"
              onClick={() => setView("login")}
              className="flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-xs font-black uppercase tracking-widest text-white shadow-xl shadow-slate-100 hover:bg-slate-800 transition active:scale-95 cursor-pointer"
            >
              <User className="h-4 w-4" />
              Sign In
            </button>
          )}
        </div>

      </div>
    </header>
  );
}

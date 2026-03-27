"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { clearSession as clearStoredSession, getSessionEventName, readSession, writeSession } from "@/lib/storage";
import type { SessionData } from "@/types";

interface SessionContextValue {
  session: SessionData | null;
  loading: boolean;
  setSession: (session: SessionData) => void;
  logout: () => void;
}

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSessionState] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sync = () => {
      setSessionState(readSession());
      setLoading(false);
    };

    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(getSessionEventName(), sync as EventListener);

    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(getSessionEventName(), sync as EventListener);
    };
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({
      session,
      loading,
      setSession: (nextSession) => {
        writeSession(nextSession);
        setSessionState(nextSession);
      },
      logout: () => {
        clearStoredSession();
        setSessionState(null);
      },
    }),
    [loading, session],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
}

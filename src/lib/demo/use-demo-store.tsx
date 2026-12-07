"use client";

import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import type { DemoStore, DemoUser } from './types';
import { loadStore, saveStore, resetStore, getSession, setSession } from './store';

type Ctx = {
  store: DemoStore;
  update: (fn: (prev: DemoStore) => DemoStore) => void;
  replace: (next: DemoStore) => void;
  reset: () => void;
  ready: boolean;
  session: DemoUser | null;
  setSessionUser: (u: DemoUser | null) => void;
};

const DemoCtx = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<DemoStore>(() => loadStore());
  const [session, setSessionState] = useState<DemoUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const s = loadStore();
    setStore(s);
    setSessionState(getSession());
    setReady(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'sms_demo_store_v1') setStore(loadStore());
      if (e.key === 'sms_demo_session_v1') setSessionState(getSession());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const update = useCallback((fn: (prev: DemoStore) => DemoStore) => {
    setStore(prev => {
      const next = fn(prev);
      saveStore(next);
      return next;
    });
  }, []);

  const replace = useCallback((next: DemoStore) => {
    saveStore(next);
    setStore(next);
  }, []);

  const reset = useCallback(() => {
    const s = resetStore();
    setStore(s);
  }, []);

  const setSessionUser = useCallback((u: DemoUser | null) => {
    setSession(u);
    setSessionState(u);
  }, []);

  const value = useMemo(() => ({ store, update, replace, reset, ready, session, setSessionUser }), [store, update, replace, reset, ready, session, setSessionUser]);

  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoCtx);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
}

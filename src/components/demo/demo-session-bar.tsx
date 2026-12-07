"use client";

import { useDemo } from "@/lib/demo/use-demo-store";
import { roleHome, roleLabel } from "@/lib/demo/store";
import { useRouter, usePathname } from "next/navigation";
import { useMemo } from "react";

export function DemoSessionBar({ tone = "blue" }: { tone?: "blue" | "green" | "purple" | "gray" }) {
  const { store, session, setSessionUser, reset } = useDemo();
  const router = useRouter();
  const pathname = usePathname();

  const demoUsers = useMemo(() => {
    // show a curated set for easy switching
    const pick = ["u_owner","u_admin","u_bursar","u_exam","u_teacher1","u_gate","u_parent","u_student1","u_librarian","u_transport","u_principal","u_ict"];
    return pick.map(id => store.users.find(u => u.id === id)).filter(Boolean);
  }, [store.users]);

  const toneMap: Record<string, string> = {
    blue: "bg-blue-50 border-blue-200 text-blue-800",
    green: "bg-green-50 border-green-200 text-green-800",
    purple: "bg-purple-50 border-purple-200 text-purple-800",
    gray: "bg-gray-50 border-gray-200 text-gray-800",
  };

  if (!session) return null;

  return (
    <div className={`mb-4 rounded-lg border px-3 py-2 text-xs flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between ${toneMap[tone]}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-semibold">Demo session:</span>
        <span>{session.name}</span>
        <span className="opacity-70">({roleLabel(session.role)})</span>
        <span className="opacity-50 hidden sm:inline">•</span>
        <span className="opacity-70 truncate max-w-[240px]">{pathname}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <label className="opacity-70">Switch role:</label>
        <select
          className="bg-white/80 border border-current/20 rounded px-2 py-1 text-xs text-gray-800"
          value={session.id}
          onChange={(e) => {
            const u = store.users.find(x => x.id === e.target.value) || null;
            setSessionUser(u);
            if (u) router.push(roleHome(u.role));
          }}
        >
          {demoUsers.map((u: any) => (
            <option key={u.id} value={u.id}>{roleLabel(u.role)} — {u.name}</option>
          ))}
        </select>
        <button
          onClick={() => { reset(); }}
          className="px-2 py-1 rounded border border-current/20 hover:bg-white/60"
          title="Reset demo data (local only)"
        >
          Reset demo data
        </button>
        <button
          onClick={() => { setSessionUser(null); router.push('/auth/login'); }}
          className="px-2 py-1 rounded border border-current/20 hover:bg-white/60"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}

"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function LoginPage() {
  const { data: session } = useSession();

  if (session) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Welcome {session.user?.name}</h2>
        <button onClick={() => signOut()}>Logout</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Budget Manager</h2>

      <button onClick={() => signIn("google")}>
        🔵 Sign in with Google
      </button>
    </div>
  );
}
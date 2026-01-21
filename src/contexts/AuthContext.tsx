'use client';

import { auth } from "@/lib/firebase/client";
import { create } from "domain";
import { createUserWithEmailAndPassword, onIdTokenChanged, signInWithEmailAndPassword, signOut, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<void>;
  signup: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        const token = await user.getIdToken();

        // Create a session on the server
        await fetch('/api/login', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });

        // RECOVERY: If the session cookie had expired, the user was sent to /login, redirect them to /dashboard.
        if (window.location.pathname === '/login') {
          router.push('/dashboard');
        }
      } else {
        setUser(null);
        // Destroy the session on the server
        await fetch('/api/logout', { method: 'POST' });
      }
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
    router.push('/dashboard');
  }

  const signup = async (email: string, password: string) => {
    await createUserWithEmailAndPassword(auth, email, password);
    router.push('/dashboard');
  }

  const logout = async () => {
    await signOut(auth);
    // The onIdTokenChanged listener handles the /api/logout fetch 
    // and setting user to null automatically.
    router.push('/login');
    router.refresh();
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
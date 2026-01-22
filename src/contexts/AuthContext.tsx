'use client';

import { auth } from "@/lib/firebase/client";
import { createUserWithEmailAndPassword, onIdTokenChanged, signInWithEmailAndPassword, signOut, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { loginAction, logoutAction } from "@/actions/auth";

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

  /* 
  If the use logs in: 
  1. Set the user in state
  2. Save the session cookie via the API route
  3. Refresh the router to run the middleware for redirection

  If the user logs out:
  1. Delete the session cookie via the API route
  2. Then set the user in state to null
  3. Refresh the router to run the middleware for redirection
  */
  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      if (user) {
        const token = await user.getIdToken();

        // Create a session on the server
        try {
          await loginAction(token);
        } catch (error) {
          console.error('Error creating session:', error);
          // If session creation fails, sign out to keep frontend/backend in sync
          await signOut(auth);
        }

        setUser(user); // Set user only after session is created
        router.refresh(); // After session is created, refresh the router to run the middleware for redirection
      } else {
        // Destroy the session on the server FIRST before setting user to null
        try {
          await logoutAction();
        } catch (error) {
          console.error('Error destroying session - forcing reload:', error);
          window.location.href = '/'; // Force reload to rerun useEffect and destroy session on the server
        }

        // Only set user to null after confirming session was deleted
        setUser(null);
        router.refresh();
      }
    });

    return () => unsubscribe();
  }, [router]);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
    // Don't navigate immediately - let onIdTokenChanged create session first
    // Navigation will happen automatically once session is confirmed
  }

  const signup = async (email: string, password: string) => {
    await createUserWithEmailAndPassword(auth, email, password);
    // Don't navigate immediately - let onIdTokenChanged create session first
    // Navigation will happen automatically once session is confirmed
  }

  const logout = async () => {
    await signOut(auth);
    // The onIdTokenChanged listener handles the /api/logout fetch 
    // and setting user to null automatically.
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
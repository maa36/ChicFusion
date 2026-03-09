"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Session, User } from "@supabase/supabase-js";

interface AuthContextType {
    user: User | null;
    session: Session | null;
    isAdmin: boolean;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    session: null,
    isAdmin: false,
    loading: true,
});

export const AuthProvider = ({
    children,
    initialSession,
    initialProfile,
}: {
    children: React.ReactNode;
    initialSession: Session | null;
    initialProfile: any | null;
}) => {
    const [session, setSession] = useState<Session | null>(initialSession);
    const [user, setUser] = useState<User | null>(initialSession?.user ?? null);
    const [isAdmin, setIsAdmin] = useState<boolean>(initialProfile?.role === "admin");
    const [loading, setLoading] = useState(!initialSession);
    const supabase = createClient();

    useEffect(() => {
        // If we have a session but no profile yet, fetch it
        if (session?.user && !initialProfile) {
            supabase
                .from("profiles")
                .select("role")
                .eq("id", session.user.id)
                .single()
                .then(({ data }) => {
                    setIsAdmin(data?.role === "admin");
                });
        }
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);

            if (session?.user) {
                const { data: profile } = await supabase
                    .from("profiles")
                    .select("role")
                    .eq("id", session.user.id)
                    .single();
                setIsAdmin(profile?.role === "admin");
            } else {
                setIsAdmin(false);
            }
            setLoading(false);
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [supabase]);

    return (
        <AuthContext.Provider value={{ user, session, isAdmin, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

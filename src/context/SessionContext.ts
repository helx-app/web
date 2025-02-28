import { createContext } from "react";
import { AuthUser } from "@supabase/supabase-js"

export const SessionContext = createContext<AuthUser | null>(null)
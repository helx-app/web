import { Database } from "@/types/database.types";
import { SupabaseClient } from "@supabase/supabase-js";
import { createContext, Dispatch, SetStateAction } from "react";

export const SupabaseContext = createContext<SupabaseClient | null>(null);
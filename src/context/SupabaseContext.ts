import { SupabaseClient } from "@supabase/supabase-js";
import { createContext, Dispatch, SetStateAction } from "react";

export const SupabaseContext = createContext<[SupabaseClient | null, state: Dispatch<SetStateAction<SupabaseClient | null>>]>([null, () => { }]);
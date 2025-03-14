import { createContext } from "react";
import { AuthUser } from "@supabase/supabase-js"
import { Tables } from "@/types/database.types";
import { Plan } from "@/payload-types";

export const PlansContext = createContext<Plan[] | []>([])
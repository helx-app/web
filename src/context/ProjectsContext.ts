import { createContext } from "react";
import { AuthUser } from "@supabase/supabase-js"
import { Tables } from "@/types/database.types";

export const ProjectsContext = createContext<Tables<'projects'>[] | []>([])
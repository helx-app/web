import { createContext } from "react";
import { AuthUser } from "@supabase/supabase-js"
import { Tables } from "@/types/database.types";
import { GetAllProjectsData } from "@/lib/api/projects";

export const ProjectsContext = createContext<GetAllProjectsData[] | []>([])
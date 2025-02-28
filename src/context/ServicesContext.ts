import { createContext } from "react";
import { AuthUser } from "@supabase/supabase-js"
import { Tables } from "@/types/database.types";
import { Service } from "@/payload-types";

export const ServicesContext = createContext<Service[] | []>([])
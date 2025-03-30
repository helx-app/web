"use client"

import {
  BookOpen,
  Clock,
  CreditCard,
  DatabaseIcon,
  FilePlus,
  Folder,
  GalleryVerticalEnd,
  LayoutGrid,
  List,
  Plus,
  Settings2,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { useContext } from "react"
import { SessionContext } from "@/context/SessionContext"
import { ProjectsContext } from "@/context/ProjectsContext"
import { ServicesContext } from "@/context/ServicesContext"
import { Media } from "@/payload-types"
import { useTeamQuery } from "@/lib/query/teamsQuery"
import { useParams } from "next/navigation"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const session = useContext(SessionContext)
  const projects = useContext(ProjectsContext)
  const services = useContext(ServicesContext)
  const teams = useTeamQuery(!!session, session?.access_token!)
  const params = useParams() as { id: string }

  const data = {
    navMain: [
      {
        title: "Create Project",
        url: "#",
        icon: Folder,
        isActive: false,
        items: [
          {
            title: "Create New",
            url: `/dashboard/teams/${params.id}/projects/new`,
            icon: Plus,
          }
        ],
        disabled: params.id ? false : true,
      },
      {
        title: "Applications",
        url: "#",
        icon: LayoutGrid,
        isActive: false,
        items: [
          {
            title: "List App",
            url: "/dashboard/applications",
            icon: List,
          },
          {
            title: "Request App",
            url: "#",
            icon: FilePlus,
          }
        ],
      },
      {
        title: "Database",
        url: "#",
        icon: DatabaseIcon,
        items: [
          {
            title: "Coming Soon",
            url: "#",
            icon: Clock,
          }
          // {
          //   title: "Deploy Database",
          //   url: "#",
          //   icon: Plus,
          // },
          // {
          //   title: "Request Database",
          //   url: "#",
          //   icon: FilePlus,
          // }
        ],
      },
      {
        title: "Documentation",
        url: "#",
        icon: BookOpen,
        items: [
          {
            title: "Guides",
            url: "https://docs.helx.app",
            icon: BookOpen,
          }
        ],
      },
      {
        title: "Settings",
        url: "#",
        icon: Settings2,
        items: [
          {
            title: "Team Settings",
            url: `/dashboard/teams/${params.id}/settings`,
            icon: Settings2,
          },
          {
            title: "Billing",
            url: `/dashboard/teams/${params.id}/billing`,
            icon: CreditCard
          }
        ],
        disabled: params.id ? false : true,
      },
    ]
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={teams?.data?.data && teams.data.data.length > 0 ?
          teams.data.data.map((t) => (
            {
              name: t.team_name,
              logo: GalleryVerticalEnd,
              plan: t.plan.name,
              id: t.id,
            }
          )) : [{
            name: "Select Team",
            logo: GalleryVerticalEnd,
            plan: "",
            id: "",
          }]
        } />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={projects.map((p) => (
          {
            icon: (services.find((s) => s.id === p.service_id)?.icon as Media).url || "",
            name: p.name,
            url: `/dashboard/teams/${p.team_id}/projects/${p.id}`,
          }
        ))} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={{
          avatar: "",
          email: session?.user.email || "",
          name: session?.user.user_metadata.full_name || "",
        }} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

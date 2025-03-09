"use client"

import {
  BookOpen,
  Clock,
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

// This is sample data.
const data = {
  navMain: [
    {
      title: "Create Project",
      url: "#",
      icon: Folder,
      isActive: true,
      items: [
        {
          title: "Create New",
          url: "/dashboard/project/new",
          icon: Plus,
        }
      ],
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
          title: "Coming Soon",
          url: "#",
          icon: Clock,
        }
        // {
        //   title: "Introduction",
        //   url: "#",
        //   icon: LayoutGrid,
        // },
        // {
        //   title: "Get Started",
        //   url: "#",
        //   icon: LayoutGrid,
        // },
        // {
        //   title: "Tutorials",
        //   url: "#",
        //   icon: LayoutGrid,
        // },
        // {
        //   title: "Changelog",
        //   url: "#",
        //   icon: LayoutGrid,
        // },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "Coming Soon",
          url: "#",
          icon: Clock,
        }
        // {
        //   title: "General",
        //   url: "#",
        //   icon: LayoutGrid,
        // },
        // {
        //   title: "Team",
        //   url: "#",
        //   icon: LayoutGrid,
        // },
        // {
        //   title: "Billing",
        //   url: "#",
        //   icon: LayoutGrid,
        // },
        // {
        //   title: "Limits",
        //   url: "#",
        //   icon: LayoutGrid,
        // },
      ],
    },
  ]
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const session = useContext(SessionContext)
  const projects = useContext(ProjectsContext)
  const services = useContext(ServicesContext)

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={[
          {
            logo: GalleryVerticalEnd,
            name: "Team",
            plan: session?.user.email || "",
          }
        ]} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={projects.map((p) => (
          {
            icon: (services.find((s) => s.id === p.service_id)?.icon as Media).url || "",
            name: p.name,
            url: `/dashboard/project/${p.id}`,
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

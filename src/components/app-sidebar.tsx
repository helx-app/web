"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  DatabaseIcon,
  FilePlus,
  Frame,
  GalleryVerticalEnd,
  LayoutGrid,
  Map,
  PieChart,
  Plus,
  Settings2,
  SquareTerminal,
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

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Create Project",
      url: "#",
      icon: LayoutGrid,
      isActive: true,
      items: [
        {
          title: "Create New",
          url: "#",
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
          title: "Deploy App",
          url: "#",
          icon: Plus,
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
          title: "Create Database",
          url: "#",
          icon: Plus,
        },
        {
          title: "Request Database",
          url: "#",
          icon: FilePlus,
        }
      ],
    },
    {
      title: "Documentation",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Introduction",
          url: "#",
          icon: LayoutGrid,
        },
        {
          title: "Get Started",
          url: "#",
          icon: LayoutGrid,
        },
        {
          title: "Tutorials",
          url: "#",
          icon: LayoutGrid,
        },
        {
          title: "Changelog",
          url: "#",
          icon: LayoutGrid,
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
          icon: LayoutGrid,
        },
        {
          title: "Team",
          url: "#",
          icon: LayoutGrid,
        },
        {
          title: "Billing",
          url: "#",
          icon: LayoutGrid,
        },
        {
          title: "Limits",
          url: "#",
          icon: LayoutGrid,
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

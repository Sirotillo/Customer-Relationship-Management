import {
  Home,
  Search,
  Settings,
  Group,
  Users,
  GroupIcon,
  User,
} from "lucide-react";

export const links = {
  admin: [
    {
      title: "Home",
      url: "/app/admin",
      icon: Home,
    },
    {
      title: "Teachers",
      url: "/app/admin/teachers",
      icon: Users,
    },
    {
      title: "Groups",
      url: "/app/admin/groups",
      icon: Group,
    },
    {
      title: "Search",
      url: "#",
      icon: Search,
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings,
    },
  ],
  teacher: [
    {
      title: "My Groups",
      url: "/app/teacher",
      icon: GroupIcon,
    },
    {
      title: "Profile",
      url: "/app/teacher/profile",
      icon: User,
    },
    {
      title: "My Students",
      url: "/app/teacher/students",
      icon: Users,
    },
  ],
};

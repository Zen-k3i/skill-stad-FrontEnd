import type { LucideIcon } from "lucide-react";
import {
  Award,
  BookOpen,
  CalendarDays,
  GraduationCap,
  LayoutDashboard,
  Library,
  MessageSquare,
  Users,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
};

export const platformNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/courses", label: "My courses", icon: BookOpen },
  { href: "/resources", label: "Resources", icon: Library },
  { href: "/exams", label: "Exam updates", icon: CalendarDays },
  { href: "/schools", label: "Schools", icon: GraduationCap },
  { href: "/certificates", label: "Certificates", icon: Award },
];

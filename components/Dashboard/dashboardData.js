import {
  BriefcaseBusiness,
  CheckCheck,
  CircleDollarSign,
  ClipboardList,
  UsersRound,
} from "lucide-react";

export const dashboardStats = [
  {
    title: "Total clients",
    value: "08",
    change: "+12%",
    description: "vs. last month",
    icon: UsersRound,
    tone: "indigo",
  },
  {
    title: "Total projects",
    value: "12",
    change: "+8%",
    description: "vs. last month",
    icon: BriefcaseBusiness,
    tone: "blue",
  },
  {
    title: "Active projects",
    value: "07",
    change: "+5%",
    description: "vs. last month",
    icon: ClipboardList,
    tone: "violet",
  },
  {
    title: "Completed projects",
    value: "05",
    change: "+18%",
    description: "vs. last month",
    icon: CheckCheck,
    tone: "emerald",
  },
  {
    title: "Total revenue",
    value: "$4,500",
    change: "+20%",
    description: "vs. last month",
    icon: CircleDollarSign,
    tone: "cyan",
  },
  {
    title: "Pending tasks",
    value: "06",
    change: "−2",
    description: "since last week",
    icon: ClipboardList,
    tone: "amber",
  },
];

export const revenueByMonth = [
  { month: "Jan", revenue: 28 },
  { month: "Feb", revenue: 36 },
  { month: "Mar", revenue: 31 },
  { month: "Apr", revenue: 48 },
  { month: "May", revenue: 43 },
  { month: "Jun", revenue: 57 },
  { month: "Jul", revenue: 52 },
  { month: "Aug", revenue: 68 },
  { month: "Sep", revenue: 61 },
  { month: "Oct", revenue: 76 },
  { month: "Nov", revenue: 71 },
  { month: "Dec", revenue: 88 },
];

export const projectPerformance = [
  { label: "In progress", value: 7, total: 12, color: "bg-indigo-500" },
  { label: "Completed", value: 5, total: 12, color: "bg-emerald-500" },
];

export const monthlyActivity = [
  { month: "Jan", value: 34 },
  { month: "Feb", value: 48 },
  { month: "Mar", value: 42 },
  { month: "Apr", value: 63 },
  { month: "May", value: 55 },
  { month: "Jun", value: 74 },
  { month: "Jul", value: 61 },
  { month: "Aug", value: 83 },
  { month: "Sep", value: 70 },
  { month: "Oct", value: 91 },
  { month: "Nov", value: 78 },
  { month: "Dec", value: 96 },
];

export const recentActivity = [
  {
    id: 1,
    type: "client",
    title: "New client added",
    detail: "Olivia Chen joined your workspace",
    time: "12 min ago",
  },
  {
    id: 2,
    type: "completed",
    title: "Project completed",
    detail: "Brand identity · Northstar Studio",
    time: "1 hour ago",
  },
  {
    id: 3,
    type: "status",
    title: "Project status updated",
    detail: "Mobile app redesign moved to review",
    time: "3 hours ago",
  },
  {
    id: 4,
    type: "task",
    title: "Task marked complete",
    detail: "Finalize Q4 campaign assets",
    time: "Yesterday",
  },
];

export const recentProjects = [
  {
    id: 1,
    name: "E-commerce redesign",
    client: "Northstar Studio",
    initials: "NS",
    budget: "$8,400",
    deadline: "Dec 31, 2026",
    progress: 82,
    status: "In progress",
  },
  {
    id: 2,
    name: "Mobile app experience",
    client: "Atlas Ventures",
    initials: "AV",
    budget: "$12,000",
    deadline: "Jan 05, 2027",
    progress: 64,
    status: "In progress",
  },
  {
    id: 3,
    name: "Brand identity system",
    client: "Northstar Studio",
    initials: "NS",
    budget: "$5,200",
    deadline: "Jan 12, 2027",
    progress: 100,
    status: "Completed",
  },
  {
    id: 4,
    name: "Customer portal",
    client: "Evergreen Co.",
    initials: "EC",
    budget: "$9,750",
    deadline: "Jan 18, 2027",
    progress: 28,
    status: "Planning",
  },
];

export const upcomingDeadlines = [
  {
    id: 1,
    title: "E-commerce redesign",
    detail: "Final design handoff",
    date: "Dec 31",
    daysLeft: "Tomorrow",
    urgent: true,
  },
  {
    id: 2,
    title: "Mobile app experience",
    detail: "Prototype review",
    date: "Jan 05",
    daysLeft: "6 days",
    urgent: false,
  },
  {
    id: 3,
    title: "Customer portal",
    detail: "Development kickoff",
    date: "Jan 08",
    daysLeft: "9 days",
    urgent: false,
  },
];

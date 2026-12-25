import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  Check,
  CheckCheck,
  ChevronRight,
  CircleCheck,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Workflow,
} from "lucide-react";

const features = [
  {
    number: "01",
    label: "PROJECT MANAGEMENT",
    title: "Organize projects, goals, members and related tasks.",
    description:
      "Group related work under clear project goals with dedicated owners, target milestones, and completion tracking.",
    icon: FolderKanban,
  },
  {
    number: "02",
    label: "TASK MANAGEMENT",
    title: "Create, assign, prioritize and track tasks.",
    description:
      "Every task carries explicit priority, one accountable assignee, and a clear status.",
    icon: CheckCheck,
  },
  {
    number: "03",
    label: "COLLABORATION",
    title: "Keep comments and discussions connected to tasks.",
    description:
      "No scattered chat threads—feedback stays right alongside the work it belongs to.",
    icon: MessageCircle,
  },
  {
    number: "04",
    label: "ACCESS CONTROL",
    title: "Manage workspace permissions and responsibilities.",
    description:
      "Granular Owner, Admin, and Member roles keep sensitive settings protected.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    label: "MULTI-TENANCY",
    title: "Support independent organizational workspaces.",
    description:
      "Separate client teams or business units cleanly under isolated workspace boundaries.",
    icon: UsersRound,
  },
  {
    number: "06",
    label: "SUBSCRIPTION MANAGEMENT",
    title: "Straightforward plans with no auto-renewals.",
    description:
      "Upgrade your workspace with a one-time purchase—no surprise recurring charges.",
    icon: CreditCard,
  },
  {
    number: "07",
    label: "AI TASK SUGGESTIONS",
    title: "Generate task ideas from the project description.",
    description:
      "Turn your project brief into structured milestones and actionable tasks in one click.",
    icon: Sparkles,
  },
];

const workflowSteps = [
  {
    number: "01",
    title: "Create Workspace",
    description:
      "Set up an organizational space and invite members with roles.",
  },
  {
    number: "02",
    title: "Create Project",
    description: "Define project goals, deadlines, and ownership in one brief.",
  },
  {
    number: "03",
    title: "Assign Tasks",
    description:
      "Break goals into prioritized tasks or start with AI suggestions.",
  },
  {
    number: "04",
    title: "Collaborate",
    description:
      "Discuss decisions and share updates directly inside each task.",
  },
  {
    number: "05",
    title: "Track Progress",
    description: "Monitor completion and team activity at a glance.",
  },
];

const plans = [
  {
    name: "Go",
    price: "₹79",
    detail:
      "For small teams getting started with structured projects and tasks.",
    features: ["3 projects", "5 members per project", "1,500 tasks"],
    button: "Get started",
    href: "/register",
  },
  {
    name: "Pro",
    price: "₹399",
    detail:
      "For growing teams needing more projects, members, and AI task tools.",
    features: [
      "20 projects",
      "10 members per project",
      "3,000 tasks",
      "AI task suggestions & summaries",
    ],
    button: "Choose Pro",
    href: "/register",
    popular: true,
  },
  {
    name: "Premium",
    price: "₹799",
    detail: "For multi-team organizations running projects at any scale.",
    features: [
      "Unlimited projects",
      "Unlimited members per project",
      "Unlimited tasks & full RBAC",
    ],
    button: "Choose Premium",
    href: "/register",
  },
];

function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Image
      src="/Logo.png"
      alt="TaskFlow Pro — Plan, Manage, Collaborate"
      width={2172}
      height={724}
      className={
        footer ? "h-9 w-auto object-contain" : "h-10 w-auto object-contain"
      }
      priority={!footer}
    />
  );
}

function TaskCard({
  title,
  status,
  initials,
  tint,
}: {
  title: string;
  status: string;
  initials: string;
  tint: string;
}) {
  return (
    <div className="rounded-md border border-[#E7DFF4] bg-white p-3">
      <div className="flex items-start gap-2.5">
        <span
          className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border ${status === "Completed" ? "border-[#5104CD] bg-[#5104CD] text-white" : "border-[#CFC6DE] text-transparent"}`}
        >
          <Check className="size-2.5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs leading-5 font-medium text-[#1D192D]">
            {title}
          </p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span
              className={`rounded-sm px-2 py-0.5 text-[10px] font-medium ${status === "Pending" ? "bg-[#F5EEFF] text-[#5104CD]" : status === "In progress" ? "bg-[#FCE9FF] text-[#7B1688]" : "bg-[#E8F3EA] text-[#1E5631]"}`}
            >
              {status}
            </span>
            <span
              className={`flex size-6 items-center justify-center rounded-full text-[9px] font-semibold text-white ${tint}`}
            >
              {initials}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FAF8FF] font-body text-[#1D192D] selection:bg-[#5104CD] selection:text-white">
      <header className="sticky top-0 z-40 border-b border-[#E7DFF4] bg-[#FAF8FF]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="TaskFlow Pro home"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D192D]"
          >
            <BrandLogo />
          </Link>

          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="Main navigation"
          >
            {[
              ["Product", "#product"],
              ["Features", "#features"],
              ["Solutions", "#solutions"],
              ["Pricing", "#pricing"],
            ].map(([label, href]) => (
              <a
                className="text-sm font-medium text-[#49445A] transition-colors hover:text-[#1D192D]"
                href={href}
                key={label}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              className="hidden rounded px-3 py-2 text-sm font-medium text-[#49445A] transition-colors hover:text-[#1D192D] sm:inline-flex"
              href="/login"
            >
              Sign in
            </Link>
            <Link
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded bg-[#1D192D] px-3 text-xs font-semibold text-[#FAF8FF] transition-colors hover:bg-[#49445A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5104CD] focus-visible:ring-offset-2 sm:h-11 sm:gap-2 sm:px-4 sm:text-sm"
              href="/register"
            >
              Get Started
              <ArrowRight className="size-4 shrink-0" />
            </Link>
            <details className="group relative md:hidden">
              <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded border border-[#E7DFF4] bg-white [&::-webkit-details-marker]:hidden">
                <Menu className="size-4" aria-hidden="true" />
                <span className="sr-only">Open navigation</span>
              </summary>
              <nav
                className="absolute right-0 mt-2 flex w-48 flex-col gap-1 rounded-md border border-[#E7DFF4] bg-white p-2 shadow-lg"
                aria-label="Mobile navigation"
              >
                {[
                  ["Product", "#product"],
                  ["Features", "#features"],
                  ["Solutions", "#solutions"],
                  ["Pricing", "#pricing"],
                  ["Sign in", "/login"],
                ].map(([label, href]) => (
                  <a
                    className="rounded px-3 py-2 text-sm text-[#49445A] hover:bg-[#F5EEFF] hover:text-[#1D192D]"
                    href={href}
                    key={label}
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </details>
          </div>
        </div>
      </header>

      <section
        className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-14 sm:px-6 md:py-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:px-8"
        id="top"
      >
        <div>
          <h1 className="mt-5 max-w-xl font-display text-[42px] leading-[1.12] font-bold tracking-[-0.04em] text-[#1D192D] sm:text-[52px] sm:leading-[1.08]">
            Good work starts with a clear next step.
          </h1>
          <p className="mt-5 max-w-lg text-[16px] leading-7 text-[#49445A]">
            Bring projects, tasks, conversations, and teams together in one
            workspace built to keep work moving.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              className="inline-flex h-11 items-center justify-center gap-2 rounded bg-[#5104CD] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#5104CD]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D192D] focus-visible:ring-offset-2"
              href="/register"
            >
              Get started free
              <ArrowRight className="size-4" />
            </Link>
            <a
              className="inline-flex h-11 items-center justify-center gap-2 rounded border border-[#E7DFF4] bg-white px-5 text-sm font-semibold text-[#1D192D] transition-colors hover:bg-[#F5EEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D192D]"
              href="#product"
            >
              Explore product
              <ChevronRight className="size-4" />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#E7DFF4] pt-5 text-xs text-[#49445A]">
            <span className="inline-flex items-center gap-2">
              <Workflow className="size-4 text-[#5104CD]" />
              Workspaces
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-[#5104CD]" />
              Role-based access
            </span>
            <span className="inline-flex items-center gap-2">
              <CreditCard className="size-4 text-[#5104CD]" />
              One-time plans
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px]">
          <div className="absolute -inset-5 rounded-xl bg-[#E8DDFF]/70 blur-2xl" />
          <div className="relative rounded-lg border border-[#E7DFF4] bg-white p-3 shadow-[0_24px_70px_-34px_rgba(46,20,80,0.38)] sm:p-4">
            <div className="flex items-center justify-between border-b border-[#E7DFF4] px-2 pb-3">
              <div className="flex min-w-0 items-center gap-2 text-xs text-[#615B73]">
                <span className="font-semibold text-[#1D192D]">Workspace</span>
                <ChevronRight className="size-3" />
                <span>Projects</span>
                <ChevronRight className="size-3" />
                <span className="truncate font-semibold text-[#1D192D]">
                  Price Me
                </span>
              </div>
              <button
                className="ml-2 flex size-8 shrink-0 items-center justify-center rounded border border-[#E7DFF4] text-[#49445A]"
                type="button"
                aria-label="More project options"
              >
                <MoreHorizontal className="size-4" />
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-4">
              <div>
                <h2 className="font-display text-lg font-semibold">Price Me</h2>
                <p className="mt-1 text-[11px] text-[#615B73]">
                  Created Oct 16 · 3 project members
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-[#49445A]">
                <span className="flex items-center gap-1.5">
                  <CheckCheck className="size-3.5 text-[#5104CD]" /> 3 tasks
                </span>
                <span className="flex items-center gap-1.5">
                  <UsersRound className="size-3.5 text-[#5104CD]" /> 6 users
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7DFF4] px-2 pb-3">
              <div className="flex flex-wrap gap-1.5">
                {[
                  ["All", "bg-[#F5EEFF] text-[#5104CD]"],
                  ["Pending", "text-[#615B73]"],
                  ["In progress", "text-[#615B73]"],
                ].map(([label, classes]) => (
                  <span
                    className={`rounded-sm px-2.5 py-1 text-[10px] font-medium ${classes}`}
                    key={label}
                  >
                    {label}
                  </span>
                ))}
              </div>
              <button
                className="inline-flex items-center gap-1.5 rounded border border-[#E7DFF4] px-2.5 py-1.5 text-[10px] font-medium text-[#49445A]"
                type="button"
              >
                <Plus className="size-3" />
                Add task
              </button>
            </div>
            <div className="grid gap-3 p-2 pt-4 sm:grid-cols-3">
              <div className="space-y-2">
                <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold">
                  <span className="size-2 rounded-full bg-[#A200BA]" />
                  Pending <span className="text-[#615B73]">1</span>
                </p>
                <TaskCard
                  title="Add Filter to List Feed"
                  status="Pending"
                  initials="AM"
                  tint="bg-[#5104CD]"
                />
              </div>
              <div className="space-y-2">
                <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold">
                  <span className="size-2 rounded-full bg-[#D48600]" />
                  In progress <span className="text-[#615B73]">1</span>
                </p>
                <TaskCard
                  title="Implement Filter API for List Feed"
                  status="In progress"
                  initials="A7"
                  tint="bg-[#A200BA]"
                />
              </div>
              <div className="space-y-2">
                <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold">
                  <span className="size-2 rounded-full bg-[#1E5631]" />
                  Completed <span className="text-[#615B73]">1</span>
                </p>
                <TaskCard
                  title="Create Figma Design Flow"
                  status="Completed"
                  initials="JD"
                  tint="bg-[#49445A]"
                />
              </div>
            </div>
            <div className="mt-1 flex items-center justify-between border-t border-[#E7DFF4] px-2 pt-3 text-[10px] text-[#615B73]">
              <span className="inline-flex items-center gap-1.5">
                <Bell className="size-3.5 text-[#5104CD]" />
                You were added to Price Me
              </span>
              <span>12:43 PM</span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-md border border-[#E7DFF4] bg-white px-3 py-2.5 text-xs font-medium text-[#49445A] shadow-lg sm:flex">
            <span className="flex size-7 items-center justify-center rounded bg-[#F5EEFF] text-[#5104CD]">
              <CircleCheck className="size-4" />
            </span>
            Clear ownership, visible progress
          </div>
        </div>
      </section>

      <section
        className="border-y border-[#E7DFF4] bg-[#F5EEFF]/60 py-14 md:py-20"
        id="product"
      >
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#5104CD]">
              PRODUCT INTERFACE
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
              Every project, task, and decision in one structured workspace.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[#49445A]">
              Switch between workspaces, inspect project health, and keep task
              discussions anchored to the work itself.
            </p>
            <a
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#5104CD] hover:text-[#A200BA]"
              href="#features"
            >
              Explore the features <ArrowRight className="size-4" />
            </a>
          </div>
          <div className="overflow-hidden rounded-lg border border-[#E7DFF4] bg-white shadow-[0_18px_55px_-36px_rgba(46,20,80,0.4)]">
            <div className="flex min-h-[340px]">
              <aside className="hidden w-44 shrink-0 border-r border-[#E7DFF4] bg-[#FAF8FF] p-4 sm:block">
                <div className="flex items-center gap-2">
                  <Image
                    src="/Icon.png"
                    alt=""
                    width={1292}
                    height={1218}
                    className="size-7 object-contain"
                  />
                  <span className="text-xs font-bold">TaskFlow Pro</span>
                </div>
                <p className="mt-6 text-[9px] font-semibold tracking-wider text-[#615B73]">
                  WORKSPACE
                </p>
                <div className="mt-2 space-y-1 text-[11px]">
                  <p className="flex items-center gap-2 rounded bg-[#E8DDFF] px-2 py-2 font-semibold text-[#5104CD]">
                    <LayoutDashboard className="size-3.5" /> Dashboard
                  </p>
                  <p className="flex items-center gap-2 px-2 py-2 text-[#49445A]">
                    <FolderKanban className="size-3.5" /> Projects
                  </p>
                  <p className="flex items-center gap-2 px-2 py-2 text-[#49445A]">
                    <CreditCard className="size-3.5" /> Plans
                  </p>
                </div>
                <div className="mt-8 border-t border-[#E7DFF4] pt-4">
                  <p className="text-[9px] font-semibold tracking-wider text-[#615B73]">
                    TEAM
                  </p>
                  <div className="mt-3 flex -space-x-2">
                    {[
                      "bg-[#5104CD]",
                      "bg-[#A200BA]",
                      "bg-[#1E5631]",
                      "bg-[#D48600]",
                    ].map((color, index) => (
                      <span
                        className={`flex size-6 items-center justify-center rounded-full border-2 border-white text-[8px] text-white ${color}`}
                        key={color}
                      >
                        {["A", "S", "J", "M"][index]}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
              <div className="min-w-0 flex-1 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3 border-b border-[#E7DFF4] pb-3">
                  <div>
                    <p className="text-[10px] text-[#615B73]">
                      PROJECTS / PRICE ME
                    </p>
                    <h3 className="mt-1 font-display text-sm font-semibold">
                      Project tasks
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="hidden items-center gap-1 rounded border border-[#E7DFF4] px-2 py-1 text-[10px] text-[#615B73] sm:flex">
                      <Search className="size-3" /> Search
                    </span>
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#E8DDFF] text-[9px] font-bold text-[#5104CD]">
                      AM
                    </span>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  {[
                    ["Pending", "bg-[#A200BA]", "Add Filter to List Feed"],
                    ["In progress", "bg-[#D48600]", "Implement Filter API"],
                    ["Completed", "bg-[#1E5631]", "Create Figma Design Flow"],
                  ].map(([status, dot, title]) => (
                    <div className="min-w-0" key={status}>
                      <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold">
                        <span className={`size-2 rounded-full ${dot}`} />
                        {status}
                      </p>
                      <div className="space-y-2">
                        {[
                          title,
                          status === "Pending"
                            ? "Review requirements"
                            : status === "In progress"
                              ? "Prepare updates"
                              : "Share with team",
                        ].map((task, index) => (
                          <div
                            className="rounded border border-[#E7DFF4] p-2.5"
                            key={task}
                          >
                            <p className="text-[10px] leading-4 font-medium">
                              {task}
                            </p>
                            <div className="mt-3 flex items-center justify-between text-[9px] text-[#615B73]">
                              <span className="rounded bg-[#F5EEFF] px-1.5 py-0.5">
                                {index === 0 ? "High priority" : "Task"}
                              </span>
                              <span>{index === 0 ? "12/24" : "12/26"}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between rounded bg-[#FAF8FF] px-3 py-2 text-[10px] text-[#49445A]">
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="size-3.5 text-[#5104CD]" />
                    Get a head start with AI task suggestions
                  </span>
                  <ArrowRight className="size-3.5 text-[#5104CD]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6 md:py-20 lg:px-8"
        id="features"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#5104CD]">
            CAPABILITIES
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
            Purpose-built primitives for teams that ship.
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ number, label, title, description, icon: Icon }) => (
            <article
              className="rounded-lg border border-[#E7DFF4] bg-white p-5 transition-colors hover:border-[#C8B6EC]"
              key={number}
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded bg-[#F5EEFF] text-[#5104CD]">
                  <Icon className="size-5" />
                </span>
                <span className="text-xs font-semibold tabular-nums text-[#615B73]">
                  {number}
                </span>
              </div>
              <p className="mt-5 text-[10px] font-semibold tracking-[0.12em] text-[#615B73]">
                {label}
              </p>
              <h3 className="mt-2 font-display text-base leading-6 font-semibold">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#49445A]">
                {description}
              </p>
              {number === "01" && (
                <div className="mt-4 space-y-2 border-t border-[#E7DFF4] pt-3 text-[11px] text-[#49445A]">
                  <div className="flex justify-between">
                    <span>Design System v2</span>
                    <span className="font-semibold">82%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#F5EEFF]">
                    <div className="h-full w-[82%] rounded-full bg-[#5104CD]" />
                  </div>
                  <div className="flex justify-between pt-1">
                    <span>API Migration</span>
                    <span className="font-semibold">45%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#F5EEFF]">
                    <div className="h-full w-[45%] rounded-full bg-[#A200BA]" />
                  </div>
                </div>
              )}
              {number === "02" && (
                <div className="mt-4 space-y-2 border-t border-[#E7DFF4] pt-3">
                  {[
                    ["Review migration script", "Urgent"],
                    ["Update workspace invite copy", "Normal"],
                  ].map(([task, priority]) => (
                    <div
                      className="flex items-center justify-between gap-2 text-[10px]"
                      key={task}
                    >
                      <span className="truncate text-[#49445A]">{task}</span>
                      <span className="shrink-0 rounded-sm bg-[#F5EEFF] px-1.5 py-0.5 text-[#5104CD]">
                        {priority}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section
        className="border-y border-[#E7DFF4] bg-white py-14 md:py-20"
        id="solutions"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#5104CD]">
              WORKFLOW
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
              From setup to shipped in five steps.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#49445A]">
              A repeatable cadence that keeps every workspace aligned without
              process overhead.
            </p>
          </div>
          <div className="relative mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
           
            {workflowSteps.map(({ number, title, description }, index) => (
  <article
    className="relative"
    key={number}
  >
    {/* Connector line */}
    {index !== workflowSteps.length - 1 && (
      <div className="absolute left-5 top-5 hidden h-px w-[calc(100%+1.25rem)] bg-[#D8C9F0] lg:block" />
    )}

    {/* Step number */}
    <span className="relative z-10 flex size-10 items-center justify-center rounded-full border border-[#D8C9F0] bg-[#FAF8FF] font-display text-xs font-bold text-[#5104CD]">
      {number}
    </span>

    <h3 className="mt-4 font-display text-sm font-semibold">
      {title}
    </h3>

    <p className="mt-2 text-xs leading-5 text-[#49445A]">
      {description}
    </p>
  </article>
))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#5104CD]">
              TEAM COLLABORATION
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
              Clear ownership, connected conversations.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-7 text-[#49445A]">
              Every project names a clear owner, every task shows who is
              responsible, and every comment stays attached to the work.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#49445A]">
              {[
                "Project ownership visible on every header",
                "Inline comments and status transitions",
                "Real-time team activity stream",
              ].map((item) => (
                <li className="flex items-center gap-2.5" key={item}>
                  <Check className="size-4 text-[#5104CD]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-[#E7DFF4] bg-white p-4 shadow-[0_18px_55px_-36px_rgba(46,20,80,0.4)] sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#E7DFF4] pb-4">
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-[#615B73]">
                  ADD FILTER TO LIST FEED
                </p>
                <p className="mt-1 text-xs text-[#49445A]">
                  In Price Me · Created Dec 20
                </p>
              </div>
              <span className="rounded-sm bg-[#F5EEFF] px-2 py-1 text-[10px] font-medium text-[#5104CD]">
                Pending
              </span>
            </div>
            <p className="py-4 text-sm leading-6 text-[#49445A]">
              Add filtering functionality to the List Feed so people can quickly
              find the records they need.
            </p>
            <div className="grid gap-3 border-t border-[#E7DFF4] py-4 sm:grid-cols-2">
              <div className="rounded bg-[#FAF8FF] p-3">
                <p className="text-[9px] font-semibold tracking-wider text-[#615B73]">
                  ASSIGNEE
                </p>
                <div className="mt-2 flex items-center gap-2 text-xs font-medium">
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#5104CD] text-[9px] text-white">
                    AM
                  </span>
                  Abhijeet Mane
                </div>
              </div>
              <div className="rounded bg-[#FAF8FF] p-3">
                <p className="text-[9px] font-semibold tracking-wider text-[#615B73]">
                  ROLE
                </p>
                <p className="mt-2 text-xs font-medium">Admin</p>
              </div>
            </div>
            <div className="rounded border border-[#E7DFF4] p-3">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <MessageCircle className="size-4 text-[#5104CD]" />
                Comments
              </div>
              <p className="mt-2 text-xs leading-5 text-[#49445A]">
                Share updates with people who can access this task.
              </p>
              <div className="mt-3 rounded bg-[#F5EEFF]/70 p-3">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold text-[#5104CD]">
                  <Sparkles className="size-3.5" /> AI summary
                </p>
                <p className="mt-1 text-[11px] leading-5 text-[#49445A]">
                  The team reviewed the design and is ready to begin once the
                  backend work is complete.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-y border-[#E7DFF4] bg-[#F5EEFF]/60 py-14 md:py-20"
        id="pricing"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#5104CD]">
              PLANS &amp; BILLING
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
              Simple plans. One-time purchase.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#49445A]">
              Plans don&apos;t auto-renew. Upgrade when your team is ready.
            </p>
          </div>
          <div className="mt-9 grid items-stretch gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <article
                className={`flex h-full flex-col justify-between gap-6 rounded-lg bg-white p-5 ${plan.popular ? "border-2 border-[#1D192D]" : "border border-[#E7DFF4]"}`}
                key={plan.name}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold">
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <span className="rounded-sm bg-[#5104CD] px-2.5 py-1 text-[10px] font-semibold text-white">
                        Most popular
                      </span>
                    )}
                    {plan.name === "Premium" && (
                      <span className="text-[10px] font-medium tracking-wider text-[#615B73]">
                        UNLIMITED
                      </span>
                    )}
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold tabular-nums">
                    {plan.price}
                  </p>
                  <p className="mt-1 text-xs text-[#615B73]">
                    {plan.price === "Free"
                      ? "No payment required"
                      : "One-time purchase · No auto-renewal"}
                  </p>
                  <p className="mt-4 border-b border-[#E7DFF4] pb-4 text-sm leading-6 text-[#49445A]">
                    {plan.detail}
                  </p>
                  <ul className="space-y-3 pt-4">
                    {plan.features.map((feature) => (
                      <li
                        className="flex items-start gap-2.5 text-sm text-[#1D192D]"
                        key={feature}
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-[#5104CD]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-[#E7DFF4] pt-4">
                  <Link
                    className={`inline-flex h-11 w-full items-center justify-center rounded px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5104CD] focus-visible:ring-offset-2 ${plan.popular ? "bg-[#5104CD] text-white hover:bg-[#5104CD]/90" : plan.name === "Premium" ? "bg-[#1D192D] text-white hover:bg-[#49445A]" : "border border-[#E7DFF4] bg-white text-[#1D192D] hover:bg-[#F5EEFF]"}`}
                    href={plan.href}
                  >
                    {plan.button}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid items-center gap-6 rounded-lg bg-[#1D192D] p-6 text-[#FAF8FF] sm:p-10 md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <h2 className="font-display text-2xl leading-tight font-bold sm:text-3xl">
              Make progress your team&apos;s default.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#FAF8FF]/75">
              One workspace. Clear ownership. Meaningful progress.
            </p>
          </div>
          <Link
            className="inline-flex h-11 items-center justify-center gap-2 rounded bg-[#5104CD] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#5104CD]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            href="/register"
          >
            Get started free <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#E7DFF4] bg-[#FAF8FF]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex flex-col gap-2">
            <Link href="/" aria-label="TaskFlow Pro home">
              <BrandLogo footer />
            </Link>
            <p className="text-xs text-[#615B73]">
              Structured project management for focused teams.
            </p>
          </div>
          <nav
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#49445A]"
            aria-label="Footer navigation"
          >
            {[
              ["Product", "#product"],
              ["Features", "#features"],
              ["Pricing", "#pricing"],
              ["Sign in", "/login"],
            ].map(([label, href]) => (
              <a className="hover:text-[#5104CD]" href={href} key={label}>
                {label}
              </a>
            ))}
          </nav>
          <p className="text-xs text-[#615B73]">© TaskFlow Pro</p>
        </div>
      </footer>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:bottom-4 focus:left-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-[#1D192D] focus:shadow-lg"
        href="#top"
      >
        Back to top <ArrowDown className="inline size-3" />
      </a>
    </main>
  );
}

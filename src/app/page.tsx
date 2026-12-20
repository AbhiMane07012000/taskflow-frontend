import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Check,
  CheckCheck,
  ChevronRight,
  CircleHelp,
  FolderKanban,
  MessageSquareText,
  Sparkles,
  UsersRound,
  Workflow,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8fc] text-slate-950">
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link className="flex items-center gap-2.5" href="/">
          <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
            <Workflow className="size-5" />
          </span>
          <span className="text-lg font-bold tracking-tight">TaskFlow</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a className="transition hover:text-indigo-600" href="#how-it-works">
            How it works
          </a>
          <a className="transition hover:text-indigo-600" href="#features">
            Features
          </a>
          <a className="transition hover:text-indigo-600" href="#teamwork">
            Teamwork
          </a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
            href="/login"
          >
            Sign in
          </Link>
          <Link
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-500"
            href="/register"
          >
            Get started
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-28 lg:pt-24">
        <div className="pointer-events-none absolute -left-48 top-0 size-[28rem] rounded-full bg-indigo-200/50 blur-3xl" />
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3.5 py-2 text-xs font-semibold tracking-wide text-indigo-700 shadow-sm">
            <Sparkles className="size-4" />
            A clearer way to move work forward
          </div>
          <h1 className="max-w-2xl text-5xl leading-[1.06] font-bold tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            Big plans.
            <span className="block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
              Clear next steps.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            TaskFlow brings projects, tasks, and team conversations into one
            calm workspace—so everyone knows what matters and what to do next.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-500"
              href="/register"
            >
              Create your workspace
              <ArrowRight className="size-4" />
            </Link>
            <a
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:text-indigo-700"
              href="#how-it-works"
            >
              Explore the workflow
              <ChevronRight className="size-4" />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-emerald-600" />
              Projects with clear ownership
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-emerald-600" />
              Progress everyone can follow
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[36rem] lg:ml-auto">
          <div className="absolute -right-7 -top-8 size-36 rounded-full bg-violet-200/70 blur-2xl" />
          <div className="absolute -bottom-8 -left-6 size-40 rounded-full bg-cyan-200/70 blur-2xl" />
          <div className="relative rotate-1 rounded-[1.75rem] border border-white/80 bg-white/75 p-3 shadow-[0_35px_100px_-35px_rgba(54,58,120,0.38)] backdrop-blur">
            <div className="overflow-hidden rounded-[1.25rem] border border-slate-100 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <FolderKanban className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">Workspace overview</p>
                    <p className="text-[11px] text-slate-500">A project, at a glance</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                  On track
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 p-5 pb-4">
                {[
                  ["Projects", "12", "bg-indigo-50 text-indigo-700"],
                  ["In progress", "08", "bg-amber-50 text-amber-700"],
                  ["Completed", "24", "bg-emerald-50 text-emerald-700"],
                ].map(([label, value, color]) => (
                  <div className="rounded-xl border border-slate-100 p-3" key={label}>
                    <p className="text-[10px] text-slate-500">{label}</p>
                    <p className={`mt-1 text-xl font-bold ${color.split(" ")[1]}`}>
                      {value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="px-5 pb-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-800">Website refresh</p>
                  <p className="text-[10px] text-slate-500">This week</p>
                </div>
                <div className="space-y-2.5">
                  {[
                    ["Finalize page structure", "Completed", "w-full bg-emerald-400"],
                    ["Review visual direction", "In progress", "w-2/3 bg-indigo-500"],
                    ["Prepare launch checklist", "Pending", "w-1/3 bg-amber-400"],
                  ].map(([title, status, bar]) => (
                    <div className="rounded-xl border border-slate-100 p-3" key={title}>
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500">
                          {status === "Completed" ? (
                            <CheckCheck className="size-3.5 text-emerald-600" />
                          ) : (
                            <span className="size-1.5 rounded-full bg-indigo-400" />
                          )}
                        </span>
                        <p className="min-w-0 flex-1 truncate text-[11px] font-medium text-slate-700">
                          {title}
                        </p>
                        <span className="text-[9px] text-slate-500">{status}</span>
                      </div>
                      <div className="mt-2 ml-7 h-1 overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full rounded-full ${bar}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-5 py-3">
                <div className="flex -space-x-2">
                  {["bg-violet-400", "bg-cyan-500", "bg-rose-400"].map((color, index) => (
                    <span
                      aria-label={`Team member ${index + 1}`}
                      className={`size-7 rounded-full border-2 border-white ${color}`}
                      key={color}
                    />
                  ))}
                </div>
                <p className="inline-flex items-center gap-1.5 text-[10px] text-slate-500">
                  <BellRing className="size-3.5" />
                  Team stays in sync
                </p>
              </div>
            </div>
          </div>
          <div className="absolute -left-8 top-1/3 hidden -rotate-3 items-center gap-2 rounded-xl border border-white bg-white px-3.5 py-3 text-xs font-semibold text-slate-700 shadow-lg sm:flex">
            <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <CheckCheck className="size-4" />
            </span>
            Clear ownership, less chasing
          </div>
          <div className="absolute -right-5 bottom-8 hidden rotate-2 items-center gap-2 rounded-xl border border-white bg-white px-3.5 py-3 text-xs font-semibold text-slate-700 shadow-lg sm:flex">
            <span className="flex size-7 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <MessageSquareText className="size-4" />
            </span>
            Context stays with the work
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/70 bg-white/70">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:grid-cols-3 sm:px-8">
          {[
            ["01", "Plan together", "Give every project a clear home."],
            ["02", "Own the next step", "Turn plans into actionable tasks."],
            ["03", "Keep momentum", "See progress and discuss in context."],
          ].map(([number, title, description]) => (
            <div className="flex items-start gap-3" key={number}>
              <span className="pt-0.5 text-xs font-bold tracking-widest text-indigo-600">
                {number}
              </span>
              <div>
                <p className="text-sm font-bold">{title}</p>
                <p className="mt-1 text-sm text-slate-500">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24" id="how-it-works">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-indigo-600 uppercase">
            Simple by design
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            From “what if?” to “done.”
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Start with the outcome you want. TaskFlow helps your team make the
            work visible, manageable, and easy to move forward.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: FolderKanban,
              title: "Create a project",
              text: "Describe the goal and invite the people who will make it happen.",
              tint: "bg-indigo-50 text-indigo-600",
            },
            {
              icon: CheckCheck,
              title: "Break it into tasks",
              text: "Capture concrete next steps, set priorities, and assign an owner.",
              tint: "bg-cyan-50 text-cyan-700",
            },
            {
              icon: UsersRound,
              title: "Work as a team",
              text: "Share updates and discuss decisions right alongside the task.",
              tint: "bg-violet-50 text-violet-600",
            },
            {
              icon: BellRing,
              title: "Keep work moving",
              text: "Move tasks through Pending, In progress, and Completed.",
              tint: "bg-amber-50 text-amber-700",
            },
          ].map(({ icon: Icon, title, text, tint }, index) => (
            <article
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-950/5"
              key={title}
            >
              <div className="flex items-center justify-between">
                <span className={`flex size-11 items-center justify-center rounded-xl ${tint}`}>
                  <Icon className="size-5" />
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  STEP 0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" id="features">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-indigo-600 uppercase">
              Everything connected
            </p>
            <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
              Less tab-hopping.
              <span className="block text-slate-500">More meaningful progress.</span>
            </h2>
            <p className="mt-5 max-w-lg leading-7 text-slate-600">
              Bring the plan, the people, and the conversation together. Spend
              less time searching for updates and more time doing the work.
            </p>
            <Link
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-500"
              href="/register"
            >
              Start with TaskFlow
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                icon: FolderKanban,
                title: "Projects with purpose",
                text: "Keep goals, details, members, and related work together.",
                tint: "bg-indigo-50 text-indigo-600",
              },
              {
                icon: CheckCheck,
                title: "A visual task board",
                text: "See what is pending, moving, and already finished.",
                tint: "bg-emerald-50 text-emerald-700",
              },
              {
                icon: MessageSquareText,
                title: "Comments in context",
                text: "Keep task discussions and shared images attached to the work.",
                tint: "bg-violet-50 text-violet-600",
              },
              {
                icon: Sparkles,
                title: "Helpful task suggestions",
                text: "Use project context to kick-start planning when you need ideas.",
                tint: "bg-amber-50 text-amber-700",
              },
            ].map(({ icon: Icon, title, text, tint }) => (
              <article
                className="rounded-2xl border border-slate-200/80 p-5"
                key={title}
              >
                <span className={`flex size-10 items-center justify-center rounded-xl ${tint}`}>
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-sm font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24" id="teamwork">
        <div className="overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-indigo-300 uppercase">
                Made for real teams
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                The right people see the right work.
              </h2>
              <p className="mt-4 leading-7 text-slate-300">
                Workspace roles shape who can manage projects and tasks. Team
                members can follow project details, see their assigned work,
                and keep conversations close to the task.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:w-[27rem]">
              {[
                ["Workspace owners", "Create the project spaces for the team."],
                ["Admins & team", "Coordinate tasks, follow progress, and share updates."],
              ].map(([title, text]) => (
                <div className="rounded-xl border border-white/10 bg-white/5 p-4" key={title}>
                  <UsersRound className="size-5 text-indigo-300" />
                  <p className="mt-3 text-sm font-bold">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-20 text-center sm:px-8 sm:pb-24">
        <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
          <CircleHelp className="size-6" />
        </span>
        <h2 className="mt-5 text-3xl font-bold tracking-tight">
          Ready to make work feel clearer?
        </h2>
        <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
          Create your account, open a project, and give your next big idea a
          practical first step.
        </p>
        <Link
          className="mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-500"
          href="/register"
        >
          Get started for free
          <ArrowRight className="size-4" />
        </Link>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link className="flex items-center gap-2 font-semibold text-slate-800" href="/">
            <Workflow className="size-4 text-indigo-600" />
            TaskFlow
          </Link>
          <p>Make the next step the clear step.</p>
          <Link className="font-medium transition hover:text-indigo-600" href="/login">
            Sign in to your workspace
          </Link>
        </div>
      </footer>
    </main>
  );
}

"use client";

import Link from "next/link";
import { Account } from "@/components/Account";
import { Calendar } from "@/components/Calendar";
import { Notes } from "@/components/Notes";
import { Pomodoro } from "@/components/Pomodoro";
import { PomodoroSettings } from "@/components/PomodoroSettings";
import { Todo } from "@/components/Todo";

type SidebarProps = {
  onFocusComplete: () => void;
  onLongBreakComplete: () => void;
  onReset: () => void;
};

export function Sidebar({
  onFocusComplete,
  onLongBreakComplete,
  onReset,
}: SidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-4 border-t border-border-soft bg-sidebar p-4 sm:p-5 md:h-full md:w-80 md:overflow-y-auto md:border-r md:border-t-0 [scrollbar-color:var(--sage)_transparent] [scrollbar-width:thin]">
      <header className="pb-1">
        <Link href="/" className="block">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-soil-muted">
            Pompom
          </p>
          <p className="mt-1 text-xl font-semibold text-soil">Workspace</p>
        </Link>
      </header>

      <Account />
      <Pomodoro
        onFocusComplete={onFocusComplete}
        onLongBreakComplete={onLongBreakComplete}
        onReset={onReset}
      />
      <PomodoroSettings />
      <Todo />
      <Notes />
      <Calendar />
    </aside>
  );
}

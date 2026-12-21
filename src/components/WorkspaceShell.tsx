"use client";

import { useCallback, useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { CalendarPanel } from "@/components/CalendarPanel";
import { DraggablePanel } from "@/components/DraggablePanel";
import { NotesPanel } from "@/components/NotesPanel";
import { PomodoroSettingsPanel } from "@/components/PomodoroSettingsPanel";
import { TodoPanel } from "@/components/TodoPanel";
import { CalendarProvider } from "@/context/CalendarContext";
import { NotesProvider } from "@/context/NotesContext";
import { PanelsProvider, usePanels, type PanelId } from "@/context/PanelsContext";
import { PomodoroSettingsProvider } from "@/context/PomodoroSettingsContext";
import { TasksProvider } from "@/context/TasksContext";
import { FlowerProvider } from "@/context/FlowerContext";

function PanelById({ id }: { id: PanelId }) {
  const { panels, closePanel } = usePanels();
  const { todo, notes, calendar, pomodoro } = panels;

  if (id === "todo" && todo.isOpen) {
    return (
      <DraggablePanel id="todo">
        <TodoPanel
          isClosing={todo.isClosing}
          onClose={() => closePanel("todo")}
        />
      </DraggablePanel>
    );
  }

  if (id === "notes" && notes.isOpen) {
    return (
      <DraggablePanel id="notes">
        <NotesPanel
          isClosing={notes.isClosing}
          onClose={() => closePanel("notes")}
        />
      </DraggablePanel>
    );
  }

  if (id === "calendar" && calendar.isOpen) {
    return (
      <DraggablePanel id="calendar">
        <CalendarPanel
          isClosing={calendar.isClosing}
          onClose={() => closePanel("calendar")}
        />
      </DraggablePanel>
    );
  }

  if (id === "pomodoro" && pomodoro.isOpen) {
    return (
      <DraggablePanel id="pomodoro">
        <PomodoroSettingsPanel
          isClosing={pomodoro.isClosing}
          onClose={() => closePanel("pomodoro")}
        />
      </DraggablePanel>
    );
  }

  return null;
}

const FINAL_FLOWER_INDEX = 6;
const POMODOROS_PER_CYCLE = 8;

function WorkspaceMain({ children }: { children: React.ReactNode }) {
  const { order } = usePanels();
  const [completedInCycle, setCompletedInCycle] = useState(0);

  const showNextFlower = useCallback(() => {
    setCompletedInCycle((current) =>
      Math.min(current + 1, POMODOROS_PER_CYCLE),
    );
  }, []);

  const flowerIndex =
    completedInCycle === POMODOROS_PER_CYCLE
      ? FINAL_FLOWER_INDEX
      : Math.min(completedInCycle, 5);

  return (
    <FlowerProvider flowerIndex={flowerIndex}>
      <main className="flex h-dvh w-full flex-col overflow-y-auto md:flex-row md:overflow-hidden">
        <Sidebar
          onFocusComplete={showNextFlower}
          onLongBreakComplete={() => setCompletedInCycle(0)}
          onReset={() => setCompletedInCycle(0)}
        />
        <div className="order-first flex min-w-0 shrink-0 overflow-hidden md:order-none md:flex-1">
          {order.map((id) => (
            <PanelById key={id} id={id} />
          ))}
          {children}
        </div>
      </main>
    </FlowerProvider>
  );
}

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  return (
    <TasksProvider>
      <NotesProvider>
        <CalendarProvider>
          <PanelsProvider>
            <PomodoroSettingsProvider>
              <WorkspaceMain>{children}</WorkspaceMain>
            </PomodoroSettingsProvider>
          </PanelsProvider>
        </CalendarProvider>
      </NotesProvider>
    </TasksProvider>
  );
}

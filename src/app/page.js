import PomodoroTimer from "@/components/PomodoroTimer";
import ToDoList from "@/components/ToDoList";
import QuickNotes from "@/components/QuickNotes";
import SummaryDashboard from "@/components/SummaryDashboard";

export default function Home() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="space-y-6">
        <div className="p-6 rounded-2xl bg-black/80 border border-white/6 shadow-lg">
          <h2 className="text-sm opacity-70">Focus</h2>
          <PomodoroTimer />
        </div>

        <div className="p-6 rounded-2xl bg-black/80 border border-white/6 shadow-lg">
          <h2 className="text-sm opacity-70 mb-3">Todos</h2>
          <ToDoList />
        </div>
      </section>

      <section className="space-y-6">
        <div className="p-6 rounded-2xl bg-black/80 border border-white/6 shadow-lg">
          <h2 className="text-sm opacity-70 mb-3">Quick Notes</h2>
          <QuickNotes />
        </div>

        <div className="p-6 rounded-2xl bg-black/80 border border-white/6 shadow-lg">
          <h2 className="text-sm opacity-70 mb-3">Summary</h2>
          <SummaryDashboard />
        </div>
      </section>
    </div>
  );
}

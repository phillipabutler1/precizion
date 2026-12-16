import { timetable } from "@/lib/site";

const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const days = allDays.filter((d) => timetable.some((s) => s.day === d));

/** Weekly timetable grouped by day. Stacks on phones, five columns on desktop. */
export function Timetable({ compact = false }: { compact?: boolean }) {
  return (
    <ol className={`grid gap-3 ${compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
      {days.map((day) => {
        const slots = timetable.filter((s) => s.day === day);
        return (
          <li key={day} className="rounded-2xl bg-white p-4">
            <h3 className="text-lg">{day}</h3>
            <ul className="mt-3 space-y-3">
              {slots.map((s) => (
                <li key={s.time + s.name} className="border-l-4 border-pink pl-3">
                  <p className="text-sm font-bold">{s.time}</p>
                  <p className="text-base leading-snug">{s.name}</p>
                  <p className="text-sm text-ink-soft">{s.where}</p>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}

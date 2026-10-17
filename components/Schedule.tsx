import { schedule } from "@/lib/schedule";

/** Weekly timetable strip. Renders nothing until lib/schedule.ts has days. */
export default function Schedule({ level = 3 }: { level?: 2 | 3 }) {
  if (schedule.length === 0) return null;
  const Title = level === 2 ? "h2" : "h3";

  return (
    <div className="mt-5 overflow-hidden rounded-3xl bg-cream ring-1 ring-olive/10 lg:mt-6">
      <Title className="sr-only">Weekly schedule</Title>
      <div className="grid grid-cols-[repeat(7,minmax(9rem,1fr))] gap-px overflow-x-auto bg-olive/15 [scrollbar-width:thin]">
        {schedule.map((d) => (
          <div key={d.day} className="bg-cream p-4">
            <p className="font-display text-2xl text-olive">{d.day}</p>
            <ul className="mt-2 grid gap-1.5 text-sm">
              {d.slots.map((s) => (
                <li key={s.time + s.name} className="flex gap-2">
                  <span className="tabular-nums font-medium text-olive-deep">{s.time}</span>
                  <span className="text-moss">{s.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

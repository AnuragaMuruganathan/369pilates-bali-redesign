// TODO(studio): add the weekly timetable. The Schedule strip stays hidden while this is empty.
// Example: { day: "Mon", slots: [{ time: "07:00", name: "Total Tone" }, { time: "17:30", name: "Burn & Boost" }] }
export type Slot = { time: string; name: string };
export type ScheduleDay = { day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun"; slots: Slot[] };

export const schedule: ScheduleDay[] = [];

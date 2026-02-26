import { mockSchedules } from '@/src/lib/mockData';

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function SchedulePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Schedule Manager</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {mockSchedules.map((s) => (
          <div key={s.id} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="font-medium">{s.class_name}</p>
            <p className="text-sm text-zinc-400">{days[s.day_of_week]} • {s.start_time}-{s.end_time} • {s.instructor_name}</p>
            <p className="mt-2 text-sm text-zinc-300">Capacity: {s.current_bookings}/{s.max_capacity}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


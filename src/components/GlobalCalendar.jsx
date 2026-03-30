import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function GlobalCalendar({ habits }) {
  const dateMap = {};

  habits.forEach((habit) => {
    habit.completedDates.forEach((date) => {
      if (!dateMap[date]) dateMap[date] = [];
      dateMap[date].push(habit.emoji);
    });
  });

  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-lg mt-6">
      <h2 className="text-xl font-bold text-center mb-4">
        📅 Habit Calendar
      </h2>

      <div className="flex justify-center">
        <Calendar
          view="month"
          prevLabel="←"
          nextLabel="→"
          formatShortWeekday={(locale, date) =>
            date.toLocaleDateString("en-US", { weekday: "short" })
          }
          tileContent={({ date }) => {
            const d = date.toISOString().split("T")[0];
            const emojis = dateMap[d];

            if (emojis) {
              return (
                <div className="flex flex-wrap justify-center mt-1 text-xs">
                  {emojis.map((e, i) => (
                    <span key={i}>{e}</span>
                  ))}
                </div>
              );
            }
          }}
        />
      </div>
    </div>
  );
}

export default GlobalCalendar;
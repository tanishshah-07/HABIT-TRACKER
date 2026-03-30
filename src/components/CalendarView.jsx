import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function CalendarView({ habits }) {
  // Collect all completed dates
  const completedDates = new Set();

  habits.forEach((habit) => {
    habit.completedDates.forEach((date) => {
      completedDates.add(date);
    });
  });

  return (
    <div className="bg-white text-black p-4 rounded-xl shadow mt-6">
      <h2 className="font-semibold mb-4">Calendar View 📅</h2>

      <Calendar
        tileClassName={({ date }) => {
          const d = date.toISOString().split("T")[0];
          if (completedDates.has(d)) {
            return "bg-green-500 text-white rounded-full";
          }
        }}
      />
    </div>
  );
}

export default CalendarView;

import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";

function Heatmap({ habits }) {
  const allDates = {};

  habits.forEach((habit) => {
    habit.completedDates.forEach((date) => {
      allDates[date] = (allDates[date] || 0) + 1;
    });
  });

  const data = Object.keys(allDates).map((date) => ({
    date,
    count: allDates[date],
  }));

  return (
    <div className="bg-white text-black p-4 rounded-xl shadow mt-6">
      <h2 className="font-semibold mb-2">Activity Heatmap</h2>

      <CalendarHeatmap
        startDate={new Date(new Date().setMonth(new Date().getMonth() - 3))}
        endDate={new Date()}
        values={data}
        classForValue={(value) => {
          if (!value) return "color-empty";
          return `color-scale-${Math.min(value.count, 4)}`;
        }}
      />
    </div>
  );
}

export default Heatmap;
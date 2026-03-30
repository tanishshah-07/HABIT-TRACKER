import { useState, useEffect } from "react";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import GlobalCalendar from "./components/GlobalCalendar";

const emojiPool = [
  "🏋️", "💻", "📖", "🧘", "🏃", "🎯",
  "🧠", "📝", "📚", "🎨", "🎵", "🛠️"
];

function App() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    const checkReminder = setInterval(() => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();

      if (hours === 23 && minutes === 45) {
        const today = new Date().toISOString().split("T")[0];

        const incomplete = habits.filter(
          (h) => !h.completedDates.includes(today)
        );

        if (incomplete.length > 0) {
          new Notification("Reminder 🚨", {
            body: `You have ${incomplete.length} unfinished habits!`,
          });
        }
      }
    }, 60000);

    return () => clearInterval(checkReminder);
  }, [habits]);

  const addHabit = (name, emoji) => {
    if (!name.trim()) return;

    const newHabit = {
      id: Date.now(),
      name,
      emoji,
      completedDates: []
    };

    setHabits([...habits, newHabit]);
  };

  const markDone = (id) => {
    const today = new Date().toISOString().split("T")[0];

    setHabits(
      habits.map((h) =>
        h.id === id && !h.completedDates.includes(today)
          ? { ...h, completedDates: [...h.completedDates, today] }
          : h
      )
    );
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  const getStreak = (dates) => {
    let streak = 0;
    let current = new Date();

    while (true) {
      const day = current.toISOString().split("T")[0];
      if (dates.includes(day)) {
        streak++;
        current.setDate(current.getDate() - 1);
      } else break;
    }

    return streak;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900 text-white p-6">

      <h1 className="text-5xl font-bold text-center tracking-wide mb-6">
        Habit Tracker ✨
      </h1>

      <div className="max-w-5xl mx-auto space-y-6">
        <HabitForm addHabit={addHabit} />

        <HabitList
          habits={habits}
          markDone={markDone}
          deleteHabit={deleteHabit}
          getStreak={getStreak}
        />

        <GlobalCalendar habits={habits} className="mt-10" />
      </div>
    </div>
  );
}
export default App;
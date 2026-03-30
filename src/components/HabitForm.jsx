import { useState } from "react";

const emojiOptions = ["🏋️", "💻", "📖", "🧘", "🏃", "🎯", "🎨", "🎵"];

function HabitForm({ addHabit }) {
  const [habit, setHabit] = useState("");
  const [emoji, setEmoji] = useState("🏋️");

  const handleAdd = () => {
    if (!habit.trim()) return;
    addHabit(habit, emoji); // ✅ IMPORTANT
    setHabit("");
  };

  return (
    <div className="bg-white text-black p-4 rounded-xl shadow-lg mb-6">
      <input
        type="text"
        value={habit}
        onChange={(e) => setHabit(e.target.value)}
        placeholder="Enter a habit..."
        className="w-full border p-2 rounded mb-2"
      />

      {/* Emoji Selector */}
      <div className="flex gap-2 mb-2 flex-wrap">
        {emojiOptions.map((e) => (
          <button
            key={e}
            onClick={() => setEmoji(e)}
            className={`text-xl p-2 rounded ${emoji === e ? "bg-gray-300" : ""
              }`}
          >
            {e}
          </button>
        ))}
      </div>

      <button onClick={handleAdd}>
        Add Habit
      </button>
    </div>
  );
}

export default HabitForm;
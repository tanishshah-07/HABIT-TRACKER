import { motion } from "framer-motion";

function HabitItem({ habit, markDone, deleteHabit, getStreak }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white text-black p-4 rounded-xl shadow w-full"
    >
      {/* NAME */}
      <h2 className="text-lg font-semibold mb-2">
        {habit.emoji} {habit.name}
      </h2>

      {/* BUTTONS */}
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => markDone(habit.id)}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Done
        </button>

        <button
          onClick={() => {
            if (confirm("Delete this habit?")) {
              deleteHabit(habit.id);
            }
          }}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>

      {/* STREAK */}
      <p className="text-sm text-gray-600">
        🔥 Streak: {getStreak(habit.completedDates)} days
      </p>
    </motion.div>
  );
}

export default HabitItem;
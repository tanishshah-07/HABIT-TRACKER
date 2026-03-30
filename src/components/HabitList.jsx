import HabitItem from "./HabitItem";

function HabitList({ habits, markDone, deleteHabit, getStreak }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
      }}
    >
      {habits.map((h) => (
        <HabitItem
          key={h.id}
          habit={h}
          markDone={markDone}
          deleteHabit={deleteHabit}
          getStreak={getStreak}
        />
      ))}
    </div>
  );
}

export default HabitList;
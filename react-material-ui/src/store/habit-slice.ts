import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Habit {
  id: string;
  name: string;
  frequency: "daily" | "weekly";
  completedDates: string[];
  createdAt: string;
}

interface HabitState {
  habits: Habit[];
}

let initialState: HabitState = {
  habits: [],
};

const habitSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    addhabit: (
      state,
      action: PayloadAction<{
        habitName: string;
        frequency: "daily" | "weekly";
      }>,
    ) => {
      const habit: Habit = {
        id: Date.now().toString(),
        name: action.payload.habitName,
        frequency: action.payload.frequency,
        completedDates: [],
        createdAt: new Date().toISOString(),
      };

      state.habits.push(habit);
    },

    toggleHabit: (
      state,
      action: PayloadAction<{ id: string; date: string }>,
    ) => {
      const habit = state.habits.find(
        (habit) => habit.id === action.payload.id,
      );

      if (habit) {
        const index = habit.completedDates.indexOf(action.payload.date);

        if (index > -1) habit.completedDates.splice(index, 1);
        else habit.completedDates.push(action.payload.date);
      }
    },

    removeHabit: (state, action: PayloadAction<{ id: string }>) => {
      const filteredHabits = state.habits.filter(
        (habit) => habit.id !== action.payload.id,
      );

      state.habits = filteredHabits;
    },
  },
});

export const { addhabit, toggleHabit, removeHabit } = habitSlice.actions;
export default habitSlice.reducer;

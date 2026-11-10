import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";
import { addhabit } from "../store/habit-slice";

const AddHabitForm: React.FC = () => {
  let [habitName, setHabitName] = useState<string>("");
  let [frequency, setFrequency] = useState<"daily" | "weekly">("daily");

  let dispatch = useDispatch<AppDispatch>();

  const SubmitHandler = (e: React.SubmitEvent) => {
    e.preventDefault();

    if (habitName.trim()) {
      dispatch(addhabit({ habitName, frequency }));
    }
  };

  return (
    <form onSubmit={SubmitHandler}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField
          label="Habit Name"
          value={habitName}
          onChange={(e) => setHabitName(e.target.value)}
        />

        <FormControl>
          <InputLabel>Frequency</InputLabel>
          <Select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as "daily" | "weekly")}
          >
            <MenuItem value="daily">Daily</MenuItem>
            <MenuItem value="weekly">Weekly</MenuItem>
          </Select>
        </FormControl>
        <Button type="submit" variant="outlined">
          Add Habit
        </Button>
      </Box>
    </form>
  );
};

export default AddHabitForm;

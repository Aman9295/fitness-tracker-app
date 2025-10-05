import React, { useState } from "react";

// Navbar
function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 text-center font-bold text-xl rounded-b-2xl shadow">
      Fitness Tracker 🏋️‍♂️💧
    </nav>
  );
}

// Goal Setter
function GoalSetter({ setGoals }) {
  const [water, setWater] = useState(2000);
  const [exercise, setExercise] = useState(30);

  const saveGoals = () => {
    setGoals({ water, exercise });
  };

  return (
    <div className="p-4 bg-white rounded-2xl shadow mb-4">
      <h2 className="text-xl font-bold mb-2">🎯 Set Your Goals</h2>
      <div className="flex gap-2 mb-2">
        <input
          type="number"
          className="border p-2 rounded w-32"
          placeholder="Water (ml)"
          value={water}
          onChange={(e) => setWater(e.target.value)}
        />
        <input
          type="number"
          className="border p-2 rounded w-32"
          placeholder="Exercise (min)"
          value={exercise}
          onChange={(e) => setExercise(e.target.value)}
        />
        <button onClick={saveGoals} className="bg-green-500 text-white px-3 py-2 rounded">
          Save
        </button>
      </div>
      <p>Goal: {water} ml water, {exercise} min exercise</p>
    </div>
  );
}

// Water Tracker
function WaterTracker({ waterData, setWaterData, goals }) {
  const [amount, setAmount] = useState("");

  const addWater = () => {
    if (!amount) return;
    setWaterData([...waterData, { amount: parseInt(amount), date: new Date().toLocaleDateString() }]);
    setAmount("");
  };

  const totalWater = waterData.reduce((sum, w) => sum + w.amount, 0);

  return (
    <div className="p-4 bg-white rounded-2xl shadow mb-4">
      <h2 className="text-xl font-bold mb-2">💧 Water Intake</h2>
      <div className="flex gap-2">
        <input
          type="number"
          className="border p-2 rounded w-32"
          placeholder="ml"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={addWater} className="bg-blue-500 text-white px-3 py-2 rounded">
          Add
        </button>
      </div>
      <p className="mt-2">Total: {totalWater} ml / Goal: {goals.water} ml</p>
    </div>
  );
}

// Exercise Tracker
function ExerciseTracker({ exerciseData, setExerciseData, goals }) {
  const [mins, setMins] = useState("");

  const addExercise = () => {
    if (!mins) return;
    setExerciseData([...exerciseData, { mins: parseInt(mins), date: new Date().toLocaleDateString() }]);
    setMins("");
  };

  const totalExercise = exerciseData.reduce((sum, e) => sum + e.mins, 0);

  return (
    <div className="p-4 bg-white rounded-2xl shadow mb-4">
      <h2 className="text-xl font-bold mb-2">🏃 Exercise</h2>
      <div className="flex gap-2">
        <input
          type="number"
          className="border p-2 rounded w-32"
          placeholder="minutes"
          value={mins}
          onChange={(e) => setMins(e.target.value)}
        />
        <button onClick={addExercise} className="bg-purple-500 text-white px-3 py-2 rounded">
          Add
        </button>
      </div>
      <p className="mt-2">Total: {totalExercise} min / Goal: {goals.exercise} min</p>
    </div>
  );
}

// BMI Calculator
function BMICalculator({ setBmi }) {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) return;
    const h = height / 100;
    const bmiValue = (weight / (h * h)).toFixed(2);
    setBmi(bmiValue);
  };

  return (
    <div className="p-4 bg-white rounded-2xl shadow mb-4">
      <h2 className="text-xl font-bold mb-2">⚖️ BMI Calculator</h2>
      <div className="flex gap-2">
        <input
          type="number"
          className="border p-2 rounded w-32"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <input
          type="number"
          className="border p-2 rounded w-32"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
        <button onClick={calculateBMI} className="bg-red-500 text-white px-3 py-2 rounded">
          Calculate
        </button>
      </div>
    </div>
  );
}

// Diet Suggestions
function DietSuggestions({ bmi }) {
  let suggestion = "";
  if (bmi < 18.5) suggestion = "You are underweight 🥛 Eat more protein & carbs.";
  else if (bmi >= 18.5 && bmi < 25) suggestion = "Normal BMI ✅ Keep balanced diet.";
  else if (bmi >= 25 && bmi < 30) suggestion = "Overweight ⚠️ Reduce sugar & junk food.";
  else suggestion = "Obese 🚨 Consult a nutritionist.";

  return (
    <div className="p-4 bg-white rounded-2xl shadow mb-4">
      <h2 className="text-xl font-bold mb-2">🥗 Diet Suggestions</h2>
      <p>Your BMI: {bmi}</p>
      <p>{suggestion}</p>
    </div>
  );
}

// Notifications
function Notifications() {
  return (
    <div className="p-4 bg-white rounded-2xl shadow mb-4 text-center">
      🔔 Don’t forget to log your water & exercise regularly!
    </div>
  );
}

// Main App
function App() {
  const [waterData, setWaterData] = useState([]);
  const [exerciseData, setExerciseData] = useState([]);
  const [goals, setGoals] = useState({ water: 2000, exercise: 30 });
  const [bmi, setBmi] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Navbar />
      <div className="max-w-5xl mx-auto p-4">
        <GoalSetter setGoals={setGoals} />
        <WaterTracker waterData={waterData} setWaterData={setWaterData} goals={goals} />
        <ExerciseTracker exerciseData={exerciseData} setExerciseData={setExerciseData} goals={goals} />
        <BMICalculator setBmi={setBmi} />
        {bmi && <DietSuggestions bmi={bmi} />}
        <Notifications />
      </div>
    </div>
  );
}

export default App;

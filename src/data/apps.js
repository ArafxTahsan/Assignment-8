const descriptions = [
  "This focus app takes the proven Pomodoro technique and makes it practical for modern lifestyles. It builds a complete environment for deep work, minimizes distractions, and helps users review detailed statistics about their focus habits over time.",
  "The app combines simple planning with daily reminders, rich progress tracking, and gentle notifications. Users can create task lists, schedule sessions, and understand which routines are helping them stay productive.",
  "Designed for learners and professionals, this tool keeps study sessions organized with timers, streaks, playlists, and calm visual feedback. It helps users turn scattered effort into clear, repeatable progress.",
];

const images = [
  "/assets/demo-app (1).webp",
  "/assets/demo-app (2).webp",
  "/assets/demo-app (3).webp",
  "/assets/demo-app (4).webp",
  "/assets/demo-app (5).webp",
  "/assets/demo-app (6).webp",
];

const apps = [
  ["Forest: Focus For Productivity", "greenmind.io", 9.6, 118000, 4.8, 12500000],
  ["SmPlan:ToDo List With Reminder", "productive.io", 291, 54000, 4.9, 8000000],
  ["FLIP - Focus Timer For Study", "studyflow labs", 186, 83000, 4.7, 9400000],
  ["Pomocat - Cute Pomodoro Timer", "meow works", 142, 39000, 4.6, 7200000],
  ["Time Planner: Schedule & Tasks", "planwell studio", 258, 76000, 4.8, 9100000],
  ["Morning Habits - Daily Routine", "rise labs", 174, 42000, 4.5, 6800000],
  ["Focus Plant: Pomodoro Forest", "habit garden", 221, 63000, 4.7, 8700000],
  ["Alarmy - Alarm Clock & Sleep", "delight room", 315, 99000, 4.6, 11600000],
  ["Notion Calendar Companion", "workflow box", 203, 47000, 4.4, 5100000],
  ["TickTask: Smart Task Manager", "ticktask inc", 155, 58000, 4.7, 7900000],
  ["Breathe Space: Calm Timer", "mindful apps", 120, 33000, 4.5, 4300000],
  ["HabitLoop Daily Tracker", "loop labs", 166, 69000, 4.8, 8500000],
  ["StudySprint Flash Planner", "learnkit", 188, 24000, 4.3, 3100000],
  ["Clean Desk Notes", "minimal tools", 96, 21000, 4.4, 2800000],
  ["Deep Work Sounds", "soundfocus", 132, 37000, 4.6, 4600000],
  ["GoalStack Milestone Planner", "goalstack", 245, 52000, 4.7, 6200000],
].map(([title, companyName, size, reviews, ratingAvg, downloads], index) => ({
  id: index + 1,
  image: images[index % images.length],
  title,
  companyName,
  size,
  reviews,
  ratingAvg,
  downloads,
  description: `${descriptions[index % descriptions.length]}\n\nA unique feature is the integration of task lists with timers. You can assign each task to a focused session, review analytics, and adjust your workflow with less guesswork.\n\nFor people who struggle with procrastination, the app provides motivational streaks and achievements. It adapts to routine, task management, and concentration needs throughout the day.`,
  ratings: [
    { name: "1 star", count: 900 + index * 90 },
    { name: "2 star", count: 1800 + index * 120 },
    { name: "3 star", count: 3200 + index * 150 },
    { name: "4 star", count: 6500 + index * 230 },
    { name: "5 star", count: 10800 + index * 360 },
  ],
}));

export default apps;

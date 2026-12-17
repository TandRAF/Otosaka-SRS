export type StreakDay = {
  day: string; // "YYYY-MM-DD"
  completed: boolean;
  isToday: boolean;
};

export type Streak = {
  currentStreak: number;
  completedToday: boolean;
  week: StreakDay[];
};
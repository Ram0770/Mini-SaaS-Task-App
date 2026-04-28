const Task = require("../models/Task");
const { addDaysUtc, startOfDayUtc } = require("../utils/date");

const calculateDailyFocusScore = async (userId) => {
  const todayStart = startOfDayUtc();
  const tomorrowStart = addDaysUtc(todayStart, 1);

  const result = await Task.aggregate([
    {
      $match: {
        userId,
        status: "completed",
        completedAt: {
          $gte: todayStart,
          $lt: tomorrowStart,
        },
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: "$focusScore" },
      },
    },
  ]);

  return result[0]?.total || 0;
};

const calculateCompletionStreak = async (userId) => {
  const completedTasks = await Task.aggregate([
    {
      $match: {
        userId,
        status: "completed",
        completedAt: { $ne: null },
      },
    },
    {
      $project: {
        completionDay: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$completedAt",
          },
        },
      },
    },
    {
      $group: {
        _id: "$completionDay",
      },
    },
    {
      $sort: {
        _id: -1,
      },
    },
  ]);

  if (!completedTasks.length) {
    return 0;
  }

  const completionDays = new Set(completedTasks.map((item) => item._id));
  let streak = 0;
  let cursor = startOfDayUtc();

  while (completionDays.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor = addDaysUtc(cursor, -1);
  }

  return streak;
};

const getDashboardStats = async (userId) => {
  const [dailyFocusScore, completionStreak, totalTasks, completedTasks] = await Promise.all([
    calculateDailyFocusScore(userId),
    calculateCompletionStreak(userId),
    Task.countDocuments({ userId }),
    Task.countDocuments({ userId, status: "completed" }),
  ]);

  return {
    dailyFocusScore,
    completionStreak,
    totalTasks,
    completedTasks,
  };
};

module.exports = {
  getDashboardStats,
};

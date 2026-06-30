export const XP_MESSAGES = {
  register: {
    title: "Welcome to ToonLand!",
    icon: "🎉",
  },
  daily_login: {
    title: "Daily Reward",
    icon: "🎁",
  },
  add_avatar: {
    title: "Avatar Created",
    icon: "🎨",
  },
  complete_quiz: {
    title: "Quiz Completed",
    icon: "🏆",
  },
  add_favourite_character: {
    title: "Favorite Characters Selected",
    icon: "⭐",
  },
} as const;

export type XPAction = keyof typeof XP_MESSAGES;

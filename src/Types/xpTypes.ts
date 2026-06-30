export interface XpData {
  earnedXp: number;
  totalXp: number;
  level: number;
  levelUp: boolean;
  action: string;
  characterName?: string;
}

export interface UserXpHistory {
  action: string;
  points: number;
  character?: string | null;
  createdAt: string;
}

export interface User {
  _id: string;
  userName: string;
  email: string;
  avatar: string;
  favouriteCharacters: string[];
  level: number;
  xp: number;
  role: string;
  isBlocked: boolean;
}

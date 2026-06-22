import apiClient from "../../../services/axiosInstance";

// get user
export const getUserApi = () => {
  return apiClient.get("/user/me");
};

// add avatar
export const addAvatarApi = (avatarUrl: string) => {
  return apiClient.patch("/user/avatar", { avatar: avatarUrl });
};

//add favourite character
export const addFavouriteCharactersApi = (characterId: string[]) => {
  return apiClient.patch("/user/favourite-characters", { characterId });
};

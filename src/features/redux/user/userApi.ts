import apiClient from "../../../services/axiosInstance";

// get user
export const getUserApi = () => {
  return apiClient.get("/user/me");
};

// edit user name
export const editUserNameApi = (newUserName: string) => {
  return apiClient.patch("/user/userName", { newUserName });
};

// add avatar
export const addAvatarApi = (avatarUrl: string) => {
  return apiClient.patch("/user/avatar", { avatar: avatarUrl });
};

//add favourite character
export const addFavouriteCharactersApi = (characterId: string[]) => {
  return apiClient.patch("/user/favourite-characters", { characterId });
};

//get all users
export const getAllUsersApi = () => {
  return apiClient.get("/admin/users");
};

//block-unblock user
export const block_unblockUserApi = (userId: string) => {
  return apiClient.patch(`/admin/user/block-unblock/${userId}`);
};

//single user
export const fetchSingleUserApi = (userId: string) => {
  return apiClient.get(`/admin/user/${userId}`);
};

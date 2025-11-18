import { serverURL } from "./serverURL";
import { commonAPI } from "./CommonAPI";

// Login
export const loginUser = (username, password) =>
  commonAPI('GET',`${serverURL}/users?username=${username}&password=${password}`);

// Register
export const registerUser = (reqBody) =>
  commonAPI('POST',`${serverURL}/users`, reqBody);

// Recommandation
export const getRecommendations =() =>
  commonAPI('GET',`${serverURL}/recommendations`);

// add from Recommendation
export const addtoWatchlist = (data) =>
  commonAPI('POST',`${serverURL}/watchlist`,data);

// getWatchlistByUser
export const getWatchlistByUser =(userId) =>
  commonAPI('GET',`${serverURL}/watchlist?userId=${userId}`)

// update watchlist planned to completed
export const updateWatchlist = (id, updatedData) =>
  commonAPI('PATCH', `${serverURL}/watchlist/${id}`, updatedData);



// Delete from watchlist
export const deleteFromWatchlist = (id) =>
  commonAPI('DELETE', `${serverURL}/watchlist/${id}`);

// duplicate registration
export const getAllUsers = () => {
  return commonAPI('GET', `${serverURL}/users`);
};

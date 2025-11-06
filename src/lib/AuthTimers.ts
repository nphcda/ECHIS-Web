import { jwtDecode } from "jwt-decode";
import useStore from "@/lib/store";
import { refreshAuthToken } from "@/services/national/auth.service";

export interface JwtPayload {
  exp: number;
  iat?: number;
  email?: string;
  userId?: string;
  role?: string;
  [key: string]: any;
}

let refreshTimeout: NodeJS.Timeout;
let logoutTimeout: NodeJS.Timeout;

export const setupAuthTimers = (accessToken: string, refreshToken: string) => {
  clearTimeout(refreshTimeout);
  clearTimeout(logoutTimeout);

  let decodedAccess: JwtPayload | null = null;
  let decodedRefresh: JwtPayload | null = null;

  try {
    decodedAccess = jwtDecode<JwtPayload>(accessToken);
    decodedRefresh = jwtDecode<JwtPayload>(refreshToken);
  } catch (error) {
    console.error("Error decoding tokens", error);
    return;
  }

  const now = Date.now();

  const accessExp = decodedAccess?.exp ? decodedAccess.exp * 1000 : 0;
  const refreshExp = decodedRefresh?.exp ? decodedRefresh.exp * 1000 : 0;

  console.log("Access token expires in:", accessExp - now);
  console.log("Refresh token expires in:", refreshExp - now);

  if (!decodedAccess || !decodedRefresh) {
    console.error("Invalid token data, aborting setup");
    return;
  }

  const timeUntilAccessExpires = accessExp - now;
  const timeUntilRefreshExpires = refreshExp - now;
  const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000;

  const refreshBuffer = 30_000;
  refreshTimeout = setTimeout(async () => {
    try {
      console.log("Refreshing tokens...");
      const {
        refreshToken: newRefresh,
        accessToken: newAccess,
        user,
      } = await refreshAuthToken();
      console.log("New tokens received");

      // Update the state with new tokens
      useStore.getState().login(user, newAccess, newRefresh);

      // Only set timers again after refreshing tokens
      setupAuthTimers(newAccess, newRefresh);
    } catch (err) {
      console.error("Refresh failed", err);
      useStore.getState().logout(); // Logout if refresh fails
    }
  }, timeUntilAccessExpires - refreshBuffer);

  logoutTimeout = setTimeout(() => {
    console.log("Refreshing token expired, logging out...");
    useStore.getState().logout();
  }, TEN_DAYS_MS);
};

import * as jwt from "jwt-decode";

export const isTokenExpired = (token: string | undefined | null) => {
  if (!token) return true;

  try {
    const decodedToken = jwt.jwtDecode(token) as { exp: number };
    const currentTime = Math.floor(Date.now() / 1000); // Use Math.floor for consistency

    // Add a small buffer (30 seconds) to prevent edge cases
    const bufferTime = 30;
    return decodedToken.exp < currentTime + bufferTime;
  } catch (error) {
    console.error("Error decoding token:", error);
    return true;
  }
};

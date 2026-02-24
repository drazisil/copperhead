import {hashSync, compareSync} from "bcrypt";

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
}

const users = new Map<string, string>();
users.set("testuser", hashSync("password123", 10)); // Store hashed password for testing

export function login(request: LoginRequest): LoginResponse {
  const storedPassword = users.get(request.username);
  if (storedPassword && compareSync(request.password, storedPassword)) {
    return {
      success: true,
      message: "Login successful",
    };
  } else {
    return {
      success: false,
      message: "Invalid credentials",
    };
  }
}

import { expect, suite, test } from "vitest";
import {hashSync} from 'bcrypt'
import { login, type LoginRequest, type LoginResponse } from "../src/login.js";

suite("Login", () => {
  test("when valid credentials are provided", () => {
    const username = "testuser";
    const password = "password123";

    const input: LoginRequest = { username, password };

    // Simulate login logic here
    const output: LoginResponse = login(input);

    // Assert that the login was successful
    expect(output.success, 'Login should be successful').toBe(true);
  });

  test("should return a message on login", () => {
    const username = "testuser";
    const password = "password123";

    const input: LoginRequest = { username, password };

    // Simulate login logic here
    const output: LoginResponse = login(input);

    // Assert that the message is correct
    expect(output.message).toBe("Login successful");
  });

  test('should fail login with incorrect credentials', () => {
    const username = "wronguser";
    const password = hashSync("wrongpassword", 10); // Hash the incorrect password for testing

    const input: LoginRequest = { username, password };

    // Simulate login logic here (you would need to modify the login function to handle this case)
    const output: LoginResponse = login(input);

    // Assert that the login failed (this will currently fail since the login function always returns success)
    expect(output.success).toBe(false);
  });
});

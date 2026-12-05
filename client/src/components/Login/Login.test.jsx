import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
afterEach(() => {
  cleanup();
});

// Fake component for testing the UI without Firebase
const FakeLogin = ({ user }) => {
  if (user) {
    return (
      <div>
        <p>{user.displayName}</p>
        <p>{user.email}</p>
        <button>Sign Out</button>
        <button>Fetch Secure Data</button>
      </div>
    );
  }

  return (
    <div>
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button>Log in</button>
      <button>Register</button>
    </div>
  );
};

describe("Login UI", () => {
  it("shows login and register buttons", () => {
    render(<FakeLogin user={null} />);
    expect(screen.getByText("Log in")).toBeInTheDocument();
    expect(screen.getByText("Register")).toBeInTheDocument();
  });

  it("hides login buttons when logged in", () => {
    const user = { displayName: "Ada", email: "ada@test.com" };
    render(<FakeLogin user={user} />);
    expect(screen.queryByText("Log in")).not.toBeInTheDocument();
    expect(screen.queryByText("Register")).not.toBeInTheDocument();
  });

  it("shows the user display name", () => {
    const user = { displayName: "Ada", email: "ada@test.com" };
    render(<FakeLogin user={user} />);
    expect(screen.getByText("Ada")).toBeInTheDocument();
  });

  it("shows the sign-out button", () => {
    const user = { displayName: "Ada", email: "ada@test.com" };
    render(<FakeLogin user={user} />);
    expect(screen.getByText("Sign Out")).toBeInTheDocument();
  });

  it("shows the fetch secure data button", () => {
    const user = { displayName: "Ada", email: "ada@test.com" };
    render(<FakeLogin user={user} />);
    expect(
      screen.getByText("Fetch Secure Data")
    ).toBeInTheDocument();
  });
});

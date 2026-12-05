
import {
  GithubAuthProvider,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  getAuth,
  signInWithPopup,
  signOut,
} from "firebase/auth";

import app from "../../firebase/firebase.init";
import { useState } from "react";

const Login = () => {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const auth = getAuth(app);
  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedInUser = result.user;

      const token = await loggedInUser.getIdToken(true);
      localStorage.setItem("token", token);
      setUser(loggedInUser);
      setError("");
    } catch (error) {
      console.error("Error during sign-in:", error.message);
    }
  };

  const handleGithubSignIn = () => {
    signInWithPopup(auth, githubProvider)
      .then((result) => {
        const loggedInUser = result.user;
        setUser(loggedInUser);
      })
      .catch((error) => {
        console.log("Error:", error.message);
      });
  };

  // Task B: Register a new user
  const handleRegister = async () => {
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const loggedInUser = result.user;
      const token = await loggedInUser.getIdToken();

      localStorage.setItem("token", token);
      setUser(loggedInUser);
    } catch (err) {
      console.log("Firebase login error:", err.code);
      if (err.code === "auth/email-already-in-use") {
        setError("This email is already registered.");
      } else if (err.code === "auth/weak-password") {
        setError("Password is too weak.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError("Registration failed. Please try again.");
      }
    }
  };

  // Task B: Log in with email and password
  const doLogin = async (email, password) => {
    setError("");

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const loggedInUser = result.user;
      const token = await loggedInUser.getIdToken();

      localStorage.setItem("token", token);
      setUser(loggedInUser);
    } catch (err) {
      if (
        err.code === "auth/invalid-credential" ||
        err.code === "auth/wrong-password" ||
        err.code === "auth/user-not-found"
      ) {
        setError("Incorrect email or password.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError("Login failed. Please try again.");
      }
    }
  };

  const handleEmailPasswordLogin = async (event) => {
    event.preventDefault();

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    await doLogin(email, password);
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("token");
      setUser(null);
      setError("");
    } catch (error) {
      console.log("Error:", error.message);
    }
  };

  const fetchSecureData = async () => {
    try {
      const currentUser = auth.currentUser;

      if (!currentUser) {
        console.log("No user is signed in.");
        return;
      }

      const token = await currentUser.getIdToken(true);
      localStorage.setItem("token", token);

      const response = await fetch(
        "http://localhost:5001/secure-data",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log("Secure data:", data);
      } else {
        console.log(
          "Failed to fetch secure data:",
          response.status
        );
      }
    } catch (error) {
      console.log(
        "Error fetching secure data:",
        error.message
      );
    }
  };

  return (
    <div>
      {user ? (
        <>
          <button onClick={handleSignOut}>
            Sign Out
          </button>

          <button onClick={fetchSecureData}>
            Fetch Secure Data
          </button>

          <div>
            <h3>User: {user.displayName || user.email}</h3>
            <p>Email: {user.email}</p>
          </div>
        </>
      ) : (
        <div>
          <button onClick={handleGoogleSignIn}>
            Google Login
          </button>

          <button onClick={handleGithubSignIn}>
            Github Login
          </button>

          <form onSubmit={handleEmailPasswordLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
            />

            <button type="submit">
              Log in
            </button>

            <button
              type="button"
              onClick={handleRegister}
            >
              Register
            </button>
          </form>

          {error && (
            <p role="alert" style={{ color: "red" }}>
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Login;

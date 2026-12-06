
import { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/profile",
          {
            withCredentials: true,
          }
        );

        setUser(response.data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Loading skeleton
  if (loading) {
    return (
      <div role="status" aria-label="Loading profile">
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            backgroundColor: "#ddd",
            marginBottom: 12,
          }}
        />
        <div
          style={{
            width: 160,
            height: 20,
            backgroundColor: "#ddd",
          }}
        />
      </div>
    );
  }

  if (!user) {
    return <p>Not logged in.</p>;
  }

  return (
    <div>
      <h2>Hello {user.given_name || user.name}</h2>

      {user.picture && (
        <img
          src={user.picture}
          alt={user.name}
          style={{
            width: 80,
            borderRadius: "50%",
          }}
        />
      )}

      <p>{user.email}</p>

      <a href="http://localhost:3000/logout">
        Log out
      </a>
    </div>
  );
};

export default Profile;

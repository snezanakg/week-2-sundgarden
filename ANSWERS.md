# Week 14 – Lesson 2: Auth0

## Easy – Exercise 1

### Question 1: Which fields did you find in the /profile response? Which ones did you not expect?

I found given_name, family_name, nickname, name, picture, email, email_verified, updated_at, sid and sub.

I expected the name, email and picture, but I did not expect sid, sub and email_verified. These fields contain information about the user's session, identity and email verification.

### Question 2: What was different about Auth0 compared to Firebase? Did you find it easier or harder?

With Firebase, the frontend handled login and sent a token to the backend. With Auth0, Express handles authentication and uses a session cookie.

I found Auth0 a little harder because I needed to configure callback URLs and environment variables. Once everything was configured, login was easy.

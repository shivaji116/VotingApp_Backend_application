🗳️ Voting Application – Backend

This is a secure backend voting application built using Node.js, Express, MongoDB, and JWT authentication.
The system allows users to register, authenticate, vote for candidates, and view live voting results while enforcing strict voting rules and role-based access control.

🚀 Key Features

User sign up & login using Aadhaar card number and password

JWT-based authentication for protected routes

Role-based access:

Admin: can add, update, and delete candidates

Voter: can vote only once

Only one admin allowed in the system

Users can vote only once

Admin cannot vote

Live vote count for all candidates

Vote results are sorted by vote count

Secure password hashing using bcrypt

Users can update their password

🧱 Tech Stack

Node.js

Express.js

MongoDB & Mongoose

JWT (JSON Web Tokens)

bcrypt

dotenv

Postman (for API testing)

📁 Data Models
User

Name

Age

Address

Aadhaar Card Number (unique)

Password (hashed)

Role (admin / voter)

Voting status

Candidate

Name

Party

Age

Votes

Vote count

🔗 API Routes
User Authentication

POST /user/signup – Register a new user

POST /user/login – Login using Aadhaar number & password

User Profile

GET /user/profile – Get logged-in user profile

PUT /user/profile/password – Change password

Candidate Management (Admin only)

POST /candidate – Add a new candidate

PUT /candidate/:candidateId – Update candidate details

DELETE /candidate/:candidateId – Delete a candidate

Voting

POST /candidate/vote/:candidateId – Vote for a candidate

Results

GET /candidate – Get list of candidates

GET /candidate/vote/count – Get live vote counts (sorted)

🔐 Security & Rules Enforced

Passwords are hashed before storage

JWT token required for protected routes

One user → one vote only

Admin users cannot vote

Only one admin allowed in the system

Unauthorized access is blocked

🎯 Purpose

This project demonstrates real-world backend concepts such as authentication, authorization, database modeling, API design, and secure voting logic.
It is suitable for academic projects, backend practice, and portfolio showcase.
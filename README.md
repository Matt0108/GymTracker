# Gym Tracker

## Project Description

Gym Tracker is an application that allows users to keep track of their gym workouts and exercises. Users can create an account, log in, and record information about the exercises they perform.

## Purpose

The purpose of Gym Tracker is to give people who go to the gym a simple way to save and manage their exercise information in one place.

## Intended Users

The intended users are people who go to the gym and want a simple way to keep track of their workouts.

## Main Features

- User registration and login
- Add exercise entries with exercise name, weight, sets, and repetitions
- Update and delete users through the backend
- Read, update, and delete exercise entries through the backend

## Main Entities

The two main entities in the application are:

- `USER`
- `EXERCISE_ENTRY`

### USER Attributes

- `UserID` - Primary Key
- `FirstName`
- `LastName`
- `Email`
- `Password`

### EXERCISE_ENTRY Attributes

- `ExerciseEntryID` - Primary Key
- `UserID` - Foreign Key
- `ExerciseName`
- `Weight`
- `Sets`
- `Repetitions`

## Business Rules

**Relationship:** `USER` records `EXERCISE_ENTRY`

1. A USER may record zero, one, or many EXERCISE ENTRIES.
2. Each EXERCISE ENTRY must be recorded by exactly one USER.

![Gym Tracker Business Rules](public/images/gymtracker-business-rules.png)

## Entity Relationship Diagram

The ERD shows the entities in the Gym Tracker database, their attributes, and how they are related.

![Gym Tracker ERD](public/images/gymtracker-erd.png)

## Relations

The relations diagram shows how the entities from the ERD will be represented as database tables. It also shows the primary keys and the foreign key used to connect an exercise entry to a user.

**USER**(`UserID`, FirstName, LastName, Email, Password)

**EXERCISE_ENTRY**(`ExerciseEntryID`, UserID, ExerciseName, Weight, Sets, Repetitions)

- `UserID` is the primary key of USER.
- `ExerciseEntryID` is the primary key of EXERCISE_ENTRY.
- `UserID` in EXERCISE_ENTRY is a foreign key that references USER.

![Gym Tracker Relations](public/images/gymtracker-relations.png)

## Normalization

The relations are in **1NF, 2NF, and 3NF**.

## Database Implementation

The database was implemented using **MySQL**.

The two tables implemented are:

- `users`
- `exercise_entries`

The `exercise_entries` table is related to the `users` table through `user_id`. Each exercise entry belongs to one user, and one user can have many exercise entries.

[View schema.sql](schema.sql)

### Table Creation

![Successful Table Creation](database/screenshots/tablecreation.png)

### Created Tables

![Created Tables](database/screenshots/createdtables.png)

## Project Setup and Execution

1. Install Node.js, Git, and MySQL Server.

2. Clone the repository:
   ```bash
   git clone https://github.com/Matt0108/GymTracker.git
   cd GymTracker
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

4. Start MySQL and create the database:
   ```sql
   CREATE DATABASE IF NOT EXISTS gymtracker_db;
   ```

5. Create a .env file in the project folder:
   ```env
   MYSQL_HOST=127.0.0.1
   MYSQL_USERNAME=root
   MYSQL_PSWD=your_mysql_password
   MYSQL_DB=gymtracker_db
   PORT=3001
   SESSION_SECRET=your_random_secret
   ```

   Enter your MySQL password and choose a long, random session
   secret. The database tables are created automatically when
   the server starts.

6. Start the server:
   ```bash
   npm run dev
   ```

7. Open http://127.0.0.1:3001/register.html in your browser.
   Register or log in to start adding exercises.
   
   Stop the server with Ctrl+C.

## Future Work and Enhancements

I would like to in the future have a profile page where users can update or delete their accounts, and have an efficient way to see workout progress over a longer period of time. If I deployed this app for real, I would use a persistent session store, HTTPS, and a separate MySQL account for the application.

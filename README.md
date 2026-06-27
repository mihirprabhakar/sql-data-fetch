
# User Management System

A simple **Node.js**, **Express.js**, **MySQL**, and **EJS** based User Management System that allows viewing and updating user information.

## Features

* Display total number of users.
* View all users.
* Edit a user's username.
* Password verification before updating username.
* RESTful routes using Method Override.
* MySQL database integration.

---

## Tech Stack

* Node.js
* Express.js
* MySQL
* EJS
* Faker.js (for generating dummy users)
* Method Override

---

## Project Structure

```
project/
│
├── views/
│   ├── users.ejs
│   ├── show.ejs
│   └── edit.ejs
│
├── node_modules/
├── app.js
├── package.json
└── README.md
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/mihirprabhakar/sql-data-fetch.git
cd <project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install required packages

```bash
npm install express mysql2 ejs method-override @faker-js/faker
```

---

## Database Setup

Create a MySQL database named:

```sql
CREATE DATABASE delta_app;
```

Create the user table:

```sql
CREATE TABLE user (
    id VARCHAR(255) PRIMARY KEY,
    username VARCHAR(255),
    email VARCHAR(255),
    password VARCHAR(255)
);
```

Update the MySQL credentials in `app.js`:

```javascript
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "123456",
    database: "delta_app"
});
```

---

## Running the Application

Start the server:

```bash
node app.js
```

or if using nodemon:

```bash
nodemon app.js
```

The server will run on:

```
http://localhost:8080
```

---

## Routes

### Home Page

Displays the total number of users.

```
GET /
```

---

### View All Users

Displays all users in the database.

```
GET /users
```

---

### Edit User

Displays the edit form.

```
GET /users/:id/edit
```

---

### Update Username

Updates the username after password verification.

```
PATCH /users/:id
```

---

## Password Verification

Before updating the username, the application checks whether the entered password matches the stored password.

If the password is incorrect:

```
Wrong password
```

is displayed.

---

## Generating Dummy Users

The project includes commented-out code using Faker.js to generate 100 random users.

Example:

```javascript
let getRandomUser = () => {
    return [
        faker.datatype.uuid(),
        faker.internet.userName(),
        faker.internet.email(),
        faker.internet.password()
    ];
};
```

Uncomment the relevant section in `app.js` to populate the database.

---

## Dependencies

```json
{
  "@faker-js/faker": "^latest",
  "express": "^latest",
  "mysql2": "^latest",
  "ejs": "^latest",
  "method-override": "^latest"
}
```

---

## Future Improvements

* User registration
* User deletion
* Password hashing using bcrypt
* Authentication and login
* Input validation
* SQL injection protection using prepared statements
* Flash messages
* Better UI with Bootstrap or Tailwind CSS

---

## Security Note

The current project builds SQL queries using string interpolation:

```javascript
SELECT * FROM user WHERE id = '${id}'
```

This approach is vulnerable to SQL Injection attacks.

A safer approach is to use parameterized queries:

```javascript
connection.query(
    "SELECT * FROM user WHERE id = ?",
    [id],
    (err, results) => {
        // ...
    }
);
```

Using prepared statements is strongly recommended for production applications.

---

## License

This project is intended for learning and educational purposes.

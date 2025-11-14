## Customer Portal Project

### Project Overview

The Customer Portal is a web application that allows users to register, login, and manage customer information. It uses Node.js, Express, MySQL, and Handlebars (hbs) with session-based authentication. Users can add new customers, view a list of customers, and search for specific customers.

#### Features

1.User signup and login with hashed passwords (bcrypt).

2.Session-based authentication using express-session.

3.Customer management: add, list, and search customers.

4.Input validation for all required fields.

5.Friendly error messages for invalid inputs or failed actions.

6.Secure backend with proper error handling.


#### Tech Stack 

Backend: Node.js, Express.js

Database: MySQL Cloud

Templating Engine: Handlebars (hbs)

Authentication: express-session

Password Security: bcrypt

Additional Libraries: dotenv, cookie-parser, mysql2


#### Database Schema

**Users Table**

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

Customers Table (customers1)

CREATE TABLE customers1 (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  contact1 VARCHAR(20) NOT NULL,
  contact2 VARCHAR(20) NOT NULL,
  address VARCHAR(255) NOT NULL,
  country VARCHAR(100) NOT NULL
);

### Installation & Setup

1. Clone the repository


```bash

git clone https://github.com/shijuvtm/Customers-Portal.git
cd customer-portal

```

2. Install dependencies

```bash

npm install
```

3. Set up environment variables Create a .env file in the root directory:


```bash
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=yourdbname
SESSION_SECRET=yourRandomSecretKey
PORT=3000
```

**Generate a secure session secret using:**

```bash

node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

4. Start the server


```bash
npm start
```

5. Access the application Open your browser and go to: http://localhost:3000


### Usage

1. Signup: Navigate to /signup to create a new account. All fields are required.

2. Login: Navigate to / (root) to login.

3. Portal: After login, users can view the customer list, add new customers, and search customers.

4. Add Customer: Fill out all required fields in the registration form.

5. Search Customers: Use the search bar to find customers by company name or email.

6. Logout: Click logout to destroy the session and return to login.


### Security Features

1. Passwords are hashed using bcrypt before storing in the database.

2. Sessions are stored server-side using express-session with a secure secret key.

3. Input validation ensures all required fields are filled.

4. Error handling prevents server crashes and returns friendly messages.


**Dependencies**

{
  "bcrypt": "^5.1.0",
  "cookie-parser": "^1.4.6",
  "dotenv": "^16.3.1",
  "express": "^4.18.2",
  "express-session": "^1.17.3",
  "hbs": "^4.2.0",
  "mysql2": "^3.3.1"
}

### Future Improvements

1. Store sessions in MySQL or Redis for production.

2. Add role-based access control (admin, user).

3. Add email verification during signup.

4. Add password reset functionality.

5. Improve frontend UI with React or Vue.

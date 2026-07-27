# Spring JWT Learn

A simple Spring Boot project demonstrating JWT (JSON Web Token) authentication using Spring Security.

## Features

- User Registration
- User Login
- Password Encryption using BCrypt
- JWT Token Generation
- JWT Authentication
- Protected APIs
- Spring Security Integration
- MySQL Database

## Tech Stack

- Java 21
- Spring Boot 4
- Spring Security
- Spring Data JPA
- MySQL
- JWT (JJWT)
- Lombok
- Maven

## Project Structure

```
src
 ├── controller
 ├── dto
 ├── entity
 ├── repository
 ├── security
 ├── service
 └── DemoApplication.java
```

## API Endpoints

### Register User

**POST**

```
/api/auth/register
```

Request Body

```json
{
  "username": "sanjay",
  "email": "sanjay@example.com",
  "password": "Password@123"
}
```

---

### Login

**POST**

```
/api/auth/login
```

Request Body

```json
{
  "username": "sanjay",
  "password": "Password@123"
}
```

Response

```json
{
  "success": true,
  "message": "Login successful!",
  "username": "sanjay",
  "token": "JWT_TOKEN"
}
```

---

### Get Authenticated User

**GET**

```
/api/auth/user
```

Header

```
Authorization: Bearer <JWT_TOKEN>
```

## Authentication Flow

1. Register a new user.
2. Password is encrypted using BCrypt.
3. Login with username and password.
4. JWT token is generated after successful authentication.
5. Include the token in the Authorization header.
6. Access protected APIs.

## How to Run

1. Clone the repository

```bash
git clone https://github.com/sanjay-arr/springJWTLearn.git
```

2. Configure MySQL in `application.properties`.

3. Run the project

```bash
mvn spring-boot:run
```

or

Run `DemoApplication.java` from your IDE.

## Future Improvements

- Refresh Token
- Role-Based Authorization
- Email Verification
- Password Reset
- Exception Handling
- Swagger API Documentation

## Author

**Sanjay**

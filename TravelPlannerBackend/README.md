# Collaborative Travel Planning Platform Backend

A complete, production-ready backend for the Collaborative Travel Planning Platform built with Java 21, Spring Boot, Spring JDBC, MySQL, and Spring Security (JWT).

## Prerequisites
- Java 21
- Gradle
- MySQL Database
- IDE (IntelliJ IDEA, VS Code, Eclipse, etc.)

## Setup Instructions

1. **Database Setup**
   - Create a MySQL database or use the auto-creation from `schema.sql`:
     ```sql
     CREATE DATABASE travel_planner;
     ```
   - Update `src/main/resources/application.properties` with your MySQL credentials:
     ```properties
     spring.datasource.username=root
     spring.datasource.password=root
     ```

2. **OpenAI API Key (Optional)**
   - Update the OpenAI API key in `application.properties` for the AI travel agent service placeholder:
     ```properties
     openai.api.key=YOUR_API_KEY
     ```

3. **Build the Project**
   - Run the following command in the root directory:
     ```bash
     gradle build
     ```
     *Note: the first run will schema-initialize your database automatically via `schema.sql`.*

4. **Run the Application**
   - Execute the following command:
     ```bash
     gradle bootRun
     ```
   - The application will start on port `8080`.

## API Documentation & Examples
Remember to pass the JWT token in `Authorization: Bearer <token>` for all endpoints (except Register & Login).

### 1. User Authentication
**Register User**
```http
POST /api/auth/register
Content-Type: application/json

{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "securepassword",
    "phone": "1234567890"
}
```

**Login User**
```http
POST /api/auth/login
Content-Type: application/json

{
    "email": "jane@example.com",
    "password": "securepassword"
}
```
*Response*: Returns a JWT Token.

### 2. Trip Workspace
**Create a Trip**
```http
POST /api/trips
Content-Type: application/json

{
    "title": "Summer in Paris",
    "description": "A collaborative trip with friends.",
    "startDate": "2024-07-01",
    "endDate": "2024-07-10",
    "totalBudget": 5000.00
}
```

**Get My Trips**
```http
GET /api/trips/my-trips
```

**Update Trip (End Trip)**
```http
PATCH /api/trips/1/end-trip
```

### 3. Team Formation
**Add Participants**
```http
POST /api/teams/add-participants
Content-Type: application/json

{
    "teamId": 1,
    "userIds": [2, 3]
}
```

### 4. Destination Discovery
**Add Destination**
```http
POST /api/trips/1/destinations
Content-Type: application/json

{
    "name": "Eiffel Tower",
    "type": "ATTRACTION",
    "address": "Champ de Mars, 5 Ave Anatole France",
    "latitude": 48.8584,
    "longitude": 2.2945,
    "estimatedCost": 25.0
}
```

### 5. Itinerary Planning
**Add Daily Plan**
```http
POST /api/trips/1/itinerary
Content-Type: application/json

{
    "destinationId": 1,
    "date": "2024-07-02",
    "startTime": "10:00:00",
    "endTime": "13:00:00",
    "notes": "Book tickets in advance online."
}
```

### 6. Budget Tracking
**Add Expense**
```http
POST /api/trips/1/expenses
Content-Type: application/json

{
    "title": "Flights",
    "notes": "Roundtrip tickets via Delta",
    "estimatedCost": 1200.00,
    "paidByUserId": 1
}
```

**Get Budget Summary**
```http
GET /api/trips/1/budget-summary
```

### 7. Team Chat
**Send Message**
```http
POST /api/trips/1/messages
Content-Type: application/json

{
    "message": "Did anyone book the hotel yet?"
}
```

### 8. AI Travel Agent (Placeholder)
**Generate Itinerary Suggestion**
```http
POST /api/ai/generate-itinerary
Content-Type: application/json

{
    "tripId": 1,
    "preferences": "cultural, relaxed",
    "budget": 5000,
    "days": 10
}
```

---
**Project Structure Notes:** Clean architecture approach is enforced with decoupled packages for `controller`, `service`, `repository`, `model`, `mapper`, `dto`, `security`, and `exception`.

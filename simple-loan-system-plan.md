# Simple Loan System with Spring Boot and Next.js

## 1. Project Overview

This project is a **simple loan management system** for learning real-world backend and frontend development.

### Goal
Build a web application where staff can:
- create customers
- create loan applications
- approve or reject loans
- track repayments
- view loan status and summary reports

### Tech Stack
- **Backend:** Spring Boot
- **Frontend:** Next.js
- **Database:** PostgreSQL
- **Authentication:** JWT
- **API Style:** REST API

---

## 2. Core Features

### Authentication
- login
- logout
- role-based access

### Customer Management
- create customer
- update customer
- view customer details
- search customer

### Loan Management
- create loan application
- set loan amount
- set interest rate
- set term in months
- calculate monthly payment
- approve loan
- reject loan
- disburse loan

### Repayment Management
- generate repayment schedule
- record repayment
- view repayment history
- mark overdue payments

### Dashboard
- total customers
- total active loans
- total repaid amount
- overdue loans count

---

## 3. Simple Roles

### Admin
- manage all users
- view all loans
- approve or reject loans

### Loan Officer
- create customers
- create loan applications
- record repayments
- view reports

---

## 4. Suggested System Modules

1. **Auth Module**
2. **User Module**
3. **Customer Module**
4. **Loan Module**
5. **Repayment Module**
6. **Dashboard Module**

---

## 5. Database Design

### users
- id
- full_name
- email
- password
- role
- created_at
- updated_at

### customers
- id
- customer_code
- full_name
- phone
- email
- address
- date_of_birth
- created_at
- updated_at

### loans
- id
- customer_id
- loan_code
- principal_amount
- interest_rate
- term_months
- monthly_payment
- total_payment
- status
- disbursement_date
- created_at
- updated_at

### repayments
- id
- loan_id
- due_date
- amount_due
- amount_paid
- paid_date
- status
- created_at
- updated_at

### loan_status enum
- PENDING
- APPROVED
- REJECTED
- DISBURSED
- CLOSED

### repayment_status enum
- UNPAID
- PAID
- OVERDUE
- PARTIAL

---

## 6. Main Workflow

### Customer and Loan Flow
1. Staff creates a customer.
2. Staff creates a loan application for that customer.
3. System calculates monthly payment.
4. Admin reviews the loan.
5. Admin approves or rejects the loan.
6. If approved, the loan is disbursed.
7. System creates repayment schedule.
8. Staff records repayments every month.
9. Loan becomes closed when fully paid.

---

## 7. Backend Architecture with Spring Boot

### Recommended Packages
```text
com.example.loansystem
├── config
├── controller
├── dto
├── entity
├── enumtype
├── exception
├── mapper
├── repository
├── security
├── service
└── utils
```

### Common Layers
- **Controller:** handle HTTP requests
- **Service:** business logic
- **Repository:** database access
- **DTO:** request and response models
- **Entity:** JPA entities

### Dependencies
Add these dependencies:
- Spring Web
- Spring Data JPA
- Spring Security
- Validation
- PostgreSQL Driver
- Lombok
- JWT library

---

## 8. Frontend Architecture with Next.js

### Suggested Pages
- `/login`
- `/dashboard`
- `/customers`
- `/customers/new`
- `/loans`
- `/loans/new`
- `/loans/[id]`
- `/repayments`

### Suggested Structure
```text
src/
├── app/
├── components/
├── lib/
├── services/
├── types/
└── utils/
```

### Frontend Responsibilities
- login form
- tables for customers and loans
- create and edit forms
- loan details page
- repayment table
- dashboard cards

---

## 9. API Endpoints

### Auth
- `POST /api/auth/login`
- `GET /api/auth/me`

### Customers
- `POST /api/customers`
- `GET /api/customers`
- `GET /api/customers/{id}`
- `PUT /api/customers/{id}`

### Loans
- `POST /api/loans`
- `GET /api/loans`
- `GET /api/loans/{id}`
- `PUT /api/loans/{id}`
- `POST /api/loans/{id}/approve`
- `POST /api/loans/{id}/reject`
- `POST /api/loans/{id}/disburse`

### Repayments
- `GET /api/loans/{id}/repayments`
- `POST /api/loans/{id}/repayments/pay`

### Dashboard
- `GET /api/dashboard/summary`

---

## 10. Loan Calculation Logic

For a simple version, you can use either:

### Option A: Flat Interest
```text
interest = principal_amount * interest_rate
total_payment = principal_amount + interest
monthly_payment = total_payment / term_months
```

### Option B: Reducing Balance
Use this later when the basic version is working.

For the first version, **flat interest is easier**.

---

## 11. Development Phases

## Phase 1: Planning
- define project scope
- list features for MVP
- design database schema
- define user roles
- prepare API list

## Phase 2: Backend Setup
- create Spring Boot project
- configure PostgreSQL
- create entities
- create repositories
- create services
- create controllers
- add validation

## Phase 3: Security
- implement login
- generate JWT token
- protect private endpoints
- add role-based authorization

## Phase 4: Loan Logic
- create loan application flow
- calculate monthly payment
- approve and reject flow
- generate repayment schedule

## Phase 5: Frontend Setup
- create Next.js project
- build layout and sidebar
- connect API using fetch or axios
- create login page
- create dashboard page
- create customer pages
- create loan pages
- create repayment pages

## Phase 6: Testing
- test API with Postman
- test validation cases
- test loan approval flow
- test repayment flow
- test unauthorized access

## Phase 7: Deployment
- deploy PostgreSQL
- deploy Spring Boot app
- deploy Next.js app
- configure environment variables
- enable logging and monitoring

---

## 12. MVP Scope

For the first version, keep it simple.

### Include
- login
- customer CRUD
- loan CRUD
- approve/reject loan
- repayment tracking
- dashboard summary

### Exclude for now
- SMS notifications
- file uploads
- credit scoring
- penalties and fines
- branch management
- audit logs
- multi-currency support

---

## 13. Example Entity Relationship

```text
User
Customer 1 --- * Loan
Loan 1 --- * Repayment
```

A customer can have many loans.
A loan can have many repayment records.

---

## 14. Recommended Validation Rules

### Customer
- full name required
- phone required
- email optional but valid if provided

### Loan
- principal amount must be greater than 0
- interest rate must be greater than or equal to 0
- term must be greater than 0
- customer must exist

### Repayment
- payment amount must be greater than 0
- loan must exist
- cannot pay a rejected loan

---

## 15. Suggested UI Screens

### Login Screen
- email
- password
- login button

### Dashboard Screen
- total customers
- active loans
- overdue payments
- total collected amount

### Customer List Screen
- table
- search input
- add customer button

### Loan List Screen
- loan table
- status badges
- filter by status
- create loan button

### Loan Detail Screen
- customer info
- loan info
- repayment schedule
- approve/reject buttons
- payment form

---

## 16. Best Practices

- use DTOs instead of exposing entities directly
- separate controller, service, and repository clearly
- validate all incoming requests
- handle exceptions globally
- use enums for statuses
- keep business rules inside service layer
- start with simple logic first
- do not overbuild the first version

---

## 17. Suggested Folder Plan

### Spring Boot
```text
backend/
├── src/main/java/com/example/loansystem/
├── src/main/resources/
│   ├── application.yml
│   └── db/migration/
└── build.gradle
```

### Next.js
```text
frontend/
├── src/app/
├── src/components/
├── src/services/
├── src/types/
└── package.json
```

---

## 18. Next Step Plan

### Week 1
- design database
- create Spring Boot project
- create entities and repositories

### Week 2
- implement auth and security
- build customer CRUD APIs

### Week 3
- build loan APIs
- add loan calculation logic
- add approval flow

### Week 4
- build repayment module
- generate repayment schedule

### Week 5
- create Next.js UI
- connect all APIs

### Week 6
- test system
- fix bugs
- deploy project

---

## 19. Future Improvements

After MVP is done, you can add:
- loan penalties
- guarantor management
- document upload
- printable receipts
- audit logs
- branch support
- notifications
- analytics and reports

---

## 20. Final Advice

Do not start with a complex banking-grade system.

Start with a **simple and working loan system** first:
- one admin role
- one loan officer role
- one customer table
- one loan table
- one repayment table

That is enough to help you understand:
- real business flow
- system design
- backend architecture
- frontend integration
- database relationships
- authentication and authorization

---

## 21. Suggested First Build Order

1. create database schema
2. create customer module
3. create loan module
4. create repayment module
5. add authentication
6. build frontend pages
7. test full flow
8. deploy

---

## 22. Optional Starter Features for Version 1.1

- export loan details to PDF
- print repayment receipt
- filter overdue loans
- basic chart on dashboard
- search by customer name or loan code


# Sales Order Management System

A full-stack web application for managing sales orders, built with Spring Boot and React.

---

## Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Java| Programming language |
| Spring Boot | Backend framework |
| Spring Data JPA | Database ORM |
| Hibernate | JPA implementation / auto table generation |
| SQL Server | Relational database |
| Maven | Build and dependency management |

### Frontend
| Technology | Purpose |
|---|---|
| React| UI framework |
| React Query (TanStack) | Server state and data fetching |
| React Router| Client-side navigation |
| Axios | HTTP client for API calls |
| Tailwind CSS | Utility-first styling |

---

## Features

- **Home Screen** — View all sales orders in a sortable grid table
- **Add New Order** — Create a new sales order with full customer and item details
- **Edit Order** — Double-click any order row to open and edit it
- **Customer Dropdown** — Select a customer and address fields auto-fill automatically
- **Linked Item Dropdowns** — Select by Item Code or Description — both stay in sync and price auto-fills
- **Real-time Calculations** — Excl Amount, Tax Amount, and Incl Amount calculate instantly as you type
- **Order Totals** — Total Excl, Total Tax, and Total Incl update automatically across all line items
- **Multiple Line Items** — Add or remove as many line items as needed per order
- **Print Support** — Print any sales order cleanly with non-essential UI hidden
- **Data Seeding** — Sample clients and items loaded automatically on first startup
- **Validation** — Required field validation on both frontend and backend
- **Error Handling** — Global exception handler returns clean JSON error responses

---

## Project Structure

```
salesorder/
├── backend/
│   └── src/main/java/com/spil/salesorder/
│       ├── controller/         — REST API endpoints
│       ├── service/
│       │   ├── interfaces/     — Service contracts
│       │   └── implementations/— Business logic & calculations
│       ├── domain/entity/      — JPA entities (DB tables)
│       ├── dto/                — Data Transfer Objects
│       ├── repository/         — Database access layer
│       ├── config/             — CORS, data seeder
│       └── exception/          — Global error handling
│
└── frontend/
    └── src/
        ├── pages/              — HomePage, SalesOrderPage
        ├── components/         — UI, LineItemsTable, TotalsBox
        ├── services/           — api.js (all Axios calls)
        └── index.js            — App entry point
```

---

## Prerequisites

Make sure these are installed before running the project:

- Java
- Maven
- Node.js 18+
- SQL

---

## Database Setup

```sql
CREATE DATABASE SalesOrderDB;
```

> Tables are created automatically by Hibernate when the app starts.
> Sample clients and items are inserted automatically on first run.

---

## How to Run the Backend

### 1. Configure Database Connection

Update applicatio.properties file with your db properties.


### 2. Build and Run

Open a terminal in the `backend/` folder and run:

```bash
mvn clean install -DskipTests
mvn spring-boot:run
```

### 3. Verify

Backend is running when you see:
```
Started SalesOrderApplication in X seconds
```

## How to Run the Frontend

Open a **second terminal** in the `frontend/` folder and run:

```bash
npm install
npm start
```

The app opens automatically at:
```
http://localhost:3000
```

> Both terminals must be running at the same time.

---

## Sample API Endpoints

### Clients

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/clients` | Get all clients |
| GET | `/api/clients/{id}` | Get client by ID |

**Sample Response — GET /api/clients**
```json
[
  {
    "id": 1,
    "name": "Acme Corporation",
    "address1": "123 Main Street",
    "address2": "Suite 400",
    "suburb": "Melbourne",
    "state": "VIC",
    "postCode": "3000"
  }
]
```

---

### Items

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/items` | Get all items |
| GET | `/api/items/{itemCode}` | Get item by code |

**Sample Response — GET /api/items**
```json
[
  {
    "itemCode": "ITM001",
    "description": "Laptop Pro 15\"",
    "price": 1499.00
  },
  {
    "itemCode": "ITM002",
    "description": "Wireless Mouse",
    "price": 49.99
  }
]
```

---

### Sales Orders

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/{id}` | Get order by ID |
| POST | `/api/orders` | Create new order |
| PUT | `/api/orders/{id}` | Update existing order |
| DELETE | `/api/orders/{id}` | Delete order |

**Sample Request — POST /api/orders**
```json
{
  "invoiceNo": "ORD-10001",
  "invoiceDate": "2026-02-20",
  "referenceNo": "REF-001",
  "note": "Deliver by Friday",
  "clientId": 1,
  "customerName": "Acme Corporation",
  "address1": "123 Main Street",
  "suburb": "Melbourne",
  "state": "VIC",
  "postCode": "3000",
  "lines": [
    {
      "itemCode": "ITM001",
      "description": "Laptop Pro 15\"",
      "note": "Urgent",
      "quantity": 2,
      "price": 1499.00,
      "taxRate": 10
    }
  ]
}
```

**Sample Response — POST /api/orders**
```json
{
  "id": 1,
  "invoiceNo": "ORD-10001",
  "invoiceDate": "2026-02-20",
  "referenceNo": "REF-001",
  "customerName": "Acme Corporation",
  "address1": "123 Main Street",
  "suburb": "Melbourne",
  "state": "VIC",
  "postCode": "3000",
  "totalExcl": 2998.00,
  "totalTax": 299.80,
  "totalIncl": 3297.80,
  "lines": [
    {
      "id": 1,
      "lineNumber": 1,
      "itemCode": "ITM001",
      "description": "Laptop Pro 15\"",
      "note": "Urgent",
      "quantity": 2,
      "price": 1499.00,
      "taxRate": 10,
      "exclAmount": 2998.00,
      "taxAmount": 299.80,
      "inclAmount": 3297.80
    }
  ]
}
```

---

## Calculations

```
Excl Amount  =  Quantity × Price
Tax Amount   =  Excl Amount × Tax Rate / 100
Incl Amount  =  Excl Amount + Tax Amount

Total Excl   =  Sum of all line Excl Amounts
Total Tax    =  Sum of all line Tax Amounts
Total Incl   =  Sum of all line Incl Amounts
```

---

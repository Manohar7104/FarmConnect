# FarmConnect

A production-ready MERN stack digital marketplace connecting farmers directly with consumers.

## Tech Stack

- **Frontend:** React.js, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcrypt
- **State:** Context API
- **Real-time:** Socket.io (chat)

## Project Structure

```
FarmConnect/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # Navbar, ChatWidget
│       ├── context/        # AuthContext, CartContext
│       ├── pages/          # All page components
│       ├── services/       # API client
│       └── App.js
├── server/
│   ├── config/             # DB connection
│   ├── controllers/        # Request handlers
│   ├── middlewares/        # Auth, error handler, upload
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   └── server.js
├── uploads/                # Product images
├── .env                    # Environment variables
└── package.json
```

## Installation

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### Steps

1. **Clone and install dependencies:**
   ```bash
   cd FarmConnect
   npm run install-all
   ```

2. **Configure environment:**
   - Copy `.env.example` to `.env` (or use existing `.env`)
   - Set `MONGODB_URI` and `JWT_SECRET`

3. **Run backend:**
   ```bash
   npm run server
   ```
   Server runs on `http://localhost:5000`

4. **Run frontend:**
   ```bash
   npm run client
   ```
   Client runs on `http://localhost:3000`

5. **Or run both:**
   ```bash
   npm run dev
   ```

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |
| GET | /api/users/:id | Get user profile |
| PUT | /api/users/update | Update profile |
| POST | /api/farmer/profile | Create farmer profile |
| GET | /api/farmer/products | List farmer's products |
| POST | /api/farmer/products | Add product |
| PUT | /api/farmer/products/:id | Update product |
| DELETE | /api/farmer/products/:id | Delete product |
| GET | /api/farmer/orders | Farmer's orders |
| PUT | /api/farmer/orders/:id/accept | Accept order |
| PUT | /api/farmer/orders/:id/reject | Reject order |
| GET | /api/products | Browse products |
| GET | /api/products/:id | Product detail |
| POST | /api/orders | Place order (buyer) |
| GET | /api/orders/buyer | Buyer orders |
| GET | /api/orders/buyer/:id | Track order |
| GET | /api/delivery/deliveries | Assigned deliveries |
| PUT | /api/delivery/deliveries/:id/status | Update delivery status |
| GET | /api/farmers | Farmer directory |
| GET | /api/recommendations?type=seasonal\|trending\|nearby | AI recommendations |
| POST | /api/chatbot/chat | Chatbot FAQ |
| GET | /api/admin/users | Admin: list users |
| GET | /api/admin/products | Admin: list products |
| GET | /api/admin/orders | Admin: list orders |
| GET | /api/admin/analytics | Admin: analytics |

## Roles

- **Buyer:** Browse, add to cart, place orders, track delivery
- **Farmer:** Add products, manage inventory, accept/reject orders
- **Delivery Partner:** View assigned deliveries, update status
- **Admin:** Manage users, products, orders, analytics

## Features

- JWT authentication and role-based access
- Farmer profiles and product listing
- Marketplace with search and filters
- Cart and checkout (Cash on Delivery)
- Order tracking
- AI recommendations (seasonal, trending, nearby)
- FAQ Chatbot
- WebSocket chat widget in navbar
- Farm visit requests
- Admin analytics dashboard

## MongoDB Schemas

- **User:** name, email, password, role, phone, language, location
- **FarmerProfile:** userId, farmName, farmLocation, crops, description
- **Product:** farmerId, name, category, price, quantity, images, location
- **Order:** buyerId, farmerId, products, totalPrice, status, deliveryPartner, paymentStatus

## Create Admin User

To create an admin, register a user and update in MongoDB:

```js
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

Or use MongoDB Compass / Atlas UI to change the `role` field to `admin`.

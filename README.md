📦 Real-time Orders Dashboard

A full-stack real-time order management system using Node.js, Express, MongoDB, Socket.io, and Vanilla JS.

Clients see updates automatically whenever data in the database changes — no polling required.

🛠️ Tech Stack

Backend: Node.js, Express.js

Database: MongoDB (Atlas / Local Replica Set)

Realtime Communication: Socket.io

Frontend: HTML, CSS, Vanilla JS

Validation: Plain JavaScript validation at controller level

Others: dotenv, morgan, cors

⚙️ Setup Instructions

1️⃣ Clone the project:

git clone https://github.com/SahilRange97/realtime-orders.git
cd REALTIME-ORDERS
npm install

2️⃣ Create .env file in project root:

PORT=3000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/orders?retryWrites=true&w=majority

3️⃣ Run server:

npm start

4️⃣ Open index.html in browser to see real-time orders dashboard from client folder.

🔗 API Endpoints

Base URL: http://localhost:3000/api/orders

1️⃣ Create Order

URL: POST /orders

Body:

{
"customer_name": "Sahil Range",
"product_name": "MacBook Air",
"status": "pending"
}

Response:

{
"success": true,
"order": {
"\_id": "64f5ccde4cd62299f7b26d3",
"customer_name": "Sahil Range",
"product_name": "MacBook Air",
"status": "pending",
"createdAt": "2025-09-13T19:58:20.170Z",
"updatedAt": "2025-09-13T19:58:20.170Z"
}
}

Validation:

customer_name: Required, letters & spaces only

product_name: Required, min 2 characters

status: Optional, default = pending, allowed: pending | shipped | delivered

2️⃣ Get All Orders

URL: GET /orders

Response:

{
"success": true,
"orders": [
{
"_id": "64f5ccde4cd62299f7b26d3",
"customer_name": "Pratiksha Nanote",
"product_name": "iPhone 14",
"status": "shipped",
"createdAt": "2025-09-13T19:58:20.170Z",
"updatedAt": "2025-09-13T20:28:41.947Z"
}
]
}

3️⃣ Update Order

URL: PUT /api/orders/:id

Body:

{
"status": "delivered"
}

Response:

{
"success": true,
"order": {
"\_id": "64f5ccde4cd62299f7b26d3",
"status": "delivered"
}
}

Validation:

id: Valid MongoDB ObjectId

status: Must be pending | shipped | delivered

4️⃣ Delete Order

URL: DELETE /api/orders/:id

Response:

{
"success": true,
"message": "Order deleted"
}

Validation:

id: Valid MongoDB ObjectId

🖥️ Frontend Features

Realtime updates:

Uses Socket.io

List updates automatically whenever DB changes (insert/update/delete)

Dashboard:

Displays all orders

Buttons for Create, Update, Delete

Shows formatted createdAt and updatedAt

Frontend validation:

Customer name: letters & spaces only

Product name: min 2 characters

Status: must be pending | shipped | delivered

📦 Mongoose Schema (models/order.js)
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
customer_name: { type: String, required: true },
product_name: { type: String, required: true },
status: {
type: String,
enum: ["pending", "shipped", "delivered"],
default: "pending",
},
},
{ timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);

📝 Validation Rules
Field Required Rules
customer_name Yes Letters & spaces only, min 3 chars
product_name Yes Min 2 chars
status No pending / shipped / delivered
id (param) Yes Valid MongoDB ObjectId

🔗 Real-time Updates Logic

Backend:

MongoDB Change Streams watch the orders collection

On insert/update/delete → Socket.io emits orders:change event

Frontend:

Listens to orders:change

Calls loadOrders() to refresh the list

🔒 Git Ignore
node_modules/
.env

⚡ Features

Full CRUD with controller-level validation

Real-time updates without polling

Proper date & time formatting for createdAt and updatedAt

Frontend + Backend validations for safety

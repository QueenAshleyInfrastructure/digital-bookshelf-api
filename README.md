## Lab 2: Mongoose Models and Schemas

This lab builds a small RESTful API for a "Digital Bookshelf" using Node.js, Express, and Mongoose. It defines a `Book` schema/model, connects to MongoDB Atlas via Mongoose, and exposes CRUD endpoints under `/api/books`.

### How to Run

1. Install dependencies:
   - `npm install`
2. Create a `.env` file using `.env.example` as a guide and set `MONGO_URI` and an optional `PORT`.
3. Start the server:
   - `npm start`
4. Use an API client (like Postman or Insomnia) to test the following endpoints:
   - `POST /api/books`
   - `GET /api/books`
   - `GET /api/books/:id`
   - `PUT /api/books/:id`
   - `DELETE /api/books/:id`

### Reflection Questions

**1. Why is it beneficial to separate your routes, models, and database connection into different directories?**

Separating routes, models, and database connection logic keeps the codebase modular and easier to maintain. Each layer has a clear responsibility, making it easier to understand, test, and change without impacting unrelated parts of the application. This structure also scales better as the project grows, since new routes or models can be added without cluttering a single large file.

**2. What is the difference between `PUT` and `PATCH` HTTP methods, and which one does your `PUT /:id` endpoint more closely resemble?**

`PUT` is generally used for full updates, where the client sends a complete replacement of the resource, while `PATCH` is intended for partial updates, where only the changed fields are provided. In many simple APIs, a `PUT /:id` endpoint behaves more like a partial update (similar to `PATCH`) because it updates only the fields sent in the request body rather than replacing the entire document. In this lab, `PUT /api/books/:id` behaves closer to a partial update because it updates the document with the provided fields and keeps the rest unchanged.

**3. In the `DELETE` route, what is a good practice for the response you send back to the client after a successful deletion? Should you send the deleted object, a simple success message, or something else? Why?**

A good practice is to return a clear success message (and sometimes minimal metadata, like the deleted ID) with an appropriate status code, such as `200` or `204`. Returning a simple message keeps the response lightweight and avoids sending data that is no longer relevant to the client. If the client needs the deleted object, it should typically fetch it before deletion or rely on its local state.


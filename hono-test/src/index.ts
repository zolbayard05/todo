import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { connectDb } from "./util/connectDB.js";
import { TodoModel } from "./models/todo.model.js";

const app = new Hono();

app.use("/*", cors());

let todos = [
  {
    id: "1",
    title: "Geree tseverleh",
    isDone: false,
  },
  {
    id: "2",
    title: "hicheelee hiih",
    isDone: false,
  },
];

app.get("/todos", async (c) => {
  await connectDb();
  return c.json(todos);
});

app.get("/todos/:id", (c) => {
  const id = c.req.param("id");
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return c.json({ error: "not found" }, 404);
  }
  return c.json(todo);
});

app.post("/todos", async (c) => {
  await connectDb();
  const data = await c.req.json();

  if (!data.title) {
    return c.json({ error: "title heregtei" }, 400);
  }

  const newTodo = await TodoModel.create({ title: data.title });

  return c.json(newTodo, 201);
});

app.put("/todos/:id", (c) => {
  const id = c.req.param("id");

  for (let i = 0; i < todos.length; i++) {
    if (todos[i].id === id) {
      todos[i].isDone = !todos[i].isDone;
    }
  }

  return c.json(todos);
});

app.delete("/todos/:id", (c) => {
  const id = c.req.param("id");
  todos = todos.filter((t) => t.id !== id);
  return c.json(todos);
});

serve({ fetch: app.fetch, port: 8000 }, (info) => {
  console.log("http://localhost:" + info.port);
});

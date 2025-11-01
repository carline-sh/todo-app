import Fastify from "fastify";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

const todos: Todo[] = [{id: "1", title: "Buy groceries", completed: false}, {id: "2", title: "Buy groceries", completed: false}];

const fastify = Fastify({
  logger: true,
});

fastify.get("/api", (req, res) => {
  res.send("Hello World");
});

fastify.get("/api/todos", (req, res) => {
  res.send(todos);
});

fastify.post("/api/todos", async (req, res) => {
  const todo = JSON.parse(await req.body as string) as Todo;
  todos.push(todo);
  res.send(todo);
});

fastify.post("/api/todos/:id/toggle", async (req, res) => {
  const id = req.params as { id: string };
  const todo = todos.find((todo) => todo.id === id.id);
  if (!todo) {
    res.status(404).send({ error: "Todo not found" });
    return;
  }
  todo.completed = !todo.completed;
  res.send(todo);
});

fastify.listen({ port: 3000 }, (err, address) => {
  if (err) {
    fastify.log.error(err);
  }

  fastify.log.info(`Server is running on ${address}`);
});

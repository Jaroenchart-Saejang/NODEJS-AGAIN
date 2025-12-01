import express, { response } from "express";

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

const users = [
  { id: 1, username: "Anson", displayName: "Anson Chen" },
  { id: 2, username: "Doe", displayName: "Jane Doe" },
  { id: 3, username: "Garcia", displayName: "Mateo Garcia" },
  { id: 4, username: "Kim", displayName: "Soo-Min Kim" },
  { id: 5, username: "Alex", displayName: "Alex Johnson" },
  { id: 6, username: "Sarah", displayName: "Sarah Baker" },
  { id: 7, username: "Datel", displayName: "Dev Patel" },
  { id: 8, username: "Dubois", displayName: "Lucas Dubois" },
  { id: 9, username: "Sato", displayName: "Naomi Sato" },
  { id: 10, username: "Oz", displayName: "Oscar Williams" },
];

app.get("/", (req, res) => {
  return res.status(201).send({ msg: "Hello World" });
});

app.get("/api/users", (req, res) => {
  console.log(req.query);
  const {
    query: { filter, value },
  } = req;
  if (filter && value)
    return res.send(
      users.filter((user) =>
        user[filter].toLowerCase().includes(value.toLowerCase())
      )
    );
  return res.send(users);
});

app.get("/api/user/:id", (req, res) => {
  const parsedId = parseInt(req.params.id);
  if (isNaN(parsedId)) {
    return res.status(400).send({ msg: "Bad Request. Invalid ID." });
  }
  const findUser = users.find((user) => user.id === parsedId);
  if (!findUser) {
    return res.status(404).send({ msg: "User not found." });
  }
  return res.status(200).send(findUser);
});

app.post("/api/users", (req, res) => {
  console.log(req.body);
  const { body } = req;
  const newUser = { id: users.length + 1, ...body };
  users.push(newUser);
  return res.status(201).send(newUser);
});

app.put("/api/users/:id", (request, response) => {
  const {
    body,
    params: { id },
  } = request;
  const parsedId = parseInt(id);
  if (isNaN(parsedId)) return response.sendStatus(400);
  const findUserIndex = users.findIndex((user) => user.id === parsedId);
  if (findUserIndex === -1) return response.sendStatus(404);
  users[findUserIndex] = { id: parsedId, ...body };
  console.log(users);
  return response.sendStatus(200);
});

app.patch("/api/users/:id", (request, response) => {
  const {
    body,
    params: { id },
  } = request;
  const parsedId = parseInt(id);
  if (isNaN(parsedId)) return response.sendStatus(400);
  const findUserIndex = users.findIndex((user) => user.id === parsedId);
  if (findUserIndex === -1) return response.sendStatus(404);
  users[findUserIndex] = { ...users[findUserIndex], ...body };
  console.log(users);
  return response.sendStatus(200);
});

app.delete("/api/users/:id", (request, response) => {
  const {
    params: { id },
  } = request;
  const parsedId = parseInt(id);
  if (isNaN(parsedId)) return response.sendStatus(400);
  const findUserIndex = mockUsers.findIndex((user) => user.id === parsedId);
  if (findUserIndex === -1) return response.sendStatus(404);
  mockUsers.splice(findUserIndex, 1);
  return response.sendStatus(200);
});

app.listen(PORT, () => {
  console.log(`The server is just started on PORT ${PORT}`);
});

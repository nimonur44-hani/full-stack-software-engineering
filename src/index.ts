import { createServer } from "node:http";
import { CommunitiesModule } from "./core/communities/communities.module.js";

const communitiesModule = new CommunitiesModule();
const controller = communitiesModule.controller;

const server = createServer(async (req, res) => {
  const url = new URL(
    req.url ?? "/",
    `http://${req.headers.host ?? "localhost"}`
  );

  const path = url.pathname;

  res.setHeader("Content-Type", "application/json");

  // GET all communities and search by name
  if (req.method === "GET" && path === "/api/communities") {
    const search = url.searchParams.get("search") ?? undefined;

    res.writeHead(200);
    res.end(JSON.stringify(controller.findAll(search)));
    return;
  }

  // GET community by ID
  const match = path.match(/^\/api\/communities\/([^/]+)$/);

  if (req.method === "GET" && match) {
    const id = decodeURIComponent(match[1]!);
    const community = controller.findOne(id);

    if (!community) {
      res.writeHead(404);
      res.end(JSON.stringify({ message: "Community not found" }));
      return;
    }

    res.writeHead(200);
    res.end(JSON.stringify(community));
    return;
  }

  // POST create community
  if (req.method === "POST" && path === "/api/communities") {
    try {
      let body = "";

      for await (const chunk of req) {
        body += String(chunk);
      }

      const input: unknown = JSON.parse(body);

      if (
        typeof input !== "object" ||
        input === null ||
        Array.isArray(input)
      ) {
        res.writeHead(400);
        res.end(JSON.stringify({ message: "Invalid request body" }));
        return;
      }

      const data = input as Record<string, unknown>;

      if (
        typeof data.name !== "string" || !data.name.trim() ||
        typeof data.description !== "string" || !data.description.trim() ||
        typeof data.type !== "string" || !data.type.trim()
      ) {
        res.writeHead(400);
        res.end(JSON.stringify({
          message: "Name, description and type are required"
        }));
        return;
      }

      const community = controller.create({
        name: data.name.trim(),
        description: data.description.trim(),
        type: data.type.trim()
      });

      res.writeHead(201);
      res.end(JSON.stringify(community));
      return;
    } catch {
      res.writeHead(400);
      res.end(JSON.stringify({ message: "Invalid JSON body" }));
      return;
    }
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(3000, () => {
  console.log("Community API running at http://localhost:3000");
});const name: string = "Nimo";
const age: number = 21;

console.log(`Hello, my name is ${name}.`);
console.log(`I am ${age} years old.`);
console.log("Welcome to my Full Stack Software Engineering journey!");

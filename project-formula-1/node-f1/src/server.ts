import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

const teams = [
  { id: 1, name: "Nova Racing", base: "São Paulo, Brasil" },
  { id: 2, name: "Silver Falcons", base: "Berlim, Alemanha" },
  { id: 3, name: "Desert Speed", base: "Dubai, Emirados Árabes Unidos" },
  { id: 4, name: "Pacific Storm", base: "Tóquio, Japão" },
  { id: 5, name: "Alpine Edge", base: "Paris, França" },
  { id: 6, name: "Britannia GP", base: "Londres, Reino Unido" },
  { id: 7, name: "Nordic Arrow", base: "Estocolmo, Suécia" },
  { id: 8, name: "Mediterraneo Racing", base: "Roma, Itália" },
  { id: 9, name: "Atlas Motors", base: "Casablanca, Marrocos" },
  { id: 10, name: "Thunderbolt USA", base: "Austin, Estados Unidos" },
  { id: 11, name: "Andes Racing", base: "Santiago, Chile" },
  { id: 12, name: "Black Forest Racing", base: "Munique, Alemanha" },
];

const drivers = [
  { id: 1, name: "Lucas Andrade", team: "Nova Racing", country: "Brasil" },
  { id: 2, name: "Jonas Müller", team: "Silver Falcons", country: "Alemanha" },
  { id: 3, name: "Omar Al-Farsi", team: "Desert Speed", country: "Emirados Árabes Unidos" },
];

server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>(
  "/drivers/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);

    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      response.type("application/json").code(404);
      return { message: "Driver Not Found" };
    }

    response.type("application/json").code(200);
    return { driver };
  }
);

server.listen({ port: 3333 }, () => {
  console.log("Server init");
});
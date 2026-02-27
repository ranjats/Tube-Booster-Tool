import type { Express } from "express";
import type { Server } from "http";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // This application is entirely client-side, so no API routes are needed.
  return httpServer;
}

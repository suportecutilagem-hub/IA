import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getChatResponse } from "./gemini";
import { insertMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get chat history for a category
  app.get("/api/messages/:categoryId", async (req, res) => {
    try {
      const { categoryId } = req.params;
      const messages = await storage.getMessagesByCategory(categoryId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  // Send a message and get AI response
  app.post("/api/chat", async (req, res) => {
    try {
      const { categoryId, text } = insertMessageSchema.parse(req.body);

      // Save user message
      const userMessage = await storage.createMessage({
        categoryId,
        text,
        sender: "user",
      });

      // Get conversation history
      const history = await storage.getMessagesByCategory(categoryId);
      const conversationHistory = history.map((msg) => ({
        role: msg.sender,
        text: msg.text,
      }));

      // Get AI response
      const aiResponse = await getChatResponse(categoryId, text, conversationHistory);

      // Save AI message
      const mannyMessage = await storage.createMessage({
        categoryId,
        text: aiResponse,
        sender: "manny",
      });

      res.json({
        userMessage,
        mannyMessage,
      });
    } catch (error) {
      console.error("Error processing chat:", error);
      res.status(500).json({ error: "Failed to process message" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

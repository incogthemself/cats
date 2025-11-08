import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { insertPollSchema } from "@shared/schema";

export function registerRoutes(app: Express): Server {
  // Setup authentication routes
  setupAuth(app);

  // Get all polls
  app.get("/api/polls", async (req, res, next) => {
    try {
      const polls = await storage.getPolls();
      res.json(polls);
    } catch (error) {
      next(error);
    }
  });

  // Get single poll (supports both UUID and poll number, including zero-padded)
  app.get("/api/polls/:id", async (req, res, next) => {
    try {
      let poll;
      const idParam = req.params.id;
      
      // Check if it's a number (poll number) or UUID - supports zero-padded numbers like "01", "02"
      const pollNumber = parseInt(idParam, 10);
      if (!isNaN(pollNumber) && /^\d+$/.test(idParam)) {
        // It's a numeric string (pure digits), look up by poll number
        poll = await storage.getPollByNumber(pollNumber);
      } else {
        // It's a UUID, look up by ID
        poll = await storage.getPoll(idParam);
      }
      
      if (!poll) {
        return res.status(404).send("Poll not found");
      }
      res.json(poll);
    } catch (error) {
      next(error);
    }
  });

  // Create poll
  app.post("/api/polls", async (req, res, next) => {
    if (!req.isAuthenticated()) {
      return res.sendStatus(401);
    }

    if (!req.user?.isAdmin) {
      return res.status(403).send("Only admins can create polls");
    }

    try {
      const { title, description, options } = req.body;
      
      if (!title || !options || !Array.isArray(options) || options.length < 2) {
        return res.status(400).send("Invalid poll data");
      }

      const poll = await storage.createPoll(
        {
          title,
          description: description || null,
        },
        req.user!.id,
        options
      );

      const fullPoll = await storage.getPoll(poll.id);
      res.status(201).json(fullPoll);
    } catch (error) {
      next(error);
    }
  });

  // Get poll results (supports both UUID and poll number, including zero-padded)
  app.get("/api/polls/:id/results", async (req, res, next) => {
    try {
      let poll;
      const idParam = req.params.id;
      
      // Check if it's a number (poll number) or UUID - supports zero-padded numbers like "01", "02"
      const pollNumber = parseInt(idParam, 10);
      if (!isNaN(pollNumber) && /^\d+$/.test(idParam)) {
        // It's a numeric string (pure digits), look up by poll number
        poll = await storage.getPollByNumber(pollNumber);
      } else {
        // It's a UUID, look up by ID
        poll = await storage.getPoll(idParam);
      }
      
      if (!poll) {
        return res.status(404).send("Poll not found");
      }
      
      const results = await storage.getPollResults(poll.id);
      if (!results) {
        return res.status(404).send("Poll not found");
      }
      res.json(results);
    } catch (error) {
      next(error);
    }
  });

  // Submit vote
  app.post("/api/votes", async (req, res, next) => {
    if (!req.isAuthenticated()) {
      return res.sendStatus(401);
    }

    try {
      const { pollId, optionId } = req.body;
      
      if (!pollId || !optionId) {
        return res.status(400).send("Invalid vote data");
      }

      // Check if user already voted
      const existingVote = await storage.getUserVoteForPoll(req.user!.id, pollId);
      if (existingVote) {
        return res.status(400).send("You have already voted on this poll");
      }

      const vote = await storage.createVote({
        pollId,
        optionId,
        userId: req.user!.id,
      });

      res.status(201).json(vote);
    } catch (error) {
      next(error);
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

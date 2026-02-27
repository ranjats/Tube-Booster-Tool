import { z } from "zod";

// We use Zod for form validation on the client side

export const tagGeneratorSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
});

export const descriptionGeneratorSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
  keyPoints: z.string().optional(),
  channelInfo: z.string().optional(),
});

export const hashtagGeneratorSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
});

export type TagResult = {
  tag: string;
  volume: 'high' | 'medium' | 'low';
};

export type HashtagResult = {
  tag: string;
  trending: boolean;
};

export type HistoryItem = {
  id: string;
  type: 'tags' | 'description' | 'hashtags' | 'all';
  topic: string;
  content: string; // JSON stringified result
  timestamp: number;
};

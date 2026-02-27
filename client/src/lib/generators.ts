import { TagResult, HashtagResult } from "@shared/schema";

// --- Mock Data & Helpers ---

const COMMON_MODIFIERS = [
  "tutorial", "guide", "explained", "review", "how to", 
  "for beginners", "2024", "tips", "tricks", "walkthrough",
  "basics", "advanced", "full course", "step by step"
];

const POWER_WORDS = [
  "best", "top", "fastest", "easiest", "secret", "ultimate", "proven"
];

const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomItems = <T>(arr: T[], count: number): T[] => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

const assignVolume = (): 'high' | 'medium' | 'low' => {
  const rand = Math.random();
  if (rand > 0.7) return 'high';
  if (rand > 0.3) return 'medium';
  return 'low';
};

// --- Generators ---

export const generateTags = (topic: string): TagResult[] => {
  const normalizedTopic = topic.toLowerCase().trim();
  const words = normalizedTopic.split(" ").filter(w => w.length > 2);
  
  let tags: string[] = [];

  // 1. Exact match
  tags.push(normalizedTopic);
  
  // 2. Broad variations
  words.forEach(word => {
    if (!tags.includes(word)) tags.push(word);
  });

  // 3. Modifier combinations
  COMMON_MODIFIERS.forEach(mod => {
    tags.push(`${normalizedTopic} ${mod}`);
    tags.push(`${mod} ${normalizedTopic}`);
    if (words.length > 1) {
      tags.push(`${words[0]} ${mod}`);
    }
  });

  // 4. Power word combinations
  POWER_WORDS.forEach(power => {
    tags.push(`${power} ${normalizedTopic}`);
  });

  // 5. Long-tail variations (mocked)
  tags.push(`what is ${normalizedTopic}`);
  tags.push(`why ${normalizedTopic} is important`);
  tags.push(`${normalizedTopic} vs`);

  // Clean up, remove duplicates, and limit to ~35
  tags = [...new Set(tags)].filter(t => t.length <= 100).slice(0, 35);

  // Assign volume metrics
  return tags.map(tag => ({
    tag,
    volume: tag === normalizedTopic || tag.includes('how to') ? 'high' : assignVolume()
  })).sort((a, b) => {
    // Sort High -> Medium -> Low
    const volScore = { high: 3, medium: 2, low: 1 };
    return volScore[b.volume] - volScore[a.volume];
  });
};

export const generateHashtags = (topic: string): HashtagResult[] => {
  const normalizedTopic = topic.toLowerCase().trim().replace(/[^a-z0-9\s]/g, "");
  const words = normalizedTopic.split(" ");
  
  let hashtags: string[] = [];

  // Core tag
  hashtags.push(normalizedTopic.replace(/\s/g, ""));
  
  // Individual words
  words.forEach(w => {
    if (w.length > 2 && !hashtags.includes(w)) hashtags.push(w);
  });

  // Niche variations
  const niches = ["youtube", "creator", "video", "content", "tips", "viral", "trending"];
  niches.forEach(n => hashtags.push(`${normalizedTopic.replace(/\s/g, "")}${n}`));

  // Broad related tags (mocked)
  const broad = ["youtubeseo", "growonyoutube", "contentcreator", "youtubetips"];
  hashtags = [...hashtags, ...broad];

  // Clean and limit
  hashtags = [...new Set(hashtags)].slice(0, 20);

  return hashtags.map(tag => ({
    tag: `#${tag}`,
    trending: Math.random() > 0.6 // 40% chance of being marked trending
  })).sort((a, b) => (a.trending === b.trending ? 0 : a.trending ? -1 : 1));
};

export const generateDescription = (topic: string, keyPoints: string = "", channelInfo: string = ""): string => {
  const titleCaseTopic = topic.replace(/\b\w/g, l => l.toUpperCase());
  
  const pointsArray = keyPoints.split('\n').filter(p => p.trim() !== '').map(p => `- ${p.trim()}`);
  const pointsText = pointsArray.length > 0 
    ? `\nIn this video, we cover:\n${pointsArray.join('\n')}\n` 
    : "";

  const defaultTimestamps = `\n⏱️ TIMESTAMPS:\n0:00 - Introduction to ${titleCaseTopic}\n1:15 - Core Concepts\n3:30 - Advanced Tips\n6:45 - Common Mistakes to Avoid\n9:00 - Conclusion & Next Steps\n`;

  const defaultLinks = `\n🔗 HELPFUL LINKS & RESOURCES:\nSubscribe for more: [Your Link Here]\nTools used in this video: [Link 1], [Link 2]\n\n📱 CONNECT WITH ME:\nInstagram: @yourhandle\nTwitter: @yourhandle\nWebsite: yourwebsite.com\n`;

  const keywordSection = `\n#${topic.replace(/\s+/g, '')} #YouTubeSEO #ContentCreation\n\nAbout this video:\nThis video is a comprehensive guide to ${topic}. If you are looking to learn more about ${topic}, how to improve your skills, or find the best strategies, this tutorial is for you.`;

  return `Welcome to the ultimate guide on ${titleCaseTopic}! 🚀\n\nAre you struggling to master ${topic}? In today's video, I break down everything you need to know to get started and succeed. Whether you're a complete beginner or looking for advanced strategies, we've got you covered.${pointsText}${defaultTimestamps}${defaultLinks}${channelInfo ? `\nABOUT THIS CHANNEL:\n${channelInfo}\n` : ''}${keywordSection}`;
};

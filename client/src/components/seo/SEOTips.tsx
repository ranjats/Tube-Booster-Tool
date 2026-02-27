import { Lightbulb, TrendingUp, Search, Type, Hash } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TIPS = [
  {
    icon: <Search className="w-4 h-4 text-primary" />,
    title: "Keyword Stuffing",
    content: "Don't stuff tags in your description. Write naturally while including your target keyword in the first 1-2 sentences."
  },
  {
    icon: <Type className="w-4 h-4 text-blue-500" />,
    title: "Title & Tags Alignment",
    content: "Your most important tags should also be present in your video title for maximum relevance."
  },
  {
    icon: <TrendingUp className="w-4 h-4 text-green-500" />,
    title: "Long-Tail Keywords",
    content: "Include specific, multi-word phrases (e.g., 'how to bake sourdough bread for beginners') rather than just broad terms."
  },
  {
    icon: <Hash className="w-4 h-4 text-purple-500" />,
    title: "Hashtag Limit",
    content: "YouTube ignores all hashtags if you use more than 60. Stick to 3-5 highly relevant ones."
  }
];

export function SEOTips() {
  return (
    <Card className="border-none shadow-md bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-500 fill-yellow-500/20" />
          SEO Pro Tips
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {TIPS.map((tip, idx) => (
          <div key={idx} className="flex gap-3 items-start group">
            <div className="mt-0.5 bg-background p-1.5 rounded-md border shadow-sm group-hover:scale-110 transition-transform">
              {tip.icon}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">{tip.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                {tip.content}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

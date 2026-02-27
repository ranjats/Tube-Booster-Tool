import { useState } from "react";
import { Copy, Hash, TrendingUp, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HashtagResult } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface HashtagCardProps {
  hashtags: HashtagResult[];
}

export function HashtagCard({ hashtags }: HashtagCardProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  if (!hashtags || hashtags.length === 0) return null;

  const handleCopy = () => {
    const textToCopy = hashtags.map(t => t.tag).join(" ");
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Hashtags Copied!",
      description: "Ready to paste into your description.",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <Card className="border-border/50 shadow-lg shadow-black/5 overflow-hidden h-full">
        <div className="h-1 w-full bg-gradient-to-r from-pink-500 via-rose-500 to-red-500" />
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <Hash className="w-5 h-5 text-rose-500" />
              Hashtags
            </CardTitle>
            <CardDescription className="mt-1">
              Optimized for discovery
            </CardDescription>
          </div>
          <Button 
            variant="secondary" 
            size="sm"
            className={copied ? "bg-green-600 text-white hover:bg-green-700" : ""}
            onClick={handleCopy}
          >
            {copied ? <CheckCircle2 className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
            {copied ? "Copied" : "Copy"}
          </Button>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {hashtags.map((item, idx) => (
              <Badge 
                key={item.tag}
                variant="secondary" 
                className={`px-3 py-1.5 text-sm font-medium transition-colors cursor-default ${
                  item.trending 
                    ? 'bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-900' 
                    : 'bg-background hover:bg-accent border border-border/50'
                }`}
              >
                {item.trending && <TrendingUp className="w-3 h-3 mr-1 inline" />}
                {item.tag}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 italic">
            Tip: YouTube only uses the first 3 hashtags above your title. Place your best ones first!
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

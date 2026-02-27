import { useState } from "react";
import { Copy, Download, Tags, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TagResult } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

interface TagCardProps {
  tags: TagResult[];
  topic: string;
}

export function TagCard({ tags, topic }: TagCardProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  if (!tags || tags.length === 0) return null;

  const handleCopy = () => {
    const textToCopy = tags.map(t => t.tag).join(", ");
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Tags Copied!",
      description: `Successfully copied ${tags.length} tags to clipboard.`,
      className: "border-primary",
    });
  };

  const handleExport = () => {
    const text = tags.map(t => t.tag).join(", ");
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${topic.replace(/\s+/g, '-')}-tags.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Exported!",
      description: "Tags saved as a .txt file.",
    });
  };

  const getVolumeColor = (volume: string) => {
    switch(volume) {
      case 'high': return 'bg-green-500/20 text-green-600 border-green-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-600 border-yellow-500/30';
      case 'low': return 'bg-slate-500/20 text-slate-500 border-slate-500/30';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="border-border/50 shadow-lg shadow-black/5 overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <Tags className="w-5 h-5 text-indigo-500" />
              SEO Tags
            </CardTitle>
            <CardDescription className="mt-1">
              Generated {tags.length} highly relevant tags
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={handleExport} title="Export to .txt">
              <Download className="w-4 h-4" />
            </Button>
            <Button 
              variant={copied ? "default" : "secondary"} 
              className={copied ? "bg-green-600 hover:bg-green-700" : ""}
              onClick={handleCopy}
            >
              {copied ? <CheckCircle2 className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? "Copied" : "Copy All"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {tags.map((item, idx) => (
                <motion.div
                  key={item.tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.02 }}
                >
                  <Badge 
                    variant="outline" 
                    className="px-3 py-1.5 text-sm font-medium bg-background hover:bg-accent/50 transition-colors border-border/60 flex items-center gap-2"
                  >
                    {item.tag}
                    <div className={`w-2 h-2 rounded-full ${
                      item.volume === 'high' ? 'bg-green-500' : 
                      item.volume === 'medium' ? 'bg-yellow-500' : 'bg-slate-300'
                    }`} title={`Search Volume: ${item.volume}`} />
                  </Badge>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="flex gap-4 mt-6 text-xs text-muted-foreground border-t pt-4">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500" /> High Volume</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-yellow-500" /> Medium Volume</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-slate-300" /> Low Volume</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

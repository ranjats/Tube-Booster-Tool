import { useState, useEffect } from "react";
import { Copy, FileText, CheckCircle2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface DescriptionCardProps {
  description: string;
}

export function DescriptionCard({ description: initialDesc }: DescriptionCardProps) {
  const { toast } = useToast();
  const [content, setContent] = useState(initialDesc);
  const [copied, setCopied] = useState(false);

  // Update internal state if props change (new generation)
  useEffect(() => {
    setContent(initialDesc);
  }, [initialDesc]);

  if (!initialDesc) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Description Copied!",
      description: "Successfully copied to clipboard.",
    });
  };

  const handleReset = () => {
    setContent(initialDesc);
  };

  const charCount = content.length;
  const wordCount = content.split(/\s+/).filter(w => w.length > 0).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <Card className="border-border/50 shadow-lg shadow-black/5 overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 to-cyan-500" />
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-500" />
              Smart Description
            </CardTitle>
            <CardDescription className="mt-1">
              Edit as needed before copying
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={handleReset} title="Reset to generated">
              <RefreshCw className="w-4 h-4" />
            </Button>
            <Button 
              variant={copied ? "default" : "secondary"} 
              className={copied ? "bg-green-600 hover:bg-green-700" : "bg-primary text-primary-foreground hover:bg-primary/90"}
              onClick={handleCopy}
            >
              {copied ? <CheckCircle2 className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? "Copied" : "Copy Content"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[300px] font-sans resize-y leading-relaxed p-4 bg-muted/30 focus-visible:ring-emerald-500 border-border/50 rounded-xl"
            placeholder="Generated description will appear here..."
          />
          <div className="flex justify-between items-center mt-3 text-xs text-muted-foreground px-1">
            <span>
              Fill in the bracketed placeholders [like this] before posting!
            </span>
            <div className="flex gap-4 font-mono">
              <span>{wordCount} words</span>
              <span className={charCount > 5000 ? "text-destructive font-bold" : ""}>
                {charCount} / 5000 chars
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

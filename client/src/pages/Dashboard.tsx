import { useState } from "react";
import { Wand2, Zap, LayoutPanelLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

import { Navbar } from "@/components/layout/Navbar";
import { SEOTips } from "@/components/seo/SEOTips";
import { HistorySidebar } from "@/components/history/HistorySidebar";
import { TagCard } from "@/components/generators/TagCard";
import { HashtagCard } from "@/components/generators/HashtagCard";
import { DescriptionCard } from "@/components/generators/DescriptionCard";

import { generateTags, generateHashtags, generateDescription } from "@/lib/generators";
import { useHistory } from "@/hooks/use-history";
import { TagResult, HashtagResult } from "@shared/schema";
import { motion } from "framer-motion";

export function Dashboard() {
  const { addHistoryItem } = useHistory();
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Form State
  const [topic, setTopic] = useState("");
  const [keyPoints, setKeyPoints] = useState("");
  const [channelInfo, setChannelInfo] = useState("");

  // Results State
  const [tags, setTags] = useState<TagResult[]>([]);
  const [hashtags, setHashtags] = useState<HashtagResult[]>([]);
  const [description, setDescription] = useState("");
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerateAll = async () => {
    if (!topic.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate network delay for effect
    await new Promise(r => setTimeout(r, 800));

    const newTags = generateTags(topic);
    const newHashtags = generateHashtags(topic);
    const newDesc = generateDescription(topic, keyPoints, channelInfo);

    setTags(newTags);
    setHashtags(newHashtags);
    setDescription(newDesc);
    setHasGenerated(true);

    addHistoryItem('all', topic, { tags: newTags, hashtags: newHashtags, description: newDesc });
    
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar - Desktop Only */}
        <aside className="hidden lg:block lg:col-span-3 space-y-6">
          <SEOTips />
          <HistorySidebar />
        </aside>

        {/* Main Content Area */}
        <div className="lg:col-span-9 space-y-8">
          
          {/* Master Input Card */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-none shadow-2xl bg-card/80 backdrop-blur-xl relative overflow-hidden">
              {/* Decorative background blob */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
              
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-display font-bold">SEO Generator Engine</h2>
                    <p className="text-muted-foreground text-sm">Enter your video details to generate optimized metadata</p>
                  </div>
                </div>

                <div className="grid gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="topic" className="text-sm font-semibold flex items-center gap-2">
                      Target Keyword / Video Topic <span className="text-destructive">*</span>
                    </Label>
                    <Input 
                      id="topic"
                      placeholder="e.g., How to make a chocolate cake" 
                      className="text-lg py-6 rounded-xl border-border/60 bg-background/50 focus-visible:ring-primary shadow-sm"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleGenerateAll()}
                    />
                  </div>

                  <Tabs defaultValue="basic" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 rounded-lg">
                      <TabsTrigger value="basic" className="rounded-md">Basic Setup</TabsTrigger>
                      <TabsTrigger value="advanced" className="rounded-md">Advanced (Description Details)</TabsTrigger>
                    </TabsList>
                    <TabsContent value="basic" className="mt-0">
                      {/* Empty space, keep UI clean if they just want tags */}
                    </TabsContent>
                    <TabsContent value="advanced" className="space-y-4 mt-4 bg-muted/20 p-4 rounded-xl border border-border/40">
                      <div className="space-y-2">
                        <Label htmlFor="points" className="text-xs font-medium">Key Points Covered (One per line)</Label>
                        <Textarea 
                          id="points"
                          placeholder="Ingredients needed\nMixing techniques\nBaking times" 
                          className="resize-none min-h-[100px]"
                          value={keyPoints}
                          onChange={(e) => setKeyPoints(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="channel" className="text-xs font-medium">Channel Info / Call to Action</Label>
                        <Input 
                          id="channel"
                          placeholder="Welcome to Baking 101! Don't forget to subscribe." 
                          value={channelInfo}
                          onChange={(e) => setChannelInfo(e.target.value)}
                        />
                      </div>
                    </TabsContent>
                  </Tabs>

                  <Button 
                    size="lg" 
                    className="w-full py-6 text-lg rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5 glow-red"
                    onClick={handleGenerateAll}
                    disabled={!topic.trim() || isGenerating}
                  >
                    {isGenerating ? (
                      <span className="flex items-center gap-2">
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        Analyzing & Generating...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 font-semibold">
                        <Wand2 className="w-5 h-5" />
                        Generate SEO Assets
                      </span>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Area */}
          {hasGenerated && (
            <div className="space-y-8 animate-in-fade pb-12">
              <div className="flex items-center gap-2 text-muted-foreground pb-2 border-b">
                <LayoutPanelLeft className="w-5 h-5" />
                <h3 className="font-medium">Generated Results</h3>
              </div>
              
              <TagCard tags={tags} topic={topic} />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <DescriptionCard description={description} />
                </div>
                <div className="md:col-span-1">
                  <HashtagCard hashtags={hashtags} />
                </div>
              </div>
            </div>
          )}

          {/* Mobile visible sidebars (stacked at bottom) */}
          <div className="lg:hidden space-y-6 mt-8">
             <SEOTips />
             <HistorySidebar />
          </div>

        </div>
      </main>
    </div>
  );
}

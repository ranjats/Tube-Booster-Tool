import { Clock, Trash2, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useHistory } from "@/hooks/use-history";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDistanceToNow } from "date-fns";

export function HistorySidebar() {
  const { history, clearHistory } = useHistory();

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'tags': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'description': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'hashtags': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'all': return 'bg-primary/10 text-primary border-primary/20';
      default: return 'bg-gray-500/10 text-gray-500';
    }
  };

  return (
    <Card className="border-none shadow-md bg-card/50 backdrop-blur-sm h-[calc(100vh-8rem)] flex flex-col">
      <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-lg flex items-center gap-2">
          <Clock className="w-5 h-5 text-muted-foreground" />
          Recent Activity
        </CardTitle>
        {history.length > 0 && (
          <Button variant="ghost" size="icon" onClick={clearHistory} className="h-8 w-8 text-muted-foreground hover:text-destructive">
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full px-6 pb-6">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center text-muted-foreground">
              <Clock className="w-8 h-8 mb-2 opacity-20" />
              <p className="text-sm">No recent activity</p>
              <p className="text-xs opacity-60">Your generations will appear here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((item) => (
                <div key={item.id} className="p-3 rounded-xl border bg-background/50 hover:bg-accent/50 transition-colors group cursor-default">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className={`text-[10px] uppercase tracking-wider ${getTypeColor(item.type)}`}>
                      {item.type}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">
                      {formatDistanceToNow(item.timestamp, { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-sm font-medium line-clamp-1 group-hover:text-primary transition-colors">
                    "{item.topic}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

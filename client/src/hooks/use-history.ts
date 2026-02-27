import { useLocalStorage } from './use-local-storage';
import { HistoryItem } from '@shared/schema';
import { v4 as uuidv4 } from 'uuid';

export function useHistory() {
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('yt-seo-history', []);

  const addHistoryItem = (type: HistoryItem['type'], topic: string, content: any) => {
    const newItem: HistoryItem = {
      id: uuidv4(),
      type,
      topic,
      content: JSON.stringify(content),
      timestamp: Date.now(),
    };

    setHistory((prev) => {
      const updated = [newItem, ...prev];
      // Keep only the last 5 items
      return updated.slice(0, 5);
    });
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return {
    history,
    addHistoryItem,
    clearHistory
  };
}

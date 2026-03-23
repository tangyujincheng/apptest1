import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Newspaper, TrendingUp, TrendingDown, Minus, Sparkles, ExternalLink, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { NewsItem, AiAnalysisResponse, Message } from '@/types';
import { fetchLatestUsStockNews, analyzeNewsWithAI } from '@/api';

export default function App() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setLoading(true);
    try {
      const data = await fetchLatestUsStockNews();
      setNews(data);
    } catch (error) {
      console.error('Failed to fetch news', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAIAnalysis = async (newsItem: NewsItem, index: number) => {
    setAnalyzingId(`${index}`);
    
    try {
      const analysis = await analyzeNewsWithAI(newsItem.title, newsItem.summary);
      
      const updatedNews = [...news];
      updatedNews[index] = {
        ...newsItem,
        aiAnalysis: JSON.stringify({
          ...analysis,
          analysis: analysis.analysis
        }),
        isAnalyzing: false,
      };
      
      setNews(updatedNews);
    } catch (error) {
      console.error('AI analysis failed', error);
    } finally {
      setAnalyzingId(null);
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'bullish': return 'bg-green-500/10 text-green-400 border-green-500/50';
      case 'bearish': return 'bg-red-500/10 text-red-400 border-red-500/50';
      default: return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/50';
    }
  };

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case 'bullish': return <TrendingUp className="w-4 h-4" />;
      case 'bearish': return <TrendingDown className="w-4 h-4" />;
      default: return <Minus className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Newspaper className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-yellow-300 bg-clip-text text-transparent">
                Finance News AI
              </h1>
              <p className="text-muted-foreground mt-1">
                美股新闻聚合 · AI专业分析 · 影响研判
              </p>
            </div>
          </div>
          <Button 
            variant="secondary" 
            onClick={loadNews}
            disabled={loading}
            className="gap-2"
          >
            <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
            刷新
          </Button>
        </div>
      </motion.div>

      <div className="space-y-6">
        <AnimatePresence>
          {loading ? (
            <>
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="p-6">
                    <Skeleton className="h-6 w-3/4 mb-4" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-5/6 mb-4" />
                    <div className="flex gap-2">
                      <Skeleton className="h-8 w-24" />
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </>
          ) : (
            news.map((item, index) => {
              const hasAnalysis = !!item.aiAnalysis;
              const isAnalyzing = analyzingId === `${index}`;
              let analysis: AiAnalysisResponse | null = null;
              
              if (item.aiAnalysis) {
                analysis = JSON.parse(item.aiAnalysis);
              }

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 overflow-hidden">
                    <div className="flex flex-col gap-4">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h2 className="text-xl font-semibold leading-tight mb-2">
                            {item.title}
                          </h2>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span>{item.source}</span>
                            <span>•</span>
                            <span>{item.publishedAt}</span>
                          </div>
                        </div>
                      </div>

                      {/* Summary */}
                      <p className="text-muted-foreground">
                        {item.summary}
                      </p>

                      {/* AI Analysis Badges */}
                      {hasAnalysis && analysis && (
                        <div className="flex flex-wrap gap-3">
                          <div className="flex flex-col gap-1">
                            <span className="text-xs text-muted-foreground">对股市影响</span>
                            <Badge className={cn("border px-3 py-1 flex items-center gap-1", getImpactColor(analysis.stockImpact))}>
                              {getImpactIcon(analysis.stockImpact)}
                              <span className="capitalize">{analysis.stockImpact}</span>
                            </Badge>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-xs text-muted-foreground">对债市影响</span>
                            <Badge className={cn("border px-3 py-1 flex items-center gap-1", getImpactColor(analysis.bondImpact))}>
                              {getImpactIcon(analysis.bondImpact)}
                              <span className="capitalize">{analysis.bondImpact}</span>
                            </Badge>
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-xs text-muted-foreground">对黄金影响</span>
                            <Badge className={cn("border px-3 py-1 flex items-center gap-1", getImpactColor(analysis.goldImpact))}>
                              {getImpactIcon(analysis.goldImpact)}
                              <span className="capitalize">{analysis.goldImpact}</span>
                            </Badge>
                          </div>
                        </div>
                      )}

                      {/* AI Analysis Detail */}
                      {hasAnalysis && analysis && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="bg-secondary/50 rounded-lg p-4 mt-2"
                        >
                          <div className="flex items-center gap-2 mb-2 text-sm font-medium text-primary">
                            <Sparkles className="w-4 h-4" />
                            AI 专业分析
                          </div>
                          <div className="text-sm text-muted-foreground whitespace-pre-line">
                            {analysis.analysis}
                          </div>
                        </motion.div>
                      )}

                      {/* Action Button */}
                      <div className="flex justify-end pt-2">
                        <Button
                          onClick={() => handleAIAnalysis(item, index)}
                          disabled={isAnalyzing}
                          className="gap-2"
                        >
                          {isAnalyzing ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              AI 分析中...
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-4 h-4" />
                              {hasAnalysis ? "重新分析" : "AI 分析"}
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      <footer className="mt-16 text-center text-sm text-muted-foreground">
        <p>
          Built with React + TypeScript + Tailwind CSS + shadcn/ui • 
          AI analysis powered by your coding plan
        </p>
      </footer>
    </div>
  );
}

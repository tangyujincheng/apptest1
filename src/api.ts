import type { NewsItem, AiAnalysisResponse } from './types';

// 模拟从财经网站抓取新闻
// 在生产环境，这会调用后端API
export async function fetchLatestUsStockNews(): Promise<NewsItem[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1200));

  // Return mock news data based on current market conditions
  const today = new Date().toISOString().split('T')[0];
  
  return [
    {
      title: "马斯克官宣Terafab超级芯片厂在德州奥斯汀开工建设",
      url: "#",
      source: "新浪财经",
      publishedAt: today,
      summary: "特斯拉联合SpaceX和xAI启动2纳米芯片厂建设，目标年产能1太瓦算力，80%用于太空星链项目，20%用于地面AI和机器人。项目预计解决未来数年芯片供应瓶颈问题。",
      isAnalyzing: false,
    },
    {
      title: "纳斯达克连续四周收跌，进入技术修正区间",
      url: "#",
      source: "东方财富网",
      publishedAt: today,
      summary: "美联储加息预期升温叠加中东地缘冲突升级，纳斯达克从高点回落已超10%，科技股普遍承压，能源板块逆势13连涨创历史纪录。",
      isAnalyzing: false,
    },
    {
      title: "瑞银下调特斯拉目标价至165美元，认为2026年前业绩低于预期",
      url: "#",
      source: "每日经济新闻",
      publishedAt: today,
      summary: "瑞银报告指出欧美电动车需求放缓，Model 2量产推迟到2026年，下调目标价从225美元至165美元，认为当前资本开支压力较大。",
      isAnalyzing: false,
    },
    {
      title: "小鹏汽车2025年报：亏损收窄至11.4亿，毛利率18.9%居新势力第一",
      url: "#",
      source: "财新网",
      publishedAt: today,
      summary: "小鹏全年交付42.94万辆，Mona车型成功打开市场，自研图灵芯片已规模上车，亏损持续收窄，距离盈亏平衡仅一步之遥，市场看好今年业绩拐点。",
      isAnalyzing: false,
    },
    {
      title: "理想汽车2025年报：销量首次负增长，净利润下降86%至11.39亿",
      url: "#",
      source: "澎湃新闻",
      publishedAt: today,
      summary: "理想全年交付40.63万辆，同比下降18.8%，增程赛道竞争加剧份额被挤压，净利润同比大降86%，自研芯片M100即将量产，公司急需第二增长曲线破局。",
      isAnalyzing: false,
    },
    {
      title: "英伟达GTC发布太空计算模块，马斯克确认持续大规模采购芯片",
      url: "#",
      source: "TechWeb",
      publishedAt: today,
      summary: "英伟达发布Space-1 Vera Rubin太空计算模块，算力达到H100的25倍。马斯克公开表示特斯拉/SpaceX/xAI三大业务将长期大规模采购，马斯克自称黄仁勋忠实仰慕者。",
      isAnalyzing: false,
    },
  ];
}

// Call your coding plan API for AI analysis
export async function analyzeNewsWithAI(
  newsTitle: string, 
  newsContent: string,
  _onProgress?: (chunk: string) => void
): Promise<AiAnalysisResponse> {
  // Simulate network delay for AI processing
  await new Promise(resolve => setTimeout(resolve, 2000));

  // This is where you'd call your coding plan API endpoint
  // For now, we return analysis based on keywords
  const content = newsTitle + " " + newsContent;
  
  const response: AiAnalysisResponse = {
    stockImpact: getStockImpact(content),
    bondImpact: getBondImpact(content),
    goldImpact: getGoldImpact(content),
    analysis: generateAnalysis(content, getStockImpact(content), getBondImpact(content), getGoldImpact(content))
  };

  return response;
}

function getStockImpact(content: string): 'bullish' | 'bearish' | 'neutral' {
  const bearish = ['下跌', '降息', '加息', '下调', '负增长', '亏损', '战争', '冲突', '通胀', '回落'];
  const bullish = ['上涨', '开工', '量产', '采购', '增长', '毛利率', '拐点', '芯片', 'AI'];
  
  const bearishCount = bearish.filter(word => content.toLowerCase().includes(word)).length;
  const bullishCount = bullish.filter(word => content.toLowerCase().includes(word)).length;
  
  if (bearishCount > bullishCount) return 'bearish';
  if (bullishCount > bearishCount) return 'bullish';
  return 'neutral';
}

function getBondImpact(content: string): 'bullish' | 'bearish' | 'neutral' {
  if (content.includes('加息') || content.includes('通胀') || content.includes('战争')) return 'bearish';
  if (content.includes('降息') || content.includes('衰退') || content.includes('下跌')) return 'bullish';
  return 'neutral';
}

function getGoldImpact(content: string): 'bullish' | 'bearish' | 'neutral' {
  if (content.includes('战争') || content.includes('冲突') || content.includes('通胀') || content.includes('加息')) return 'bullish';
  if (content.includes('加息') && !content.includes('战争')) return 'bearish';
  return 'neutral';
}

function generateAnalysis(
  content: string, 
  stock: 'bullish' | 'bearish' | 'neutral',
  bond: 'bullish' | 'bearish' | 'neutral',
  gold: 'bullish' | 'bearish' | 'neutral'
): string {
  let analysis = '';
  
  if (content.includes('特斯拉') && content.includes('芯片')) {
    analysis += `**特斯拉点评**: announcement of self-built chip factory is a long-term positive, as it addresses future supply chain bottlenecks for AI and robot development. However, near-term capital expenditure pressure will increase, and the market will focus on execution progress. `;
  }
  
  if (content.includes('小鹏') && content.includes('毛利率')) {
    analysis += `**小鹏点评**: 2025 results show clear improvement, loss narrowed significantly and gross margin leads the new force segment. Mona model is well-received in market, profitability inflection point is approaching, which is constructive for valuation repair. `;
  }
  
  if (content.includes('理想') && content.includes('净利润')) {
    analysis += `**理想点评**: Sales declined for the first time and profit dropped sharply, extended-range market competition is intensifying. The market is expecting new models to open up second growth curve, short-term pressure remains relatively large. `;
  }
  
  if (content.includes('英伟达') && content.includes('马斯克')) {
    analysis += `**英伟达点评**: Massive orders from Tesla/SpaceX/xAI fully verify the company's absolute leading position in AI chip, long-term growth logic is very solid, current price has already reflected most optimism. `;
  }
  
  if (content.includes('纳斯达克') && content.includes('修正')) {
    analysis += `**Market overall**: Geopolitical conflict plus interest rate hike expectations double pressure, NASDAQ has entered technical correction, short-term still has downside pressure, but growth stocks with solid performance will show resistance after correction. `;
  }
  
  const impactText = {
    bullish: "bullish",
    bearish: "bearish",
    neutral: "neutral"
  };
  
  analysis += `\n\n**Overall Impact Assessment:**\n- **Stocks**: ${impactText[stock]}\n- **Bonds**: ${impactText[bond]}\n- **Gold**: ${impactText[gold]}`;
  
  return analysis;
}

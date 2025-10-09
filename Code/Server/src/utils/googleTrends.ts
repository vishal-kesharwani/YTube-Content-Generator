const googleTrends=require('google-trends-api')
import logger from "../config/logger";

export async function getGoogleTrends(geo = "US") {
  try {
    const results = await googleTrends.dailyTrends({ geo });
    const parsed = JSON.parse(results);

    return parsed.default.trendingSearchesDays[0].trendingSearches
      .slice(0, 5)
      .map((item: any) => ({
        title: item.title.query,
        score: item.formattedTraffic,
        url: item.articles?.[0]?.url || null,
      }));
  } catch (err) {
    logger.error("Error fetching Google Trends: " + err);
    return [];
  }
}

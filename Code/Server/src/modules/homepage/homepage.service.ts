import { getGoogleTrends } from "../../utils/googleTrends";
//import { getYouTubeTrends } from "../../utils/youtubeApi";

export async function fetchTrendingTopics(niche?: string, country = "US") {
  const googleTrends = await getGoogleTrends(country);
  //const youtubeTrends = await getYouTubeTrends(country);

  const combined = [
    ...googleTrends.map((t: any) => ({ ...t, source: "GoogleTrends" })),
    //...youtubeTrends.map((t) => ({ ...t, source: "YouTube" })),
  ];

  return combined;
}

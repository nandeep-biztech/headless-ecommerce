"use server";

import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import { getFeaturedArtworks as getFeaturedArtworksAction } from "headless-artist-marketplace/actions";
import client from "@/lib/apiClient";

export async function getFeaturedArtworks(): Promise<ArtistMarketplaceAPI.GetFeaturedArtworksResponse> {
  return await getFeaturedArtworksAction(client(), fetchWithCache);
}

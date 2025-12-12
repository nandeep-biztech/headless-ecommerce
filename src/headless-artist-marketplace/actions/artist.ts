"use server";

import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import { getFeaturedArtists as getFeaturedArtistsAction } from "headless-artist-marketplace/actions";
import { getArtistFeaturedProducts as getArtistFeaturedProductsAction } from "headless-artist-marketplace/actions";
import client from "@/lib/apiClient";

export async function getFeaturedArtists(): Promise<ArtistMarketplaceAPI.GetFeaturedArtistsResponse> {
  return await getFeaturedArtistsAction(client(), fetchWithCache);
}

export async function getArtistFeaturedProducts(): Promise<ArtistMarketplaceAPI.GetArtistFeaturedProductsResponse> {
  return await getArtistFeaturedProductsAction(client(), fetchWithCache);
}
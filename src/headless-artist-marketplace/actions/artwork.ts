"use server";

import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import {
  getFeaturedArtworks as getFeaturedArtworksAction,
  getAllArtworks as getAllArtworksAction,
  getArtworkDetail as getArtworkDetailAction,
} from "headless-artist-marketplace/actions";
import client from "@/lib/apiClient";

export async function getFeaturedArtworks(): Promise<ArtistMarketplaceAPI.GetFeaturedArtworksResponse> {
  return await getFeaturedArtworksAction(client(), fetchWithCache);
}

export async function getAllArtworks(
  params?: ArtistMarketplaceAPI.GetAllArtworksRequest
): Promise<ArtistMarketplaceAPI.GetAllArtworksResponse> {
  return await getAllArtworksAction(client(), params || {});
}

export async function getArtworkDetail(
  params?: ArtistMarketplaceAPI.GetArtworkDetailRequest
): Promise<ArtistMarketplaceAPI.GetArtworkDetailResponse> {
  return await getArtworkDetailAction(client(), params || {});
}
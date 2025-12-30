"use server";

import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import {
  getBrandDetail as getBrandDetailAction,
  getBrandFeaturedProducts as getBrandFeaturedProductsAction,
  getBrandFilterPanel as getBrandFilterPanelAction,
  getBrandProductList as getBrandProductListAction,
  getBrandAllArtworks as getBrandAllArtworksAction,
} from "headless-artist-marketplace/actions";
import client from "@/lib/apiClient";

export async function getBrandDetail(
  payload: ArtistMarketplaceAPI.GetBrandDetailRequest
): Promise<ArtistMarketplaceAPI.GetBrandDetailResponse> {
  return await getBrandDetailAction(client(), fetchWithCache, payload);
}

export async function getBrandFeaturedProducts(
  payload: ArtistMarketplaceAPI.GetBrandFeaturedProductsRequest
): Promise<ArtistMarketplaceAPI.GetBrandFeaturedProductsResponse> {
  return await getBrandFeaturedProductsAction(
    client(),
    fetchWithCache,
    payload
  );
}

export async function getBrandFilterPanel(
  payload: ArtistMarketplaceAPI.GetBrandFilterPanelRequest
): Promise<ArtistMarketplaceAPI.GetBrandFilterPanelResponse> {
  return await getBrandFilterPanelAction(client(), fetchWithCache, payload);
}

export async function getBrandProductList(
  payload: ArtistMarketplaceAPI.GetBrandProductListRequest
): Promise<ArtistMarketplaceAPI.GetBrandProductListResponse> {
  return await getBrandProductListAction(client(), fetchWithCache, payload);
}

export async function getBrandAllArtworks(
  payload: ArtistMarketplaceAPI.GetBrandAllArtworksRequest
): Promise<ArtistMarketplaceAPI.GetBrandAllArtworksResponse> {
  return await getBrandAllArtworksAction(client(), fetchWithCache, payload);
}
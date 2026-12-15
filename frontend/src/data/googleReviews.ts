import raw from "./googleReviews.json";

/**
 * A single review exactly as the Google Places API returns it.
 * Nothing here is written by hand: the snapshot is produced by
 * `npm run reviews:fetch` and must never contain invented content.
 */
export interface GoogleReview {
  author: string;
  authorUrl: string | null;
  rating: number;
  /** Google's own relative string, e.g. "2 weeks ago". */
  relativeTime: string;
  text: string;
  publishTime: string | null;
  /** True when Google returned a translated copy rather than the original text. */
  translated: boolean;
}

export interface GoogleReviewsSnapshot {
  placeId: string;
  rating: number | null;
  userRatingCount: number | null;
  /** ISO date (yyyy-mm-dd) of the last successful fetch. */
  fetchedAt: string | null;
  reviews: GoogleReview[];
}

/**
 * Committed snapshot of the hospital's Google reviews.
 *
 * An empty snapshot is a valid state: the section then shows only the rating
 * and the link to Google, never placeholder or invented reviews.
 */
export const GOOGLE_REVIEWS = raw as GoogleReviewsSnapshot;

export const HAS_GOOGLE_REVIEWS = GOOGLE_REVIEWS.reviews.length > 0;

export const SHOW_GOOGLE_REVIEWS =
  HAS_GOOGLE_REVIEWS || GOOGLE_REVIEWS.rating !== null;

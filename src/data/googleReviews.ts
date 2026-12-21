export interface GoogleReview {
  id: string;
  reviewerName: string;
  reviewerContext?: string;
  rating: number;
  relativeDate: string;
  text: string;
}

/**
 * Verified Google Business Profile reviews for M/s. Venkatadri Industries.
 * Populate this array directly with real customer reviews from:
 * https://share.google/tQgOy5nPHafh1ewOv
 * When populated, ONLY these verified Google Reviews render in TestimonialsAndValues.
 */
export const GOOGLE_REVIEWS: GoogleReview[] = [];

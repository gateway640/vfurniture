import React, { createContext, useContext } from 'react';

export interface SeoPayload {
  title: string;
  description: string;
  canonical: string;
  ogType?: 'website' | 'product' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  robots?: string;
  schemas?: Record<string, unknown>[];
}

export interface HeadCollector {
  current?: SeoPayload;
}

const HeadCollectorContext = createContext<HeadCollector | null>(null);

export const HeadCollectorProvider: React.FC<{
  collector: HeadCollector;
  children: React.ReactNode;
}> = ({ collector, children }) => (
  <HeadCollectorContext.Provider value={collector}>{children}</HeadCollectorContext.Provider>
);

export const useHeadCollector = () => useContext(HeadCollectorContext);

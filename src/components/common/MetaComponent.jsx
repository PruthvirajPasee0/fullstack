import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";

export default function MetaComponent({ meta }) {
  return (
    <HelmetProvider>
      <Helmet>
        <title>{meta?.title}</title>
        <meta name="description" content={meta?.description} />

        {/* Open Graph */}
        <meta property="og:title" content={meta?.ogTitle || meta?.title} />
        <meta property="og:description" content={meta?.ogDesc || meta?.description} />
        <meta property="og:image" content={meta?.ogImage || "/images/vendor-banner.jpg"} />
      </Helmet>
    </HelmetProvider>
  );
}

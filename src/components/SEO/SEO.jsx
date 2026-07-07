import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, name, type }) => {
  return (
    <Helmet>
      { /* Standard metadata tags */ }
      <title>{title}</title>
      <meta name='description' content={description} />
      
      { /* OpenGraph tags */ }
      <meta property="og:type" content={type || "website"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      
      { /* Twitter Card tags */ }
      <meta name="twitter:creator" content={name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      
      { /* Canonical URL */ }
      <link rel="canonical" href={window.location.href} />

      { /* Schema.org JSON-LD */ }
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "name": "Pandith Saidev Astrology",
          "description": "Discover your true path with our premium astrological insights and spiritual guidance.",
          "image": "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=1200",
          "url": "https://lumina-astrology.com",
          "telephone": "+1-868-393-9666",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "2 Jubilee St",
            "addressLocality": "Tunapuna",
            "addressRegion": "Trinidad & Tobago",
            "postalCode": "",
            "addressCountry": "TT"
          },
          "priceRange": "$$$",
          "openingHours": "Mo-Su 09:00-20:00"
        })}
      </script>
    </Helmet>
  );
};

export default SEO;

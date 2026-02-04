import React from 'react';
import { HERO_DATA, CONTACT_INFO, SHAFA_PROFILE_URL, PRODUCTS, FAQS } from '../constants';

export const JsonLd: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "name": "The Candelierka",
        "image": PRODUCTS[0].image,
        "description": HERO_DATA.subtitle,
        "url": SHAFA_PROFILE_URL,
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "UA",
          "addressLocality": "Київ",
          "streetAddress": "пр.Бажана, 10"
        },
        "openingHours": "Mo-Fr 10:00-19:00",
        "priceRange": "$$"
      },
      {
        "@type": "Service",
        "serviceType": "Виготовлення свічок ручної роботи",
        "provider": {
          "@type": "LocalBusiness",
          "name": "The Candelierka"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": FAQS.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
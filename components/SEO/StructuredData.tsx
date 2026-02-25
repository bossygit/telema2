import React from 'react';

export function StructuredData() {
    const organizationData = {
        "@context": "https://schema.org",
        "@type": "NonGovernmentalOrganization",
        "name": "Fondation TELEMA",
        "url": "https://fondationtelema.cg",
        "logo": "https://fondationtelema.cg/logo.png",
        "description": "La Fondation TELEMA accompagne, forme et finance la nouvelle génération d'entrepreneurs congolais.",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Boulevard Denis Sassou N'Guesso, Immeuble CAP INFO",
            "addressLocality": "Brazzaville",
            "addressCountry": "CG"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+242-06-710-14-14",
            "contactType": "customer service"
        }
    };

    const educationalData = {
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        "name": "Incubateur TELEMA",
        "description": "Programme d'incubation pour jeunes entrepreneurs au Congo."
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(educationalData) }}
            />
        </>
    );
}

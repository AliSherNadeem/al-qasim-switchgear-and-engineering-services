import { siteConfig } from "@/lib/site-config";
import type { Product } from "@/lib/products";

export function getProductJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    ...(product.images.length > 0 && {
      image: product.images.map((image) => `${siteConfig.url}${image.src}`),
    }),
    brand: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

export function getProductBreadcrumbJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${siteConfig.url}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${siteConfig.url}/products/${product.slug}`,
      },
    ],
  };
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/logo.png`,
    logo: `${siteConfig.url}/logo.png`,
    telephone: siteConfig.phone.href.replace("tel:", ""),
    email: siteConfig.email.display,
    address: siteConfig.addresses.map(({ postal }) => ({
      "@type": "PostalAddress",
      ...postal,
      addressCountry: "PK",
    })),
    hasMap: siteConfig.addresses.find((address) => address.map)?.map?.href,
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.tiktok,
    ],
  };
}

// Central source of public business information. Confirm any changes with the owner.
export const business = {
  name: "Ashmiti Enterprise",
  googlePlaceId: process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID?.trim() || "ChIJray95kjJXzkR7anqsdFpZak",
  foundingYear: "2002",
  phone: "+91 98245 41183",
  phoneHref: "tel:+919824541183",
  secondaryPhone: "+91 98245 41188",
  email: "sales@ashmitienterprise.com",
  secondaryEmail: "info@ashmitienterprise.com",
  streetAddress: "403/A Lalita Tower, Dinesh Mill Road, Jetalpur",
  locality: "Vadodara",
  region: "Gujarat",
  postalCode: "390007",
  hoursNote: "Mon–Sat: 10:00 AM – 6:00 PM. Sunday: Closed (holiday).",
  formEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/xovgwkeq",
  socialLinks: [
    { name: "WhatsApp", href: "https://wa.me/919824541188" },
    { name: "X", href: "https://x.com/ashmitionline" },
    { name: "Facebook", href: "https://www.facebook.com/share/1CxG9TBUFA/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/ashmiti-enterprise/" },
  ],
};
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name}, ${business.streetAddress}, ${business.locality} ${business.postalCode}`)}&query_place_id=${encodeURIComponent(business.googlePlaceId)}`;

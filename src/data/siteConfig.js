export const siteConfig = {
  name: "Velnorix Manpower Pvt Ltd",
  shortName: "Velnorix",
  tagline: "Manpower. Recruitment. Security.",
  email: "Velnorixmanpower@gmail.com",
  // TODO: client se asli number lekar replace karna (format: 91XXXXXXXXXX)
  whatsappNumber: "919999999999",
  phone: "+91 99999 99999",
  address: "SCO 126, Top Floor, Phase 7, Sector 61, Mohali, Punjab - 160062",
  city: "Mohali, Punjab",
};

/*
  Social media links.
  TODO: Jab links ban jayein, "#" ki jagah asli URL daal dena.
  Example: url: "https://www.instagram.com/velnorixmanpower"
*/
export const socialLinks = [
  { key: "instagram", label: "Instagram", url: "#" },
  { key: "facebook", label: "Facebook", url: "#" },
  { key: "twitter", label: "X (Twitter)", url: "#" },
  { key: "linkedin", label: "LinkedIn", url: "#" },
];

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Recruitment", path: "/recruitment" },
  { label: "Security", path: "/security" },
  { label: "Dry Fruits", path: "/shop" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export const getWhatsAppLink = (message = "") =>
  `https://wa.me/${siteConfig.whatsappNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;
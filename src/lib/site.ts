/** Brand details. Change these once to rebrand the whole site. */
export const site = {
  name: "Citewise",
  email: "hello@your-company.example",
  company: "Your Company Pvt Ltd",
  address: "Registered office address, City, PIN",
  phone: "+91 00000 00000",
};

/** Placeholder prices — edit here. */
export const plans = [
  { id: "starter", name: "Starter", price: 999, blurb: "For one website or department.",
    features: ["1 AI agent", "2,000 messages a month", "Document uploads", "Basic chatbot customisation"] },
  { id: "professional", name: "Professional", price: 4999, blurb: "For growing teams with several sites.", featured: true,
    features: ["10 AI agents", "25,000 messages a month", "Image understanding", "Website URL crawling", "API integration", "Analytics"] },
  { id: "enterprise", name: "Enterprise", price: null, blurb: "For groups with many organisations.",
    features: ["Custom usage limits", "Multiple organisations", "Advanced integrations", "Dedicated support", "Custom branding"] },
] as const;

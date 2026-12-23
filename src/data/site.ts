export const links = {
  instagram: 'https://www.instagram.com/tandrews_style',
  // TODO: swap for Tamiko's own Kérastase storefront link, if she has one.
  shopKerastase: 'https://www.kerastase-usa.com',
};

export interface Service {
  /** Used in the /contact?visit= link, so keep it stable. */
  slug: string;
  name: string;
  price: number;
  addOn?: boolean;
  description: string;
  note?: string;
}

export interface ServiceGroup {
  title: string;
  services: Service[];
}

export const pages = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: links.instagram },
  { label: 'Contact', href: '/contact' },
];

export const serviceGroups: ServiceGroup[] = [
  {
    title: 'Haircuts & Styling',
    services: [
      {
        slug: 'haircut',
        name: 'Signature Haircut & Finish',
        price: 85,
        description:
          'A customized, precision haircut tailored to your bone structure, hair texture, and lifestyle. Every visit begins with an in-depth consultation, followed by a relaxing Kérastase shampoo ritual, bespoke cut, and a signature blowout or polished style so you leave feeling refreshed and confident.',
      },
      {
        slug: 'curl-finish',
        name: 'Curl Finish',
        price: 22,
        addOn: true,
        description:
          'Elevate your haircut or treatment with soft, editorial waves or defined, bouncy curls. Ideal if you are heading straight to dinner, an event, or simply want your style to last for days.',
      },
    ],
  },
  {
    title: 'Luxury Scalp & Hair Treatments',
    services: [
      {
        slug: 'fusio-dose',
        name: 'Kérastase Fusio-Dose Custom Ritual',
        price: 42,
        description:
          'An instant, bespoke hair transformation tailored to your exact needs in real time. Using concentrated active ingredients blended fresh at the bowl, this targeted treatment addresses dryness, dullness, breakage, or frizz in minutes—leaving hair noticeably softer, shinier, and deeply restored.',
        note: 'Available as a standalone service or add-on.',
      },
      {
        slug: 'mask',
        name: 'Luxury Mask Upgrade',
        price: 21,
        addOn: true,
        description:
          'Treat your hair to an extra dose of nourishment at the shampoo bowl. Paired with a relaxing scalp massage, a rich Kérastase masque is selected specifically for your hair type to replenish moisture, boost shine, and smooth the cuticle.',
      },
    ],
  },
];

export const services = serviceGroups.flatMap((group) => group.services);

/** What happens in the chair, in order. A step shows when its service is chosen. */
export const visitSteps: { text: string; service: string; unless?: string }[] = [
  { text: 'We talk through your hair, your routine and what you want', service: 'haircut' },
  { text: 'A relaxing Kérastase shampoo ritual', service: 'haircut' },
  { text: 'Your Fusio-Dose, blended fresh at the bowl', service: 'fusio-dose' },
  { text: 'A rich masque and a scalp massage', service: 'mask' },
  { text: 'Your cut, tailored to your texture and bone structure', service: 'haircut' },
  { text: 'A signature blowout or polished style', service: 'haircut', unless: 'curl-finish' },
  { text: 'Soft waves or bouncy curls to finish', service: 'curl-finish' },
];

/** Starting points for people who know what they want, but not what it's called. */
export const wishes = [
  { text: 'A new shape', visit: ['haircut'] },
  { text: 'Help with dry, dull or frizzy hair', visit: ['haircut', 'fusio-dose'] },
  { text: 'Hair that’s ready for dinner', visit: ['haircut', 'curl-finish'] },
  { text: 'A longer stay at the shampoo bowl', visit: ['haircut', 'mask'] },
];

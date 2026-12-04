// Instagram accounts shown ONLY on the /connect/ business card page (Brittany's request, Dec 2).
// Plain profile links, no tracking codes. Add a one-line "note" per account once Brittany says what Luminary does for it.
export type CardAccount = { name: string; handle: string; note?: string };

export const cardPortfolio: CardAccount[] = [
  { name: 'New Jersey Plastic Surgery', handle: 'newjerseyplasticsurgery' },
  { name: 'Justyna Nieradka PC-C', handle: 'justyna_aestheticpa' },
  { name: 'Dr. Matthew Chalfin', handle: 'drmatthewchalfin' },
  { name: 'Physio Sci Labs', handle: 'physiosci_labs' },
  { name: 'New Look New Life Cosmetic Surgery', handle: 'newlook_newlife' },
  { name: 'Bronze Aire', handle: 'bronzeaire' },
  { name: 'NuYou Wellness', handle: 'nuyouwellnessnj' },
  { name: 'Taylor Injects NJ', handle: 'taylor_injectsnj' },
  { name: 'The Dr. D and P Show', handle: 'thedrdandpshow' },
];

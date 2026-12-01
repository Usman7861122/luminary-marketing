// Landing pages for the kinds of practices Luminary serves, plus local SEO and websites.
// Plain words, no medical claims, no results or numbers that have not been confirmed.
export type Specialty = {
  slug: string;
  short: string;
  title: string; // page title without the brand
  description: string;
  heading: string;
  eyebrow: string;
  lede: string;
  image: string;
  position: string;
  intro: string[];
  problemsTitle: string;
  problems: [string, string][];
  doTitle: string;
  does: [string, string][];
  example: { title: string; text: string[] };
  faqs: [string, string][];
  cta: string;
};

export const specialties: Specialty[] = [
  {
    slug: 'med-spa-marketing',
    short: 'Med spas',
    title: 'Med Spa Marketing Agency',
    description: 'Marketing for med spas: social content, paid ads, local search and a front desk process that turns inquiries into booked treatments.',
    heading: 'Marketing for med spas',
    eyebrow: 'Who we serve',
    lede: 'A med spa wins on trust and on being easy to book. We help you look as premium as your treatment rooms and answer every inquiry well.',
    image: '/images/photos/laser-device.webp',
    position: '50% 40%',
    intro: [
      'Most med spas offer many treatments, and most of them compete with a spa on the next street. Patients compare feeds, reviews and prices in a few minutes, then book the place that feels the most trusted and the easiest to reach.',
      'Luminary Marketing works with owners and managers who want that choice to go their way. We plan the content, run the ads, tidy your local search profile and coach the team that answers the phone, so the work you pay for ends in a booked visit.',
    ],
    problemsTitle: 'Three problems we see in med spas',
    problems: [
      ['A feed that does not match the room', 'The treatment rooms look calm and premium, but the social posts are rushed, uneven or full of stock graphics. New patients judge the spa by the feed before they ever visit.'],
      ['Ads that bring clicks, not bookings', 'Offers go out without a clear next step, a fast landing page or a plan for who follows up. Money is spent and the front desk is left to guess which inquiries came from where.'],
      ['Inquiries that go cold', 'A message arrives at 8 pm, a call goes to voicemail, a follow-up is never sent. The patient books somewhere else the next morning.'],
    ],
    doTitle: 'What Luminary does for a med spa',
    does: [
      ['Content and reels', 'We plan, film and edit short videos and posts that show your team, your space and your treatments in a calm, honest way.'],
      ['Paid ads on Meta and Google', 'Campaigns built around the treatments you want to fill, with simple landing pages and clear tracking.'],
      ['Local search and Google profile', 'A complete profile, fresh photos and a steady way to ask happy patients for reviews.'],
      ['Phone and front desk coaching', 'Call scripts, follow-up steps and role play so your coordinators turn interest into appointments.'],
      ['Clear monthly reporting', 'You see inquiries, consultations and bookings in one place, and what we suggest doing next.'],
    ],
    example: {
      title: 'A simple example of how it fits together',
      text: [
        'Say you want to fill more slots for a new skin treatment. We would film a short video with your provider, run it as an ad to people near you, send them to a page that explains the treatment and lets them request a time, and set up a follow-up message so no request waits more than a few hours.',
        'This is an example of the method, not a client result. We share real numbers only when a client has approved them.',
      ],
    },
    faqs: [
      ['Do you work with one med spa per area?', 'We talk through your market on the first call. If we are already working with a close competitor, we will tell you.'],
      ['Can you start with only social media or only ads?', 'Yes. Many spas begin with one service and add more when they see what works.'],
      ['Do you promise a number of new patients?', 'No. Nobody can promise that honestly. We promise clear work, clear reporting and fast answers.'],
      ['Who owns the accounts and the content?', 'You do. Your ad accounts, profiles and content stay in your name.'],
    ],
    cta: 'Tell us about your spa',
  },
  {
    slug: 'plastic-surgery-marketing',
    short: 'Plastic surgery',
    title: 'Plastic Surgery Marketing',
    description: 'Marketing for plastic surgery practices: a premium brand, content, paid ads, local search and consultation follow-up that respects patients.',
    heading: 'Marketing for plastic surgery practices',
    eyebrow: 'Who we serve',
    lede: 'Patients choose a surgeon slowly and with care. We help your practice look credible, answer questions early and make the next step easy.',
    image: '/images/photos/surgeon-consult.webp',
    position: '50% 35%',
    intro: [
      'A plastic surgery patient may research for months before asking for a consultation. During that time they read your website, watch your videos, check your reviews and compare you with other surgeons. Every one of those moments either builds trust or loses it.',
      'Luminary Marketing is led by Brittany Garabedian, who has spent years inside plastic surgery and aesthetic practices. We bring that experience to your brand, your content and the way your team handles each inquiry.',
    ],
    problemsTitle: 'Three problems we see in surgical practices',
    problems: [
      ['A brand that feels like every other practice', 'Similar photos, similar words and similar promises make it hard for a patient to see why you are the right surgeon for them.'],
      ['Content that avoids the real questions', 'Patients want to know what a visit is like, who they will meet and what to expect. Pages and posts often say little about any of it.'],
      ['Consultation requests that stall', 'Requests wait for a reply, the follow-up is rushed and the patient who was ready last week is no longer interested.'],
    ],
    doTitle: 'What Luminary does for a surgical practice',
    does: [
      ['Brand and website direction', 'A clear voice and look, and a site that explains your approach in plain words.'],
      ['Educational content', 'Videos and posts that introduce the team and answer common questions, written to follow medical advertising rules.'],
      ['Paid ads and local search', 'Campaigns and a Google profile that reach people in your area who are already looking.'],
      ['Consultation process review', 'We look at how an inquiry moves from first message to consultation and remove the weak steps.'],
      ['Reporting you can read', 'A monthly view from lead to consultation, with plain suggestions.'],
    ],
    example: {
      title: 'A simple example of how it fits together',
      text: [
        'Suppose your practice wants more consultations for one procedure. We would help your surgeon record a short, calm explanation of the process, publish it on your site and social channels, support it with a small local ad, and set a rule that every request gets a personal reply within one business day.',
        'This is an example of the method, not a client result. We share real numbers only when a client has approved them.',
      ],
    },
    faqs: [
      ['Do you make medical claims in the content?', 'No. We keep the words factual and careful, and your surgeon approves everything before it goes live.'],
      ['Will you use patient photos?', 'Only with written patient consent and only if you ask for it. We never post patient details.'],
      ['Can you work with our current website?', 'Yes. We can improve what you have first and talk about a new site later if it makes sense.'],
      ['How much time will our team need to give?', 'Usually a short monthly call and a few hours of filming. We handle the planning and editing.'],
    ],
    cta: 'Talk to Brittany about your practice',
  },
  {
    slug: 'dermatology-marketing',
    short: 'Dermatology',
    title: 'Dermatology Marketing Services',
    description: 'Marketing for dermatology and cosmetic dermatology practices: clear education, local search, paid ads and a smooth path from inquiry to visit.',
    heading: 'Marketing for dermatology practices',
    eyebrow: 'Who we serve',
    lede: 'Dermatology practices often serve two kinds of patients at once. We help each one find the right door and book without friction.',
    image: '/images/photos/derm-exam.webp',
    position: '50% 40%',
    intro: [
      'Many dermatology practices offer medical visits, cosmetic treatments and sometimes both. The patient who needs a skin check and the patient who wants a cosmetic treatment search in different ways and need different messages.',
      'Luminary Marketing helps you speak to both without confusing either. We organize your services, improve how you appear in local search and build content that is simple to understand and careful in what it says.',
    ],
    problemsTitle: 'Three problems we see in dermatology',
    problems: [
      ['Medical and cosmetic messages mixed together', 'One page tries to talk to every patient, so none of them finds a clear answer or a clear next step.'],
      ['Little local visibility', 'The practice is good, but a patient searching nearby finds other names first, or finds an incomplete profile.'],
      ['A busy front desk and slow follow-up', 'Phone lines are full, messages wait and cosmetic inquiries get lost between medical appointments.'],
    ],
    doTitle: 'What Luminary does for a dermatology practice',
    does: [
      ['Clear service structure', 'Separate, simple paths for medical and cosmetic care, with plain explanations.'],
      ['Local search work', 'A complete Google profile, accurate listings and a steady flow of honest reviews.'],
      ['Educational content', 'Short videos and posts that introduce your providers and explain what a visit involves.'],
      ['Paid ads for cosmetic services', 'Campaigns for the treatments you want to grow, kept apart from medical care.'],
      ['Inquiry handling', 'A simple process so cosmetic requests get a fast, friendly reply.'],
    ],
    example: {
      title: 'A simple example of how it fits together',
      text: [
        'If you want to grow a cosmetic service, we would give it its own page, film a short introduction with the provider, run a local ad that points to that page, and set up a quick reply so each request is answered the same day.',
        'This is an example of the method, not a client result. We share real numbers only when a client has approved them.',
      ],
    },
    faqs: [
      ['Do you handle medical dermatology marketing too?', 'We focus on awareness, trust and booking. We keep medical information careful and have your providers approve it.'],
      ['Do you share patient information?', 'No. We do not ask for patient names or medical details, and the contact form tells visitors not to send them.'],
      ['Can you help with reviews?', 'Yes. We help you ask happy patients for reviews in an honest way and reply to them. We never write fake reviews.'],
      ['How soon will we see a difference?', 'Some changes help within weeks, such as a complete Google profile. Others, like search growth, take months. We tell you which is which.'],
    ],
    cta: 'Tell us about your practice',
  },
  {
    slug: 'dental-practice-marketing',
    short: 'Dental practices',
    title: 'Dental Practice Marketing',
    description: 'Marketing for dental and cosmetic dental practices: local search, patient-friendly content, paid ads and a phone process that books visits.',
    heading: 'Marketing for dental practices',
    eyebrow: 'Who we serve',
    lede: 'People pick a dentist close to home and one that feels friendly. We help your practice show up nearby and feel welcoming before the first visit.',
    image: '/images/stock/consult-aesthetic.webp',
    position: '50% 40%',
    intro: [
      'A dental patient usually starts with a simple search for a dentist near them. They look at the map, the stars, the photos and the first few lines on your website, then call one or two offices.',
      'Luminary Marketing helps cosmetic and general dental practices be easy to find and easy to trust. We tidy your online presence, create warm and clear content and help your team handle each new call well.',
    ],
    problemsTitle: 'Three problems we see in dental practices',
    problems: [
      ['An incomplete online profile', 'Old hours, few photos and no recent reviews make a good practice look uncertain to someone searching for the first time.'],
      ['Content that feels cold', 'Patients are often nervous. A feed with no faces and no warmth does little to help.'],
      ['New patient calls that do not convert', 'The phone rings during a busy hour, no one follows up and the caller books with the next office on the list.'],
    ],
    doTitle: 'What Luminary does for a dental practice',
    does: [
      ['Google profile and local search', 'Correct details, good photos, helpful posts and an easy way for patients to leave reviews.'],
      ['Friendly content', 'Short videos and posts that introduce the team and show what the office is like.'],
      ['Paid ads for new patients', 'Local campaigns for services such as cosmetic dentistry, with a simple page to request a visit.'],
      ['Phone process coaching', 'Scripts, follow-up and practice calls for the people who answer first.'],
      ['Plain reporting', 'See calls, requests and booked visits and what we plan next.'],
    ],
    example: {
      title: 'A simple example of how it fits together',
      text: [
        'If you want more cosmetic consultations, we would update your Google profile, film a short welcome video with your dentist, run a local ad to a page that explains the first visit, and give your front desk a short script for the new calls that come in.',
        'This is an example of the method, not a client result. We share real numbers only when a client has approved them.',
      ],
    },
    faqs: [
      ['Do you work with general dentists or only cosmetic?', 'Both. We tailor the plan to the services you want to grow.'],
      ['Do you need access to our patient records?', 'No. We never need patient records to do this work.'],
      ['Can you help with online reviews?', 'Yes. We help you ask for reviews in a fair way and reply to them with care.'],
      ['Is there a long contract?', 'We will explain the terms on your first call so you can decide with all the facts.'],
    ],
    cta: 'Tell us about your dental practice',
  },
  {
    slug: 'local-seo-and-websites',
    short: 'Local SEO and websites',
    title: 'Local SEO and Website Design',
    description: 'Local SEO and website design for aesthetic and medical practices: fast, clear sites and a complete Google profile that help patients find you.',
    heading: 'Local SEO and website design',
    eyebrow: 'Services',
    lede: 'Your website and Google profile are the first place most patients look. We make them fast, clear and easy to act on.',
    image: '/images/photos/analytics-dark.webp',
    position: '50% 45%',
    intro: [
      'When a patient searches for a treatment near them, two things decide what happens next: whether your practice appears, and whether the page they land on makes sense. Local SEO is the work that helps with the first. Website design and writing help with the second.',
      'Luminary Marketing builds both with one plan, so what you say on your site matches what people find in search, on the map and on social media.',
    ],
    problemsTitle: 'Three problems we see',
    problems: [
      ['A site that is slow or hard to use on a phone', 'Most patients visit from a phone. If the page is slow or the booking button is hard to find, they leave.'],
      ['A Google profile that is not finished', 'Missing services, old hours and few photos make it harder to appear and harder to trust.'],
      ['Pages that do not match what people search for', 'Treatments are listed in one long page or in clinical words, so search engines and patients cannot tell what you offer.'],
    ],
    doTitle: 'What Luminary does',
    does: [
      ['Website planning and design', 'A clear structure, calm design and a visible way to book or call on every page.'],
      ['Writing in plain words', 'Pages that explain each service and answer the questions patients ask.'],
      ['Local SEO', 'Google profile setup, accurate listings and steady, honest review requests.'],
      ['Speed and accessibility', 'Fast pages, readable text and keyboard-friendly design, checked before launch.'],
      ['Tracking set up with your approval', 'Simple measurement of calls, form sends and page visits, once you are ready to use it.'],
    ],
    example: {
      title: 'A simple example of how it fits together',
      text: [
        'For a practice that offers five treatments, we would give each treatment its own short page, link them from one clear services page, make sure the Google profile lists the same treatments, and place a booking button where a phone user can reach it with one thumb.',
        'This is an example of the method, not a client result. We share real numbers only when a client has approved them.',
      ],
    },
    faqs: [
      ['Do I need a new website?', 'Not always. We look at what you have and tell you if small changes are enough.'],
      ['How long does local SEO take?', 'Some fixes help within weeks. Growth in search is usually a matter of months, and we say so plainly.'],
      ['Will you move my existing pages?', 'Yes. We keep good pages and set up redirects so you do not lose visitors.'],
      ['Who owns the website?', 'You do. The site, domain and accounts stay in your name.'],
    ],
    cta: 'Ask about your website',
  },
];

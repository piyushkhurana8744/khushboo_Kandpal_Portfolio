// Everything written on the site lives in this file.
// Change text, numbers or links here; the design updates by itself.

export const person = {
  name: "Khushboo Kandpal",
  role: "Social media executive",
  city: "Noida",
  email: "kandpalkhushbu@gmail.com",
  phone: "+91 9311988962",
  linkedin: "https://www.linkedin.com/in/khushboo-kandpal-0b017918a",
  instagram: "https://www.instagram.com/kandpalkhushboo_official/",
  instagramHandle: "@kandpalkhushboo_official",
  resume: "/Khushboo-Kandpal-Resume.pdf",
  canva: "https://canva.link/kandpalkhushboo",
};

export type Stat = { value: string; label: string };
export type List = { title: string; items: string[] };

// Headings and short lines, in page order.
export const copy = {
  metaDescription: "Portfolio of Khushboo Kandpal: reels with 1M+ views, beauty and education brand work, Meta Ads and influencer campaigns.",
  heroNote: "hi, it’s me!",
  aboutNote: "content that connects!",
  wallNote: "a few things I’ve worked on",
  reelsNote: "scroll to swipe",
  peakNote: "best time to post!",
  contactNote: "say hi!",
  heroLine: "In 30 days, my Instagram page got 3.9M+ views, and 98.7% of them came from people who weren’t following me. I do the same kind of work for brands.",
  reelsTitle: "Six reels, 4.6M+ views",
  insightsTitle: "30 days on my page",
  insightsSource: "From Instagram Insights, December 2026.",
  viewsChart: "Who the views came from",
  interactionsChart: "Who liked, shared, saved and commented",
  hoursChart: "When my followers are online: mostly 12 to 9 PM, with a peak at 6 PM",
  jobsTitle: "Where I’ve worked",
  previous: "Previous",
  next: "Next",
  storyWatch: "Watch the reel",
  storyPause: "Pause",
  storyPlay: "Play",
  storyMore: "Everything I did here",
  campaignsTitle: "Campaigns and client work",
  expertiseTitle: "Where creativity meets strategy",
  strategyTitle: "How I plan a page",
  strategyLede: "Who it’s for, what we talk about, how we sound, and how a viewer becomes a customer.",
  calendarTitle: "A week, planned",
  calendarLede: "Week 4 of my July 2026 content calendar.",
  whyTitle: "Why hire me",
  skillsTitle: "Skills and tools",
  educationTitle: "What I studied",
  contactTitle: "Let’s work together",
  contactLede: "Let’s create content that connects, engages and grows. I’m open to full-time roles, freelance projects and brand collaborations.",
};

export const about = {
  title: "About me",
  image: "/images/khushboo-blazer-sticker.webp",
  alt: "Khushboo Kandpal smiling in a black blazer",
  lead: "I’m a social media executive, digital marketer and content creator who turns ideas into content that connects, engages and delivers results. I combine creativity with strategy: trends, audience psychology, platform algorithms and performance analytics.",
  more: "Alongside marketing, I’m building my personal brand with trend-driven content. My goal is to grow my Instagram community to 1.4M+ followers. I enjoy experimenting, reading the insights and learning, so brands can grow through content people genuinely want to watch and share.",
  expertise: ["Social media marketing", "Content creation", "Instagram growth", "Content strategy", "Trend research", "SEO", "Digital marketing", "Analytics", "AI tools", "Brand storytelling", "Community building"],
};

export type Reel = { title: string; views: number; label: string; image: string; alt: string; href?: string };

// Add href: "https://www.instagram.com/reel/..." to make a cover clickable.
export const reels: Reel[] = [
  { title: "Let's style each other", views: 1_500_000, label: "1.5M", image: "/images/reel-lets-style-each-other.jpg", alt: "Khushboo talking to camera in a shoe store" },
  { title: "Katran Market", views: 1_300_000, label: "1.3M", image: "/images/reel-katran-market.jpg", alt: "Close-up of an embroidered silver lehenga" },
  { title: "Sarojini Nagar", views: 1_100_000, label: "1.1M", image: "/images/reel-sarojini-nagar.jpg", alt: "Khushboo checking a denim dress at a market stall" },
  { title: "Relatable content", views: 627_000, label: "627K", image: "/images/reel-relatable-content.jpg", alt: "Khushboo adjusting a blazer in a glass doorway" },
  { title: "Janpath Market", views: 103_000, label: "103K", image: "/images/reel-janpath-market.jpg", alt: "Clothes hanging outside a stall in Janpath" },
  { title: "Ethnic wear", views: 31_200, label: "31.2K", image: "/images/reel-ethnic-wear.jpg", alt: "Collage of bridal lehenga looks" },
];

export const reelStats: Stat[] = [
  { value: "4.6M+", label: "views on six reels" },
  { value: "3", label: "reels above 1M" },
  { value: "1.5M", label: "views on the top reel" },
  { value: "770K+", label: "average views per reel" },
];

export const reelNotes: List[] = [
  { title: "What goes into these reels", items: ["A hook within the first 3 seconds", "Trending audio with cinematic transitions", "Budget finds, outfit ideas and shopping tips", "A strong call to action to save and share"] },
  { title: "What they’re about", items: ["Street shopping", "Market guides", "Budget fashion", "Outfit ideas", "Relatable content", "Styling reels", "Ethnic wear", "Trends"] },
];

// From the Instagram Insights screenshots, December 2026.
export const insights = {
  rows: [
    { value: "3,956,422", label: "views" },
    { value: "2,428,205", label: "viewers" },
    { value: "112,770", label: "interactions" },
    { value: "23,957", label: "profile visits" },
    { value: "3,983", label: "followers, up from 1,563" },
  ],
  followersBefore: 1563,
  followersNow: 3983,
  nonFollowerViews: 98.7,
  nonFollowerInteractions: 83.8,
  notes: [
    { value: "2.5x", label: "follower growth, organically" },
    { value: "99.2%", label: "of views came from reels" },
    { value: "99.8%", label: "of interactions came from reels" },
    { value: "85,342", label: "accounts engaged" },
    { value: "3,885,734", label: "views on Instagram" },
    { value: "70,688", label: "views on Facebook" },
    { value: "192", label: "external link taps" },
  ],
  activeTimes: [
    { hour: "12 AM", followers: 478 },
    { hour: "3 AM", followers: 201 },
    { hour: "6 AM", followers: 760 },
    { hour: "9 AM", followers: 1086 },
    { hour: "12 PM", followers: 1322 },
    { hour: "3 PM", followers: 1365 },
    { hour: "6 PM", followers: 1468 },
    { hour: "9 PM", followers: 1368 },
  ],
};

export type Cover = { title: string; views?: string; image: string; alt: string; href?: string };
export type Job = { role: string; company: string; dates: string; intro: string; points: string[]; covers?: Cover[]; /** The cover files are too small to fill a phone screen. */ smallPhotos?: boolean; /** A headline result shown in its own panel. The first stat is the biggest. */ spotlight?: { title: string; text: string; stats: Stat[]; how: string[] }; steps?: { name: string; text: string }[]; facts?: Stat[]; stats?: Stat[]; lists?: List[] };

const ig = (id: string) => `https://www.instagram.com/reel/${id}/`;

export const jobs: Job[] = [
  {
    role: "Social media and influencer marketing executive",
    company: "Suroskie Beauty",
    dates: "December 2025 to now",
    intro: "I run Instagram and Facebook for this beauty and skincare brand, and I'm often in front of the camera too. I've featured in 15+ of its reels, which have crossed 2.5M views together.",
    spotlight: {
      title: "Influencer marketing",
      text: "I run the brand's influencer campaigns, from finding the right creators to the final reel. They have also brought in revenue for the brand.",
      stats: [
        { value: "500M+", label: "views from influencer campaigns" },
        { value: "100+", label: "creators locked in" },
      ],
      how: ["Shortlist by niche and engagement", "Lock and onboard", "Script and brief", "Run the shoot", "Reuse UGC in posts and ads"],
    },
    points: [
      "Plan the monthly calendar: reels, carousels, Stories, launches, festive and sale campaigns.",
      "Run Meta Ads: set up audiences, pick creatives and copy, then pause or scale based on results.",
      "Shortlist and onboard influencers by niche, audience fit and engagement rate.",
      "Write scripts for influencer reels and branded videos.",
      "Handle brand shoots from planning and creator coordination to on-set work and final delivery.",
      "Design post, carousel, Story and ad creatives in Canva, following brand guidelines.",
      "Reuse creator UGC in posts and ads.",
      "Track reach, engagement, follower growth and ad results, and share reports with the team.",
    ],
    facts: [
      { label: "Location", value: "Sahibabad, Uttar Pradesh" },
      { label: "Platforms", value: "Instagram and Facebook" },
      { label: "Tools", value: "Canva, Meta Ads Manager, Meta Business Suite" },
    ],
    stats: [
      { value: "2.5M+", label: "views on reels I feature in" },
      { value: "494K", label: "views on the top reel" },
      { value: "160K+", label: "average views per reel" },
      { value: "15+", label: "reels featured in" },
    ],
    lists: [
      { title: "What I make", items: ["Reels", "Carousels", "Stories", "Festive campaigns", "Product launches", "Sale campaigns", "Creator UGC"] },
    ],
    steps: [
      { name: "Plan", text: "Calendar, launches and festive campaigns" },
      { name: "Create", text: "Creatives, scripts, shoots and creator briefs" },
      { name: "Promote", text: "Organic posts, influencers and Meta Ads" },
      { name: "Measure", text: "Reach, engagement and ad results" },
    ],
    covers: [
      { title: "Korean TXA cream", views: "494K", image: "/images/suroskie-txa-cream.jpg", alt: "Khushboo applying face cream for a Suroskie reel", href: "https://www.instagram.com/reel/Dc0_KYSyB_I/" },
      { title: "Karwa Chauth", views: "31.6K", image: "/images/suroskie-karwa-chauth.jpg", alt: "A couple in festive clothes in a Karwa Chauth reel", href: "https://www.instagram.com/p/DfAPDj6PCFr/" },
      { title: "Festive gifting", views: "29.6K", image: "/images/suroskie-gifting.jpg", alt: "A couple opening a pink Suroskie gift box", href: "https://www.instagram.com/p/DckFByeTzvI/" },
      { title: "Diwali shoot", views: "17K", image: "/images/suroskie-diwali.jpg", alt: "Khushboo holding a thali of products in a red outfit", href: "https://www.instagram.com/p/Dfbk0mQtEmx/" },
      { title: "Besties day out", image: "/images/suroskie-besties.jpg", alt: "Khushboo and a friend in a car with products and snacks", href: "https://www.instagram.com/p/Dcv3uShmAci/" },
    ],
  },
  {
    role: "Social media executive",
    company: "Delhi Institute of Digital Marketing (DIDM)",
    dates: "September 2024 to November 2025",
    intro: "I looked after the institute's Instagram, Facebook, YouTube and LinkedIn pages, with content built around batch launches, admissions, events and placement drives.",
    points: [
      "Made ad creatives, short videos and copy for Meta lead campaigns that brought course enquiries to the admissions team.",
      "Shot and edited student testimonials and placement stories.",
      "Covered batch launches, workshops and campus events with same-day Stories and reels.",
      "Replied to comments and DMs, and passed warm leads to counsellors.",
      "Reported every month on reach, engagement and top posts.",
      "Planned reel concepts, researched trending audio and formats, and helped with scripts and visual storytelling.",
      "Worked with trainers, students and the marketing team, and kept the brand consistent across every post.",
    ],
    stats: [
      { value: "6+", label: "reels created" },
      { value: "100K+", label: "total views" },
      { value: "6K+", label: "engagement" },
      { value: "25K+", label: "average reach" },
    ],
    lists: [
      { title: "Top reel", items: ["31K+ views", "700+ likes", "200+ comments", "350+ shares", "180+ saves", "5% engagement rate"] },
      { title: "What the content was for", items: ["Brand awareness", "Admissions and new batches", "Audience engagement", "Trust through real student experiences", "Interactive formats"] },
      { title: "What it did for the institute", items: ["Showed its learning environment and culture", "Improved visibility among prospective students", "Supported admission campaigns with promotional videos", "Built a more relatable brand online"] },
    ],
    smallPhotos: true,
    covers: [
      { title: "Teachers' Day", views: "31.3K", image: "/images/didm-teachers-day.jpg", alt: "Collage of teachers and students acting out a scene", href: ig("DOLptyrEerK") },
      { title: "Student engagement", views: "13.9K", image: "/images/didm-student-engagement.jpg", alt: "A team member peeking around an office door", href: ig("DOdpBXxEVTe") },
      { title: "Guess the voice", views: "6.3K", image: "/images/didm-guess-the-voice.jpg", alt: "Khushboo hosting a classroom challenge", href: ig("DON8t2oktr2") },
      { title: "Placement drive", views: "4K", image: "/images/didm-placement-drive.jpg", alt: "Students at a placement drive", href: ig("DKhNlKqMGYU") },
      { title: "New batch opening", image: "/images/didm-new-batch.jpg", alt: "Staff cutting a cake in a classroom", href: ig("DOQTBVZDbIb") },
      { title: "Batch closing", image: "/images/didm-batch-closing.jpg", alt: "Students holding certificates", href: ig("DPWNfjPgZet") },
    ],
  },
  {
    role: "Talent acquisition executive",
    company: "IndiaMART",
    dates: "February 2023 to August 2024",
    intro: "I sourced and screened candidates, scheduled interviews and sent weekly hiring reports. The follow-up skills I built here are the ones I now use with creators and agencies.",
    points: [],
  },
];

export type Campaign = { name: string; what: string; figure: string; figureLabel: string; image?: string; alt?: string; wide?: boolean; goal: string; did: string; extra?: string; extraLabel?: string; links?: { label: string; href: string }[]; challenge?: string; stats?: Stat[]; lists?: List[]; gallery?: { image: string; alt: string }[]; galleryWide?: boolean; looks?: boolean };

export const campaigns: Campaign[] = [
  {
    name: "Libas", what: "Diwali collection reel, paid collaboration", figure: "18.3K", figureLabel: "views",
    looks: true,
    gallery: [
      { image: "/images/libas-look-orange.jpg", alt: "Rust orange embroidered kurta set with a matching dupatta" },
      { image: "/images/libas-look-lilac.jpg", alt: "Lilac festive set with an embellished top and gold border" },
      { image: "/images/work-libas.jpg", alt: "Khushboo picking up a purple Libas shopping bag at the store counter" },
      { image: "/images/libas-look-olive.jpg", alt: "Olive green printed lehenga with a matching dupatta" },
      { image: "/images/libas-look-yellow.jpg", alt: "Yellow kurta set with floral trousers and a gold-edged dupatta" },
    ],
    goal: "Tell shoppers that the Diwali collection had reached Libas stores, with outfits for every budget.",
    did: "I featured in an Instagram reel shot at a Libas store. The caption covers the range, the offers and which stores have them, and sends people to the link in bio.",
    lists: [
      { title: "What the reel promoted", items: ["Kurta sets", "Sarees", "Diwali outfits from Rs. 499", "Up to 40% off"] },
      { title: "Stores with the Rs. 499 offer", items: ["Lajpat Nagar", "Krishna Nagar", "North India Mall, Ghaziabad"] },
      { title: "States with Libas stores", items: ["Delhi", "Gujarat", "Haryana", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "Uttarakhand"] },
    ],
  },
  {
    name: "Hair Cafe Salon", what: "Instagram content for a local salon", figure: "735,320", figureLabel: "views on one reel",
    goal: "The salon had good services but no steady social media presence. It needed local people to notice it and book.",
    did: "I researched competitors, planned content themes, designed the posts, wrote captions and planned reels around hair transformations, before-and-afters and client stories.",
    stats: [
      { value: "570,526", label: "accounts reached" }, { value: "13.8K", label: "likes" }, { value: "4.4K", label: "shares" }, { value: "2.1K", label: "saves" }, { value: "152", label: "reposts" }, { value: "29", label: "comments" }, { value: "287", label: "follows" }, { value: "8s", label: "average watch time" },
    ],
    gallery: [
      { image: "/images/salon-hair-wash.jpg", alt: "A client laughing during a hair wash" }, { image: "/images/salon-blow-dry.jpg", alt: "Mirror selfie during a blow-dry" }, { image: "/images/salon-mirror.jpg", alt: "Mirror selfie showing styled hair" }, { image: "/images/salon-facial.jpg", alt: "A client getting a head massage" }, { image: "/images/salon-brushing.jpg", alt: "Close-up of hair being blow-dried" },
    ],
    lists: [
      { title: "Content plan", items: ["Hair transformation reels", "Before-and-after posts", "Client testimonials", "Trending audio reels", "Service highlights", "Hair care tips", "Festival offers"] },
      { title: "What I learned", items: ["Consistent branding builds customer trust.", "Before-and-after visuals get more engagement.", "Educational content improves retention.", "Trending reels increase discoverability.", "Client testimonials strengthen credibility."] },
      { title: "Tools", items: ["Canva", "Instagram", "CapCut", "ChatGPT", "Meta AI"] },
    ],
    links: [{ label: "Watch the reel", href: ig("DYkGehBy_F5") }],
  },
  {
    name: "Delhi street shopping", what: "A reel series on three Delhi markets", figure: "96,530", figureLabel: "views on one reel",
    image: "/images/work-delhi-street-shopping.jpg", alt: "Khushboo browsing shirts at Sarojini Nagar",
    goal: "Show people where to find good outfits on a budget in Sarojini Nagar, Lajpat Nagar and Janpath.",
    did: "I scouted each market, planned the shoots, filmed and edited the reels in CapCut, with a hook in the first three seconds and a reason to save or share at the end.",
    extraLabel: "Why I made it",
    extra: "Street shopping is one of my favourite hobbies, so the series shows my own finds, styling ideas and bargains.",
    stats: [
      { value: "83,638", label: "accounts reached" }, { value: "11s", label: "average watch time" }, { value: "30", label: "follows" }, { value: "15,093", label: "views on a second reel" }, { value: "11,547", label: "accounts reached by it" },
    ],
    lists: [
      { title: "Sarojini Nagar", items: ["Affordable fashion", "Trendy clothing", "Street shopping"] },
      { title: "Lajpat Nagar", items: ["Ethnic wear", "Accessories", "Footwear"] },
      { title: "Janpath", items: ["Boho fashion", "Handmade jewellery", "Vintage accessories"] },
      { title: "In every reel", items: ["Hidden stores", "Outfit inspiration", "Shopping tips", "Cinematic transitions", "Trending audio"] },
    ],
    links: [{ label: "Watch Sarojini Nagar", href: ig("DbTIfoTS8Cz") }, { label: "Watch Lajpat Nagar", href: ig("DbBF_qnSGab") }, { label: "Watch Janpath", href: ig("DZXkIxcyVXn") }],
  },
  {
    name: "NEWME", what: "Fashion styling reel with affiliate links", figure: "2,847", figureLabel: "likes",
    image: "/images/work-newme.jpg", alt: "Khushboo making a heart with her hands in a NEWME top",
    goal: "Make a styling reel that feels like a friend's recommendation, not an ad.",
    did: "I kept the styling natural, used trending audio and quick transitions, wrote the caption and call to action, and tracked clicks in the affiliate dashboard.",
    challenge: "Fashion content is everywhere on Instagram, so the hard part was making the reel feel authentic instead of promotional.",
    stats: [
      { value: "3K", label: "reach" }, { value: "420", label: "saves" }, { value: "310", label: "shares" }, { value: "156", label: "clicks" },
    ],
    lists: [
      { title: "Content pillars", items: ["Outfit of the day reels", "Trending audio and fashion transitions", "Relatable fashion humour", "Styling tips and hacks", "Unboxing and haul videos", "Affiliate link calls to action"] },
      { title: "What I learned", items: ["Trending audio reels outperform static content 5x in reach.", "Relatable hooks in the first 2 seconds boost watch time.", "UGC-style content builds trust and drives affiliate clicks.", "Consistent posting, 6 reels a week, compounds growth.", "Fashion transitions with trending audio get shared more."] },
    ],
    links: [{ label: "Watch the reel", href: ig("DZutXxSy0Z2") }],
  },
  {
    name: "Pratham Niwas", what: "On-camera presenter for a property video, paid", figure: "3,150+", figureLabel: "views",
    image: "/images/work-pratham-niwas.jpg", alt: "Khushboo presenting a flat in a grey blazer",
    goal: "Walk home buyers through a flat on video.",
    did: "I presented every section of the flat on camera, pointed out its features and worked with the production team during the shoot.",
    stats: [
      { value: "420+", label: "likes" }, { value: "85+", label: "comments" }, { value: "120+", label: "shares" }, { value: "95+", label: "saves" }, { value: "2.8K+", label: "reach" },
    ],
    lists: [
      { title: "What the video shows", items: ["Balcony view", "Modern kitchen", "Luxury bedrooms", "Premium interiors", "Parking facility", "Prime location"] },
      { title: "Skills used", items: ["On-camera hosting", "Commercial modelling", "Property presentation", "Visual storytelling", "Client collaboration"] },
    ],
    links: [{ label: "Watch the video", href: "https://www.instagram.com/p/DaFL7GxheeC/" }],
  },
  {
    name: "Balaji Developers", what: "Presenter and model for a property shoot, paid", figure: "Paid", figureLabel: "client project",
    image: "/images/work-balaji-developers.jpg", alt: "Khushboo greeting viewers inside a furnished flat", wide: true,
    goal: "Present a residential project to home buyers.",
    did: "I modelled for the campaign and guided viewers through the rooms, working with the photographers and videographers on set.",
    extra: "The campaign positioned the property as a premium lifestyle home and attracted interest from qualified buyers.",
    galleryWide: true,
    gallery: [
      { image: "/images/balaji-presenting.jpg", alt: "Khushboo presenting inside the flat" }, { image: "/images/balaji-bedroom.jpg", alt: "Khushboo showing a bedroom wardrobe" }, { image: "/images/balaji-living-room.jpg", alt: "Living room with a chandelier" }, { image: "/images/balaji-building.jpg", alt: "The building lit up in the evening" },
    ],
    lists: [
      { title: "What the shoot shows", items: ["Living room", "Modern kitchen", "Premium bedrooms", "Elegant bathrooms", "Natural lighting", "Balcony view", "Parking facilities", "Lifestyle amenities", "Prime location"] },
      { title: "My roles", items: ["Commercial model", "Property presenter", "Brand representative", "Lifestyle model", "On-camera talent"] },
    ],
  },
  {
    name: "Delhi Hot Divas", what: "Event promotion reel and photoshoot, paid", figure: "2.8K+", figureLabel: "views",
    image: "/images/work-delhi-hot-divas.jpg", alt: "Khushboo speaking to camera in a promotional reel",
    goal: "Get people to notice and attend a fashion event.",
    did: "I was the featured model in the event's Instagram reel and promotional photoshoot, working with the photographers and videographers.",
    stats: [
      { value: "380+", label: "likes" }, { value: "72+", label: "comments" }, { value: "95+", label: "shares" }, { value: "2.1K+", label: "reach" }, { value: "5.8%", label: "engagement" },
    ],
    lists: [
      { title: "What it covered", items: ["Event promotion", "Commercial shoot", "Lifestyle branding", "Brand awareness", "Social media campaign", "Audience engagement"] },
      { title: "Skills used", items: ["Commercial modelling", "Fashion presentation", "On-camera confidence", "Brand representation", "Visual storytelling"] },
    ],
    links: [{ label: "Watch the reel", href: ig("DMnc5tPPdO9") }],
  },
];

export const skills = [
  { name: "Social media", items: "Content calendars, content strategy, Instagram, Facebook, YouTube, LinkedIn, community management, trend research, competitor analysis" },
  { name: "Content", items: "Reels, scriptwriting, copywriting, video shooting and editing, social and ad creatives, UGC, on-camera presenting" },
  { name: "Ads and analytics", items: "Meta Ads Manager, lead generation, audience targeting, Meta Business Suite, Instagram Insights, GA4, Google Ads, basic SEO" },
  { name: "Influencers", items: "Sourcing, onboarding, campaign briefs, brand shoots" },
  { name: "Tools", items: "Canva, CapCut, WordPress, ChatGPT, Gemini, Claude, MS Excel, Google Workspace" },
];

export const education = [
  { title: "Professional Digital Marketing", place: "Delhi Institute of Digital Marketing, 2026" },
  { title: "MBA, Human Resource Management and Finance", place: "Glocal University, 2024" },
  { title: "Graphic Designing and E-Commerce", place: "Skill Shiksha" },
  { title: "B.Sc. in Physics, Chemistry and Mathematics", place: "Singhania University" },
];

export const expertise = [
  { name: "Social media marketing", text: "Platform-specific strategies that raise brand awareness, engagement and community growth through creative, data-driven content.", tags: ["Instagram", "Facebook", "LinkedIn", "Content planning", "Publishing", "Community growth"] },
  { name: "Content creation", text: "Scroll-stopping content that educates, entertains and converts audiences across social platforms.", tags: ["Reels", "Carousels", "Photography", "Video editing", "Storytelling", "UGC"] },
  { name: "Content strategy", text: "High-performing content planned with audience insights, competitor research, brand positioning and trend forecasting.", tags: ["Audience research", "Competitor analysis", "Content calendar", "Brand positioning", "Trend research", "Campaign planning"] },
  { name: "Analytics and performance", text: "I watch the metrics, then use what they say to improve the content and the engagement.", tags: ["Reach", "Engagement", "Watch time", "Growth tracking", "Insights", "Reporting"] },
  { name: "AI tools and productivity", text: "AI-powered workflows that speed up ideas, scripts, copy, planning and creative execution.", tags: ["ChatGPT", "Gemini", "Claude", "Canva AI", "Meta Business Suite", "Automation"] },
  { name: "Copywriting and storytelling", text: "Captions, scripts, hooks and brand messaging that catch attention and get a response.", tags: ["Hooks", "Scripts", "Captions", "Storytelling", "Brand voice", "Calls to action"] },
  { name: "Community management", text: "Real relationships, built by talking with the audience, managing conversations and keeping the brand experience positive.", tags: ["Audience engagement", "Comments", "DM support", "Relationship building", "Brand voice"] },
];

export const strategy = {
  audience: { title: "Target audience", age: "18–34", groups: ["Students", "Working professionals", "Creators", "Small businesses"] },
  pillars: { title: "Content pillars", items: ["Education", "Entertainment", "Lifestyle", "Personal branding", "Marketing tips", "Behind the scenes"] },
  voice: { title: "Brand voice", items: ["Friendly", "Modern", "Relatable", "Educational", "Authentic"] },
  funnel: {
    title: "Marketing funnel",
    steps: [
      { name: "Awareness", how: "Reels and Stories" },
      { name: "Interest", how: "Engagement" },
      { name: "Desire", how: "DMs and calls to action" },
      { name: "Action", how: "Conversions" },
      { name: "Retention", how: "Community" },
    ],
  },
  rhythm: {
    title: "Posting rhythm",
    items: [
      { value: "5", label: "reels a week" },
      { value: "2", label: "carousels a week" },
      { value: "7", label: "daily Stories" },
      { value: "1", label: "live a month" },
    ],
  },
};

export const calendar = {
  days: [
    { day: "Mon", date: 20, type: "Reel", title: "Summer skincare routine", text: "Hook-based educational reel on skincare tips", time: "7:00 PM", also: ["Story poll", "Reel teaser"] },
    { day: "Tue", date: 21, type: "Carousel", title: "5 content pillars", text: "Carousel explaining content strategy basics", time: "12:30 PM", also: ["Story BTS", "Engagement"] },
    { day: "Wed", date: 22, type: "Trend", title: "Algorithm hack reel", text: "Trending audio reel on growth hacks", time: "7:00 PM", also: ["Story teaser", "Collab post"] },
    { day: "Thu", date: 23, type: "BTS", title: "Behind the scenes", text: "Day-in-the-life content creation vlog", time: "5:00 PM", also: ["Story poll", "Q&A sticker"] },
    { day: "Fri", date: 24, type: "Reel", title: "Hook formulas", text: "Educational reel on writing viral hooks", time: "7:00 PM", also: ["Reel teaser", "Story BTS"] },
    { day: "Sat", date: 25, type: "Community", title: "Engagement day", text: "Replies to comments and DMs, community building", time: "All day", also: ["Story poll", "AMA session"] },
    { day: "Sun", date: 26, type: "Story", title: "Weekly recap", text: "Story series with the week’s highlights and wins", time: "8:00 PM", also: ["Analytics review", "Plan next week"] },
  ],
  monthTitle: "The month",
  month: [
    { value: "20", label: "reels" },
    { value: "8", label: "carousels" },
    { value: "30", label: "Stories" },
    { value: "7", label: "collabs" },
  ],
};

export const reasons = [
  { name: "Creative thinking", text: "I don’t create content just to post. Each piece has a clear objective: reach, engagement or brand awareness." },
  { name: "Trend research", text: "I follow trends, viral formats, platform updates and audience behaviour, pick what suits the brand, and turn it into original content." },
  { name: "Data-driven decisions", text: "I read reach, engagement, saves, shares, watch time and audience insights, and use them to decide what comes next." },
  { name: "Content strategy", text: "I build content plans around brand goals, audience interests and platform best practices, for long-term growth." },
  { name: "AI-powered workflow", text: "I use AI for research, brainstorming, copy and planning, so work moves faster and still sounds like the brand." },
  { name: "Fast learner", text: "I pick up new tools and marketing concepts quickly, and enjoy putting them into practice." },
  { name: "Storytelling", text: "Every brand has a story. In a reel, carousel or caption, I use it to make content relatable and memorable." },
  { name: "Brand building", text: "Strong brands are built through consistency, from content planning to visual identity and messaging." },
  { name: "Audience understanding", text: "I take time to learn who the audience is, what they care about and how they interact online, then speak to that." },
  { name: "Marketing mindset", text: "Every piece of content should have a purpose, support a business goal and build a real connection." },
];

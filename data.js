/**
 * Atelier Vera — Lookbook Data & Content Configuration
 * ---------------------------------------------------------------------------
 * Customize categories, outfits, seasonal capsule scenarios, and color palettes
 * in this file. All UI cards, filters, and detail modals render from this data.
 */

window.ATELIER_DATA = {
  categories: [
    {
      id: "casual",
      index: "01",
      name: "Casual",
      summary: "Breathable linens, soft knitwear, and relaxed denim built for unhurried days."
    },
    {
      id: "formal",
      index: "02",
      name: "Formal",
      summary: "Sharp double-breasted suiting and fluid evening silk with quiet architectural poise."
    },
    {
      id: "seasonal",
      index: "03",
      name: "Seasonal",
      summary: "Transitional outerwear, textured knits, and tonal layering for shifting weather."
    },
    {
      id: "streetwear",
      index: "04",
      name: "Streetwear",
      summary: "Boxy heavyweight jersey, technical utility trousers, and statement outerwear."
    }
  ],

  heroFeaturedLook: {
    id: "look-00",
    title: "Architectural Camel Trench & Ivory Knit",
    category: "seasonal",
    categoryLabel: "Seasonal",
    season: "Autumn / Winter",
    image: "assets/images/hero-editorial.jpg",
    alt: "Model wearing an oversized camel wool coat layered over an ivory turtleneck knit and tailored cream wide-leg trousers in a sunlit limestone courtyard",
    description:
      "A study in warm tonal layering: an oversized camel wool overcoat anchors fine ivory merino and wide-leg cream tailoring for crisp city mornings.",
    pieces: [
      "Double-faced camel wool overcoat with dropped shoulders",
      "Fine-gauge ivory merino turtleneck sweater",
      "High-waisted cream pleated wide-leg trousers",
      "Structured dark espresso leather top-handle tote"
    ],
    palette: [
      { name: "Camel", hex: "#B98A5C" },
      { name: "Warm Ivory", hex: "#F2EDE3" },
      { name: "Espresso", hex: "#382821" }
    ],
    stylingTip:
      "Keep all inner layers within two shades of ivory so the coat frames a continuous vertical line."
  },

  outfits: [
    {
      id: "look-01",
      title: "Sunlit Sand Linen & Ecru Trouser",
      category: "casual",
      categoryLabel: "Casual",
      season: "Spring / Summer",
      image: "assets/images/casual-linen.jpg",
      alt: "Model wearing a relaxed sand linen button-down shirt tucked into high-waisted ecru wide-leg trousers with tan leather slides and a woven raffia tote",
      description:
        "Effortless warm-weather ease pairing a half-tucked washed linen shirt with fluid wide-leg cotton trousers and natural raffia textures.",
      pieces: [
        "Relaxed sand European-flax linen button-down",
        "High-waisted ecru wide-leg cotton twill trousers",
        "Minimalist tan calfskin slides",
        "Handwoven natural raffia market tote"
      ],
      palette: [
        { name: "Sand", hex: "#D5C3AA" },
        { name: "Ecru", hex: "#F3EFE7" },
        { name: "Cognac", hex: "#9E643F" }
      ],
      stylingTip:
        "Leave the cuffs unfastened and roll them twice just below the elbow for relaxed proportion."
    },
    {
      id: "look-02",
      title: "Oatmeal Cashmere & Straight Indigo",
      category: "casual",
      categoryLabel: "Casual",
      season: "Year-Round",
      image: "assets/images/casual-denim.svg",
      alt: "Editorial illustration of a heather-oatmeal cropped cardigan over a white tank, straight-leg indigo denim, cognac belt, and brown suede loafers",
      description:
        "A timeless weekend formula balancing a cropped heather-oatmeal knit cardigan with vintage-wash straight denim and supple suede loafers.",
      pieces: [
        "Cropped heather-oatmeal ribbed cashmere cardigan",
        "Crisp white organic cotton ribbed tank",
        "Mid-rise straight-leg raw indigo denim",
        "Chocolate suede penny loafers & cognac leather belt"
      ],
      palette: [
        { name: "Oatmeal", hex: "#CFC4B4" },
        { name: "Indigo", hex: "#2A3C56" },
        { name: "Suede Brown", hex: "#6F4E37" }
      ],
      stylingTip:
        "Fasten only the middle two cardigan buttons to frame the belt buckle and lengthen the leg."
    },
    {
      id: "look-03",
      title: "Charcoal Double-Breasted Suiting",
      category: "formal",
      categoryLabel: "Formal",
      season: "Year-Round",
      image: "assets/images/formal-tailored.svg",
      alt: "Editorial illustration of a sharply tailored charcoal double-breasted wool blazer and pleated trousers over a champagne silk camisole with black pointed pumps",
      description:
        "Modern boardroom-to-gallery tailoring in structured charcoal wool, softened underneath by a luminous champagne silk shell.",
      pieces: [
        "Charcoal virgin-wool double-breasted peak-lapel blazer",
        "Bias-cut champagne silk satin camisole",
        "High-rise double-pleated wide wool trousers",
        "Sleek black leather pointed-toe pumps"
      ],
      palette: [
        { name: "Charcoal", hex: "#2E2D2C" },
        { name: "Champagne", hex: "#EFE4D4" },
        { name: "Onyx", hex: "#181716" }
      ],
      stylingTip:
        "Wear the blazer buttoned while standing for crisp structure; add sculptural silver hoops to catch light."
    },
    {
      id: "look-04",
      title: "Espresso Satin Slip & Ivory Blazer",
      category: "formal",
      categoryLabel: "Formal",
      season: "Year-Round",
      image: "assets/images/formal-silk.jpg",
      alt: "Model wearing a deep espresso satin midi slip dress with an ivory tailored blazer draped over the shoulders and minimalist strappy heels",
      description:
        "Evening elegance anchored by a fluid espresso satin slip dress, balanced with an ivory tailored jacket draped effortlessly over the shoulders.",
      pieces: [
        "Deep espresso bias-cut heavyweight silk slip dress",
        "Ivory structured single-breasted wool-crepe blazer",
        "Minimalist espresso leather strappy heeled sandals",
        "Sculptural brushed-gold drop earrings"
      ],
      palette: [
        { name: "Espresso", hex: "#3A261F" },
        { name: "Alabaster", hex: "#F4EFE6" },
        { name: "Brushed Gold", hex: "#C8A46B" }
      ],
      stylingTip:
        "Draping a tailored blazer over bare shoulders gives evening silk architectural contrast without bulk."
    },
    {
      id: "look-05",
      title: "Olive Overcoat & Cable-Knit Layers",
      category: "seasonal",
      categoryLabel: "Seasonal",
      season: "Autumn / Winter",
      image: "assets/images/seasonal-autumn.jpg",
      alt: "Model wearing an olive-moss wool overcoat over an oatmeal cable-knit sweater, tailored chocolate trousers, and dark leather Chelsea boots",
      description:
        "Rich tactile layering for brisk autumn afternoons—moss wool, chunky cable-knit texture, and tailored chocolate trousers grounded by Chelsea boots.",
      pieces: [
        "Unlined olive-moss brushed wool long overcoat",
        "Chunky oatmeal merino cable-knit crew sweater",
        "Tailored chocolate-brown wool-flannel trousers",
        "Burnished dark leather lug-sole Chelsea boots"
      ],
      palette: [
        { name: "Olive Moss", hex: "#5C6348" },
        { name: "Oatmeal", hex: "#DFD6C7" },
        { name: "Dark Roast", hex: "#3F2B21" }
      ],
      stylingTip:
        "Let a sliver of the cable-knit hem peek above the trouser waistband to highlight the knit texture."
    },
    {
      id: "look-06",
      title: "Sand Twill, Breton Stripe & Midi",
      category: "seasonal",
      categoryLabel: "Seasonal",
      season: "Spring / Summer",
      image: "assets/images/seasonal-spring.jpg",
      alt: "Model wearing a cropped sand cotton twill jacket over a navy-and-cream striped Breton knit tee, cream A-line midi skirt, and crisp white sneakers",
      description:
        "Breezy spring transition pairing a cropped cotton-twill jacket and classic Breton stripes with a sunlit A-line midi skirt and clean sneakers.",
      pieces: [
        "Cropped sand organic cotton-twill utility jacket",
        "Navy-and-cream Breton striped cotton knit tee",
        "Flowing cream poplin A-line midi skirt",
        "Minimalist white calfskin low-top sneakers"
      ],
      palette: [
        { name: "Warm Sand", hex: "#D1BEA4" },
        { name: "Navy Ink", hex: "#24344D" },
        { name: "Cream", hex: "#FAF7F0" }
      ],
      stylingTip:
        "A cropped jacket hits right at the waist of a midi skirt, keeping the A-line silhouette crisp and balanced."
    },
    {
      id: "look-07",
      title: "Washed Charcoal Tee & Olive Utility",
      category: "streetwear",
      categoryLabel: "Streetwear",
      season: "Year-Round",
      image: "assets/images/streetwear-utility.jpg",
      alt: "Model wearing an oversized washed-charcoal boxy tee layered over a cream long-sleeve tee, relaxed olive technical trousers, retro sneakers, and a black crossbody bag",
      description:
        "Clean urban proportion built from a heavyweight boxy tee layered over cream sleeves, paired with articulated olive utility pants and retro trainers.",
      pieces: [
        "Boxy washed-charcoal 300gsm heavyweight cotton tee",
        "Cream waffle-knit long-sleeve base layer",
        "Relaxed olive technical nylon utility trousers",
        "Cream-and-sage suede trainers & matte crossbody bag"
      ],
      palette: [
        { name: "Washed Charcoal", hex: "#434240" },
        { name: "Field Olive", hex: "#5A624B" },
        { name: "Chalk", hex: "#EFECE6" }
      ],
      stylingTip:
        "Cinch the trouser ankle toggles slightly so the hem stacks cleanly above the trainer collar."
    },
    {
      id: "look-08",
      title: "Espresso Varsity & Wide-Leg Denim",
      category: "streetwear",
      categoryLabel: "Streetwear",
      season: "Autumn / Winter",
      image: "assets/images/streetwear-varsity.svg",
      alt: "Editorial illustration of an oversized espresso and cream wool varsity jacket layered over a charcoal hoodie, wide-leg washed black denim, and chunky monochrome trainers",
      description:
        "Elevated off-duty streetwear combining a heritage espresso-and-cream wool varsity jacket over a charcoal hoodie with puddle-length black denim.",
      pieces: [
        "Oversized espresso melton-wool & cream sleeve varsity jacket",
        "Heavyweight charcoal French-terry zip hoodie",
        "Wide-leg washed-black Japanese denim",
        "Chunky off-white leather trainers & ribbed knit beanie"
      ],
      palette: [
        { name: "Espresso", hex: "#4A3228" },
        { name: "Cream", hex: "#F2ECE1" },
        { name: "Washed Black", hex: "#2A2A2C" }
      ],
      stylingTip:
        "Leave the varsity jacket unsnapped so the charcoal hoodie hood frames the collar naturally."
    }
  ],

  capsuleScenarios: {
    morning: {
      tabId: "tab-morning",
      title: "Structured Layering",
      description:
        "Anchor fluid wide-leg trousers with an oversized wool overcoat and fine-gauge turtleneck. Polished enough for studio meetings, relaxed enough for an afternoon walk.",
      formula: [
        "<strong>Outerwear:</strong> Unstructured olive or camel wool overcoat",
        "<strong>Base:</strong> Oatmeal cable-knit or fine ivory merino",
        "<strong>Footwear:</strong> Dark leather Chelsea boots or sleek loafers"
      ],
      image: "assets/images/seasonal-autumn.jpg",
      alt: "Model wearing an olive-moss wool overcoat over an oatmeal cable-knit sweater and chocolate trousers",
      quote:
        "“Contrast heavy matte textures like brushed wool and raw denim against fluid silk or crisp poplin.”"
    },
    gallery: {
      tabId: "tab-gallery",
      title: "Sunlit Ease",
      description:
        "When the afternoon warms up, swap heavy wool for breathable European flax and ecru cotton twill—keeping the exact same earthy neutral story.",
      formula: [
        "<strong>Top:</strong> Half-tucked sand linen button-down",
        "<strong>Bottom:</strong> High-waisted ecru wide-leg trousers",
        "<strong>Accessories:</strong> Woven raffia tote & tan calfskin slides"
      ],
      image: "assets/images/casual-linen.jpg",
      alt: "Model wearing a sand linen shirt and ecru wide-leg trousers with a woven raffia tote",
      quote:
        "“A single warm neutral palette lets casual linen feel just as intentional as tailored suiting.”"
    },
    evening: {
      tabId: "tab-evening",
      title: "Draped Evening Contrast",
      description:
        "Transition into dinner hours by pairing fluid espresso satin with a sharp ivory blazer resting over the shoulders and minimal gold hardware.",
      formula: [
        "<strong>Dress:</strong> Bias-cut espresso silk satin midi slip",
        "<strong>Layer:</strong> Ivory tailored wool-crepe blazer",
        "<strong>Finish:</strong> Strappy leather heels & sculptural gold drops"
      ],
      image: "assets/images/formal-silk.jpg",
      alt: "Model wearing a deep espresso satin slip dress with an ivory tailored blazer draped over the shoulders",
      quote:
        "“Draping structured tailoring over fluid silk creates effortless evening tension.”"
    }
  }
};

export type SiteLink = {
  label: string
  href: string
  external?: boolean
}

export type ImageAsset = {
  src: string
  alt: string
}

export type Card = {
  title: string
  body?: string
  meta?: string
  image?: ImageAsset
  href?: string
  cta?: string
  bullets?: string[]
}

export type DetailItem = {
  label: string
  value: string
}

export type ScheduleItem = {
  title: string
  meta?: string
  body?: string
  href?: string
}

export type StaffMember = {
  name: string
  role: string
  pronouns?: string
  image: ImageAsset
  bio: string[]
}

export type PageSection =
  | {
      type: "intro"
      title: string
      body: string[]
      image?: ImageAsset
      highlights?: string[]
    }
  | {
      type: "cards"
      title: string
      intro?: string
      columns?: "one" | "two" | "three" | "four"
      cards: Card[]
    }
  | {
      type: "details"
      title: string
      intro?: string
      items: DetailItem[]
    }
  | {
      type: "list"
      title: string
      intro?: string
      items: string[]
    }
  | {
      type: "schedule"
      title: string
      intro?: string
      items: ScheduleItem[]
    }
  | {
      type: "prose"
      title: string
      body: string[]
    }
  | {
      type: "gallery"
      title: string
      intro?: string
      images: ImageAsset[]
    }
  | {
      type: "staff"
      title: string
      intro: string
      members: StaffMember[]
    }

export type ContentPage = {
  slug: string
  navTitle: string
  eyebrow: string
  title: string
  description: string
  image?: ImageAsset
  cta?: SiteLink
  secondaryCta?: SiteLink
  sections: PageSection[]
}

export const studio = {
  name: "Painted Pot",
  address: "188 5th Avenue, Brooklyn, NY 11217",
  parkSlopeAddress: "200 7th Avenue, Brooklyn, NY 11215",
  email: "pottery@paintedpot.com",
  contactPhone: "914-297-7088",
  studioPhone: "718-768-8379",
  reservationHref:
    "https://app.acuityscheduling.com/schedule.php?owner=20026200&calendarID=7443335",
  instagramHref: "https://www.instagram.com/paintedpotbk/",
  giftCardHref: "https://squareup.com/gift/V8E16Q7DD8WK2/order",
}

export const navGroups = [
  {
    label: "Classes & Camps",
    href: "/classes-and-camps",
    items: [
      {
        label: "Kids & Teens Classes",
        href: "/kids-teens-in-person-classes",
      },
      {
        label: "Afterschool Clay & Art",
        href: "/kids-teens-in-person-classes/kids-clay-art-class-spring-2026-semester",
      },
      { label: "Camps", href: "/camp" },
      {
        label: "Summer Camp 2026",
        href: "/camp/kids-clay-art-summer-camp-2026",
      },
      { label: "Adult Classes", href: "/adult-in-person-classes" },
    ],
  },
  {
    label: "Studio",
    href: "/studio",
    items: [
      { label: "Pottery Painting", href: "/walk-in-pottery-painting" },
      { label: "Private Lessons", href: "/handbuilding-private-lesson" },
      { label: "Day Trips & Groups", href: "/day-trips-groups" },
      { label: "Meet the Artists", href: "/our-staff-and-affiliated-artists" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    label: "Parties",
    href: "/parties",
    items: [
      { label: "Kid's Parties", href: "/kids-parties" },
      { label: "Private Parties", href: "/adult-parties" },
      { label: "Parties To-Go", href: "/parties-to-go" },
    ],
  },
  {
    label: "To-Go",
    href: "/to-go",
    items: [
      { label: "Pottery To Go", href: "/pottery-to-go" },
      { label: "Clay Project To-Go", href: "/pottery-clay-kit-to-go" },
      { label: "Online To-Go Store", href: "/to-go-store" },
    ],
  },
]

export const utilityLinks: SiteLink[] = [
  { label: "Contact", href: "/contact" },
  { label: "Refund Policy", href: "/cancellation-and-refund-policy" },
  { label: "Terms", href: "/terms-and-conditions" },
]

export const homeEvents: Card[] = [
  {
    title: "Frozen Pond Glaze Technique",
    meta: "Stoneware Paint & Sip | Wednesday, June 3, 2026, 6:30-9pm",
    body: "Learn an advanced glazing technique for stoneware pottery that creates a frozen-lake finish.",
    image: {
      src: "/images/FROZEN-POND-PAINT-AND-SIP-JUNE-3RD-1.png",
      alt: "Frozen Pond Paint and Sip event flyer",
    },
    href: "/paintedpot_classes/paint-sip-frozen-pond-glaze-technique",
    cta: "Reserve your spot",
  },
  {
    title: "Let's Make Flower Pots",
    meta: "Stoneware Sip & Sculpt | June 10 and June 17, 2026, 6:30-9pm",
    body: "A two-session class where guests sculpt and glaze their own flower pot with stoneware clay.",
    image: {
      src: "/images/SIP-N-SCULPT-FLOWER-POT-610-617-1.png",
      alt: "Sip and Sculpt flower pot event flyer",
    },
    href: "/paintedpot_classes/sip-sculpt-flower-pots",
    cta: "Reserve your spot",
  },
  {
    title: "Holiday Clay Day Camps",
    meta: "Clay, acrylics, canvas, and mosaics for creative school holidays",
    body: "Campers learn handbuilding techniques, paint with acrylics, explore mosaics, and receive individual instruction.",
    image: {
      src: "/images/join-us-for-another-fun-event.png",
      alt: "Painted Pot holiday camp event graphic",
    },
    href: "/camp/holiday-clay-days",
    cta: "See day camps",
  },
]

export const homePrograms: Card[] = [
  {
    title: "Classes & Camps",
    body: "Kids, teens, and adults can explore handbuilding, clay and art, pottery painting, mosaics, canvas, and more.",
    image: { src: "/images/clayfun-sq2-250x250-1.png", alt: "Clay handbuilding project" },
    href: "/classes-and-camps",
    cta: "Explore classes",
  },
  {
    title: "In-Studio Experiences",
    body: "Reserve time for pottery painting, clay, acrylics, mosaics, and hands-on studio creativity.",
    image: { src: "/images/painting-pottery-sq727.jpg", alt: "Pottery painting in studio" },
    href: "/studio",
    cta: "Plan a visit",
  },
  {
    title: "Parties & Events",
    body: "Create a lasting memory with canvas, mosaics, pottery painting, handbuilding, groups, and private events.",
    image: { src: "/images/bday-sq.png", alt: "Painted Pot birthday party" },
    href: "/parties",
    cta: "Browse parties",
  },
  {
    title: "Art At Home",
    body: "Take the fun home with clay projects, painting kits, pottery, mosaics, canvas paintings, and to-go supplies.",
    image: { src: "/images/clay-togo-sq-300x300.png", alt: "Clay project to-go kit" },
    href: "/to-go",
    cta: "Shop to-go ideas",
  },
]

export const partyRules = [
  "The booking fee is $50 paid to confirm the date and will not be deducted from the total bill.",
  "We strongly encourage a gratuity of 18-20% of the total bill for your party host or hosts.",
  "A firm headcount is required 3 days before the event.",
  "Food and utensils are the host's responsibility, and food must be approved by the studio.",
]

const kidsPartyCards: Card[] = [
  {
    title: "The Painted Pot Painting Party (Kids)",
    meta: "2 hours: 80 minutes activity, 30 minutes food/cake, 10 minutes cleanup",
    image: { src: "/images/parties-to-go-sq-1.png", alt: "Pottery party sample" },
    bullets: [
      "6-8 participants: $600",
      "9-12 participants: $900",
      "13-16 participants: $1,168.00",
      "17 or more: $75 additional per person",
      "Minimum of 6 guests.",
      "Painters select figurines, boxes, mugs, banks, bowls, and more from designated party shelves.",
      "A dedicated Painted Pot staff member assists during painting.",
      "Exclusive use of the new party area.",
      "All parties are drop off; only 1-4 parents may stay, with limited additional support options available for an additional charge.",
      "Parents use the side door for pickup after the party to avoid overcrowding.",
    ],
  },
  {
    title: "The Painted Pot Canvas Painting Party (Kids)",
    meta: "2 hours: 80 minutes activity, 30 minutes food/cake, 10 minutes cleanup",
    image: { src: "/images/camps-sq3.png", alt: "Canvas painting party" },
    bullets: [
      "6-8 participants: $650",
      "9-12 participants: $980",
      "13-16 participants: $1,248",
      "19 or more: $75 additional per person",
      "Minimum of 6 guests.",
      "Guests paint a canvas masterpiece with a pre-selected transferred design.",
      "The instructor guides the group through the process.",
      "Guests take canvases home at the end of the party.",
      "A dedicated Painted Pot staff member assists during the activity.",
      "Exclusive use of the new party area.",
      "All parties are drop off; only 1-4 parents may stay, with limited additional support options available for an additional charge.",
    ],
  },
  {
    title: "The Painted Pot Clay Hand-Building Party (Kids)",
    meta: "2 hours: 80 minutes activity, 30 minutes food/cake, 10 minutes cleanup",
    image: { src: "/images/clayfun-sq2.png", alt: "Clay handbuilding party" },
    bullets: [
      "6-8 participants: $650",
      "9-12 participants: $980",
      "13-16 participants: $1,248.00",
      "17 or more: $75 additional per person",
      "Minimum of 6 guests.",
      "Guests create and paint a pre-chosen clay project.",
      "A Painted Pot instructor guides each step.",
      "A dedicated Painted Pot staff member assists during the process.",
      "Exclusive use of the new party area.",
      "All parties are drop off; only 1-4 parents may stay, with limited additional support options available for an additional charge.",
      "Parents use the side door for pickup after the party to avoid overcrowding.",
    ],
  },
]

const adultPartyCards: Card[] = [
  {
    title: "The Painted Pot Private Painting Party (All ages)",
    meta: "2 hours: 80 minutes activity, 30 minutes food/drink, 10 minutes cleanup",
    image: { src: "/images/MG_5691-copy.jpg", alt: "Adults painting pottery" },
    bullets: [
      "Private Party Area: $200 plus the price of pottery, $25 minimum.",
      "Main Studio: $400 plus the price of pottery for 30 or more participants only, $25 minimum.",
      "$100 for each additional hour.",
      "Minimum of 10 guests.",
      "Painters select from all shelves, including home decor, figurines, boxes, mugs, banks, bowls, and more.",
      "A dedicated Painted Pot staff member supports the event.",
    ],
  },
  {
    title: "The Painted Pot Private Canvas Party (All ages)",
    meta: "2 hours: 80 minutes activity, 30 minutes food/drink, 10 minutes cleanup",
    image: { src: "/images/paintingpartyadult.jpg", alt: "Adult canvas painting party" },
    bullets: [
      "6-8 participants: $650",
      "9-12 participants: $980",
      "13-16 participants: $1,248",
      "17 or more: $75 additional per person",
      "Minimum of 6 guests.",
      "Guests paint a canvas masterpiece with a pre-selected transferred design.",
      "The instructor guides the group and guests take canvases home at the end.",
      "A dedicated Painted Pot staff member supports the event.",
    ],
  },
  {
    title: "The Painted Pot Private Clay Hand-Building Party (All ages)",
    meta: "2 hours: 80 minutes activity, 30 minutes food/drink, 10 minutes cleanup",
    image: { src: "/images/clay-togo-sq.png", alt: "Clay handbuilding project" },
    bullets: [
      "6-8 participants: $650",
      "9-12 participants: $980",
      "13-18 participants: $1,248",
      "19 or more: $75 additional per person",
      "Minimum of 6 guests.",
      "Guests create and paint a pre-chosen clay project.",
      "A Painted Pot instructor guides the group step by step.",
      "Finished clay creations are ready for host pickup in two weeks.",
    ],
  },
]

const classPolicyText = [
  "Class cancellation made more than 7 days prior to the scheduled start date will be eligible to receive a full refund minus a $25 processing fee. Cancellations made less than 7 days prior to the scheduled start date will receive a 50% virtual credit that is valid for 6 months from issuance.",
  "Cancellations made within 24 hours of the class start will not be eligible for refund or credit. Once class begins, refunds, credits, transfers, and deferrals are not available. To request cancellation of a class, email pottery@paintedpot.com.",
  "One missed class may be made up by attending a comparable class within the same semester, subject to space and teacher permission. Make-ups are offered as a courtesy and are not guaranteed.",
]

export const pages: ContentPage[] = [
  {
    slug: "classes-and-camps",
    navTitle: "Classes & Camps",
    eyebrow: "Classes & camps",
    title: "Classes & Camps",
    description: "Offering a wide range of classes and camps for kids and adults, including handbuilding, clay and art, and more.",
    image: { src: "/images/clayfun-sq2-250x250-1.png", alt: "Classes and camps at Painted Pot" },
    cta: { label: "Kids & teens classes", href: "/kids-teens-in-person-classes" },
    secondaryCta: { label: "Camp programs", href: "/camp" },
    sections: [
      {
        type: "cards",
        title: "Explore classes and camps",
        columns: "two",
        cards: [
          {
            title: "Kids & Teens In-Person Classes",
            body: "Browse in-person class options for kids and teens including clay camps, afterschool clay and art, and painting.",
            image: { src: "/images/105859517_l_normal_none-scaled-e1683385861562-250x250.jpeg", alt: "Kids class" },
            href: "/kids-teens-in-person-classes",
            cta: "Open classes",
          },
          {
            title: "Afterschool Clay & Art",
            body: "Small-group instruction in handbuilding, sculpture, pottery painting, mosaics, and canvas.",
            image: { src: "/images/clayfun-sq2.png", alt: "Afterschool clay and art" },
            href: "/kids-teens-in-person-classes/kids-clay-art-class-spring-2026-semester",
            cta: "See semester",
          },
          {
            title: "Camp Programs",
            body: "Creative camp experiences with clay, canvas, mosaics, and guided projects.",
            image: { src: "/images/join-us-for-another-fun-event-1024x1024.png", alt: "Camp programs" },
            href: "/camp",
            cta: "Browse camps",
          },
          {
            title: "Adult In-Person Classes",
            body: "All-level adult handbuilding classes plus additional class pathways.",
            image: { src: "/images/IMG-9769-scaled.jpg", alt: "Adult class" },
            href: "/adult-in-person-classes",
            cta: "Open adult classes",
          },
        ],
      },
    ],
  },
  {
    slug: "studio",
    navTitle: "Studio",
    eyebrow: "In-studio experiences",
    title: "Studio",
    description: "An all-inclusive studio for pottery painting, clay, acrylics, mosaics, and creative experiences.",
    image: { src: "/images/MG_4370-copy.jpg", alt: "Painted Pot studio" },
    cta: { label: "Reserve studio time", href: studio.reservationHref, external: true },
    sections: [
      {
        type: "cards",
        title: "Studio experiences",
        columns: "two",
        cards: [
          {
            title: "Pottery Painting",
            body: "Play with clay in the studio, paint a pot, and create a finished piece with firing included.",
            image: { src: "/images/paintingpottery-sq.png", alt: "Pottery painting" },
            href: "/walk-in-pottery-painting",
            cta: "Open pottery painting",
          },
          {
            title: "Private Lessons",
            body: "Flexible private handbuilding instruction with a skilled instructor.",
            image: { src: "/images/54563212_l.jpeg", alt: "Private handbuilding lesson" },
            href: "/handbuilding-private-lesson",
            cta: "View lessons",
          },
          {
            title: "Day Trips & Groups",
            body: "School and group studio visits with guided projects and firing.",
            image: { src: "/images/van-painterv2.png", alt: "Day trips and groups" },
            href: "/day-trips-groups",
            cta: "Open group options",
          },
          {
            title: "Gallery",
            body: "See studio snapshots across classes, parties, camps, and projects.",
            image: { src: "/images/paintedpotbk.webp", alt: "Studio gallery" },
            href: "/gallery",
            cta: "Open gallery",
          },
        ],
      },
    ],
  },
  {
    slug: "parties",
    navTitle: "Parties",
    eyebrow: "Parties & events",
    title: "Parties",
    description: "Create lasting memories with kids parties, private parties, groups, and parties-to-go options.",
    image: { src: "/images/bday-sq.png", alt: "Parties and events at Painted Pot" },
    cta: { label: "Kid's parties", href: "/kids-parties" },
    secondaryCta: { label: "Private parties", href: "/adult-parties" },
    sections: [
      {
        type: "cards",
        title: "Party options",
        columns: "two",
        cards: [
          {
            title: "Kid's Parties",
            body: "Fun, hands-on birthday parties where young artists craft and paint projects.",
            image: { src: "/images/painters.jpg", alt: "Kids parties" },
            href: "/kids-parties",
            cta: "Open kid's parties",
          },
          {
            title: "Private Parties",
            body: "Celebrate birthdays, showers, company events, and more in the studio.",
            image: { src: "/images/adultparties-sq.png", alt: "Private parties" },
            href: "/adult-parties",
            cta: "Open private parties",
          },
          {
            title: "Schools & Groups",
            body: "Book day trips and group sessions with guided creative activities.",
            image: { src: "/images/school-sqv2.jpg", alt: "Schools and groups" },
            href: "/day-trips-groups",
            cta: "Open groups",
          },
          {
            title: "Parties To-Go",
            body: "Run a pottery party at home with fired and non-fired options.",
            image: { src: "/images/parties-to-go-sq.png", alt: "Parties to-go" },
            href: "/parties-to-go",
            cta: "Open parties to-go",
          },
        ],
      },
    ],
  },
  {
    slug: "to-go",
    navTitle: "To-Go",
    eyebrow: "Art at home",
    title: "To-Go",
    description: "Take the fun home with pottery, clay projects, painting kits, and to-go store options.",
    image: { src: "/images/clay-togo-sq-300x300.png", alt: "To-go projects" },
    cta: { label: "Pottery to-go", href: "/pottery-to-go" },
    secondaryCta: { label: "To-go store", href: "/to-go-store" },
    sections: [
      {
        type: "cards",
        title: "To-go options",
        columns: "three",
        cards: [
          {
            title: "Pottery To Go",
            body: "Choose pottery and supplies, paint at home, then return items for glazing and firing.",
            image: { src: "/images/shop-sq.png", alt: "Pottery to-go" },
            href: "/pottery-to-go",
            cta: "Open pottery to-go",
          },
          {
            title: "Clay Project To-Go",
            body: "Take-home clay kit with tools, clay, and instructions for creative projects.",
            image: { src: "/images/newicon.png", alt: "Clay project to-go" },
            href: "/pottery-clay-kit-to-go",
            cta: "Open clay kit",
          },
          {
            title: "Online To-Go Store",
            body: "Browse additional project options and party-to-go variants.",
            image: { src: "/images/shop-sq-2-300x300.png", alt: "Online to-go store" },
            href: "/to-go-store",
            cta: "Open to-go store",
          },
        ],
      },
    ],
  },
  {
    slug: "contact",
    navTitle: "Contact",
    eyebrow: "Visit us",
    title: "Contact Painted Pot",
    description: "Reach out to the Park Slope studio for reservations, questions, class help, or private event planning.",
    image: { src: "/images/PP-Map2024.png", alt: "Painted Pot Park Slope map" },
    cta: { label: "Email the studio", href: `mailto:${studio.email}`, external: true },
    secondaryCta: { label: "Reserve studio time", href: studio.reservationHref, external: true },
    sections: [
      {
        type: "details",
        title: "Studio details",
        items: [
          { label: "Park Slope", value: studio.address },
          { label: "Email", value: studio.email },
          { label: "Call us", value: studio.contactPhone },
          { label: "Group registration phone", value: studio.studioPhone },
        ],
      },
      {
        type: "prose",
        title: "Have any questions?",
        body: ["We would love to hear from you. Reach out to us and the studio team will help you find the right class, reservation, party, or project."],
      },
    ],
  },
  {
    slug: "park-slope",
    navTitle: "Park Slope",
    eyebrow: "Store details",
    title: "Park Slope - Painted Pot Store",
    description: "Store address, phone, hours, gift card information, and pickup guidance.",
    image: { src: "/images/parkslope-welcome.png", alt: "Painted Pot Park Slope welcome image" },
    cta: { label: "Purchase a gift card", href: studio.giftCardHref, external: true },
    sections: [
      {
        type: "details",
        title: "Park Slope store",
        items: [
          { label: "Address", value: studio.parkSlopeAddress },
          { label: "Phone", value: studio.studioPhone },
          { label: "Mon, Tues & Wed", value: "10 am to 9 pm" },
          { label: "Thur & Fri", value: "10 am to 10 pm" },
          { label: "Sunday", value: "10 am to 7 pm" },
        ],
      },
      {
        type: "prose",
        title: "Last call and gift cards",
        body: [
          "Last call for painting and pickups is one hour before closing at all locations. The studio reserves the right to close early if it is quiet, so please call in advance to check closing time.",
          "Gift cards can be purchased for painting or toward any class offered by the studio.",
        ],
      },
    ],
  },
  {
    slug: "kids-teens-in-person-classes",
    navTitle: "Kids & Teens Classes",
    eyebrow: "Classes & camps",
    title: "Kids & Teens In-Person Classes",
    description: "Browse in-person class options for kids and teens at the Painted Pot, including clay camps, afterschool clay and art, summer camp, and in-studio painting.",
    image: { src: "/images/105859517_l_normal_none-scaled-e1683385861562-250x250.jpeg", alt: "Boy at an art lesson" },
    cta: { label: "Spring semester", href: "/kids-teens-in-person-classes/kids-clay-art-class-spring-2026-semester" },
    secondaryCta: { label: "Summer camp", href: "/camp/kids-clay-art-summer-camp-2026" },
    sections: [
      {
        type: "cards",
        title: "Class options",
        columns: "two",
        cards: [
          {
            title: "Holiday Clay Camps",
            body: "Special camp programs for clay and art, wheel, and handbuilding.",
            image: { src: "/images/daycampspp_0002_IMG_0018-250x250.jpg", alt: "Holiday clay camp" },
            href: "/camp/holiday-clay-days",
            cta: "Browse holiday camps",
          },
          {
            title: "Afterschool Clay & Art",
            body: "Workshops focused on clay handbuilding, sculpture, pottery painting, mosaic techniques, and canvas painting in a small group setting.",
            image: { src: "/images/clayfun-sq2-250x250-1.png", alt: "Clay project" },
            href: "/kids-teens-in-person-classes/kids-clay-art-class-spring-2026-semester",
            cta: "See semester details",
          },
          {
            title: "2026 Summer Camps",
            body: "Day campers explore hand-building techniques, acrylic canvas painting, mosaics, and creative projects.",
            image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp project" },
            href: "/camp/kids-clay-art-summer-camp-2026",
            cta: "Browse summer camp",
          },
          {
            title: "In-Studio All-Inclusive Painting",
            body: "Schedule time to create pottery, mosaics, and canvas projects. Items include materials, studio time, and firing.",
            image: { src: "/images/paintingpottery-sq.png", alt: "Pottery painting" },
            href: "/walk-in-pottery-painting",
            cta: "Reserve your spot",
          },
        ],
      },
      {
        type: "details",
        title: "Afterschool pricing",
        intro: "Registering for the Winter & Spring 2026 semesters, 3:30-5:30 PM.",
        items: [
          { label: "9 week class", value: "$675" },
          { label: "10 week class", value: "$750" },
          { label: "11 week class", value: "$825" },
          { label: "12 week class", value: "$900" },
        ],
      },
    ],
  },
  {
    slug: "kids-teens-in-person-classes/kids-clay-art-class-spring-2026-semester",
    navTitle: "Spring Afterschool",
    eyebrow: "Spring 2026",
    title: "Kids Clay & Art Class",
    description: "A nurturing afterschool class for ages 6-14 focused on handbuilding, sculpture, pottery painting, mosaics, and canvas painting.",
    image: { src: "/images/shop-sq.png", alt: "Painted Pot art project" },
    cta: { label: "Email with questions", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "About this class",
        image: { src: "/images/clayfun-sq2.png", alt: "Clay and art class" },
        body: [
          "Teachers specialize in sparking a passion for creative expression in children by creating an atmosphere of learning, fun, and friendship.",
          "Students craft bowls, plates, cups, vases, sea creatures, animals, and more while learning slab, pinching, and coil techniques.",
          "Children glaze work throughout the semester, but because pottery must be fired, some pieces may not be ready to paint by the last class.",
          "The studio will call or email when each child's work is bagged and ready for pickup, typically 2-3 weeks after the final class. Pottery not picked up within 30 days of notification may be donated due to limited space.",
        ],
        highlights: ["Ages 6-14", "Class size: 16 students", "3:30-5:30 PM", "Sibling discount: 10% off an additional child"],
      },
      {
        type: "details",
        title: "Spring 2026 pricing",
        items: [
          { label: "9 week class", value: "$675" },
          { label: "10 week class", value: "$750" },
          { label: "No class", value: "May 25, May 27, June 19" },
        ],
      },
      {
        type: "details",
        title: "School pickup and late pickup",
        intro: "School pickup is available from select schools at dismissal with a minimum of three children from one school. It includes homework help if needed.",
        items: [
          { label: "School pickup", value: "+$180 or +$200 depending on session length" },
          { label: "Late pickup", value: "+$135 or +$150 depending on session length" },
          { label: "Park Slope pickup schools", value: "PS321, PS118, PS39, PS282, and Berkley Carroll" },
        ],
      },
      {
        type: "schedule",
        title: "Classes at Painted Pot Park Slope",
        intro: "Click a session to register.",
        items: [
          { title: "Monday: April 13 - June 15, 2026", meta: "9 classes", href: "/paintedpot_classes/monday-afterschool-clay-and-art-spring-2026" },
          { title: "Tuesday: April 14 - June 16, 2026", meta: "10 classes", href: "/paintedpot_classes/tuesday-after-school-clay-and-art-spring-2026" },
          { title: "Wednesday: April 15 - June 16, 2026", meta: "9 classes", href: "/paintedpot_classes/wednesday-afterschool-clay-and-art-spring-2026" },
          { title: "Thursday: April 16 - June 18, 2026", meta: "10 classes", href: "/paintedpot_classes/thursday-afterschool-clay-and-art-spring-2026" },
          { title: "Friday: April 17 - June 12, 2026", meta: "9 classes", href: "/paintedpot_classes/friday-afterschool-clay-and-art-spring-2026" },
        ],
      },
      {
        type: "prose",
        title: "Snack time and policies",
        body: [
          "Weather permitting, snack time is held outside. If weather is inclement, children have 10 minutes to eat snacks in the studio.",
          ...classPolicyText,
        ],
      },
      {
        type: "gallery",
        title: "Class project inspiration",
        images: [
          { src: "/images/camps-sq3.png", alt: "Camp project" },
          { src: "/images/paintingpottery-sq.png", alt: "Painting pottery" },
          { src: "/images/parties-to-go-sq.png", alt: "Pottery shelf" },
          { src: "/images/clayfun-sq2.png", alt: "Clay handbuilding" },
        ],
      },
    ],
  },
  {
    slug: "camp",
    navTitle: "Camp",
    eyebrow: "Kids camp programs",
    title: "Creative and Enriching Camps",
    description: "Campers build clay, paint canvas, learn mosaics, and make projects they can be proud to bring home.",
    image: { src: "/images/join-us-for-another-fun-event-1024x1024.png", alt: "Painted Pot camp graphic" },
    cta: { label: "Holiday clay days", href: "/camp/holiday-clay-days" },
    secondaryCta: { label: "Summer camp 2026", href: "/camp/kids-clay-art-summer-camp-2026" },
    sections: [
      {
        type: "cards",
        title: "Camp programs",
        columns: "two",
        cards: [
          {
            title: "Holiday Clay",
            body: "Day campers learn basic handbuilding by creating functional pieces, painting with acrylics on canvas, and exploring mosaics.",
            image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Holiday clay camp" },
            href: "/camp/holiday-clay-days",
            cta: "Browse camps and register",
          },
          {
            title: "2026 Summer Camps",
            body: "The ultimate summer camp experience with creative projects, hand-building, acrylic painting, mosaics, and individual instruction.",
            image: { src: "/images/daycampspp_0002_IMG_0018.jpg", alt: "Summer camp art" },
            href: "/camp/kids-clay-art-summer-camp-2026",
            cta: "Browse summer camps",
          },
        ],
      },
    ],
  },
  {
    slug: "camp/holiday-clay-days",
    navTitle: "Holiday Clay Days",
    eyebrow: "School holiday camp",
    title: "Holiday Clay Camp Information",
    description: "One-day creative camps for school holidays with clay, canvas, mosaics, outdoor breaks, and individual instruction.",
    image: { src: "/images/daycampspp_0000_IMG_0309.jpg", alt: "Holiday clay camp project" },
    sections: [
      {
        type: "intro",
        title: "What campers make",
        body: [
          "Day campers are introduced to basic handbuilding techniques by creating functional pieces.",
          "They paint with acrylics on canvas, learn how to mosaic, and receive individualized instruction.",
          "Some projects are ready to bring home right away. Other creations are ready for pickup in two weeks after they are glazed and fired.",
          "Please drop off your child with lunch and an old towel to bring to the park. Weather permitting, campers go to the playground to eat lunch, eat snacks, and create projects.",
        ],
        highlights: ["Ages 6-13", "9 AM-3 PM", "$190 per day", "Lunch and old towel needed"],
      },
      {
        type: "schedule",
        title: "Available 2026 dates",
        intro: "Registration links are listed below.",
        items: [
          { title: "May 27, 2026", meta: "Eid al-Adha | 9 AM-3 PM | $190", href: "/paintedpot_classes/eid-al-adha-day-camp-2026" },
          { title: "June 19, 2026", meta: "Juneteenth | 9 AM-3 PM | $190", href: "/paintedpot_classes/juneteenth-day-camp-2026" },
        ],
      },
      {
        type: "gallery",
        title: "Camp gallery",
        images: [
          { src: "/images/daycampspp_0001_IMG_1376.jpg", alt: "Camp project 1" },
          { src: "/images/daycampspp_0002_IMG_0018.jpg", alt: "Camp project 2" },
          { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Camp project 3" },
          { src: "/images/daycampspp_0004_IMG_1468.jpg", alt: "Camp project 4" },
          { src: "/images/daycampspp_0005_IMG_1467.jpg", alt: "Camp project 5" },
          { src: "/images/daycampspp_0006_IMG_1495.jpg", alt: "Camp project 6" },
          { src: "/images/daycampspp_0007_IMG_1772.jpg", alt: "Camp project 7" },
          { src: "/images/daycampspp_0008_IMG_1768.jpg", alt: "Camp project 8" },
        ],
      },
    ],
  },
  {
    slug: "camp/kids-clay-art-summer-camp-2026",
    navTitle: "Summer Camp 2026",
    eyebrow: "2026 Clay & Art Summer Camps",
    title: "Kids Clay & Art Summer Camp",
    description: "A full-day creative camp for ages 6-14 with clay, acrylics, mosaics, playground time, and individual instruction.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp artwork" },
    cta: { label: "Email questions", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "Camp overview",
        body: [
          "Campers are introduced to basic handbuilding techniques by creating functional pieces, painting with acrylics on canvas, and learning mosaics.",
          "Please drop off your child with lunch and an old towel to bring to the park. Weather permitting, campers go to the playground for lunch, snacks, and creative projects.",
          "Theme days and projects are subject to change to accommodate the needs of all students and The Painted Pot. All materials and firing fees are included.",
        ],
        highlights: ["$820 for 5 days", "Monday-Friday, 9 AM-4 PM", "Ages 6-14", "Class size: 20 students"],
      },
      {
        type: "details",
        title: "Add-ons and discounts",
        items: [
          { label: "Sibling discount", value: "Receive 10% off an additional child when registering 2 or more children from the same family." },
          { label: "Early drop-off", value: "+30 minutes, 8:30-9 AM, $100 add-on for five days." },
          { label: "Late pickup", value: "+1 hour, 4-5 PM, $200 add-on for five days." },
        ],
      },
      {
        type: "schedule",
        title: "Summer 2026 weeks",
        intro: "Registration links are listed below.",
        items: [
          { title: "Week 1", meta: "June 29 to July 3, 2026", href: "/paintedpot_classes/week-1-clay-and-art-summer-camp-2026" },
          { title: "Week 2", meta: "July 6 to July 10, 2026", href: "/paintedpot_classes/week-2-clay-and-art-summer-camp-2026" },
          { title: "Week 3", meta: "July 13 to July 17, 2026", href: "/paintedpot_classes/week-3-clay-and-art-summer-camp-2026" },
          { title: "Week 4", meta: "July 20 to July 24, 2026", href: "/paintedpot_classes/week-4-clay-and-art-summer-camp-2026" },
          { title: "Week 5", meta: "July 27 to July 31, 2026", href: "/paintedpot_classes/week-5-clay-and-art-summer-camp-2026" },
          { title: "Week 6", meta: "August 3 to August 7, 2026", href: "/paintedpot_classes/week-6-clay-and-art-summer-camp-2026" },
          { title: "Week 7", meta: "August 10 to August 14, 2026", href: "/paintedpot_classes/week-7-clay-and-art-summer-camp-2026" },
          { title: "Week 8", meta: "August 17 to August 21, 2026", href: "/paintedpot_classes/week-8-clay-and-art-summer-camp-2026" },
          { title: "Week 9", meta: "August 24 to August 28, 2026", href: "/paintedpot_classes/week-9-clay-and-art-summer-camp-2026" },
          { title: "Week 10", meta: "August 31 to September 4, 2026", href: "/paintedpot_classes/week-10-clay-and-art-summer-camp-2026" },
        ],
      },
      {
        type: "prose",
        title: "Snack time and policies",
        body: [
          "Weather permitting, snack time is held outside. If weather is inclement, children have 10 minutes to eat snacks in the studio.",
          ...classPolicyText,
        ],
      },
      {
        type: "gallery",
        title: "Summer camp projects",
        images: [
          { src: "/images/daycampspp_0003_IMG_1359-300x300.jpg", alt: "Camp project" },
          { src: "/images/pizzacolor-300x300.jpeg", alt: "Pizza pottery project" },
          { src: "/images/daycampspp_0005_IMG_1467-300x300.jpg", alt: "Camp project" },
          { src: "/images/penguin-300x300.jpg", alt: "Penguin pottery project" },
          { src: "/images/daycampspp_0004_IMG_1468-300x300.jpg", alt: "Camp project" },
          { src: "/images/mask-wallhanger-219x300.png", alt: "Mask wall hanger project" },
          { src: "/images/volcanobase-266x300.png", alt: "Volcano base project" },
          { src: "/images/daycampspp_0009_IMG_3953-300x300.jpg", alt: "Camp project" },
        ],
      },
    ],
  },
  {
    slug: "handbuilding-private-lesson",
    navTitle: "Private Lessons",
    eyebrow: "Private instruction",
    title: "Handbuilding Private Lesson",
    description: "A flexible 1.5-hour handbuilding lesson for ages 6 and up with a skilled instructor and one fired pot per participant.",
    image: { src: "/images/54563212_l.jpeg", alt: "Private Lessons" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "details",
        title: "Lesson details",
        items: [
          { label: "Duration", value: "1.5 hours" },
          { label: "Age minimum", value: "6 years" },
          { label: "Availability", value: "Open to your schedule" },
          { label: "Includes", value: "A skilled instructor plus keeping 1 pot per participant to paint and fire in the kilns." },
        ],
      },
      {
        type: "details",
        title: "Prices",
        items: [
          { label: "1 person", value: "$150" },
          { label: "2 people", value: "$200" },
          { label: "3 people", value: "$250" },
          { label: "4 people", value: "$300" },
          { label: "5 people", value: "$350" },
        ],
      },
    ],
  },
  {
    slug: "walk-in-pottery-painting",
    navTitle: "Pottery Painting",
    eyebrow: "In-studio experience",
    title: "Pottery Painting",
    description: "Play with clay in the studio, paint a pot, and create a masterpiece with all materials, studio time, and firing included in item pricing.",
    image: { src: "/images/MG_4370-copy.jpg", alt: "Paint your own pottery" },
    cta: { label: "Reserve your spot", href: studio.reservationHref, external: true },
    sections: [
      {
        type: "intro",
        title: "How it works",
        body: [
          "The price of items includes all materials, studio time, and firing.",
          "Pottery is priced individually and starts at $18. Average pricing is $25-$35 and takes 1.5 hours or less to complete.",
          "Glazes are non-toxic, lead free, and food safe. No matter your skill level, the staff can help you create your own masterpiece.",
          "After you finish painting, Painted Pot glazes and fires your piece. Pickup is available in 10 days. The studio will not call, text, or email for pickup.",
        ],
        image: { src: "/images/MG_4482-copy.jpg", alt: "Pottery painting shelves" },
        highlights: ["Reservations required", "Pottery starts at $18", "Pickup in 10 days", "Food-safe glazes"],
      },
      {
        type: "gallery",
        title: "Studio snapshots",
        images: [
          { src: "/images/parties-to-go-sq.png", alt: "Pottery selection" },
          { src: "/images/paintingpottery-sq.png", alt: "Painting pottery" },
          { src: "/images/MG_4370-copy.jpg", alt: "In-studio pottery painting" },
          { src: "/images/MG_56471-400x400-1.jpg", alt: "Paint your own pottery" },
        ],
      },
    ],
  },
  {
    slug: "day-trips-groups",
    navTitle: "Day Trips & Groups",
    eyebrow: "Schools, groups, away events",
    title: "Day Trips & Groups",
    description: "Schools, daycares, summer camps, seniors, and scouts are welcome for studio visits, tours, pottery magic, and away events.",
    image: { src: "/images/van-painterv2.png", alt: "Painted Pot away events van" },
    cta: { label: "Call to register", href: `tel:${studio.studioPhone}`, external: true },
    sections: [
      {
        type: "intro",
        title: "A creative trip for every group",
        body: [
          "Take a tour of the studio to see how pottery magic is created, how pottery is glazed and fired, and then paint or create your own masterpiece.",
          "Day trips are available Monday-Friday only. Packages require a minimum of 12 guests and cannot be used for birthday parties. Payment is due in full before the event or the same day. A valid 501c tax id number is required.",
        ],
        highlights: ["1 hour of studio time", "Paints or glazes", "Instruction", "Firing included"],
      },
      {
        type: "details",
        title: "Please call to register",
        items: [
          { label: "Phone", value: studio.studioPhone },
          { label: "Address", value: studio.address },
        ],
      },
      {
        type: "cards",
        title: "Now offering away events",
        intro: "We bring the fun to you.",
        columns: "three",
        cards: [
          {
            title: "Pottery Painting",
            meta: "$30 per painter",
            body: "Choice of mug, ice cream bowl, small plate, figurine, or two ornaments during the holiday season. Pottery is ready in 1-2 weeks.",
            image: { src: "/images/20170227_153956_13747-400x400-1.jpg", alt: "Pottery painting group option" },
          },
          {
            title: "Canvas Painting",
            meta: "$30 per painter",
            body: "Each child paints with acrylics on a 10 x 10 canvas with a pre-chosen design. Art is ready to take home the same day.",
            image: { src: "/images/ch-child-ca-tues-1786x1786-1.jpg", alt: "Canvas painting group option" },
          },
          {
            title: "Clay Hand Building",
            meta: "$32 per artist",
            body: "Each potter makes a clay pot using pinching and coiling methods, then paints the pot. Pottery is ready in 2-3 weeks.",
            image: { src: "/images/40387426_10157343599408132_1091710747395751936_n.jpg", alt: "Clay handbuilding group option" },
          },
        ],
      },
    ],
  },
  {
    slug: "kids-parties",
    navTitle: "Kid's Parties",
    eyebrow: "Celebrate creatively",
    title: "Kid's Parties",
    description: "A hands-on birthday party experience where young artists craft masterpieces and make memories with friends.",
    image: { src: "/images/painters.jpg", alt: "Children painting together" },
    cta: { label: "Email party availability", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "Unleash your child's creativity",
        body: [
          "Painted Pot parties are fun, hands-on experiences where young artists craft their own masterpieces while celebrating special moments with friends.",
          `To check availability and schedule a party, email ${studio.email}.`,
        ],
        highlights: partyRules,
      },
      {
        type: "cards",
        title: "Browse the kids party options",
        columns: "one",
        cards: kidsPartyCards,
      },
    ],
  },
  {
    slug: "adult-parties",
    navTitle: "Private Parties",
    eyebrow: "Private celebrations",
    title: "Private Parties",
    description: "Celebrate birthdays, bachelorettes, showers, company parties, anniversaries, and corporate events in a beautiful creative studio.",
    image: { src: "/images/adultparties-sq.png", alt: "Adult parties at Painted Pot" },
    cta: { label: "Email party availability", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "Let us help you celebrate",
        body: [
          "The studio provides the perfect atmosphere for private party needs. Staff supervise techniques and help make the experience fun for all.",
          `To check availability and schedule a party, email ${studio.email}.`,
        ],
        highlights: partyRules,
      },
      {
        type: "cards",
        title: "Browse private party options",
        columns: "one",
        cards: adultPartyCards,
      },
    ],
  },
  {
    slug: "parties-to-go",
    navTitle: "Parties To-Go",
    eyebrow: "At-home parties",
    title: "Parties To-Go",
    description: "Pottery Painting Parties To-Go for all ages with fired and non-fired options, supplies, and support for at-home or virtual celebrations.",
    image: { src: "/images/95023006_10219937823650170_5773616998621642752_o.jpg", alt: "Parties to-go pottery setup" },
    sections: [
      {
        type: "intro",
        title: "Pottery parties wherever you are",
        body: [
          "Choose fired or non-fired pottery with several pottery choices to make your at-home and virtual parties a success.",
          "Painted Pot supplies paints, brushes, table covering, and a special birthday plate painted for the guest of honor. Party fee is $30 plus the price of each piece of pottery.",
        ],
        highlights: ["Fired pottery option", "Non-fired acrylic option", "$30 party fee plus pottery", "$8 mailing option per guest"],
      },
      {
        type: "cards",
        title: "Party options",
        columns: "two",
        cards: [
          {
            title: "Fired Pottery Party Options",
            body: "Choose pottery, organize a date and time with guests, choose pickup or delivery, optionally host by Zoom, return pottery to the studio, and Painted Pot will glaze and fire it within two weeks.",
            image: { src: "/images/7453_2-Narwhal-Bank.jpg", alt: "Narwhal bank pottery" },
            href: "/to-go-store/fired-pottery-party-options",
            cta: "Browse fired options",
            bullets: [
              "Choose your pottery and organize the date with guests.",
              "Choose contactless pickup or free delivery.",
              "Mail pottery to each guest for an additional $8 per guest if needed.",
              "Host yourself on Zoom or use The Painted Pot Zoom for $50 for one hour.",
              "Return pottery for glazing and firing within two weeks.",
            ],
          },
          {
            title: "Non-Fired Pottery Party Options",
            body: "Use acrylic paints for an option that dries at home and does not require kiln firing. Pottery for food or drink is not appropriate for this party.",
            image: { src: "/images/7468-2-Lucky-Cat-Party-Animal.jpg", alt: "Lucky cat pottery" },
            href: "/to-go-store/non-fired-pottery-party-options",
            cta: "Browse non-fired options",
            bullets: [
              "Choose pottery and organize the date with guests.",
              "Choose contactless pickup or free delivery.",
              "Mail pottery to each guest for an additional $8 per guest if needed.",
              "Host yourself on Zoom or use The Painted Pot Zoom for $50 for one hour.",
              "Allow pottery to dry for one hour and enjoy.",
            ],
          },
        ],
      },
      {
        type: "gallery",
        title: "To-go party flow",
        images: [
          { src: "/images/1.png", alt: "Parties to-go step 1" },
          { src: "/images/2.png", alt: "Parties to-go step 2" },
          { src: "/images/3.png", alt: "Parties to-go step 3" },
          { src: "/images/4.png", alt: "Parties to-go step 4" },
          { src: "/images/5.png", alt: "Parties to-go step 5" },
          { src: "/images/recipe_472-tn.jpg", alt: "Pottery painting sample" },
        ],
      },
    ],
  },
  {
    slug: "pottery-to-go",
    navTitle: "Pottery To Go",
    eyebrow: "To-go kits",
    title: "Pottery To Go!",
    description: "Take the Painted Pot creative experience home, to the office, or anywhere you want to explore creativity.",
    image: { src: "/images/shop-sq-2-300x300.png", alt: "Shop pottery to-go" },
    cta: { label: "Shop to-go projects", href: "/to-go-store" },
    sections: [
      {
        type: "intro",
        title: "Now offering to-go kits",
        body: [
          "The Painted Pot goes beyond the studio walls with to-go kits that let you create at home, at work, or wherever inspiration finds you.",
        ],
      },
      {
        type: "schedule",
        title: "How to-go pottery works",
        items: [
          { title: "1. Choose your pieces", body: "Shop online, visit the studio, or call to choose your pieces." },
          { title: "2. Add supplies", body: "Cost is the price of pottery. Included: 4 colors per piece, with additional colors for $2 each, instructions, and brushes for an additional $2 for two brushes." },
          { title: "3. Take everything to-go", body: "Take your pieces, paints, and supplies with you. The studio can bring pottery to your car if necessary." },
          { title: "4. Return supplies", body: "Return pieces, paints, and supplies to the studio after your party." },
          { title: "5. Pickup after firing", body: "Painted Pot glazes and fires pottery to be ready in 7 days." },
        ],
      },
    ],
  },
  {
    slug: "pottery-clay-kit-to-go",
    navTitle: "Clay Kit To-Go",
    eyebrow: "At-home clay",
    title: "Pottery Clay Kit To-Go",
    description: "Have fun with clay at home with a take-home project kit that includes tools, clay, instructions, and everything needed to shape and decorate.",
    image: { src: "/images/newicon.png", alt: "Pottery clay kit to-go" },
    cta: { label: "View to-go store", href: "/to-go-store" },
    sections: [
      {
        type: "details",
        title: "$48 plus tax - kit includes",
        items: [
          { label: "Clay", value: "Included" },
          { label: "Pottery tools", value: "Included" },
          { label: "Roller", value: "Included" },
          { label: "Sponge", value: "Included" },
          { label: "Disposable apron", value: "Included" },
          { label: "Table covering", value: "Included" },
          { label: "Return kit instructions", value: "Included" },
        ],
      },
      {
        type: "schedule",
        title: "How it works",
        items: [
          { title: "Day 1", body: "Shaping and creating." },
          { title: "Day 2", body: "Smoothing, carving, and decorating." },
          { title: "Day 7-14", body: "Return your works of art for firing in the kiln." },
        ],
      },
    ],
  },
  {
    slug: "adult-in-person-classes",
    navTitle: "Adult Classes",
    eyebrow: "Adult in-person classes",
    title: "Adult Handbuilding Class",
    description: "A spring semester all-levels adult handbuilding class, plus a pointer to Clayhouse Brooklyn for more adult wheel and handbuilding options.",
    image: { src: "/images/IMG-9769-scaled.jpg", alt: "Adult handbuilding class" },
    sections: [
      {
        type: "intro",
        title: "Spring semester",
        body: [
          "Masks are optional.",
          "The instructor guides beginners and intermediates through exercises in pinching, coiling, slab-building, and carving while assisting students in developing projects of their own.",
        ],
        highlights: ["Instructor: Elia Doyle", "Capacity: 10 people", "Cost: $220 for 4 weeks", "Firing fees: $.06 per cubic inch"],
      },
      {
        type: "cards",
        title: "Looking for more adult classes?",
        cards: [
          {
            title: "Clayhouse Brooklyn",
            body: "Visit Clayhouse Brooklyn in Cobble Hill for pottery wheel, handbuilding, and more.",
            image: { src: "/images/clayhouse_black_cmyk-200x200-1.png", alt: "Clayhouse Brooklyn logo" },
            href: "https://www.clayhousebrooklyn.com/",
            cta: "Visit Clayhouse Brooklyn",
          },
        ],
      },
    ],
  },
  {
    slug: "gallery",
    navTitle: "Gallery",
    eyebrow: "Studio gallery",
    title: "Gallery",
    description: "A visual look at Painted Pot projects, classes, parties, camps, and studio life.",
    image: { src: "/images/paintedpotbk.webp", alt: "Painted Pot Instagram profile" },
    cta: { label: "Follow on Instagram", href: studio.instagramHref, external: true },
    sections: [
      {
        type: "gallery",
        title: "Project snapshots",
        intro: "A look at classes, events, camps, and studio projects.",
        images: [
          { src: "/images/painters.jpg", alt: "Children painting together" },
          { src: "/images/daycampspp_0000_IMG_0309.jpg", alt: "Camp project" },
          { src: "/images/daycampspp_0005_IMG_1467.jpg", alt: "Camp art" },
          { src: "/images/MG_4370-copy.jpg", alt: "Painting pottery" },
          { src: "/images/MG_4482-copy.jpg", alt: "Studio shelves" },
          { src: "/images/paintingpartyadult.jpg", alt: "Adult painting workshop" },
          { src: "/images/van-painterv2.png", alt: "Away events van" },
          { src: "/images/clayfun-sq2.png", alt: "Clay project" },
          { src: "/images/pizzacolor-300x300.jpeg", alt: "Pizza pottery" },
          { src: "/images/penguin-300x300.jpg", alt: "Penguin pottery" },
          { src: "/images/volcanobase-266x300.png", alt: "Volcano pottery" },
          { src: "/images/PP-Giftcard.png", alt: "Painted Pot gift card" },
        ],
      },
      {
        type: "list",
        title: "Recent captions",
        items: [
          "Paint-Your-Own Pottery Studio in Brooklyn, NY.",
          "Create a pot for Mother's Day before May 5th.",
          "Day camp spots are available for June 19th for creative kids when school is out.",
          "Come get your hands dirty and make your very own flower pot with stoneware clay.",
          "Learn an advanced frozen pond glaze technique for stoneware pottery.",
          "Happy Easter from our family to yours.",
          "Happy Passover, and thank you to everyone who painted in preparation for the holiday.",
          "Adults-only pottery painting nights are available for relaxing creative experiences.",
          "2025 at The Painted Pot included a showcase of beautiful stoneware work.",
        ],
      },
    ],
  },
  {
    slug: "our-staff-and-affiliated-artists",
    navTitle: "Meet the Artists",
    eyebrow: "Meet us",
    title: "Staff and Affiliated Artists",
    description: "The instructors are accomplished artists and the foundation of the studio, sharing knowledge and passion through classes, parties, and lessons.",
    image: { src: "/images/Lisa-Mendoza-New-Photo-2023.jpg", alt: "Lisa Mendoza" },
    sections: [
      {
        type: "staff",
        title: "Our instructors",
        intro: "Whether teaching a semester class, party, or private lesson, Painted Pot instructors love sharing their knowledge and passion for pottery with others.",
        members: [
          {
            name: "Lisa Mendoza",
            role: "Owner and founder of Painted Pot and Clayhouse Brooklyn",
            pronouns: "she/her",
            image: { src: "/images/Lisa-Mendoza-New-Photo-2023.jpg", alt: "Lisa Mendoza" },
            bio: [
              "Lisa's passion for clay stems from college, where she participated in several campus shows. After graduating in 1987 with a Bachelors in communications from Hofstra University, she continued her clay education at various NYC schools while working in television.",
              "In 1998, Lisa gave up a successful career in television as a video editor to start her own educational pottery business. Her goals to explore, create pottery, and find a healthier lifestyle balance in her community led her to open several studios in Carroll Gardens and Park Slope, Brooklyn.",
              "Today, the business has grown tenfold and she manages Clayhouse Brooklyn alongside Clayhouse Director Lizzie Butler and the studio technician team. 'With my daughters by my side, I am fortunate to be doing what I love,' she says.",
            ],
          },
          {
            name: "Chandelle Carter",
            role: "Head of Creative",
            pronouns: "she/her",
            image: { src: "/images/chandelle.jpg", alt: "Chandelle Carter" },
            bio: [
              "Chandelle curates the curriculum for the Clay & Art program in Park Slope, teaches adult hand-building classes, and runs the Painted Pot Instagram where she shares daily customer creations.",
              "As a Brooklyn-based multimedia artist, Chandelle's work is influenced by pop culture and community across hand embroidery, wood-burning, painting, resin, and sculpture.",
            ],
          },
          {
            name: "Eliot Ovacik",
            role: "Manager and Instructor",
            pronouns: "he/him",
            image: { src: "/images/eliot-sq-20223.png", alt: "Eliot Ovacik" },
            bio: [
              "Eliot assists with studio upkeep, classes, daily operations, and helping others express themselves creatively.",
              "A multidisciplinary visual and performance artist from Dallas, TX, Eliot's art focuses on the human figure, abstract photography, and harsh noise.",
            ],
          },
          {
            name: "Ariel Moore",
            role: "Manager and Instructor",
            pronouns: "they/them",
            image: { src: "/images/ariel-sq.jpg", alt: "Ariel Moore" },
            bio: [
              "Ariel is a mixed media artist from Los Angeles whose focus persists on textile, experimental sound, ceramic, and craft.",
              "Patience and empathy create a perfect storm for a welcoming creative space.",
            ],
          },
          {
            name: "Elia Doyle",
            role: "Multimedia artist and instructor",
            pronouns: "they/them",
            image: { src: "/images/elia-sq.jpg", alt: "Elia Doyle" },
            bio: [
              "Elia is a Brooklyn-based multimedia artist with a lifetime love of ceramics. In addition to clay, they work with animal fiber, paper mache, and various paints.",
              "Originally from Long Island, Elia has a passion for farming, foraging, and the outdoors. They especially love working with children and seeing what emerging artists create.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "cancellation-and-refund-policy",
    navTitle: "Refund Policy",
    eyebrow: "Policy",
    title: "Cancellation and Refund Policy",
    description: "Current class refund and cancellation policy from the Painted Pot site.",
    sections: [
      {
        type: "prose",
        title: "Refund requests",
        body: [
          `To request a cancellation of a class and refund, please email ${studio.email}. Do not call to request a refund.`,
          "Refunds must be requested more than 7 days prior to class start date for a full refund minus a $25 processing fee. If you cancel your class within 7 days of class start date, a refund of 50% will be available for credit only.",
          "When cancelling your class within 7 days of class start, you will have 6 months to redeem your credit in the form of a virtual credit to be given when requested to register. No refunds are available once class begins, and transfers to another class or semester are not available. The policy is not flexible and there are no exceptions.",
        ],
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    navTitle: "Terms",
    eyebrow: "Terms",
    title: "Terms and Conditions",
    description: "Children's classes, workshops, camp, birthday party, adult class, and workshop terms.",
    sections: [
      {
        type: "prose",
        title: "Children's classes, workshops, camp, and birthday party registration terms",
        body: [
          "Participation requires releasing The Painted Pot Inc from liability regarding activities at the studio. Accepting these terms is a precondition to participating in session events and activities.",
          "The Painted Pot is organized for mutual enjoyment while learning pottery wheel, pottery painting, canvas painting, mosaics, and glass fusion. Each participant is responsible for their own actions.",
          "Parents and caregivers assume responsibility and liability for their child's behavior and actions, including damage to pottery, tools, wheels, brushes, and related materials deemed unusable as a result of behavior.",
          "Art materials can be hazardous if ingested. Materials are non-toxic, but eating and drinking while working is not permitted. The Painted Pot is not responsible for lost or stolen personal property.",
          "The Painted Pot may use photographs, audio, or video taken at activities and deemed in good taste for publicity or promotion.",
          "Full-day session attendees may accompany staff and other attendees to a local playground for outdoor activity breaks, depending on weather and activity needs.",
          "For school pickup, parents release The Painted Pot Inc from liability regarding transportation from school to the studio. Staff may use walking, subway, or buses depending on distance and weather, while making every reasonable effort to ensure safety.",
          ...classPolicyText,
          "If class is cancelled due to weather or pandemic, credit only will be given. The Painted Pot is not responsible for providing make-up classes or reimbursements for classes changed or missed due to illness, pandemic, emergency, weather closings, substitute teachers, or events beyond studio control.",
        ],
      },
      {
        type: "prose",
        title: "Adult classes and workshops terms",
        body: [
          "Adult participation requires releasing The Painted Pot Inc from liability regarding activity at The Painted Pot.",
          "Tuition includes one class once a week for 2 hours, with 1.5 hours of instruction and 30 minutes for cleanup.",
          ...classPolicyText,
          "Participants assume responsibility and liability for their own behavior and actions, including damage to pottery, tools, wheels, brushes, and related materials deemed unusable.",
          "Participants grant The Painted Pot permission to use photographs, audio, or video taken at activities and deemed in good taste for publicity or promotion.",
        ],
      },
    ],
  },
  {
    slug: "covid-19-practices",
    navTitle: "COVID-19 Practices",
    eyebrow: "Safety",
    title: "COVID-19 Practices",
    description: "Safety and vaccination policy language.",
    sections: [
      {
        type: "prose",
        title: "Vaccination policy",
        body: [
          "At this time, as per NYC Small Business Services, The Painted Pot, as a small private business, has the right to require customers ages 5 and older to show proof of vaccination.",
          "Masks are required and you must bring your own mask.",
          "For unvaccinated painters, pottery and clay can be purchased online to create at home, with the same pricing as in the studio.",
          "Vaccination status may be validated with documentation submitted online when registering for classes, making reservations, or with a physical vaccination card, photo of a vaccination card, or state-provided digital record.",
        ],
      },
    ],
  },
  {
    slug: "covid-19-policies",
    navTitle: "COVID-19 Policies",
    eyebrow: "Safety",
    title: "COVID-19 Policies / Waivers",
    description: "Community safety and vaccination policy language.",
    sections: [
      {
        type: "prose",
        title: "Community safety statement",
        body: [
          "Safety is our priority at The Painted Pot and ClayHouse Brooklyn. The well-being of staff, instructors, painters, clay members, and young artists under age 12 is the goal.",
          "At this time, as per NYC Small Business Services, ClayHouse, as a small private business, has the right to require customers ages 5 and older to show proof of vaccination.",
          "Masks are required and you must bring your own mask.",
          "For unvaccinated painters, pottery and clay can be purchased online to create at home at the same pricing as in the studio.",
        ],
      },
    ],
  },
  {
    slug: "paintedpot_classes/paint-sip-frozen-pond-glaze-technique",
    navTitle: "Frozen Pond Glaze",
    eyebrow: "Paint & Sip Event",
    title: "Paint & Sip - Frozen Pond Glaze Technique",
    description: "Stoneware paint and sip workshop with pottery, materials, and wine included.",
    image: { src: "/images/FROZEN-POND-PAINT-AND-SIP-JUNE-3RD-1.png", alt: "Frozen Pond Glaze Technique flyer" },
    cta: { label: "Reserve studio spot", href: studio.reservationHref, external: true },
    sections: [
      {
        type: "intro",
        title: "About this event",
        body: [
          "Pottery, materials, and wine are included with the ticket price.",
          "This workshop is beginner friendly and designed for guests looking to learn an advanced frozen-pond glaze effect.",
          "A confirmation email is sent after registration, so please check spam or junk folders if needed.",
        ],
        highlights: ["Date: Wednesday, June 3, 2026", "Time: 6:30 PM to 9 PM", "Cost: $60 per person", "21+ ID required to drink"],
      },
      {
        type: "prose",
        title: "Registration notes",
        body: [
          "Class details and event information are listed here.",
          `For registration support, email ${studio.email}.`,
        ],
      },
    ],
  },
  {
    slug: "paintedpot_classes/sip-sculpt-flower-pots",
    navTitle: "Sip & Sculpt",
    eyebrow: "Stoneware Workshop",
    title: "Let's Make Flower Pots - Sip & Sculpt",
    description: "A two-session stoneware workshop where guests sculpt and glaze their own flower pot.",
    image: { src: "/images/SIP-N-SCULPT-FLOWER-POT-610-617-1.png", alt: "Let's Make Flower Pots event flyer" },
    cta: { label: "Reserve studio spot", href: studio.reservationHref, external: true },
    sections: [
      {
        type: "intro",
        title: "Workshop format",
        body: [
          "This is a two-session workshop focused on sculpting and glazing a stoneware flower pot.",
          "Part one is for shaping and building. Part two is for glazing and finishing your piece.",
          "The class is beginner friendly and all materials are included.",
        ],
        highlights: ["Part 1: Wednesday, June 10, 2026", "Part 2: Wednesday, June 17, 2026", "Time: 6:30 PM to 9 PM", "Stoneware Sip & Sculpt"],
      },
      {
        type: "prose",
        title: "Registration notes",
        body: [
          "Event details and schedule information are listed here.",
          `For questions about this workshop, email ${studio.email}.`,
        ],
      },
    ],
  },
  {
    slug: "paintedpot_classes/monday-afterschool-clay-and-art-spring-2026",
    navTitle: "Monday Afterschool",
    eyebrow: "Spring 2026 Class",
    title: "Monday Afterschool Clay & Art (Spring 2026)",
    description: "Monday semester session for kids clay and art in Park Slope.",
    image: { src: "/images/clayfun-sq2.png", alt: "Afterschool clay and art class" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "Session details",
        body: [
          "Afterschool classes focus on handbuilding, sculpture, pottery painting, mosaic techniques, and canvas painting.",
          "Students receive step-by-step instruction while developing their own creative projects.",
        ],
        highlights: ["Day: Monday", "Dates: April 13 to June 15, 2026", "Class count: 9", "Time: 3:30 PM to 5:30 PM"],
      },
    ],
  },
  {
    slug: "paintedpot_classes/tuesday-after-school-clay-and-art-spring-2026",
    navTitle: "Tuesday Afterschool",
    eyebrow: "Spring 2026 Class",
    title: "Tuesday Afterschool Clay & Art (Spring 2026)",
    description: "Tuesday semester session for kids clay and art in Park Slope.",
    image: { src: "/images/clayfun-sq2.png", alt: "Afterschool clay and art class" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "Session details",
        body: [
          "Afterschool classes focus on handbuilding, sculpture, pottery painting, mosaic techniques, and canvas painting.",
          "Students receive step-by-step instruction while developing their own creative projects.",
        ],
        highlights: ["Day: Tuesday", "Dates: April 14 to June 16, 2026", "Class count: 10", "Time: 3:30 PM to 5:30 PM"],
      },
    ],
  },
  {
    slug: "paintedpot_classes/wednesday-afterschool-clay-and-art-spring-2026",
    navTitle: "Wednesday Afterschool",
    eyebrow: "Spring 2026 Class",
    title: "Wednesday Afterschool Clay & Art (Spring 2026)",
    description: "Wednesday semester session for kids clay and art in Park Slope.",
    image: { src: "/images/clayfun-sq2.png", alt: "Afterschool clay and art class" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "Session details",
        body: [
          "Afterschool classes focus on handbuilding, sculpture, pottery painting, mosaic techniques, and canvas painting.",
          "Students receive step-by-step instruction while developing their own creative projects.",
        ],
        highlights: ["Day: Wednesday", "Dates: April 15 to June 16, 2026", "Class count: 9", "Time: 3:30 PM to 5:30 PM"],
      },
    ],
  },
  {
    slug: "paintedpot_classes/thursday-afterschool-clay-and-art-spring-2026",
    navTitle: "Thursday Afterschool",
    eyebrow: "Spring 2026 Class",
    title: "Thursday Afterschool Clay & Art (Spring 2026)",
    description: "Thursday semester session for kids clay and art in Park Slope.",
    image: { src: "/images/clayfun-sq2.png", alt: "Afterschool clay and art class" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "Session details",
        body: [
          "Afterschool classes focus on handbuilding, sculpture, pottery painting, mosaic techniques, and canvas painting.",
          "Students receive step-by-step instruction while developing their own creative projects.",
        ],
        highlights: ["Day: Thursday", "Dates: April 16 to June 18, 2026", "Class count: 10", "Time: 3:30 PM to 5:30 PM"],
      },
    ],
  },
  {
    slug: "paintedpot_classes/friday-afterschool-clay-and-art-spring-2026",
    navTitle: "Friday Afterschool",
    eyebrow: "Spring 2026 Class",
    title: "Friday Afterschool Clay & Art (Spring 2026)",
    description: "Friday semester session for kids clay and art in Park Slope.",
    image: { src: "/images/clayfun-sq2.png", alt: "Afterschool clay and art class" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "Session details",
        body: [
          "Afterschool classes focus on handbuilding, sculpture, pottery painting, mosaic techniques, and canvas painting.",
          "Students receive step-by-step instruction while developing their own creative projects.",
        ],
        highlights: ["Day: Friday", "Dates: April 17 to June 12, 2026", "Class count: 9", "Time: 3:30 PM to 5:30 PM"],
      },
    ],
  },
  {
    slug: "paintedpot_classes/eid-al-adha-day-camp-2026",
    navTitle: "Eid Camp",
    eyebrow: "Holiday Clay Day Camp",
    title: "Eid al-Adha Day Camp 2026",
    description: "One-day holiday clay camp with handbuilding, canvas painting, and mosaics.",
    image: { src: "/images/daycampspp_0000_IMG_0309.jpg", alt: "Holiday day camp project" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "Camp details",
        body: [
          "Campers create functional clay pieces, paint with acrylics, and explore mosaic projects.",
          "Some projects go home the same day, and kiln-fired works are available for pickup later.",
        ],
        highlights: ["Date: May 27, 2026", "Time: 9 AM to 3 PM", "Cost: $190", "Ages: 6-13"],
      },
    ],
  },
  {
    slug: "paintedpot_classes/juneteenth-day-camp-2026",
    navTitle: "Juneteenth Camp",
    eyebrow: "Holiday Clay Day Camp",
    title: "Juneteenth Day Camp 2026",
    description: "One-day holiday clay camp with handbuilding, canvas painting, and mosaics.",
    image: { src: "/images/daycampspp_0000_IMG_0309.jpg", alt: "Holiday day camp project" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      {
        type: "intro",
        title: "Camp details",
        body: [
          "Campers create functional clay pieces, paint with acrylics, and explore mosaic projects.",
          "Some projects go home the same day, and kiln-fired works are available for pickup later.",
        ],
        highlights: ["Date: June 19, 2026", "Time: 9 AM to 3 PM", "Cost: $190", "Ages: 6-13"],
      },
    ],
  },
  {
    slug: "paintedpot_classes/week-1-clay-and-art-summer-camp-2026",
    navTitle: "Week 1",
    eyebrow: "Summer Camp 2026",
    title: "Week 1 Clay & Art Summer Camp 2026",
    description: "Full-day clay and art summer camp for week 1.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp projects" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      { type: "intro", title: "Week 1 schedule", body: ["Creative projects include clay handbuilding, acrylic painting, and mosaics with guided instruction."], highlights: ["Dates: June 29 to July 3, 2026", "Time: 9 AM to 4 PM", "Cost: $820 for 5 days", "Ages: 6-14"] },
    ],
  },
  {
    slug: "paintedpot_classes/week-2-clay-and-art-summer-camp-2026",
    navTitle: "Week 2",
    eyebrow: "Summer Camp 2026",
    title: "Week 2 Clay & Art Summer Camp 2026",
    description: "Full-day clay and art summer camp for week 2.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp projects" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      { type: "intro", title: "Week 2 schedule", body: ["Creative projects include clay handbuilding, acrylic painting, and mosaics with guided instruction."], highlights: ["Dates: July 6 to July 10, 2026", "Time: 9 AM to 4 PM", "Cost: $820 for 5 days", "Ages: 6-14"] },
    ],
  },
  {
    slug: "paintedpot_classes/week-3-clay-and-art-summer-camp-2026",
    navTitle: "Week 3",
    eyebrow: "Summer Camp 2026",
    title: "Week 3 Clay & Art Summer Camp 2026",
    description: "Full-day clay and art summer camp for week 3.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp projects" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      { type: "intro", title: "Week 3 schedule", body: ["Creative projects include clay handbuilding, acrylic painting, and mosaics with guided instruction."], highlights: ["Dates: July 13 to July 17, 2026", "Time: 9 AM to 4 PM", "Cost: $820 for 5 days", "Ages: 6-14"] },
    ],
  },
  {
    slug: "paintedpot_classes/week-4-clay-and-art-summer-camp-2026",
    navTitle: "Week 4",
    eyebrow: "Summer Camp 2026",
    title: "Week 4 Clay & Art Summer Camp 2026",
    description: "Full-day clay and art summer camp for week 4.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp projects" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      { type: "intro", title: "Week 4 schedule", body: ["Creative projects include clay handbuilding, acrylic painting, and mosaics with guided instruction."], highlights: ["Dates: July 20 to July 24, 2026", "Time: 9 AM to 4 PM", "Cost: $820 for 5 days", "Ages: 6-14"] },
    ],
  },
  {
    slug: "paintedpot_classes/week-5-clay-and-art-summer-camp-2026",
    navTitle: "Week 5",
    eyebrow: "Summer Camp 2026",
    title: "Week 5 Clay & Art Summer Camp 2026",
    description: "Full-day clay and art summer camp for week 5.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp projects" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      { type: "intro", title: "Week 5 schedule", body: ["Creative projects include clay handbuilding, acrylic painting, and mosaics with guided instruction."], highlights: ["Dates: July 27 to July 31, 2026", "Time: 9 AM to 4 PM", "Cost: $820 for 5 days", "Ages: 6-14"] },
    ],
  },
  {
    slug: "paintedpot_classes/week-6-clay-and-art-summer-camp-2026",
    navTitle: "Week 6",
    eyebrow: "Summer Camp 2026",
    title: "Week 6 Clay & Art Summer Camp 2026",
    description: "Full-day clay and art summer camp for week 6.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp projects" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      { type: "intro", title: "Week 6 schedule", body: ["Creative projects include clay handbuilding, acrylic painting, and mosaics with guided instruction."], highlights: ["Dates: August 3 to August 7, 2026", "Time: 9 AM to 4 PM", "Cost: $820 for 5 days", "Ages: 6-14"] },
    ],
  },
  {
    slug: "paintedpot_classes/week-7-clay-and-art-summer-camp-2026",
    navTitle: "Week 7",
    eyebrow: "Summer Camp 2026",
    title: "Week 7 Clay & Art Summer Camp 2026",
    description: "Full-day clay and art summer camp for week 7.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp projects" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      { type: "intro", title: "Week 7 schedule", body: ["Creative projects include clay handbuilding, acrylic painting, and mosaics with guided instruction."], highlights: ["Dates: August 10 to August 14, 2026", "Time: 9 AM to 4 PM", "Cost: $820 for 5 days", "Ages: 6-14"] },
    ],
  },
  {
    slug: "paintedpot_classes/week-8-clay-and-art-summer-camp-2026",
    navTitle: "Week 8",
    eyebrow: "Summer Camp 2026",
    title: "Week 8 Clay & Art Summer Camp 2026",
    description: "Full-day clay and art summer camp for week 8.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp projects" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      { type: "intro", title: "Week 8 schedule", body: ["Creative projects include clay handbuilding, acrylic painting, and mosaics with guided instruction."], highlights: ["Dates: August 17 to August 21, 2026", "Time: 9 AM to 4 PM", "Cost: $820 for 5 days", "Ages: 6-14"] },
    ],
  },
  {
    slug: "paintedpot_classes/week-9-clay-and-art-summer-camp-2026",
    navTitle: "Week 9",
    eyebrow: "Summer Camp 2026",
    title: "Week 9 Clay & Art Summer Camp 2026",
    description: "Full-day clay and art summer camp for week 9.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp projects" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      { type: "intro", title: "Week 9 schedule", body: ["Creative projects include clay handbuilding, acrylic painting, and mosaics with guided instruction."], highlights: ["Dates: August 24 to August 28, 2026", "Time: 9 AM to 4 PM", "Cost: $820 for 5 days", "Ages: 6-14"] },
    ],
  },
  {
    slug: "paintedpot_classes/week-10-clay-and-art-summer-camp-2026",
    navTitle: "Week 10",
    eyebrow: "Summer Camp 2026",
    title: "Week 10 Clay & Art Summer Camp 2026",
    description: "Full-day clay and art summer camp for week 10.",
    image: { src: "/images/daycampspp_0003_IMG_1359.jpg", alt: "Summer camp projects" },
    cta: { label: "Email to register", href: `mailto:${studio.email}`, external: true },
    sections: [
      { type: "intro", title: "Week 10 schedule", body: ["Creative projects include clay handbuilding, acrylic painting, and mosaics with guided instruction."], highlights: ["Dates: August 31 to September 4, 2026", "Time: 9 AM to 4 PM", "Cost: $820 for 5 days", "Ages: 6-14"] },
    ],
  },
  {
    slug: "to-go-store",
    navTitle: "To-Go Store",
    eyebrow: "Art At Home",
    title: "Online To-Go Store",
    description: "Browse at-home pottery and art project options from the Painted Pot to-go lineup.",
    image: { src: "/images/shop-sq-2-300x300.png", alt: "Painted Pot to-go projects" },
    sections: [
      {
        type: "cards",
        title: "To-go options",
        columns: "three",
        cards: [
          {
            title: "Pottery To-Go",
            body: "Take pottery pieces and paints home, then return items for glazing and firing.",
            image: { src: "/images/shop-sq.png", alt: "Pottery to-go" },
            href: "/pottery-to-go",
            cta: "View pottery to-go",
          },
          {
            title: "Clay Project To-Go",
            body: "Get clay, tools, instructions, and supplies to shape and decorate projects at home.",
            image: { src: "/images/newicon.png", alt: "Clay kit to-go" },
            href: "/pottery-clay-kit-to-go",
            cta: "View clay kit",
          },
          {
            title: "Painting Kits To-Go",
            body: "Choose non-fired painting options for projects you can complete and take home the same day.",
            image: { src: "/images/acrylic-sq-300x300.png", alt: "Painting kits to-go" },
            href: "/to-go-store/non-fired-pottery-party-options",
            cta: "View painting kits",
          },
        ],
      },
    ],
  },
  {
    slug: "to-go-store/fired-pottery-party-options",
    navTitle: "Fired Party Options",
    eyebrow: "Parties To-Go",
    title: "Fired Pottery Party Options",
    description: "Fired pottery party workflow for at-home and virtual events.",
    image: { src: "/images/7453_2-Narwhal-Bank.jpg", alt: "Fired pottery party option" },
    sections: [
      {
        type: "list",
        title: "How fired options work",
        items: [
          "Choose pottery pieces and organize your party date with guests.",
          "Choose contactless pickup or free delivery.",
          "Mail pottery to each guest for an additional $8 per guest if needed.",
          "Host on your own Zoom or request The Painted Pot Zoom support for one hour.",
          "Return painted pottery for glazing and firing. Pickup is ready in about two weeks.",
        ],
      },
    ],
  },
  {
    slug: "to-go-store/non-fired-pottery-party-options",
    navTitle: "Non-Fired Party Options",
    eyebrow: "Parties To-Go",
    title: "Non-Fired Pottery Party Options",
    description: "Non-fired acrylic party options that dry at home without kiln firing.",
    image: { src: "/images/7468-2-Lucky-Cat-Party-Animal.jpg", alt: "Non-fired pottery party option" },
    sections: [
      {
        type: "list",
        title: "How non-fired options work",
        items: [
          "Choose pottery and set your party date with guests.",
          "Pick up supplies or request delivery.",
          "Use acrylic paints and allow pieces to dry for about one hour.",
          "This option is intended for decorative projects, not food or drink use.",
          "Mailing to guests is available for an additional $8 per guest if needed.",
        ],
      },
    ],
  },
  {
    slug: "my-account",
    navTitle: "My Account",
    eyebrow: "Account",
    title: "My Account",
    description: "Use this account hub for login, profile details, and account support information.",
    cta: { label: "Log in", href: "/my-account/edit-account" },
    secondaryCta: { label: "Create account", href: "/my-account/create-account" },
    sections: [
      {
        type: "intro",
        title: "Account hub",
        body: [
          "Use this account hub to navigate account info, firing fee funds details, and firing fee calculator guidance.",
          "Account-related pages are available below.",
        ],
      },
      {
        type: "cards",
        title: "Account links",
        columns: "four",
        cards: [
          { title: "Account Info", body: "Profile and login details.", href: "/my-account/edit-account", cta: "Open account info" },
          { title: "Create Account", body: "Set up a new account profile.", href: "/my-account/create-account", cta: "Open create account" },
          { title: "Add Firing Fee Funds", body: "Account funds information for firing fees.", href: "/my-account/account-funds", cta: "View account funds" },
          { title: "Calculate & Purchase Firings", body: "Firing fee calculator and pricing reference.", href: "/product/firing", cta: "Open firing fees" },
          { title: "Forgot Password", body: "Request a password reset.", href: "/my-account/lost-password", cta: "Open reset form" },
        ],
      },
    ],
  },
  {
    slug: "my-account/create-account",
    navTitle: "Create Account",
    eyebrow: "Account",
    title: "Create Account",
    description: "Set up your account profile to access studio account features.",
    sections: [
      {
        type: "details",
        title: "Create account details",
        items: [
          { label: "First name", value: "Required" },
          { label: "Last name", value: "Required" },
          { label: "Email", value: "Required" },
          { label: "Password", value: "Required" },
        ],
      },
      {
        type: "prose",
        title: "Need help?",
        body: [
          `If you need help creating an account, contact ${studio.email}.`,
        ],
      },
    ],
  },
  {
    slug: "my-account/edit-account",
    navTitle: "Account Info",
    eyebrow: "Account",
    title: "Account Info",
    description: "Login and account profile entry point.",
    sections: [
      {
        type: "details",
        title: "Log in details",
        items: [
          { label: "Username or email", value: "Required" },
          { label: "Password", value: "Required" },
          { label: "Remember me", value: "Optional" },
        ],
      },
      {
        type: "prose",
        title: "Current implementation",
        body: [
          "Use this page as the account login entry point.",
          "For support with account access, contact the studio team.",
        ],
      },
    ],
  },
  {
    slug: "my-account/account-funds",
    navTitle: "Account Funds",
    eyebrow: "Account",
    title: "Add Firing Fee Funds",
    description: "Account funds page for firing fee balances and future checkout integration.",
    sections: [
      {
        type: "prose",
        title: "Account funds",
        body: [
          "Use this page for account funds information related to firing fees.",
          "For help with account funds, contact the studio team directly.",
        ],
      },
      {
        type: "details",
        title: "What this page includes now",
        items: [
          { label: "Balance details", value: "Available by account support request" },
          { label: "Add funds", value: "Handled by the studio team" },
          { label: "Questions", value: studio.email },
        ],
      },
    ],
  },
  {
    slug: "my-account/lost-password",
    navTitle: "Lost Password",
    eyebrow: "Account",
    title: "Lost Password",
    description: "Password reset request page structure and support details.",
    sections: [
      {
        type: "intro",
        title: "Reset access",
        body: [
          "Enter your username or email to request a password reset link.",
          "Password reset requests can be submitted through your account support flow.",
        ],
      },
      {
        type: "prose",
        title: "Need support?",
        body: [`If you need help accessing your account, contact the studio at ${studio.email}.`],
      },
    ],
  },
  {
    slug: "product/firing",
    navTitle: "Firing Fees",
    eyebrow: "Self Service Kiosk",
    title: "Firing Fees - Painted Pot Self Service Kiosk",
    description: "Firing fee calculator reference with per-cubic-inch pricing and workflow guidance.",
    sections: [
      {
        type: "intro",
        title: "Firing fee pricing",
        body: [
          "Firing fees are calculated at $0.06 per cubic inch.",
          "Measure the length, width, and height of the piece, then multiply to get total volume.",
          "This page includes firing fee calculator guidance and pricing details.",
        ],
        highlights: ["Rate: $0.06 per cubic inch", "Measure: length x width x height", "Use total cubic volume", "Bring dimensions for fast service"],
      },
      {
        type: "schedule",
        title: "How to calculate",
        items: [
          { title: "Step 1", body: "Measure length (in), width (in), and height (in)." },
          { title: "Step 2", body: "Calculate total volume in cubic inches." },
          { title: "Step 3", body: "Multiply total volume by $0.06 to get firing fee." },
        ],
      },
      {
        type: "prose",
        title: "Checkout note",
        body: [
          "Account funds can be applied to firing fees through the studio account process.",
          `For firing help, contact ${studio.email}.`,
        ],
      },
    ],
  },
]

export const footerAccessibility = [
  "The Painted Pot is committed to providing websites and information that are accessible to the widest possible audience, regardless of technology or ability.",
  "The Painted Pot aims to adhere as strictly as possible to the World Wide Web Consortium's WCAG 2.1 AA guidelines, which help make web content accessible to people with disabilities including blindness, motor impairments, visual impairment, cognitive disabilities, and more.",
  `If you have questions or concerns about the accessibility of any page, email ${studio.email}. If you encounter an accessibility issue, specify the webpage in your email and the studio will make reasonable efforts to make the page accessible. For assistance obtaining products or services, call ${studio.studioPhone} during regular business hours.`,
]

export function getPageBySlug(slugParts: string[] = []) {
  const slug = slugParts.join("/")
  return pages.find((page) => page.slug === slug)
}

export function isExternalLink(href: string) {
  return href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")
}

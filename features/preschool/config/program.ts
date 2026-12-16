/**
 * @edit-guide Preschool facts, contact details, section navigation and local images. Confirm hours, tuition and staff details with the preschool director before publishing.
 */
// The church and preschool share the listing linked by the reviews widget.
const googlePlaceId = "ChIJk8Cv971K5IgRR28pX8On2e8";

export const preschool = {
  name: "Victory Lutheran Preschool",
  shortName: "Victory Preschool",
  tagline: "A Christian Preschool with Lessons for Life and Eternity",
  ministryNote:
    "Victory Preschool is an early childhood ministry of Victory Lutheran Church, a member of the Wisconsin Evangelical Lutheran Synod (WELS).",
  address: {
    line1: "4651 Kernan Blvd S",
    line2: "Jacksonville, FL 32224",
  },
  addressLine: "4651 Kernan Blvd S, Jacksonville, FL 32224",
  mapEmbedUrl:
    "https://www.google.com/maps?q=4651+Kernan+Blvd+S+Jacksonville+FL+32224&output=embed",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=4651+Kernan+Blvd+S+Jacksonville+FL+32224",
  phone: "(904) 955-1926",
  phoneHref: "tel:+19049551926",
  email: "director@victorypreschool.org",
  emailHref: "mailto:director@victorypreschool.org",
  churchEmail: "director@victorylutheran.org",
  earlyEligibility:
    "For the 3K-only classroom, children must turn 3 by September 1 and be fully toilet-trained. For the mixed-age 2K/3K classroom, please confirm age and toilet-training requirements with the director before enrolling.",
  schoolHours: "Preschool day: 9:00 a.m. – 12:15 p.m.",
  extendedCare:
    "Extended care available 7:00 a.m. – 6:00 p.m. for enrolled students.",
  tourEmbedUrl:
    "https://forms.ministryforms.net/embed.aspx?formId=f74a5d84-2c7b-4e85-aa63-65a873538414&set-page-title=false&use-default-theme=true",
  reviewsEmbedUrl:
    "https://victorypreschoolreviews.com/Share?d=7DC93CCBDE6546F588F579772B968561",
  googleListingUrl: `https://www.google.com/maps/search/?api=1&query=Victory+Lutheran+Church+Jacksonville+FL&query_place_id=${googlePlaceId}`,
  googleReviewUrl: `https://search.google.com/local/writereview?placeid=${googlePlaceId}`,
  welsUrl: "https://www.wels.net",
  vpkStateUrl: "https://familyservices.floridaearlylearning.com/",
  facebook: "https://www.facebook.com/VictoryLutheranPreschool",
  instagram: "https://www.instagram.com/victorylutheranchurchjax/",
  kidsMessages:
    "https://www.youtube.com/playlist?list=PLWhbVdxtdjlKqkaRj2hsbAxcnwFPP6EUG",
} as const;

export const preschoolRoutes = [
  { label: "Overview", href: "/preschool/" },
  {
    label: "Programs",
    children: [
      { label: "2 & 3 Year Olds", href: "/preschool/3s/" },
      { label: "VPK (4s)", href: "/preschool/vpk/" },
      { label: "Curriculum", href: "/preschool/curriculum/" },
    ],
  },
  {
    label: "Admissions",
    children: [
      { label: "Tuition", href: "/preschool/tuition/" },
      { label: "Request a Tour", href: "/preschool/tour/" },
    ],
  },
  {
    label: "For Families",
    children: [
      { label: "Calendar", href: "/preschool/calendar/" },
      { label: "Family Resources", href: "/preschool/family-resources/" },
      { label: "Handbook", href: "/preschool/handbook/" },
      { label: "Newsletter", href: "/preschool/newsletter/" },
    ],
  },
  {
    label: "About Us",
    children: [
      { label: "Meet Our Team", href: "/preschool/team/" },
      { label: "Reviews", href: "/preschool/reviews/" },
    ],
  },
  { label: "Contact", href: "/preschool/contact/" },
] as const;

export const images = {
  hero: "/assets/victory/8c1b626ab251-2024-MG_9830-scaled.jpg",
  heroFallback: "/assets/victory/ec293dd4e41f-victory-sign-outside-day.jpeg",
  building: "/assets/victory/7fbb04f8015f-victory-front-outside-day.jpeg",
  sign: "/assets/victory/ec293dd4e41f-victory-sign-outside-day.jpeg",
  eggHunt: "/assets/victory/9b2ca0738478-2024.03-Silverleaf-Egg-Hunt.jpg",
  eggHuntPortrait:
    "/assets/victory/12525435d9aa-2024.03-Silverleaf-Egg-Hunt-1152x1536.jpg",
  mwm: "/assets/victory/790a4eebdc9c-mornings-with-mommy-marketing-pic.jpg",
  science: "/assets/preschool/preschool-science.png",
  program3s: "/assets/preschool/program-3s.png",
  programVpk: "/assets/preschool/program-vpk.png",
  gallery1: "/assets/preschool/gallery-1.png",
  gallery2: "/assets/preschool/gallery-2.png",
  vpk: "/assets/preschool/vpk-garden.jpeg",
  vpkClassroom: "/assets/preschool/vpk-classroom.jpg",
  weeLearn: "/assets/preschool/wee-learn.jpg",
  highScope: "/assets/preschool/highscope.jpg",
  calendar: "/assets/preschool/calendar-2025-2026.jpg",
  newsletter1: "/assets/preschool/newsletter-sample-1.png",
  newsletter2: "/assets/preschool/newsletter-sample-2.png",
} as const;

export const team = [
  {
    name: "Katie Seelman",
    role: "Director & Lead VPK Teacher",
    image: "/assets/preschool/team-katie.png",
    bio: "Mrs. Katie strives to create a loving, nurturing, and educational environment built on the foundation that Jesus died for all. She earned her B.S. in Early Childhood and Elementary Education from Martin Luther College in 2016 and her Master’s in Educational Leadership and Innovation from Wisconsin Lutheran College in 2020. She taught at Atonement Lutheran School in Milwaukee from 2016 to 2022 and served as Lead 3s Teacher and Assistant Director at a child care center in Virginia from 2022 to 2024 before moving to Jacksonville.",
  },
  {
    name: "Anne Grotefend (Marquardt)",
    role: "Lead 3K Teacher",
    image: "/assets/preschool/team-anne.png",
    bio: "Mrs. Grotefend’s goal is to introduce students to the love of their Savior, Jesus, meet each child at their level, and build a close-knit family of students, parents, and staff in Christ. She earned her B.S. in Early Childhood and Elementary Education from Martin Luther College in 2005 and completed her Master’s in Early Childhood Education Curriculum and Instruction through Concordia University in 2015. She has taught in Houston, Texas; Belmont, California; and Jacksonville since 2020.",
  },
  {
    name: "Sharon Sutherland",
    role: "Lead VPK Teacher",
    image: "/assets/preschool/team-sharon.png",
    bio: "Sharon joined the Victory family in 2013 when her youngest daughter attended VPK, then joined the teaching staff in 2014. A native of Jacksonville, she is a mom, a twin, and the seventh of nine children. Her favorite things include teaching, advocacy, science, music, exploring, baking, training her service dog, and learning to play the ukulele.",
  },
  {
    name: "Paula Cowen",
    role: "Lead 2K/3K Teacher",
    image: "/assets/preschool/team-paula.png",
    bio: "Paula is in her second year at Victory Lutheran and loves being part of the school family. Both of her younger children attended Victory Preschool, and their experience inspired her to join the team. She is married and a proud mom to four kids, and she enjoys shark tooth hunting, concerts, shopping, football, movies, organizing, and volleyball.",
  },
  {
    name: "Pastor Jonathan Kolander",
    role: "Chapel & Counseling",
    image: "/assets/preschool/team-kolander.png",
    bio: "Pastor Kolander has served congregations in Michigan, Wisconsin, California, and Florida. He and his wife Jenny have four grown children and are excited about the ministry opportunities at Victory and through the Wisconsin Evangelical Lutheran Synod.",
  },
  {
    name: "Staff Minister Jarrett Mielke",
    role: "Chapel & Preschool Partners",
    image: "/assets/preschool/team-jarrett.png",
    bio: "Jarrett grew up in Sarasota, Florida, attended Luther Preparatory School in Watertown, Wisconsin, and studied at Martin Luther College in New Ulm, Minnesota. He received a call to serve at Victory in 2023. In his free time he enjoys learning foreign languages, woodworking, and photography.",
  },
] as const;

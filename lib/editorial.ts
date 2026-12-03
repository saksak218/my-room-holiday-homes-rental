export const journal = [
  {
    slug: "compare-monthly-rent",
    title: "What to compare in a monthly rental",
    intro: "A practical way to compare rent, one-off costs and what’s included.",
    category: "Rental planning",
    image: "/images/collection-9.webp",
    imageAlt: "Illustrative living room with an ochre chair and a balcony",
    paragraphs: [
      "Use the same rental period for every home you shortlist. Ask which utilities, internet and building facilities are included, and which items are billed separately.",
      "Check the deposit and any one-off charges with the rental team. Ask for the amounts and when they would be due. If a listing has an unknown charge, leave it open until you have a written answer.",
      "Then compare the layout. A separate bedroom, a place to work and a usable kitchen can make a difference during a longer stay.",
    ],
  },
  {
    slug: "planning-a-move-to-dubai",
    title: "Planning your first month in Dubai",
    intro: "Start with the routines you will have once you arrive.",
    category: "Relocation",
    image: "/images/collection-4.webp",
    imageAlt: "Illustrative residential buildings in Dubai",
    paragraphs: [
      "Think about the places you will visit most often, including work, school and grocery shops. Check travel times at the times of day you would normally make those trips.",
      "Make a short list of details the rental team can confirm. Include your preferred move-in date, the number of guests and how long you expect to stay.",
      "Before committing, check the home’s current availability and ask for the agreed price and what is included in writing.",
    ],
  },
  {
    slug: "studio-or-one-bedroom",
    title: "Studio or one-bedroom?",
    intro: "Compare how each layout fits the way you sleep, work and spend time at home.",
    category: "Choosing a home",
    image: "/images/collection-6.webp",
    imageAlt: "Illustrative studio with a bed, small dining table and wide window",
    paragraphs: [
      "Start by picturing an ordinary weekday. If you mostly use your home to cook, sleep and unwind, an open-plan studio may give you the space you need. Check that there’s somewhere to eat, put your luggage away and set up a laptop if you use one.",
      "A separate bedroom can help when two people keep different hours. It also gives you somewhere to close the door during a call. Look at the floor plan or ask for a walkthrough so you can tell how the rooms connect.",
      "Shortlist at least one of each layout within the same monthly budget. Compare the usable space, the features you’ll use every day and any separate charges before you choose.",
    ],
  },
  {
    slug: "family-apartment-checklist",
    title: "A family apartment checklist",
    intro: "What to look for when the whole family is staying for a while.",
    category: "Family stays",
    image: "/images/collection-15.webp",
    imageAlt: "Illustrative family living and dining area with warm timber furnishings",
    paragraphs: [
      "Begin with the sleeping setup. Ask which beds are in each room, how much storage is available and whether a cot or an extra bed can be arranged if you need one.",
      "Look at the kitchen and laundry as part of your daily routine. Confirm what cookware and appliances are provided. Check that there’s enough table space for meals and any schoolwork you’ll need to fit in.",
      "Ask about step-free access if you use a stroller or have other mobility needs. Then check your actual route to school, work and groceries before you settle on an address.",
    ],
  },
  {
    slug: "furnished-rental-for-remote-work",
    title: "Making a furnished rental work for remote days",
    intro: "A daylight, desk and Wi-Fi checklist for anyone bringing work along.",
    category: "Working in Dubai",
    image: "/images/collection-11.webp",
    imageAlt: "Illustrative apartment with a desk and chair beside a bright window",
    paragraphs: [
      "Ask for a photo of the workspace itself. Check the chair, where power outlets are and whether the table has room for the equipment you use.",
      "Confirm whether internet is included and ask about the connection if you rely on video calls. If you’re staying with others, consider whether you can work in a room with a door.",
      "Think about lighting and noise at the time of day you usually work. If you plan to alternate between home and another workspace, check that the journey fits your schedule.",
    ],
  },
  {
    slug: "exploring-al-quoz-before-you-move",
    title: "How to get to know Al Quoz before you move",
    intro: "Plan around the routes and places you’ll use most.",
    category: "Neighbourhoods",
    image: "/images/collection-5.webp",
    imageAlt: "Illustrative view of a Dubai residential neighbourhood",
    paragraphs: [
      "Ask for the building location when you have a shortlist. Look up the exact route to your workplace, the shops you expect to use and any regular school or childcare stops.",
      "If you’ll drive, ask the rental team how parking and building access work. If you’ll walk or take transit, check each leg of your routine route, including the distance from the entrance to your first stop.",
      "If you’re already in Dubai, try part of the trip at the time you’d normally leave. Use what you learn to compare the location against rent and the layout of the home.",
    ],
  },
];

export type JournalArticle = (typeof journal)[number];

export const questions = [
  ["Which homes can I compare?", "Use Compare on up to four property cards. The comparison shows monthly rent, inclusions, floor area, capacity and amenities for each home."],
  ["Are the listed prices and dates current?", "This client preview uses clearly labelled representative listings and sample availability. The rental team confirms actual rates, charges and availability."],
  ["What is included in the monthly rent?", "Open a home’s price breakdown to see which items are included, excluded or pending confirmation. The rental team can confirm the terms for your dates."],
  ["Can I save homes without an account?", "Yes. The heart saves a home on this device. You can also share a comparison link with someone else."],
  ["What happens when I send an enquiry?", "A sample enquiry is recorded in the preview’s staff inbox. It demonstrates the handoff without sending an external message or creating a reservation."],
];

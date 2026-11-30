// Default copy for every page paragraph editable from Site Content. The site
// shows these until a field is saved in the admin, and the admin pre-fills
// its boxes with them so editors always see the text that is actually live.
//
// Naming: keys ending in "_title" are short plain-text headings; every other
// key is a text block run through textBlockToHtml (paragraphs, bullets, bold).

const ABOUT_DEFAULTS = {
  about_hero_text: "Heartfelt Kitchen & Co. is a working bakery kitchen inside a historic home in Canton, Pennsylvania, run by Becca Horton.",
  about_story_p1: "Becca has been baking for about 12 years, entirely self-taught. She started Heartfelt Kitchen & Co. in 2021 around five things: custom cakes, cupcakes, cookies, classes, and catering; the 5 C's.",
  about_story_p2: "She also teaches culinary programs at the college level, and that experience carries straight into the kitchen. It's part of why there's a full class schedule running alongside the wedding cakes and catering orders.",
  about_story_p3: "Selling baked goods was never really the point. Becca built Heartfelt Kitchen to be a place where people gather, celebrate, learn, and create around food.",
  about_philosophy_text: "Every cake, cookie box, and hands-on class comes from the same idea: food is better shared. Whether it's a wedding cake, a Saturday baking class, or a full catering spread, the goal is the same — bring people into the kitchen, not just send them home with a box.",
};

const EVENTS_DEFAULTS = {
  events_hero_text: "Becca designs custom cakes and dessert spreads around your event. This starts from the first consultation and carries through to the finished order.",

  events_wedding_desc: "Becca designs and builds custom wedding cakes from scratch. She works in fondant, buttercream, and rustic styles. Reference photos are welcome but not required; she can work from whatever you bring to the consultation.",
  events_birthday_desc: "Every order is custom and built around the occasion. Becca works in sculpted designs, fully themed cakes, and smash cakes for first birthdays. Sheet cakes are an option, though most clients choose something more tailored to the person.",
  events_shower_desc: "A full dessert table adds visual focus to a party. Becca designs them around the event theme: matching cupcakes, macarons, decorated cookies, and a centerpiece cake. Everything is made from scratch.",
  events_private_desc: "Becca is available for private chef engagements, including intimate dinners, weekend retreats, and travel bookings. She handles full menu planning and preparation. Inquire for availability and pricing.",

  events_make_1_title: "Custom Cakes",
  events_make_1_text: "Single-tier, tiered, and sculpted cakes in buttercream, fondant, or rustic finishes. Wedding and tiered cakes are quoted per event.",
  events_make_2_title: "Cupcakes",
  events_make_2_text: "Frosted and finished to match your colors or theme. An easy way to serve a large group alongside a smaller display cake.",
  events_make_3_title: "Decorated Cookies",
  events_make_3_text: "Designed around the event theme. They work on a dessert table or as favors for guests to take home.",
  events_make_4_title: "Macarons",
  events_make_4_text: "Made to order to match the rest of the spread, from showers to wedding dessert tables.",
  events_make_5_title: "Dessert Tables",
  events_make_5_text: "A coordinated spread of cake, cupcakes, cookies, and macarons, designed together around one theme.",
  events_make_6_title: "Smash Cakes",
  events_make_6_text: "A small cake made for a first birthday, designed to match the party's main cake or theme.",

  events_process_intro: "Every booking begins with a conversation. Submit an inquiry, Becca follows up, and you work through the details together.",
  events_step_1_title: "Submit an Inquiry",
  events_step_1_text: "Submit an inquiry with your event date, the type of occasion, and an estimated guest count. Becca follows up directly to talk through the details.",
  events_step_2_title: "Design Together",
  events_step_2_text: "Becca works through the design details with you: cake style, flavors, colors, and the full spread. Reference photos are welcome. If you have no direction yet, she will come prepared with options.",
  events_step_3_title: "Everything Made by Hand",
  events_step_3_text: "Everything is baked from scratch in Becca's Canton kitchen, with no premixes. A 50% deposit is required to reserve your date; it also covers the ingredients ordered for your event.",

  events_know_1_title: "Reserving Your Date",
  events_know_1_text: "A 50% deposit confirms your booking. The deposit is non-refundable because it covers the ingredients purchased for your order. The remaining balance is due at pickup or delivery.",
  events_know_2_title: "Pickup & Delivery",
  events_know_2_text: "Orders are picked up at 261 South Ave. in Canton. If you need delivery to your venue, include the location in your inquiry and Becca will confirm availability.",
  events_know_3_title: "Allergies & Dietary Needs",
  events_know_3_text: "Everything is made in a kitchen that also handles wheat, dairy, eggs, tree nuts, peanuts, and soy. List any allergies or dietary restrictions in your inquiry so Becca can tell you what will work.",
  events_know_4_title: "What to Include",
  events_know_4_text: "Your event date, venue, guest count, and budget help Becca prepare an accurate quote. Reference photos are welcome. Mention them in your inquiry and send them by email.",

  events_more_1_title: "Private Classes",
  events_more_1_text: "Becca hosts private hands-on classes for groups. A class works well for a shower, a birthday, or a night in with friends.",
  events_more_2_title: "Event Catering",
  events_more_2_text: "For food beyond desserts, Becca also caters events. Tell her about the occasion and she will put together a menu.",

  events_banner_title: "Ready to book your event?",
  events_banner_text: "Submit an inquiry with your date and event details. Becca will follow up with pricing and availability.",
};

const POLICY_DEFAULTS = {
  policy_deposit_text: "This policy applies to custom cakes, wedding cakes, and event orders booked directly with Becca.\n\n- A 50% deposit is required to book and confirm your order.\n- The remaining balance is due at pickup or delivery.\n- Your deposit is **non-refundable**, regardless of when you cancel — it covers ingredient costs secured for your order as soon as it's booked.",
  policy_allergen_text: "Our products are made in a kitchen that also handles wheat, dairy, eggs, tree nuts, peanuts, and soy. While we take care in preparing every order, we cannot guarantee that any item is completely free of allergens due to shared equipment and the possibility of cross-contact.\n\nIf you have a food allergy or dietary restriction, please let us know before ordering so we can talk through what will and won't work for you.",
};

const CONTENT_DEFAULTS = { ...ABOUT_DEFAULTS, ...EVENTS_DEFAULTS, ...POLICY_DEFAULTS };

module.exports = { ABOUT_DEFAULTS, EVENTS_DEFAULTS, POLICY_DEFAULTS, CONTENT_DEFAULTS };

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

// Private Events page (/private-events, formerly /events). Per the Nov 30
// call with Becca: six private class options, all inquiry-only, plus
// add-ons and the booking steps. Public, ticketed classes live on /calendar.
const EVENTS_DEFAULTS = {
  events_hero_text: "Book a class just for your group. Pick one of the options below, add food or a cake if you'd like, and send an inquiry. Becca confirms your date and group size before anything is paid.",

  events_tile_1_title: "Pizza Class",
  events_tile_1_text: "Make pizza from scratch with your group in Becca's Canton kitchen.",
  events_tile_2_title: "Pasta Class",
  events_tile_2_text: "Make fresh pasta by hand.",
  events_tile_3_title: "Sushi Class",
  events_tile_3_text: "Learn to roll your own sushi.",
  events_tile_4_title: "Cookie Decorating",
  events_tile_4_text: "Decorate sugar cookies and take them home.",
  events_tile_5_title: "Cake & Cupcake Decorating",
  events_tile_5_text: "Decorate cakes or cupcakes as a group. Works well for birthdays and showers.",
  events_tile_6_title: "Specialty Events",
  events_tile_6_text: "Bridal showers, baby showers, birthdays, and other celebrations. Tell Becca what you have in mind and she'll plan it with you.",

  events_addons_intro: "Add any of these to your private event. Mention them in your inquiry.",
  events_addon_1_title: "Appetizers",
  events_addon_1_text: "Something to eat while the cookies bake or the dough rests.",
  events_addon_2_title: "Pizza",
  events_addon_2_text: "Add pizza to any class, including the sweet ones.",
  events_addon_3_title: "Birthday Cake",
  events_addon_3_text: "A custom cake for the guest of honor.",

  events_process_intro: "Every private event starts with an inquiry, so Becca can confirm the date and that she has room for your group before you pay anything.",
  events_step_1_title: "Submit an Inquiry",
  events_step_1_text: "Tell Becca which class you'd like, your date, how many people are coming, and any add-ons.",
  events_step_2_title: "Becca Gets Back to You",
  events_step_2_text: "Becca checks her calendar and follows up with you about the details.",
  events_step_3_title: "Pay Your Deposit",
  events_step_3_text: "Your deposit reserves the date. Once it's paid, your class is booked.",

  events_know_1_title: "Reserving Your Date",
  events_know_1_text: "A 50% deposit confirms your booking. The deposit is non-refundable because it covers the ingredients purchased for your order. The remaining balance is due at pickup or delivery.",
  events_know_2_title: "Pickup & Delivery",
  events_know_2_text: "Orders are picked up at 261 South Ave. in Canton. If you need delivery to your venue, include the location in your inquiry and Becca will confirm availability.",
  events_know_3_title: "Allergies & Dietary Needs",
  events_know_3_text: "Everything is made in a kitchen that also handles wheat, dairy, eggs, tree nuts, peanuts, and soy. List any allergies or dietary restrictions in your inquiry so Becca can tell you what will work.",
  events_know_4_title: "What to Include",
  events_know_4_text: "Your event date, venue, guest count, and budget help Becca prepare an accurate quote. Reference photos are welcome. Mention them in your inquiry and send them by email.",

  events_more_1_title: "Public Classes",
  events_more_1_text: "Not planning a private event? Becca also runs public classes every month. Check the calendar for dates and tickets.",
  events_more_2_title: "Event Catering",
  events_more_2_text: "For food beyond desserts, Becca also caters events. Tell her about the occasion and she will put together a menu.",

  events_banner_title: "Ready to book your event?",
  events_banner_text: "Submit an inquiry with your date and event details. Becca will follow up with pricing and availability.",
};

// Homepage "This month" grid: the 3-4 public classes or events Becca is
// promoting this month. Each tile's button goes to /calendar, where the
// dates and Stripe checkout links live. Photos are in Site Photos.
const HOME_DEFAULTS = {
  home_month_eyebrow: "This Month",
  home_month_title: "Classes & events in December",
  home_month_1_title: "Milk & Cookies with Santa",
  home_month_1_date: "Sunday, December 6",
  home_month_1_text: "Kids make cookies, meet Santa, and take photos while the cookies bake.",
  home_month_2_title: "Christmas Sugar Cookie Decorating",
  home_month_2_date: "Sunday, December 13",
  home_month_2_text: "Decorate six cookies and learn piping techniques.",
  home_month_3_title: "Gingerbread House Decorating",
  home_month_3_date: "Sunday, December 20",
  home_month_3_text: "Assemble and decorate your own gingerbread house.",
  home_month_4_title: "New Year's Eve Masquerade Ball",
  home_month_4_date: "Thursday, December 31",
  home_month_4_text: "A 21+ formal celebration with food, photos, prizes, and a midnight countdown.",
};

// Catering page: wedding dessert-table packages, from Becca (Dec 15, 2026).
// Prices and quantities are examples for about 200 guests.
const CATERING_DEFAULTS = {
  catering_hero_text: "Wedding dessert tables, made from scratch in Canton. Start with one of the packages below, or ask for a custom quote.",
  catering_pkg_intro: "Example prices and quantities for about 200 guests.",
  catering_pkg_1_title: "Classic",
  catering_pkg_1_price: "$550",
  catering_pkg_1_text: "- 3 dessert varieties\n- 225 pieces",
  catering_pkg_2_title: "Signature",
  catering_pkg_2_price: "$650",
  catering_pkg_2_text: "- 4 dessert varieties\n- 260 pieces",
  catering_pkg_3_title: "Garden",
  catering_pkg_3_price: "$750",
  catering_pkg_3_text: "- 5 dessert varieties\n- 300 pieces",
  catering_pkg_4_title: "Grand",
  catering_pkg_4_price: "$900",
  catering_pkg_4_text: "- 6 dessert varieties\n- 360 pieces",
  catering_choices_text: "Choose your desserts from mini cupcakes, mini cookies, brownie bites, French macarons, mini pies, mini fruit tarts, and other seasonal desserts.",
  catering_extras_text: "Cutting cakes, delivery, setup, and display rentals are quoted separately.",
  catering_custom_text: "Planning for a different guest count, or want a custom mix? Send an inquiry and Becca will put together a custom quote.",
};

const POLICY_DEFAULTS = {
  policy_deposit_text: "This policy applies to custom cakes, wedding cakes, and event orders booked directly with Becca.\n\n- A 50% deposit is required to book and confirm your order.\n- The remaining balance is due at pickup or delivery.\n- Your deposit is **non-refundable**, regardless of when you cancel — it covers ingredient costs secured for your order as soon as it's booked.",
  policy_allergen_text: "Our products are made in a kitchen that also handles wheat, dairy, eggs, tree nuts, peanuts, and soy. While we take care in preparing every order, we cannot guarantee that any item is completely free of allergens due to shared equipment and the possibility of cross-contact.\n\nIf you have a food allergy or dietary restriction, please let us know before ordering so we can talk through what will and won't work for you.",
};

const CONTENT_DEFAULTS = { ...HOME_DEFAULTS, ...ABOUT_DEFAULTS, ...EVENTS_DEFAULTS, ...CATERING_DEFAULTS, ...POLICY_DEFAULTS };

module.exports = { HOME_DEFAULTS, ABOUT_DEFAULTS, EVENTS_DEFAULTS, CATERING_DEFAULTS, POLICY_DEFAULTS, CONTENT_DEFAULTS };

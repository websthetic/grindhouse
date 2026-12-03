module.exports = {
    name: "Grindhouse",
    // TODO: get the phone number and email from the owner. Leave blank until then - blank values are hidden on the site and left out of the schema
    email: "",
    phoneForTel: "", // digits only, e.g. 905-555-0123
    phoneFormatted: "",
    address: {
        lineOne: "1215 Queensway E #44",
        lineTwo: "",
        city: "Mississauga",
        state: "ON",
        zip: "L4Y 3Y3",
        country: "CA",
        mapLink: "https://www.google.com/maps/search/?api=1&query=1215+Queensway+E+%2344+Mississauga+ON+L4Y+3Y3",
        // From the Google Maps embed on the current site
        latitude: 43.5999068,
        longitude: -79.580851,
    },
    // Opening hours (shown in the footer)
    hours: [
        { days: "Monday – Thursday", time: "7:00am – 7:00pm" },
        { days: "Friday", time: "7:00am – 4:00pm" },
        { days: "Saturday", time: "9:00am – 1:00pm" },
        { days: "Sunday", time: "Closed" },
    ],
    // Same hours in schema.org format, for the structured data
    schemaHours: ["Mo-Th 07:00-19:00", "Fr 07:00-16:00", "Sa 09:00-13:00"],
    // PushPress - booking and payments stay there, the site links out
    booking: {
        // TODO: this is the current trial sign-up form - swap in the $45 trial week link if the owner sets one up
        trial: "https://grindhouse905.pushpress.com/open/interested",
        // embedded on /schedule/
        schedule: "https://grindhouse905.pushpress.com/landing/calendar",
    },
    // TODO: replace with the "Get more reviews" link from the Google Business Profile once we have access
    googleReviews: "https://www.google.com/maps/search/?api=1&query=Grindhouse+Mississauga+1215+Queensway+E",
    socials: {
        instagram: "https://www.instagram.com/grindhouse905/",
    },
    //! Make sure you include the file protocol (e.g. https://) and that NO TRAILING SLASH is included
    domain: "https://grindhouse905.com",
    // Current year for the footer copyright
    year: new Date().getFullYear(),
    // Passing the isProduction variable for use in HTML templates
    isProduction: process.env.ELEVENTY_ENV === "PROD",
};

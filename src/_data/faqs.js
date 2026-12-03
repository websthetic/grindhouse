// FAQ sets for inner/faq.html (homepage and inner pages). Answers are HTML (links allowed).
// Facts come from the owner's questionnaire, PushPress and the previous website - don't add claims
// (group sizes, sparring rules, contract terms) until the owner confirms them.
const trial = "/trial/";
const contact = "/contact/";

const shared = {
    book: {
        q: "How do I get started?",
        a: `Start with our $45 trial week: unlimited semi-private sessions for seven days, plus a complimentary private lesson with a coach. <a href="${trial}">Book your trial week</a> and fill in your details, and one of our coaches will reach out to answer any questions and reserve your spot in the schedule.`,
    },
    walkIns: {
        q: "Do you accept walk-ins?",
        a: `Our gym operates on a booking-only basis for sessions to ensure a smooth experience for everyone. If you’d like to stop by to see the gym or learn more, we’d love to meet you. Please <a href="${contact}">contact us</a> ahead of time to schedule a quick visit so we can give you the attention you deserve.`,
    },
    experience: {
        q: "I don’t have any experience. Can I still join?",
        a: "Absolutely. Our training is open to everyone, regardless of skill level. Our coaches specialize in working with beginners and will guide you through the basics at a comfortable pace. You’ll learn proper technique, gain confidence and get a great workout in a supportive, welcoming environment.",
    },
    cancel: {
        q: "What if I reserved a spot and can’t make it?",
        a: `Life happens. If you can’t attend a session you’ve booked, let us know as soon as possible so we can free up your spot for others. You can cancel or reschedule through our booking system or by <a href="${contact}">reaching out to us directly</a>. We kindly request 24 hours’ notice.`,
    },
    structure: {
        q: "How are sessions structured?",
        a: "Each session starts with a dynamic warm-up, followed by skill-focused drills to develop technique and form. Next comes bag work, pad work or partner drills to put those skills into action. The session ends with conditioning and a cool-down for a well-rounded workout.",
    },
    bring: {
        q: "What do I need to bring for my first visit?",
        a: "Just bring yourself, comfortable workout clothes and plenty of energy. We provide gloves and hand wraps for your first session, so you’re all set to jump right in. Bring a water bottle and a small towel if you’d like, and feel free to bring your own gear if you have it.",
    },
    price: {
        q: "How much does it cost?",
        a: `Semi-private memberships are $150 a month for one session a week, $250 for two a week and $300 for unlimited. Private coaching packages start at $900 for 10 sessions. All prices are plus HST. <a href="/membership/">See every plan</a>.`,
    },
};

module.exports = {
    home: [shared.book, shared.walkIns, shared.experience, shared.cancel, shared.structure, shared.bring],

    boxing: [
        shared.experience,
        {
            q: "Can I train to compete?",
            a: "Yes. Our coaches train everyone from first-timers to professionals, and have coached amateur boxers from Provincials to a National Championship. Tell your coach what you’re working towards and your training will reflect it.",
        },
        shared.structure,
        {
            q: "Semi-private vs private training: which should I choose?",
            a: `Semi-private training gives you a personal plan and hands-on coaching in a small group, and suits most members. Private coaching is one-on-one, built entirely around you, and is ideal for competitors, specific goals or a fast start. Many members combine both. <a href="${trial}">Your trial week</a> includes a private lesson, so you can try both.`,
        },
        shared.bring,
        shared.price,
    ],

    semiPrivate: [
        {
            q: "What is semi-private personal training?",
            a: "Semi-private training is coaching in a small group. You train alongside other members, but your coach knows your goals, watches your technique and adjusts your work, so you get the attention of a personal trainer with the energy and accountability of a group.",
        },
        {
            q: "What do sessions include?",
            a: "Sessions mix boxing with strength and conditioning: a warm-up, technique drills, bag and pad work, then conditioning and a cool-down.",
        },
        shared.experience,
        shared.price,
        shared.cancel,
        shared.book,
    ],

    private: [
        {
            q: "Who is private coaching for?",
            a: "Anyone who wants training built entirely around them: competitors preparing for a fight, beginners who want a one-on-one start, members with a specific goal, or anyone whose schedule doesn’t fit the group times. Private training is available during all operating hours.",
        },
        {
            q: "How do the packages work?",
            a: "Choose a package of 10, 20 or 50 sessions. The more sessions in your package, the lower the price per session: $90, $80 and $70. All prices are plus HST.",
        },
        {
            q: "Can I combine private and semi-private training?",
            a: "Yes. Many members add private sessions to their semi-private membership to work on specific skills or prepare for a goal.",
        },
        {
            q: "How do I get started?",
            a: `Send us a message with your goals and we’ll find a coach and a schedule that work for you. Or start with the <a href="${trial}">$45 trial week</a>, which includes a complimentary private lesson.`,
        },
    ],

    running: [
        {
            q: "Who is the run program for?",
            a: "Runners training for spring races, runners who usually fall off in the winter, and anyone who doesn’t want to run outside in the cold. If you want structure and results through the winter, this is for you.",
        },
        {
            q: "Where do the runs happen?",
            a: "Indoors at the gym, on pre-booked treadmill slots. No waiting and no overcrowding.",
        },
        {
            q: "What does a week look like?",
            a: "Three coached sessions a week, 12 a month, built from structured treadmill workouts: tempo runs, intervals, progression runs and aerobic base work.",
        },
        {
            q: "How much is the program?",
            a: "$150 a month, or $399.99 for the 3-month special. Prices are plus HST.",
        },
        {
            q: "Can I combine running with boxing?",
            a: "Yes. Pair the run program with boxing, strength and conditioning for a hybrid approach that builds your engine and your power. Ask a coach how to fit both into your week.",
        },
    ],

    membership: [
        {
            q: "Why do I start with a trial week?",
            a: "The trial week lets you experience our coaching, the training environment and the community first-hand. It also lets us understand your goals, so we can help you choose the right membership.",
        },
        {
            q: "Do prices include tax?",
            a: "No. All prices are plus HST.",
        },
        {
            q: "What’s included in a semi-private membership?",
            a: "Coached semi-private sessions mixing boxing, strength and conditioning, with training built around your goals. Choose one session a week, two a week, or unlimited.",
        },
        {
            q: "How does billing work?",
            a: "Memberships are billed monthly through our booking system. The once-a-week membership is month-to-month with no contract. We’ll walk you through the options during your trial week.",
        },
        shared.cancel,
        shared.walkIns,
    ],

    trial: [
        {
            q: "What’s included in the trial week?",
            a: "Seven days of unlimited semi-private sessions, plus a complimentary private lesson with a coach. We provide gloves and hand wraps for your first session.",
        },
        shared.experience,
        {
            q: "What happens after I book?",
            a: "One of our coaches will reach out to answer any questions and reserve your spot in the schedule. Your week starts with your private lesson.",
        },
        shared.bring,
        {
            q: "What happens after the week?",
            a: `We’ll sit down together and choose the membership that fits your goals and schedule. You can see every plan on our <a href="/membership/">membership page</a>.`,
        },
        shared.walkIns,
    ],

    contact: [shared.walkIns, shared.book, shared.bring],
};

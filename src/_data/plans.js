// Membership and package prices - from the PushPress plans (Dec 2026). All prices plus HST.
// Used by sections/shared/memberships.html on the homepage, /membership/, /semi-private-training/ and /private-training/.
// Every button leads to the trial week (client.booking.trial) - members choose a plan after it.
module.exports = {
    trial: {
        badge: "Start here",
        name: "Trial Week",
        amount: "$45",
        term: "/ 1 week",
        text: "The best way to experience Grindhouse. Train with us for a full week, meet the coaches and find the right plan.",
        features: ["Unlimited semi-private sessions for 7 days", "A complimentary private lesson with a coach", "Gloves and wraps provided for your first session"],
        button: "Book Your Trial",
        featured: true,
    },

    semiPrivate: [
        {
            badge: "Semi-Private",
            name: "1x a Week",
            amount: "$150",
            term: "/ month",
            text: "A steady weekly session to stay consistent and keep building.",
            features: ["One semi-private session every week", "Month-to-month, no contract", "Boxing, strength &amp; conditioning", "Coaching built around your goals"],
            button: "Start With A Trial",
        },
        {
            badge: "Semi-Private",
            name: "2x a Week",
            amount: "$250",
            term: "/ month",
            text: "Two sessions a week for real accountability and faster progress.",
            features: ["8 semi-private sessions a month, about $31 each", "Boxing, strength &amp; conditioning", "Coaching built around your goals"],
            button: "Start With A Trial",
        },
        {
            badge: "Semi-Private",
            name: "Unlimited",
            amount: "$300",
            term: "/ month",
            text: "For members who want to train as often as their schedule allows.",
            features: ["Unlimited semi-private sessions", "Boxing, strength &amp; conditioning", "Coaching built around your goals"],
            button: "Start With A Trial",
        },
    ],

    // Private coaching packages - the per-session price is the package price divided by the sessions
    private: [
        { sessions: 10, amount: "$900", perSession: "$90" },
        { sessions: 20, amount: "$1,600", perSession: "$80" },
        { sessions: 50, amount: "$3,500", perSession: "$70" },
    ],

    // The same packages as plan cards for /private-training/ - buttons jump to the inquiry form
    privateCards: [
        {
            badge: "Starter",
            name: "10 Sessions",
            amount: "$900",
            term: "/ $90 per session",
            text: "A focused block of one-on-one coaching to build your foundation or sharpen a skill.",
            features: ["10 one-on-one sessions", "Training built entirely around you", "Available during all operating hours"],
            button: "Ask About Private Coaching",
            url: "#inquire",
        },
        {
            badge: "Committed",
            name: "20 Sessions",
            amount: "$1,600",
            term: "/ $80 per session",
            text: "For steady progress over a full training block, at a lower price per session.",
            features: ["20 one-on-one sessions", "Training built entirely around you", "Available during all operating hours"],
            button: "Ask About Private Coaching",
            url: "#inquire",
        },
        {
            badge: "Best value",
            name: "50 Sessions",
            amount: "$3,500",
            term: "/ $70 per session",
            text: "Our lowest price per session, for competitors and long-term goals.",
            features: ["50 one-on-one sessions", "Training built entirely around you", "Available during all operating hours"],
            button: "Ask About Private Coaching",
            url: "#inquire",
        },
    ],

    // Winter Run Program (shown on /running/)
    running: [
        {
            badge: "Run Program",
            name: "Monthly",
            amount: "$150",
            term: "/ month",
            text: "Structured treadmill training through the winter, month by month.",
            features: ["12 coached sessions a month", "3 sessions a week", "Pre-booked treadmill slots"],
            button: "Ask About The Program",
            url: "/contact/",
        },
        {
            badge: "3-Month Special",
            name: "Full Season",
            amount: "$399.99",
            term: "/ 3 months",
            text: "Commit to the full winter block and save on the monthly rate.",
            features: ["12 coached sessions a month", "3 sessions a week", "Pre-booked treadmill slots"],
            button: "Ask About The Program",
            url: "/contact/",
            featured: true,
        },
    ],
};

// Step lists for sections/shared/experience.html (staggered photo + text journey, photos drift as you scroll).
// image: a CDN URL or an /assets/ path (local images are resized to webp at build).
// crop: optional --fx / --fy (focus point) for the photo. (--z is no longer used.)
module.exports = {
    home: [
        {
            title: "Find your starting point",
            short: "Start with a one-on-one assessment.",
            long: "Every new member begins with a one-on-one assessment. We learn your history, your goals and how you move, so nothing is guesswork.",
            image: "/assets/images/site/performance-testing.png",
            crop: "--fx: 50%; --fy: 30%; --z: 1;",
        },
        {
            title: "Design your path",
            short: "A plan built around what you want.",
            long: "Your coach builds a plan around what you want, whether that’s learning to box, getting stronger, or training for race day.",
            image: "/assets/images/site/pad-work-close.jpg",
            crop: "--fx: 50%; --fy: 35%; --z: 1;",
        },
        {
            title: "Learn the ropes",
            short: "Technique first, then intensity.",
            long: "Small groups and hands-on coaching mean you’re never lost. Technique first, then intensity, at a pace that works for you.",
            image: "/assets/images/site/pad-work-member.png",
            crop: "--fx: 40%; --fy: 40%; --z: 1;",
        },
        {
            title: "Grow with the crew",
            short: "Accountability that keeps you coming back.",
            long: "Progress is tracked, wins are celebrated and the people around you show up. That’s the accountability that keeps you coming back.",
            image: "/assets/images/site/gym-bag-wall.jpg",
            crop: "--fx: 50%; --fy: 50%; --z: 1;",
        },
    ],

    // /trial/ - what the week looks like
    trial: [
        {
            title: "Book your week",
            short: "Fill in your details in under a minute.",
            long: "Book your trial week online. One of our coaches reaches out to answer your questions and reserve your spot in the schedule.",
            image: "/assets/images/site/gym-logo-wall.jpg",
        },
        {
            title: "Meet your coach",
            short: "Your complimentary private lesson.",
            long: "Your week starts one-on-one. Your coach learns your goals, your history and how you move, and shows you the basics.",
            image: "/assets/images/site/pad-work-coach.jpg",
        },
        {
            title: "Train all week",
            short: "Unlimited semi-private sessions for 7 days.",
            long: "Come in as often as you like for seven days. Train boxing, strength and conditioning in small groups and see how we coach.",
            image: "/assets/images/site/pad-work-wide.png",
        },
        {
            title: "Choose your plan",
            short: "We help you pick the right fit.",
            long: "At the end of the week we sit down together and choose the membership that fits your goals and your schedule. No pressure.",
            image: "/assets/images/site/gym-bag-wall.jpg",
        },
    ],

    // /semi-private-training/ - how it works
    semiPrivate: [
        {
            title: "Start one-on-one",
            short: "A private lesson before your first group session.",
            long: "Every new member starts with a private lesson. Your coach learns your goals and your starting point before you join a group.",
            image: "/assets/images/site/pad-work-member.png",
        },
        {
            title: "Get your plan",
            short: "Your goals, your numbers.",
            long: "Your coach builds your training around what you want, whether that’s learning to box, losing weight or getting fight-ready.",
            image: "/assets/images/site/performance-testing.png",
        },
        {
            title: "Train in a small group",
            short: "Coached, not crowded.",
            long: "Sessions stay small, so your coach is watching your technique, adjusting your work and pushing you, all session long.",
            image: "/assets/images/site/sparring-headgear.png",
        },
        {
            title: "Track your progress",
            short: "Wins you can see.",
            long: "Progress is tracked and celebrated. The people around you show up, and that accountability keeps you coming back.",
            image: "/assets/images/site/focus-mitt.png",
        },
    ],

    // /boxing/ - how a session runs (from the class structure on the previous website)
    boxingSession: [
        {
            title: "Warm up",
            short: "Get your body ready to work.",
            long: "Every session starts with a dynamic warm-up to get your body moving and ready to train.",
            image: "/assets/images/site/gym-bags-dark.jpg",
        },
        {
            title: "Skill drills",
            short: "Technique and form, step by step.",
            long: "Focused drills build your stance, footwork, defence and combinations, with your coach correcting form as you go.",
            image: "/assets/images/site/focus-mitt.png",
        },
        {
            title: "Bags, pads and partners",
            short: "Put the skills to work.",
            long: "Bag work, pad work and partner drills put those skills into action at an intensity that matches your level.",
            image: "/assets/images/site/pad-work-coach-2.png",
        },
        {
            title: "Condition and cool down",
            short: "Finish strong.",
            long: "Each session finishes with conditioning work and a cool-down for a complete, well-rounded workout.",
            image: "/assets/images/site/heavy-bags.png",
        },
    ],
};

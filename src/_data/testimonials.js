// Reviews and testimonials. "home" is the set shown on the homepage; "all" is used on /stories/.
// Google reviews are quoted as written. Pro boxer quotes are from the previous website.
const reviews = {
    kareem: {
        name: "Kareem Hackett",
        role: "Professional Boxer",
        quote: ["Grindhouse is an elite boutique experience. Expert staff, top-notch training, and unbeatable results."],
    },
    joshua: {
        name: "Joshua Deosaran",
        role: "Google Review",
        quote: ["Honestly the best place to meet your goals. Both Sean and Ron are extremely knowledgeable about combat sports, conditioning and running. They motivate you and build a plan around your physiology and schedule."],
    },
    malcolm: {
        name: "Malcolm Vaguchay-Reid",
        role: "Google Review",
        quote: [
            "Been training at this gym for a couple of months now and it’s always been a great experience. Whether you’re a complete beginner or already have experience the atmosphere is super welcoming.",
            "Coach Sean and Coach Ron are both amazing coaches. They really take the time to work with you, break things down, and make sure you’re improving every session. You can tell they genuinely care about your progress and push you to be better.",
            "Highly recommend this gym!",
        ],
    },
    justin: {
        name: "Justin Parina",
        role: "Google Review",
        quote: [
            "A perfect place to improve in any area of your fitness goals and a super friendly environment!",
            "Accommodating all walks of life. From a complete beginner interested in changing their health to a professional boxer. Coach Sean and his staff will adapt to your level and push you to new limits you wouldn’t have reached!",
            "Love this facility and recommend it to anyone!",
        ],
    },
    johnMichael: {
        name: "John-Michael Bianco",
        role: "Professional Boxer",
        quote: ["Grindhouse is my secret weapon. Consistent training with knowledgeable staff has elevated my game. Love this gym!"],
    },
    glen: {
        name: "Glen Erjas",
        role: "Boxing Trainer",
        quote: ["At Grindhouse, I’ve found my second home. The staff’s dedication to my growth and the top-notch training resources keep me coming back for more."],
    },
};

module.exports = {
    // each review by key, so a page can choose which one is featured (inner/quotes.html)
    by: reviews,
    // homepage: Google reviews only
    home: [reviews.joshua, reviews.malcolm, reviews.justin],
    all: [reviews.joshua, reviews.malcolm, reviews.justin, reviews.kareem, reviews.johnMichael, reviews.glen],
    // members talking about coaching and progress - semi-private and trial pages
    members: [reviews.joshua, reviews.malcolm, reviews.justin],
};

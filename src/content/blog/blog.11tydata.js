// Every post in this folder: tagged "post" (listed on /blog/), laid out by layouts/post.html.
// The address comes from the post's url field, so it stays the same as on the old WordPress site
// (e.g. /week-3-sleep/) - no redirects needed.
module.exports = {
    tags: "post",
    layout: "layouts/post.html",
    eleventyComputed: {
        permalink: (data) => `/${data.url || data.page.fileSlug}/`,
    },
};

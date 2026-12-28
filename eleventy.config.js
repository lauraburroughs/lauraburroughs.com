module.exports = function (eleventyConfig) {

    // Copy static assets without processing them.
    eleventyConfig.addPassthroughCopy("src/assets");

    // Preserve the custom domain configuration.
    eleventyConfig.addPassthroughCopy("CNAME");

    return {
        dir: {
            input: "src",
            output: "_site",
            includes: "_includes",
            data: "_data"
        },
        htmlTemplateEngine: "njk",
        markdownTemplateEngine: "njk"
    };
};

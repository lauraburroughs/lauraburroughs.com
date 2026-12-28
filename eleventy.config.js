
module.exports = function (eleventyConfig) {

    // Copy static assets without processing them.
    eleventyConfig.addPassthroughCopy("src/assets");

    // Preserve the custom domain configuration.
    eleventyConfig.addPassthroughCopy("CNAME");

    // Retrieve case studies in their designated display order.
    function getCaseStudies(collectionApi) {
        return collectionApi
            .getFilteredByTag("caseStudy")
            .sort((a, b) => a.data.order - b.data.order);
    }

    // All case studies.
    eleventyConfig.addCollection("caseStudies", function (collectionApi) {
        return getCaseStudies(collectionApi);
    });

    // Programs & Systems.
    eleventyConfig.addCollection("programsAndSystems", function (collectionApi) {
        return getCaseStudies(collectionApi).filter(
            project => project.data.category === "Programs & Systems"
        );
    });

    // Leadership & Operations.
    eleventyConfig.addCollection("leadershipAndOperations", function (collectionApi) {
        return getCaseStudies(collectionApi).filter(
            project => project.data.category === "Leadership & Operations"
        );
    });

    // Technology.
    eleventyConfig.addCollection("technology", function (collectionApi) {
        return getCaseStudies(collectionApi).filter(
            project => project.data.category === "Technology"
        );
    });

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

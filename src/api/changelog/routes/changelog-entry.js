'use strict';

/**
 * changelog-entry router.
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::changelog.changelog-entry');

'use strict';

/**
 * changelog-entry service.
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::changelog.changelog-entry');

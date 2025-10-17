#!/usr/bin/env node

/**
 * Node.js Website Scraper
 * Alternative to wget for downloading websites
 */

const scraper = require('website-scraper').default;
const path = require('path');

// Configuration
const sites = [
  {
    url: 'https://www.daebrest.by/content/',
    directory: 'site1-www'
  },
  {
    url: 'https://dae.daebrest.by/',
    directory: 'site2'
  }
];

// Get site to download from command line or use first by default
const siteIndex = process.argv[2] ? parseInt(process.argv[2]) - 1 : 0;
const site = sites[siteIndex] || sites[0];

console.log(`Downloading site: ${site.url}`);
console.log(`Output directory: ${site.directory}`);

const options = {
  urls: [site.url],
  directory: path.join(__dirname, site.directory),
  recursive: true,
  maxDepth: 50,
  prettifyUrls: true,
  filenameGenerator: 'bySiteStructure',
  requestConcurrency: 3,
  request: {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
    }
  },
  // Download images, CSS, JS, etc.
  sources: [
    { selector: 'img', attr: 'src' },
    { selector: 'link[rel="stylesheet"]', attr: 'href' },
    { selector: 'script', attr: 'src' },
    { selector: 'link[rel="icon"]', attr: 'href' },
    { selector: 'video', attr: 'src' },
    { selector: 'source', attr: 'src' }
  ]
};

// Download site
scraper(options)
  .then((result) => {
    console.log(`\n✅ Download complete!`);
    console.log(`📁 Files saved to: ${site.directory}/`);
    console.log(`📊 Total files: ${result.length}`);
  })
  .catch((error) => {
    console.error('❌ Error downloading site:', error);
    process.exit(1);
  });



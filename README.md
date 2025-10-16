# BOOOPI - Website Refactoring Project

Project for refactoring and improving the websites for "Инвалид и среда" organization.

## Sites

1. Main site: https://www.daebrest.by/content/
2. Subdomain: https://dae.daebrest.by/

## How to Download Sites

### Option 1: Using wget (Recommended)

Make scripts executable:
```bash
chmod +x download-site.sh download-both-sites.sh
```

Download both sites:
```bash
./download-both-sites.sh
```

Or download a single site:
```bash
./download-site.sh https://www.daebrest.by/content/ site1-www
```

### Option 2: Using HTTrack

Install HTTrack (if not installed):
```bash
brew install httrack  # macOS
# or
sudo apt-get install httrack  # Linux
```

Download site:
```bash
httrack https://www.daebrest.by/content/ -O ./site1-www
```

### Option 3: Using Node.js (website-scraper)

Install dependencies:
```bash
npm install
```

Run the Node.js scraper:
```bash
node scrape-site.js
```

## Project Structure

```
BOOOPI/
├── site1-www/          # Downloaded main site
├── site2-dae/          # Downloaded subdomain site
├── download-site.sh    # Bash script to download sites
├── download-both-sites.sh  # Download both sites
├── scrape-site.js      # Node.js alternative scraper
└── README.md           # This file
```

## SEO Issues

The current setup has duplicate content issues. Site #2 is not indexed by Google because:
- Duplicate content with Site #1
- Main domain has priority over subdomain
- Possible missing canonical tags

## Next Steps

1. Download both sites
2. Compare content and structure
3. Decide on single main domain
4. Refactor and consolidate
5. Set up proper redirects (301)
6. Configure canonical tags
7. Improve SEO optimization



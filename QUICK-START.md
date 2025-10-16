# Quick Start Guide

## Step 1: Download Sites

### Option A: Using wget (Recommended)

Download both sites at once:
```bash
./download-both-sites.sh
```

Or download individually:
```bash
./download-site.sh https://www.daebrest.by/content/ site1-www
./download-site.sh https://dae.daebrest.by/ site2-dae
```

### Option B: Using Node.js

First, install dependencies:
```bash
npm install
```

Then download:
```bash
npm run download:both
# or individually:
npm run download:site1
npm run download:site2
```

## Step 2: Analyze Sites

Analyze individual site:
```bash
./analyze-site.sh site1-www
./analyze-site.sh site2-dae
```

Compare both sites:
```bash
./compare-sites.sh
```

## Step 3: Review Results

After downloading and analyzing, you'll have:
- `site1-www/` - Full copy of main site
- `site2-dae/` - Full copy of subdomain
- `site-comparison.diff` - Differences between sites (if any)

## Common Issues & Solutions

### wget not found
```bash
# macOS
brew install wget

# Linux
sudo apt-get install wget
```

### Node.js scraper fails
Make sure you have Node.js 14+ installed:
```bash
node --version
npm install
```

### Permission denied
Make scripts executable:
```bash
chmod +x *.sh
```

## Next Steps for Refactoring

1. **Consolidate Content** - Choose one main domain
2. **Remove Duplicates** - Eliminate duplicate pages
3. **Improve SEO** - Add proper meta tags, canonical links
4. **Set Up Redirects** - 301 redirect from old to new
5. **Optimize Performance** - Minify CSS/JS, optimize images
6. **Test** - Verify all functionality works

## Useful Commands

List all HTML files:
```bash
find site1-www -name "*.html"
```

Search for specific content:
```bash
grep -r "search term" site1-www/
```

Count total lines of code:
```bash
find site1-www -name "*.html" -o -name "*.css" -o -name "*.js" | xargs wc -l
```



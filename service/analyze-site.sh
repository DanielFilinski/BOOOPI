#!/bin/bash

# Analyze downloaded site structure and content
# Usage: ./analyze-site.sh <directory>

SITE_DIR=${1:-"site1-www"}

if [ ! -d "$SITE_DIR" ]; then
  echo "❌ Directory $SITE_DIR not found!"
  echo "Please download the site first using ./download-site.sh"
  exit 1
fi

echo "=== Analyzing Site: $SITE_DIR ==="
echo ""

echo "📊 File Statistics:"
echo "-------------------"
echo "Total files: $(find "$SITE_DIR" -type f | wc -l)"
echo "HTML files: $(find "$SITE_DIR" -name "*.html" | wc -l)"
echo "CSS files: $(find "$SITE_DIR" -name "*.css" | wc -l)"
echo "JS files: $(find "$SITE_DIR" -name "*.js" | wc -l)"
echo "Images: $(find "$SITE_DIR" \( -name "*.jpg" -o -name "*.jpeg" -o -name "*.png" -o -name "*.gif" -o -name "*.svg" \) | wc -l)"
echo ""

echo "📁 Directory Structure:"
echo "----------------------"
tree -L 3 -d "$SITE_DIR" 2>/dev/null || find "$SITE_DIR" -type d | head -20

echo ""
echo "🔍 Checking for SEO elements in HTML files:"
echo "-------------------------------------------"

HTML_FILES=$(find "$SITE_DIR" -name "*.html" | head -5)

for file in $HTML_FILES; do
  echo ""
  echo "File: $(basename $file)"
  
  # Check for title
  if grep -q "<title>" "$file"; then
    echo "  ✅ Has <title>"
  else
    echo "  ❌ Missing <title>"
  fi
  
  # Check for meta description
  if grep -q "meta.*description" "$file"; then
    echo "  ✅ Has meta description"
  else
    echo "  ❌ Missing meta description"
  fi
  
  # Check for canonical
  if grep -q "rel=\"canonical\"" "$file"; then
    echo "  ✅ Has canonical tag"
  else
    echo "  ⚠️  Missing canonical tag"
  fi
  
  # Check for robots meta
  if grep -q "meta.*robots" "$file"; then
    echo "  ⚠️  Has robots meta: $(grep -o 'meta.*robots.*content="[^"]*"' "$file" | head -1)"
  fi
done

echo ""
echo "✨ Analysis complete!"



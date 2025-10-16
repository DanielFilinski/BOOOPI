#!/bin/bash

# Compare two downloaded sites to find differences
# Usage: ./compare-sites.sh

SITE1="site1-www"
SITE2="site2-dae"

if [ ! -d "$SITE1" ] || [ ! -d "$SITE2" ]; then
  echo "❌ One or both site directories not found!"
  echo "Please download both sites first using ./download-both-sites.sh"
  exit 1
fi

echo "=== Comparing Sites ==="
echo "Site 1: $SITE1"
echo "Site 2: $SITE2"
echo ""

echo "📊 File Count Comparison:"
echo "------------------------"
echo "Site 1 total files: $(find "$SITE1" -type f | wc -l)"
echo "Site 2 total files: $(find "$SITE2" -type f | wc -l)"
echo ""

echo "HTML files:"
echo "  Site 1: $(find "$SITE1" -name "*.html" | wc -l)"
echo "  Site 2: $(find "$SITE2" -name "*.html" | wc -l)"
echo ""

echo "CSS files:"
echo "  Site 1: $(find "$SITE1" -name "*.css" | wc -l)"
echo "  Site 2: $(find "$SITE2" -name "*.css" | wc -l)"
echo ""

echo "JS files:"
echo "  Site 1: $(find "$SITE1" -name "*.js" | wc -l)"
echo "  Site 2: $(find "$SITE2" -name "*.js" | wc -l)"
echo ""

echo "🔍 Comparing HTML structure (sample files):"
echo "-------------------------------------------"

# Find index files
INDEX1=$(find "$SITE1" -name "index.html" | head -1)
INDEX2=$(find "$SITE2" -name "index.html" | head -1)

if [ -f "$INDEX1" ] && [ -f "$INDEX2" ]; then
  echo ""
  echo "Comparing index.html files:"
  echo "Site 1: $INDEX1"
  echo "Site 2: $INDEX2"
  echo ""
  
  # Compare file sizes
  SIZE1=$(wc -c < "$INDEX1")
  SIZE2=$(wc -c < "$INDEX2")
  echo "File sizes:"
  echo "  Site 1: $SIZE1 bytes"
  echo "  Site 2: $SIZE2 bytes"
  
  if [ "$SIZE1" -eq "$SIZE2" ]; then
    echo "  ✅ Sizes are identical"
  else
    echo "  ⚠️  Sizes differ by $(($SIZE1 - $SIZE2)) bytes"
  fi
  
  # Check if content is identical
  if diff -q "$INDEX1" "$INDEX2" > /dev/null; then
    echo "  ✅ Content is identical"
  else
    echo "  ⚠️  Content differs"
    echo ""
    echo "Creating diff file: site-comparison.diff"
    diff -u "$INDEX1" "$INDEX2" > site-comparison.diff 2>/dev/null || echo "  (Diff generated)"
  fi
fi

echo ""
echo "✨ Comparison complete!"
echo ""
echo "💡 Tip: Review the differences to understand why Site #2 is not indexed"



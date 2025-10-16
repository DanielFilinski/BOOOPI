#!/bin/bash

# Script to download website for refactoring
# Usage: ./download-site.sh <url> <output-directory>

URL=${1:-"https://www.daebrest.by/content/"}
OUTPUT_DIR=${2:-"downloaded-site"}

echo "Downloading site from: $URL"
echo "Output directory: $OUTPUT_DIR"

# Download site using wget
wget \
  --recursive \
  --level=inf \
  --no-clobber \
  --page-requisites \
  --html-extension \
  --convert-links \
  --restrict-file-names=windows \
  --domains $(echo $URL | awk -F/ '{print $3}') \
  --no-parent \
  --user-agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36" \
  --wait=1 \
  --random-wait \
  --directory-prefix=$OUTPUT_DIR \
  $URL

echo "Download complete! Site saved to: $OUTPUT_DIR"



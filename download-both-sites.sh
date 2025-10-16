#!/bin/bash

# Download both sites for comparison and refactoring

echo "=== Downloading Site #1: www.daebrest.by/content/ ==="
./download-site.sh "https://www.daebrest.by/content/" "site1-www"

echo ""
echo "=== Downloading Site #2: dae.daebrest.by ==="
./download-site.sh "https://dae.daebrest.by/" "site2-dae"

echo ""
echo "Both sites downloaded successfully!"
echo "Site #1: ./site1-www/"
echo "Site #2: ./site2-dae/"



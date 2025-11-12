#!/bin/bash

AAB_FILE="${1:-./android/app/build/outputs/bundle/release/app-release.aab}"
TMP_DIR=$(mktemp -d)

echo "Extracting $AAB_FILE to temporary folder: $TMP_DIR"
unzip -q "$AAB_FILE" -d "$TMP_DIR"

echo "Finding .so files..."
SO_FILES=$(find "$TMP_DIR" -type f -name "*.so")

if [ -z "$SO_FILES" ]; then
    echo "No .so files found in the AAB."
    exit 0
fi

echo "Checking 16KB alignment..."
printf "%-60s %-10s\n" "Library" "16KB Aligned"

for so in $SO_FILES; do
    # Get file offset (first 4KB, then mod 16KB)
    # We check alignment of start in the file. Use od to get offset in archive.
    AL=$(/opt/homebrew/opt/binutils/bin/readelf -l $so | grep '0x.000$' | sed 's/.*0x/0x/' | sort -u)
    
    # Check if file size is multiple of 16KB (common proxy for alignment)
    if [ "$AL" = "0x4000" ]; then
        ALIGNED="YES"
    else
        ALIGNED="NO"
    fi

    printf "%-60s %-10s\n" "$(echo $so | sed s#$TMP_DIR##)" "$ALIGNED"
done

# Cleanup
rm -rf "$TMP_DIR"


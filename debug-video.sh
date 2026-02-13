#!/bin/bash

# Script to help debug video loading issues on deployment server
# Run this to check what data is being returned from Strapi

echo "=== Checking Strapi Connection ==="
echo ""

# Check if environment variables are set
echo "1. Environment Variables:"
echo "   NEXT_PUBLIC_STRAPI_BASE_URL: ${NEXT_PUBLIC_STRAPI_BASE_URL:-'NOT SET'}"
echo "   NEW_STRAPI_API_TOKEN: ${NEW_STRAPI_API_TOKEN:0:20}... (first 20 chars)"
echo ""

# Test the Strapi endpoint directly
echo "2. Testing Strapi endpoint directly:"
STRAPI_URL="${NEXT_PUBLIC_STRAPI_BASE_URL:-https://strapi.schoolforschools.ai}"
echo "   URL: $STRAPI_URL/api/hero-section?populate=*"
echo ""

if [ -n "$NEW_STRAPI_API_TOKEN" ]; then
    echo "   Making authenticated request..."
    curl -s -H "Authorization: Bearer $NEW_STRAPI_API_TOKEN" \
         -H "Content-Type: application/json" \
         "$STRAPI_URL/api/hero-section?populate=*" | jq '.' 2>/dev/null || echo "Failed to parse JSON"
else
    echo "   Making unauthenticated request (no token)..."
    curl -s -H "Content-Type: application/json" \
         "$STRAPI_URL/api/hero-section?populate=*" | jq '.' 2>/dev/null || echo "Failed to parse JSON"
fi

echo ""
echo "3. Testing Next.js API route:"
echo "   Checking http://localhost:3000/api/main-hero"
curl -s http://localhost:3000/api/main-hero | jq '.' 2>/dev/null || echo "Failed to parse JSON"

echo ""
echo "=== Debug Complete ==="

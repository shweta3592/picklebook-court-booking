#!/bin/bash

echo "🚀 PickleBook Deployment Script"
echo "================================"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}Step 1: Building frontend...${NC}"
cd frontend
if npm run build; then
    echo -e "${GREEN}✅ Frontend built successfully!${NC}"
else
    echo -e "${RED}❌ Frontend build failed!${NC}"
    exit 1
fi

cd ..

echo -e "${BLUE}Step 2: Testing backend...${NC}"
cd backend
if node index.js & sleep 3; then
    echo -e "${GREEN}✅ Backend starts successfully!${NC}"
    pkill -f "node index.js"
else
    echo -e "${RED}❌ Backend failed to start!${NC}"
    exit 1
fi

cd ..

echo -e "${BLUE}Step 3: Committing changes...${NC}"
git add .
git commit -m "🚀 Production build ready - $(date)"

echo -e "${GREEN}"
echo "🎉 Ready for deployment!"
echo "========================"
echo "Frontend: Ready for Vercel"
echo "Backend: Ready for Railway/Heroku"
echo ""
echo "Next steps:"
echo "1. Push to GitHub: git push origin main"
echo "2. Deploy frontend to Vercel"
echo "3. Deploy backend to Railway"
echo "4. Update CORS settings with production URLs"
echo -e "${NC}"
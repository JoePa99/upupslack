#!/bin/bash

echo "🚀 Setting up UpUpDnDn locally..."

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOF
# Database (SQLite for local development)
DATABASE_URL="file:./dev.db"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="dev-secret-key-change-in-production"

# OpenAI (optional - add your key later)
OPENAI_API_KEY=""

# Google OAuth (optional - add your credentials later)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
EOF
    echo "✅ .env.local created!"
else
    echo "✅ .env.local already exists"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Setting up database..."
npx prisma generate
npx prisma db push

echo "🎉 Setup complete!"
echo ""
echo "To start the development server:"
echo "npm run dev"
echo ""
echo "Then open: http://localhost:3000" 
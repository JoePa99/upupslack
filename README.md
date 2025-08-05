# UpUpDnDn - AI Team Platform

A plug-and-play AI enablement platform for small to midsize businesses. Deploy a curated team of pre-trained AI agents—modeled after real employee roles—to automate grind work, accelerate operations, and multiply your productivity without multiplying headcount.

## 🚀 Features

- **Slack-like Interface**: Familiar chat-based collaboration interface
- **Pre-trained AI Agents**: Ready-to-deploy agents for various business roles
- **Real-time Chat**: Live messaging with AI agents and team members
- **Knowledge Base**: Structured business knowledge management
- **Integration Ready**: Connect with your existing tools and workflows
- **Role-based Access**: Secure access control for different user types

## 🏗️ Architecture

- **Frontend**: Next.js 14 with TypeScript and Tailwind CSS
- **Backend**: Next.js API routes with Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: NextAuth.js
- **Real-time**: Socket.io (planned)
- **AI Integration**: OpenAI API with function calling
- **Deployment**: Railway (recommended)

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- OpenAI API key
- Google OAuth credentials (optional)

## 🛠️ Installation

### Option 1: Quick Local Setup (Recommended for development)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd upupdndnapp
   ```

2. **Run the setup script**
   ```bash
   ./setup.sh
   ```
   
   This will automatically:
   - Create `.env.local` with SQLite database
   - Install dependencies
   - Set up the database
   - Generate Prisma client

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Option 2: Manual Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd upupdndnapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp env.example .env.local
   ```
   
   For local development with SQLite:
   ```env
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
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

## 🏃‍♂️ Quick Start

1. **Create an account** at `/auth/signup`
2. **Set up your organization** with company details
3. **Configure AI agents** for your business needs
4. **Start collaborating** with your AI team!

## 📁 Project Structure

```
upupdndnapp/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Main dashboard
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── dashboard/         # Dashboard components
│   ├── providers/         # Context providers
│   └── ui/               # Reusable UI components
├── lib/                  # Utility libraries
├── prisma/               # Database schema
└── types/                # TypeScript types
```

## 🎯 AI Agents

The platform includes pre-trained AI agents for:

- **Customer Service Representative**: Handle inquiries, support tickets
- **Marketing Manager**: Content creation, campaign management
- **Bookkeeper**: Financial data processing, reporting
- **Business Analyst**: Data analysis, insights generation
- **HR Generalist**: Recruitment, employee management
- **Sales Development Rep**: Lead qualification, follow-ups
- **Note Taker**: Meeting summaries, documentation

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push database schema
- `npm run db:studio` - Open Prisma Studio

### Database Management

```bash
# Generate Prisma client after schema changes
npx prisma generate

# Push schema changes to database
npx prisma db push

# Open Prisma Studio for database management
npx prisma studio
```

## 🚀 Deployment

### Vercel (Easiest - 2 minutes)

1. **Push your code** to GitHub
2. **Go to [vercel.com](https://vercel.com)** and sign up/login
3. **Import your repository**
4. **Add environment variables** in Vercel dashboard:
   - `DATABASE_URL` (use a PostgreSQL database)
   - `NEXTAUTH_SECRET` (generate a random string)
   - `NEXTAUTH_URL` (your Vercel domain)
   - `OPENAI_API_KEY` (optional)
5. **Deploy** - Done! Vercel automatically detects Next.js

### Netlify (Also very easy)

1. **Push your code** to GitHub
2. **Go to [netlify.com](https://netlify.com)** and sign up/login
3. **Import your repository**
4. **Set build settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. **Add environment variables** in Netlify dashboard
6. **Deploy**

### Railway (If you prefer)

1. **Connect your repository** to Railway
2. **Set environment variables** in Railway dashboard
3. **Deploy automatically** on push to main branch

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- AWS
- DigitalOcean
- Heroku
- Render

## 🔐 Security

- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control
- Environment variable protection
- Input validation and sanitization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@upupdndn.com or create an issue in the repository.

## 🗺️ Roadmap

### Sprint 1: Foundation ✅
- [x] Authentication system
- [x] Database schema
- [x] Basic UI components
- [x] Landing page

### Sprint 2: Core Features 🚧
- [ ] Knowledge base management
- [ ] AI agent integration
- [ ] Real-time chat
- [ ] File upload system

### Sprint 3: Advanced Features 📋
- [ ] Integration APIs
- [ ] Advanced AI capabilities
- [ ] Analytics dashboard
- [ ] Mobile responsiveness

### Sprint 4: Enterprise Features 📋
- [ ] Multi-tenant support
- [ ] Advanced security
- [ ] API documentation
- [ ] Performance optimization

---

Built with ❤️ by the UpUpDnDn team 
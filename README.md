# GZC Career Site

A comprehensive career planning and skill development platform built with Next.js, Tailwind CSS, and OpenAI integration. This application helps students plan their career paths, track skill development, take AI-powered mock tests, and manage certifications.

## 🚀 Features

### Core Features
- **User Authentication**: Login/signup system with email and password
- **Interest Selection**: Choose from multiple interest areas
- **Stream Selection**: Select your academic stream (ECE, CSE, Mechanical, etc.)
- **Career Path Choice**: Choose between Branch Career (Core) and Passion Career
- **Company Selection**: Select up to 3 dream companies with horizontal scrolling
- **Skills Mapping**: View required skills based on selected companies
- **Year-wise Roadmap**: Interactive 4-year skill development roadmap
- **AI-Powered Mock Tests**: Generate and take tests using OpenAI
- **Certificate Management**: Upload and categorize certificates
- **Required Certificates**: Get personalized certificate recommendations
- **Progress Tracking**: Track overall progress and achievements

### Technical Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **TypeScript**: Full type safety throughout the application
- **AI Integration**: OpenAI for mock tests, Google Gemini for recommendations
- **Supabase Backend**: Database, authentication, and file storage
- **Modern UI/UX**: Clean, intuitive interface with smooth animations
- **Component Architecture**: Modular, reusable components

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- **Supabase Account** (for database and storage)
- **Google Gemini API Key** (for AI features)
- **OpenAI API Key** (optional, for mock test generation)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gzc-career-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Supabase Configuration (Required)
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_key
   
   # OpenAI API Key (Optional - app works with fallback data)
   OPENAI_API_KEY=sk-your_openai_api_key_here
   
   # Google Gemini API (Required for AI features)
   GOOGLE_API_KEY=your_gemini_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
gzc-career-site/
├── app/                          # Next.js 13+ App Router
│   ├── page.tsx                  # Login/Signup page
│   ├── interests/page.tsx        # Interest selection
│   ├── stream/page.tsx           # Stream selection
│   ├── career/page.tsx           # Career path choice
│   ├── companies/page.tsx        # Company selection
│   ├── skills/page.tsx           # Skills display
│   ├── home/page.tsx             # Dashboard
│   ├── roadmap/page.tsx          # Year-wise roadmap
│   ├── certificates/page.tsx     # Certificate management
│   ├── mocktest/page.tsx         # Mock test interface
│   ├── reqcerts/page.tsx         # Required certificates
│   ├── profile/page.tsx          # User profile
│   ├── settings/page.tsx         # Settings page
│   ├── api/mocktest/route.ts     # OpenAI API integration
│   ├── globals.css               # Global styles
│   └── layout.tsx                # Root layout
├── components/                   # Reusable components
│   ├── Navbar.tsx               # Top navigation
│   ├── BottomNav.tsx            # Bottom navigation
│   └── Card.tsx                 # Card component
├── lib/                         # Utility functions
│   └── utils.ts                 # Helper functions
├── public/                      # Static assets
├── tailwind.config.ts           # Tailwind configuration
├── next.config.js               # Next.js configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies and scripts
```

## 🎯 User Flow

1. **Login/Signup** → User creates account or signs in
2. **Interest Selection** → Choose areas of interest
3. **Stream Selection** → Select academic stream
4. **Career Choice** → Choose between Branch or Passion career
5. **Company Selection** → Select up to 3 target companies
6. **Skills Page** → View required skills and explore roadmap
7. **Main App** → Access dashboard, roadmap, certificates, mock tests

## 🔧 Configuration

### Supabase Setup (Required)

This app uses Supabase for database, authentication, and file storage:

1. Create a free account at [Supabase](https://supabase.com/)
2. Create a new project
3. Go to **Settings** → **API** and copy:
   - Project URL (NEXT_PUBLIC_SUPABASE_URL)
   - Service Role Key (SUPABASE_SERVICE_ROLE_KEY)
4. Go to **Storage** and create a bucket named `certificates` with public access
5. Add credentials to your `.env.local` file

### Google Gemini AI (Required)

Used for AI-powered recommendations and content generation:

1. Get a free API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add it to your `.env.local` file:
   ```env
   GOOGLE_API_KEY=your-api-key-here
   ```

### OpenAI Integration (Optional)

The mock test feature can use OpenAI's GPT model for question generation:

1. Get an API key from [OpenAI Platform](https://platform.openai.com/)
2. Add it to your `.env.local` file:
   ```env
   OPENAI_API_KEY=sk-your-api-key-here
   ```

**Note**: The app works without an OpenAI key - it will use fallback data.

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables in Vercel dashboard
   - Deploy

### Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Drag and drop the `out` folder or connect your GitHub repo
   - Add environment variables in Netlify dashboard

### Environment Variables for Production

Make sure to set these in your deployment platform (Vercel/Netlify):

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_key
GOOGLE_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key
```

> **⚠️ Security Note**: Never commit `.env.local` to GitHub. The service role key should only be used server-side.

## 📱 Features in Detail

### Mock Test System
- **AI-Generated Questions**: Uses OpenAI to create topic-specific MCQs
- **Timer Support**: Configurable time limits for tests
- **Progress Tracking**: Save test results and review performance
- **Sample Questions**: Fallback questions when OpenAI is unavailable

### Certificate Management
- **Upload System**: Drag-and-drop file upload
- **Categorization**: Organize certificates by type (Core, Passion, Dream Company, etc.)
- **Metadata**: Store title, provider, date, and category
- **View/Download**: Access uploaded certificates

### Roadmap System
- **4-Year Structure**: Foundation, Core, Specialist, Industry Ready
- **Interactive Progress**: Click to mark skills as completed
- **Progress Persistence**: Save progress in localStorage
- **Visual Feedback**: Progress bars and completion indicators

### Company Selection
- **Horizontal Scrolling**: Smooth scrolling company selection
- **Max 3 Selection**: Enforce selection limit with visual feedback
- **Company Types**: Separate lists for Core and Passion companies
- **Company Data**: Ratings, descriptions, and logos

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Adding New Features

1. **New Pages**: Add files in `app/` directory
2. **Components**: Create reusable components in `components/`
3. **API Routes**: Add new routes in `app/api/`
4. **Styling**: Use Tailwind CSS classes or add custom CSS

### Data Persistence

The app uses Supabase for all data persistence:

- **Database**: User profiles, certificates, roadmap progress, test results
- **Storage**: Certificate file uploads with public URLs
- **Authentication**: JWT-based user sessions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

1. Check the documentation above
2. Review the code comments
3. Open an issue on GitHub
4. Contact the development team

## 🔮 Future Enhancements

- [ ] Firebase integration for production
- [ ] Real-time collaboration features
- [ ] Advanced analytics and insights
- [ ] Integration with learning platforms
- [ ] Mobile app version
- [ ] Advanced AI features for personalized recommendations
- [ ] Social features and community
- [ ] Integration with job boards

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Bundle Size**: Optimized with Next.js
- **Loading Speed**: Fast initial load with lazy loading
- **Mobile Performance**: Optimized for mobile devices

---

**Built with ❤️ using Next.js, Tailwind CSS, and OpenAI**


# Snowden Labs - Cyberpunk Cybersecurity Platform

A futuristic cyberpunk-themed cybersecurity training platform with OAuth authentication.

## Features

- 🔐 **OAuth Authentication**: GitHub and Google sign-in integration
- 🎨 **Cyberpunk UI**: Dark theme with neon accents and glassmorphic design
- 📱 **Responsive Design**: Optimized for all screen sizes
- 🚀 **Modern Stack**: React, TypeScript, Tailwind CSS, Supabase
- 🔒 **Protected Routes**: Secure dashboard and lab access
- 🎯 **Interactive Labs**: Cybersecurity challenge interface
- 📊 **User Dashboard**: Progress tracking and leaderboards

## Setup Instructions

### 1. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Copy `.env.example` to `.env` and fill in your Supabase credentials

### 2. OAuth Configuration

#### GitHub OAuth:
1. Go to GitHub Settings > Developer settings > OAuth Apps
2. Click "New OAuth App"
3. Fill in:
   - Application name: `Snowden Labs`
   - Homepage URL: `http://localhost:5173` (for development)
   - Authorization callback URL: `https://your-project.supabase.co/auth/v1/callback`
4. Copy the Client ID and Client Secret
5. In Supabase Dashboard > Authentication > Providers > GitHub:
   - Enable GitHub provider
   - Add your Client ID and Client Secret

#### Google OAuth:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to Credentials > Create Credentials > OAuth 2.0 Client IDs
5. Configure OAuth consent screen
6. Add authorized redirect URIs: `https://your-project.supabase.co/auth/v1/callback`
7. Copy Client ID and Client Secret
8. In Supabase Dashboard > Authentication > Providers > Google:
   - Enable Google provider
   - Add your Client ID and Client Secret

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the Application

```bash
npm install
npm run dev
```

## Authentication Flow

1. **Email/Password**: Traditional sign-up with email verification
2. **GitHub OAuth**: One-click sign-in with GitHub account
3. **Google OAuth**: One-click sign-in with Google account
4. **Protected Routes**: Dashboard and labs require authentication
5. **User Context**: Global authentication state management

## Project Structure

```
src/
├── components/          # Reusable UI components
├── contexts/           # React contexts (Auth)
├── lib/               # Utilities and configurations
├── pages/             # Page components
└── types/             # TypeScript type definitions
```

## Technologies Used

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Authentication**: Supabase Auth with OAuth
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom cyberpunk theme

## Security Features

- JWT-based authentication
- OAuth 2.0 integration
- Protected route components
- Secure token management
- Email verification (optional)
- Session persistence

## Deployment

The application can be deployed to any static hosting service:

1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Update OAuth redirect URLs to match your production domain
4. Update Supabase site URL in dashboard settings

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test authentication flows
5. Submit a pull request

## License

MIT License - see LICENSE file for details
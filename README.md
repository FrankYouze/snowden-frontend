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

### 2. OAuth Configuration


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
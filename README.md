# SaasKit - Next.js SaaS Starter

A complete SaaS starter kit built with Next.js 14, Supabase, Stripe, and TailwindCSS. Ship your SaaS product faster with pre-built authentication, payments, and dashboard components.

## 🚀 Features

- **Authentication**: Complete auth system with Supabase
  - Email/password authentication
  - Google OAuth integration
  - Protected routes
  - User management

- **Database**: PostgreSQL with Supabase
  - Row Level Security (RLS)
  - Real-time subscriptions
  - User profiles and subscriptions
  - API usage tracking

- **Payments**: Stripe integration ready
  - Subscription billing
  - Multiple pricing tiers
  - Webhook handling
  - Customer portal

- **UI/UX**: Modern, responsive design
  - TailwindCSS with custom components
  - Mobile-first responsive design
  - Beautiful landing page
  - Professional dashboard

- **Developer Experience**
  - TypeScript support
  - Next.js 14 App Router
  - ESLint configuration
  - Modern React patterns

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **Styling**: TailwindCSS
- **Language**: TypeScript
- **Deployment**: Vercel (recommended)

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd saas-platform
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Configure your environment variables in `.env.local`:
   ```env
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   
   # Stripe
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_webhook_secret
   ```

5. Set up your Supabase database:
   - Create a new Supabase project
   - Run the SQL commands in `supabase-schema.sql`
   - Enable Row Level Security

6. Configure Stripe:
   - Create a Stripe account
   - Set up your products and pricing
   - Configure webhooks

7. Start the development server:
   ```bash
   npm run dev
   ```

## 🏗 Project Structure

```
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Protected dashboard pages
│   ├── pricing/           # Pricing page
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # UI components
│   ├── auth/             # Auth components
│   ├── dashboard/        # Dashboard components
│   └── pricing/          # Pricing components
├── contexts/             # React contexts
├── lib/                  # Utilities and configurations
│   ├── supabase.ts       # Supabase client
│   └── supabase-server.ts # Server-side Supabase
├── supabase-schema.sql   # Database schema
└── tailwind.config.ts    # TailwindCSS configuration
```

## 🔧 Configuration

### Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your URL and anon key
3. Run the SQL in `supabase-schema.sql` in the SQL Editor
4. Configure authentication providers in Authentication > Providers

### Stripe Setup

1. Create account at [stripe.com](https://stripe.com)
2. Get API keys from Dashboard > Developers > API keys
3. Create products and prices for your subscription tiers
4. Set up webhooks for subscription events

### Google OAuth (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create OAuth 2.0 credentials
3. Add authorized redirect URIs
4. Enable in Supabase Authentication settings

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy!

### Other Platforms

This project can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | ✅ |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | ✅ |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | ✅ |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | ✅ |
| `STRIPE_SECRET_KEY` | Stripe secret key | ✅ |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | ✅ |

## 🎨 Customization

### Styling
- Modify `tailwind.config.ts` for design tokens
- Update `app/globals.css` for custom component styles
- Colors, fonts, and spacing can be customized in the Tailwind config

### Branding
- Update the logo and brand name in components
- Modify the color scheme in `tailwind.config.ts`
- Customize the landing page content in `app/page.tsx`

### Features
- Add new dashboard pages in `app/dashboard/`
- Create new API routes in `app/api/`
- Extend the database schema as needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you need help:
- Check the [documentation](docs/)
- Open an issue on GitHub
- Join our Discord community

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

---

Built with ❤️ by the SaasKit team
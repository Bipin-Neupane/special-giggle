# Personal Development Ebook SaaS Platform - PRD

## Executive Summary

A web-based SaaS platform for selling personal development educational ebooks directly to consumers. The platform will feature 2-3 educational ebooks with individual pricing, guest checkout, email delivery, and sample previews. Target launch within one month.

## Problem Statement & Objectives

**Problem:** Need a dedicated platform to sell personal development educational content directly to learners without relying on third-party marketplaces that take high commissions or limit control over customer relationships.

**Primary Objectives:**
- Create a simple, conversion-focused ebook sales platform
- Provide seamless customer experience from discovery to download
- Maintain direct customer relationships through email delivery
- Enable easy content management for future ebook additions

## Target Users

**Primary Audience:** General audience interested in personal development
- Age range: 18-65+
- All experience levels (beginners to advanced)
- Professionals, students, and personal growth enthusiasts
- Global audience with English language proficiency

**User Personas:**
- Working professionals seeking career/life improvement
- Students looking for personal development guidance
- Individuals going through life transitions
- Self-improvement enthusiasts

## Core Features & Requirements

### 1. Public-Facing Website

#### Homepage
- Hero section with value proposition
- Featured ebooks with covers and brief descriptions
- Author bio section
- Testimonials (when available)
- Clear navigation to individual ebook pages

#### Individual Ebook Pages
- Detailed book description
- Table of contents
- Author information
- Sample preview (first chapter) - downloadable PDF
- Pricing and purchase CTA
- Book specifications (page count, formats available)

#### Supporting Pages
- About the Author
- FAQ
- Contact form for customer support
- Refund policy (within one week)
- Terms of service and privacy policy

### 2. E-commerce Functionality

#### Product Catalog
- Display 2-3 personal development ebooks
- Individual pricing ($10-50 range per ebook)
- Multiple format support (PDF, EPUB, MOBI)
- High-quality book cover images

#### Purchase Flow
- Guest checkout (no account creation required)
- Shopping cart functionality
- Payment processing via Stripe/Paddle and PayPal
- Order confirmation page
- Immediate email confirmation with download instructions

#### Payment & Delivery
- Secure payment processing
- Automated email delivery with download links
- Download links expire after reasonable time period
- Order confirmation and receipt via email

### 3. Customer Support Features

#### Re-download System
- Automated re-download portal
- Customer enters email address used for purchase
- System validates and sends new download links
- Limited to reasonable number of re-downloads per purchase

#### Support Infrastructure
- Contact form for customer inquiries
- Help/FAQ section addressing common issues
- Clear refund policy and process

### 4. Admin/Content Management

#### Ebook Management (CRUD Operations)
- **Create:** Add new ebooks with metadata (title, description, price, files)
- **Read:** View all ebooks and their details
- **Update:** Edit ebook information, pricing, and files
- **Delete:** Remove ebooks from platform

#### Content Management
- Upload and manage ebook files (PDF, EPUB, MOBI)
- Upload and manage book cover images
- Edit book descriptions and metadata
- Update sample preview files
- Manage pricing for individual titles

#### Basic Administration
- View recent orders (without detailed analytics)
- Customer support ticket management
- Content updates for static pages

## Technical Specifications

### Frontend Stack
- **Framework:** Next.js v15 with App Router
- **UI Library:** React 18+
- **Styling:** Tailwind CSS v4
- **Component Library:** Shadcn/ui components
- **TypeScript:** Recommended for type safety
- **Responsive Design:** Mobile-first approach
- **SEO:** Built-in Next.js SEO optimization
- **Performance:** Cloudflare CDN for global delivery

### Backend Architecture
- **Runtime:** Node.js (via Next.js API routes)
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth for admin panel
- **File Storage:** MinIO on VPS
- **Email Service:** Nodemailer
- **Payment Processing:** Configurable (Stripe/Paddle toggle + PayPal)
- **Webhooks:** Payment confirmation handling

### Database Schema (Supabase)
```sql
-- Ebooks table
ebooks (
  id: uuid primary_key,
  title: text,
  description: text,
  price: decimal,
  slug: text unique,
  cover_image_url: text,
  sample_file_url: text,
  pdf_file_url: text,
  epub_file_url: text,
  mobi_file_url: text,
  is_active: boolean,
  created_at: timestamp,
  updated_at: timestamp
)

-- Orders table
orders (
  id: uuid primary_key,
  email: text,
  ebook_id: uuid foreign_key,
  payment_provider: text, -- 'stripe', 'paddle', 'paypal'
  payment_id: text,
  amount: decimal,
  status: text, -- 'pending', 'completed', 'failed', 'refunded'
  download_token: text unique,
  download_count: integer default 0,
  download_expires_at: timestamp,
  created_at: timestamp
)

-- Support tickets table
support_tickets (
  id: uuid primary_key,
  email: text,
  subject: text,
  message: text,
  status: text, -- 'open', 'closed'
  created_at: timestamp
)
```

### Infrastructure & Hosting
- **Hosting:** VPS (existing)
- **CDN:** Cloudflare for static assets and caching
- **File Storage:** MinIO object storage on VPS
- **SSL:** Cloudflare SSL or Let's Encrypt
- **Monitoring:** Built-in Next.js analytics
- **Backup Strategy:** Regular database backups via Supabase

### Security Implementation
- **SSL/TLS:** Full encryption via Cloudflare
- **Payment Security:** PCI compliance through payment providers
- **File Security:** Signed URLs for downloads with expiration
- **Admin Security:** Supabase RLS (Row Level Security)
- **Rate Limiting:** Next.js middleware for API protection
- **CSRF Protection:** Built-in Next.js protection

### Performance Optimizations
- **Target Load Time:** <2 seconds first paint
- **Image Optimization:** Next.js Image component
- **Code Splitting:** Automatic with Next.js App Router
- **Caching Strategy:**
  - Static pages cached at CDN level
  - API responses cached appropriately
  - File downloads cached for repeat access
- **Database Optimization:** Indexed queries, connection pooling

### Payment Integration Architecture
```javascript
// Configurable payment providers
const paymentProviders = {
  stripe: {
    enabled: process.env.STRIPE_ENABLED === 'true',
    publicKey: process.env.STRIPE_PUBLISHABLE_KEY,
    secretKey: process.env.STRIPE_SECRET_KEY,
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET
  },
  paddle: {
    enabled: process.env.PADDLE_ENABLED === 'true',
    vendorId: process.env.PADDLE_VENDOR_ID,
    apiKey: process.env.PADDLE_API_KEY,
    webhookSecret: process.env.PADDLE_WEBHOOK_SECRET
  },
  paypal: {
    enabled: process.env.PAYPAL_ENABLED === 'true',
    clientId: process.env.PAYPAL_CLIENT_ID,
    clientSecret: process.env.PAYPAL_CLIENT_SECRET
  }
}
```

### File Management System
- **Upload Process:** Admin uploads to MinIO via Next.js API
- **Storage Structure:**
  ```
  /ebooks/
    /{ebook-id}/
      /cover.jpg
      /sample.pdf
      /full.pdf
      /full.epub
      /full.mobi
  ```
- **Download Security:** Pre-signed URLs with 24-hour expiration
- **File Validation:** Type checking, size limits, virus scanning

### Email System Architecture
- **Service:** Nodemailer with SMTP
- **Templates:** React Email or simple HTML templates
- **Types:**
  - Order confirmation with download links
  - Re-download requests
  - Support ticket confirmations
  - Admin notifications

### Development Environment
```javascript
// Required environment variables
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
MINIO_ENDPOINT=
MINIO_ACCESS_KEY=
MINIO_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
PADDLE_VENDOR_ID=
PADDLE_API_KEY=
PADDLE_WEBHOOK_SECRET=
PAYPAL_CLIENT_ID=
PAYPAL_CLIENT_SECRET=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
```

### API Structure (Next.js App Router)
```
/app/api/
  /ebooks/
    route.ts          // GET all ebooks
    /[id]/route.ts    // GET specific ebook
  /orders/
    route.ts          // POST create order
    /[id]/route.ts    // GET order details
  /download/
    /[token]/route.ts // GET download files
  /redownload/
    route.ts          // POST request redownload
  /webhooks/
    /stripe/route.ts  // POST stripe webhooks
    /paddle/route.ts  // POST paddle webhooks
    /paypal/route.ts  // POST paypal webhooks
  /admin/
    /ebooks/route.ts  // CRUD operations
    /orders/route.ts  // Order management
```

### Scalability Considerations
- **Expected Traffic:** 5,000 monthly visitors
- **Concurrent Users:** ~50-100 peak
- **Database Connections:** Supabase connection pooling
- **File Delivery:** CDN caching for static assets
- **Horizontal Scaling:** Ready for load balancer if needed

## User Journey

### Customer Purchase Flow
1. **Discovery:** Land on homepage or specific ebook page
2. **Research:** Read description, view samples, check author bio
3. **Sample:** Download first chapter preview
4. **Purchase:** Add to cart, enter payment details, complete checkout
5. **Confirmation:** Receive order confirmation and download email
6. **Download:** Access files via email links in multiple formats
7. **Support:** Use re-download system or contact support if needed

### Admin Content Management Flow
1. **Login:** Secure admin authentication
2. **Manage:** Add/edit ebook details, upload files, set pricing
3. **Update:** Modify descriptions, samples, or supporting content
4. **Monitor:** Check recent orders and respond to support requests

## Success Metrics

### Primary KPIs
- Conversion rate (visitors to purchasers)
- Average order value
- Customer satisfaction (via support interactions)
- Email delivery success rate

### Secondary Metrics
- Page load times
- Mobile vs desktop conversion rates
- Popular ebook performance
- Sample download to purchase conversion

## Timeline & Milestones

### Phase 1 - MVP (Target: 4 weeks)
**Week 1-2: Core Development**
- Set up hosting and domain
- Develop basic website structure
- Implement payment processing
- Create admin panel for content management

**Week 3: Content & Testing**
- Upload initial ebooks and content
- Implement email delivery system
- Set up re-download functionality
- Internal testing and bug fixes

**Week 4: Launch Preparation**
- Final content review and uploads
- Payment testing with small transactions
- Email delivery testing
- Soft launch and final adjustments

### Future Enhancements (Post-MVP)
- Customer accounts and order history
- Advanced analytics and reporting
- Email marketing integration
- Additional payment methods
- A/B testing for conversion optimization

## Technical Considerations

### Hosting & Infrastructure
- Reliable web hosting with good uptime
- Content delivery network (CDN) for file downloads
- Automated backup systems
- SSL certificate and security measures

### Integration Requirements
- Stripe/Paddle API integration
- PayPal payment processing
- Email service provider (transactional emails)
- File storage solution (cloud storage)

### Performance Requirements
- Page load times under 3 seconds
- 99.5% uptime
- Secure and fast file downloads
- Mobile-responsive design

## Risk Assessment

### Technical Risks
- Payment processing issues
- File delivery failures
- Security vulnerabilities
- Mobile compatibility problems

### Business Risks
- Low conversion rates
- Customer support overload
- Refund/chargeback issues
- Competition from established platforms

### Mitigation Strategies
- Thorough testing before launch
- Clear refund and support policies
- Regular security updates
- Performance monitoring and optimization

## Launch Criteria

### Must-Have for Launch
- All 2-3 ebooks uploaded with proper metadata
- Payment processing fully functional
- Email delivery system working
- Sample previews available
- Basic customer support system
- Re-download functionality operational
- Mobile-responsive design
- SSL security implemented

### Nice-to-Have for Launch
- Advanced analytics
- Email marketing integration
- Customer testimonials
- Blog functionality
- Advanced admin features

---

## Appendix

### Assumptions
- Ebooks are in development and will be ready for platform launch
- No complex DRM requirements needed initially
- English-language content targeting global audience
- Basic customer support will be manageable at launch scale

### Dependencies
- Ebook content completion
- Domain registration and hosting setup
- Payment processor account approval
- Email service provider setup
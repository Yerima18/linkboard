# LinkBoard

A visual bookmark manager built with **Next.js 14**, **Prisma**, **PostgreSQL**, and **NextAuth**. Save, organize, and rediscover your links beautifully.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-5.14-2D3748?logo=prisma)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss)

## Features

- **Marketing Landing Page** — Scroll animations with Framer Motion, hero section, features grid, testimonials, CTA
- **Authentication** — Email/password with NextAuth.js (JWT sessions)
- **Collections** — Color-coded, emoji-labeled folders with inline rename and delete
- **Drag & Drop** — Move links between collections with @hello-pangea/dnd
- **Rich Link Previews** — Auto-fetch favicons via Google Favicons API
- **Inline Add** — Paste a URL and hit enter, no modal needed
- **Search** — Filter across all links and collections instantly
- **Grid / List View** — Toggle between card grid and compact list
- **Dark Mode** — Full dark theme with localStorage persistence
- **Responsive** — Mobile-first design, works on all screen sizes

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Auth | NextAuth.js v4 |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Drag & Drop | @hello-pangea/dnd |
| Fonts | Playfair Display + Outfit |
| Toasts | react-hot-toast |
| Icons | lucide-react |

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database ([Neon](https://neon.tech) or [Supabase](https://supabase.com) free tier)

### 1. Clone & install

```bash
git clone https://github.com/Yerima18/linkboard.git
cd linkboard
npm install
```

### 2. Environment variables

```bash
cp .env.example .env
```

Fill in your `.env`:

```env
DATABASE_URL="postgresql://user:pass@host:5432/linkboard"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="openssl rand -base64 32"
```

### 3. Database setup

```bash
npx prisma db push
npm run db:seed
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Demo:** `adambagrilafia@gmail.com` / `password123`

## Deploy to Vercel

1. Push to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Add environment variables
4. Build command: `prisma generate && next build`
5. Deploy

## Project Structure

```
linkboard/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/   # NextAuth
│   │   ├── register/             # Registration
│   │   ├── collections/          # Collections CRUD
│   │   └── links/                # Links CRUD
│   ├── login/                    # Login page
│   ├── register/                 # Register page
│   ├── dashboard/                # Main app (protected)
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout
│   └── globals.css
├── components/
│   └── providers/
│       ├── auth-provider.tsx
│       └── theme-provider.tsx
├── lib/
│   ├── auth.ts                   # NextAuth config
│   └── prisma.ts                 # Prisma singleton
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Sample data
├── types/
│   └── index.ts
└── tailwind.config.ts
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | Create account |
| GET | `/api/collections` | Fetch user's collections with links |
| POST | `/api/collections` | Create collection |
| PUT | `/api/collections` | Update collection |
| DELETE | `/api/collections?id=` | Delete collection + links |
| POST | `/api/links` | Add link to collection |
| PUT | `/api/links` | Update / move link |
| DELETE | `/api/links?id=` | Delete link |

All endpoints require authentication.

## Design

- **Landing**: Editorial feel with Playfair Display serif + Outfit sans-serif
- **Palette**: Warm terracotta accent (#E07A5F) with sage green (#81B29A)
- **Texture**: Subtle grain overlay, soft shadows, rounded corners
- **Motion**: Scroll-triggered fade-ups, parallax hero, staggered reveals

## Author

**Lafia Adam Bagri**
- GitHub: [@Yerima18](https://github.com/Yerima18)
- LinkedIn: [Lafia Adam Bagri](https://linkedin.com/in/lafia-adam-bagri-1b0a73263/)
- Email: adambagrilafia@gmail.com

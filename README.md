# IndianMart | Smart Retail Management Platform

**An Integrated Retail ERP & E-Commerce Platform**

IndianMart is a full-stack retail management platform designed to connect customer-facing online shopping with internal business operations through a centralized system.

The platform consists of two independent interfaces: a customer storefront for product discovery and online ordering, and an administrative dashboard for managing inventory, sales, billing, suppliers, and business operations.

**Project Status:** Active Development

---

## Project Overview

Traditional retail operations often involve disconnected systems for online orders, inventory, billing, and business reporting. This creates data inconsistencies, manual work, and limited operational visibility.

IndianMart aims to address these challenges through a centralized platform that connects customer transactions with retail management workflows.

### Core Objectives

- Integrate online shopping and physical retail operations.
- Centralize product and inventory management.
- Streamline order processing and store billing.
- Improve business visibility through analytics and reporting.
- Explore AI-assisted business insights and document processing.

---

## System Architecture

IndianMart follows a shared-backend architecture with two separate frontend interfaces.

| Interface | Responsibilities |
|---|---|
| Customer Storefront | Product discovery, shopping cart, checkout, customer accounts and order tracking |
| Admin Dashboard | Product management, inventory, online orders, POS, purchases, suppliers and analytics |
| Shared Backend | Authentication, centralized database, business logic and data management |

**Core workflow:**

Customer → Product Catalogue → Shopping Cart → Checkout → Online Order → Admin Order Management → Inventory Update

---

## Key Modules

### 1. Customer-Facing E-Commerce
- Customer registration and authentication.
- Product catalogue with search and category filtering.
- Shopping cart and quantity management.
- Checkout and order placement.
- Customer profiles and delivery addresses.
- Order history and tracking.

### 2. Retail Management Dashboard
- Business overview and operational metrics.
- Product and category management.
- Centralized inventory monitoring.
- Store billing and sales management.
- Purchase and supplier management.
- Customer records and business reporting.

### 3. Online Order Management
- Centralized online order monitoring.
- Order status management.
- Customer and order details.
- Payment status tracking.
- Order history and reporting.

### 4. Inventory Management
- Centralized stock records.
- Stock availability monitoring.
- Low-stock identification.
- Stock movement tracking.
- Integration between online orders and physical-store sales.

### 5. AI & Document Intelligence
- AI-powered business advisory using Gemini.
- Document understanding and invoice data extraction.
- Business information analysis.
- Structured extraction with validation before financial records are saved.

*Module descriptions represent the intended project scope. Update implementation status as each feature is completed and tested.*

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, TypeScript, Vite |
| Styling | Tailwind CSS |
| Backend Services | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| File Storage | Supabase Storage |
| AI Integration | Google Gemini API |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Development Tools | Git, GitHub, VS Code |

---

## Engineering Highlights

The project focuses on practical full-stack engineering concepts:

- **Component-Based Architecture:** Reusable React components and separate customer/admin layouts.
- **Database Design:** Relational data modeling for products, customers, orders, payments, and inventory.
- **Authentication & Authorization:** Role-based access and Supabase Row Level Security.
- **Data Consistency:** Shared business records across online and physical retail workflows.
- **Transactional Processing:** Server-side validation and atomic inventory operations to prevent inconsistent stock updates.
- **API Integration:** Secure integration with external AI services.
- **Document Processing:** Structured extraction and validation of invoice information.
- **Responsive UI:** Separate design systems for customer shopping and administrative operations.

---

## Design System

IndianMart uses two complementary visual identities.

**Admin Dashboard**
- Deep Petrol Slate: `#0F2022`
- Elevated Petrol: `#1D3538`
- Warm Alabaster: `#F8F6F1`
- Crisp White: `#FFFFFF`
- Warm Stone Tint: `#EFECE6`

**Customer Storefront**
- Full dark petrol visual theme.
- Elevated petrol product surfaces.
- Warm ivory typography.
- Terracotta action accents.

---

## Project Structure

```text
indianmart-retail-platform/
│
├── src/
│   ├── components/
│   ├── layouts/
│   │   ├── admin/
│   │   └── customer/
│   ├── pages/
│   │   ├── admin/
│   │   └── customer/
│   ├── features/
│   ├── services/
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   └── styles/
│
├── supabase/
│   ├── migrations/
│   └── functions/
│
├── public/
├── .env.example
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js
- npm
- Supabase project

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/indianmart-retail-platform.git

cd indianmart-retail-platform

npm install
```

### Environment Configuration

Create a `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Configure private API credentials through secure backend environment variables or Supabase Edge Function secrets.

### Run Locally

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

---

## Development Roadmap

- [ ] Customer storefront and authentication.
- [ ] Product catalogue and shopping cart.
- [ ] Online checkout and order processing.
- [ ] Admin online order management.
- [ ] Centralized inventory integration.
- [ ] Store billing and sales workflows.
- [ ] Supplier and purchase management.
- [ ] Gemini-powered business advisor.
- [ ] Invoice/document extraction.
- [ ] Business reports and analytics.
- [ ] Testing and deployment.

---

## Project Information

**Project Name:** IndianMart  
**Category:** Full-Stack Development | Retail ERP | E-Commerce  
**Development Status:** Active Development  
**Architecture:** Separate Customer & Admin Interfaces with Shared Backend

**IndianMart – Smart Retail. Smarter Business.**

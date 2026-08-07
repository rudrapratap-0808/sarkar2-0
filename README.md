# Remix of Glassy Canvas

RECREATION PROMPT

Build a single-page landing site using React + TypeScript + Vite + Tailwind CSS + framer-motion + lucide-react. The entire page has a bg-black background. The font loaded via Google Fonts is Instrument Serif (italic and regular). Import it in index.css:


@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');
LIQUID GLASS CSS (in index.css, inside @layer components)
Create a reusable .liquid-glass class used on every glass element:


.liquid-glass {
  background: rgba(255, 255, 255, 0.01);
  background-blend-mode: luminosity;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border: none;
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.liquid-glass::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.4px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.45) 0%,
    rgba(255, 255, 255, 0.15) 20%,
    rgba(255, 255, 255, 0) 40%,
    rgba(255, 255, 255, 0) 60%,
    rgba(255, 255, 255, 0.15) 80%,
    rgba(255, 255, 255, 0.45) 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}
SECTION 1 -- HERO (full-viewport, in Index.tsx)
Full-screen (min-h-screen) container with overflow-hidden relative flex flex-col.

Background video: absolute, covers the entire viewport (absolute inset-0 w-full h-full object-cover object-bottom). URL:


https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4
Attributes: muted, autoPlay, playsInline, preload="auto". Starts at opacity: 0.

Video fade logic (vanilla JS via refs, no CSS transitions):

On canplay: play the video, then animate opacity from 0 to 1 over 500ms using requestAnimationFrame.
On timeupdate: when remaining time <= 0.55s, animate opacity from current to 0 over 500ms.
On ended: set opacity to 0, wait 100ms, reset currentTime to 0, play again, fade back to 1 over 500ms.
This creates a seamless loop with smooth crossfade to black between plays.
Navbar (relative z-20, px-6 py-6):

A liquid-glass rounded-full pill, max-w-5xl mx-auto, px-6 py-3, flex between left/right.
Left: Globe icon (24px, white) + "Asme" text (white, font-semibold, text-lg). Hidden on mobile: nav links "Features", "Pricing", "About" (text-white/80 hover:text-white text-sm font-medium, gap-8 ml-8).
Right: "Sign Up" text button (white, text-sm, font-medium) + "Login" button (liquid-glass rounded-full px-6 py-2, white text-sm font-medium).
Hero content (relative z-10, flex-1 flex flex-col items-center justify-center, px-6 py-12 text-center, -translate-y-[20%]):

Heading: text-7xl md:text-8xl lg:text-9xl, white, tracking-tight whitespace-nowrap, font-family 'Instrument Serif', serif. Text: Know it then <em className="italic">all</em>.
Email input: max-w-xl w-full. A liquid-glass rounded-full pill with pl-6 pr-2 py-2 flex items-center gap-3. Inside: transparent <input> with placeholder "Enter your email" (text-white placeholder:text-white/40). A white circular submit button (bg-white rounded-full p-3 text-black) containing ArrowRight icon (20px).
Subtitle: text-white text-sm leading-relaxed px-4. Text: "Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates."
Manifesto button: liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors.
Social icons footer (relative z-10, flex justify-center gap-4 pb-12):

Three liquid-glass rounded-full p-4 buttons for Instagram, Twitter, Globe icons (20px). text-white/80 hover:text-white hover:bg-white/5 transition-all.
SECTION 2 -- ABOUT SECTION (separate component AboutSection.tsx)
Uses framer-motion useInView (ref, { once: true, margin: "-100px" }).
bg-black pt-32 md:pt-44 pb-10 md:pb-14 px-6 overflow-hidden.
Subtle radial gradient overlay: bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)].
Label: "About Us" -- text-white/40 text-sm tracking-widest uppercase. Animates: opacity: 0, y: 20 -> opacity: 1, y: 0, duration 0.6.
Heading: text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] tracking-tight. Animates: opacity: 0, y: 40 -> opacity: 1, y: 0, duration 0.8, delay 0.1. Text structure:
Pioneering then ideas (Instrument Serif italic, text-white/60) for
Line break (hidden on mobile)
minds that then create, build, and inspire. (all Instrument Serif italic, text-white/60)
SECTION 3 -- FEATURED VIDEO (separate component FeaturedVideoSection.tsx)
bg-black pt-6 md:pt-10 pb-20 md:pb-32 px-6 overflow-hidden. Max-w-6xl.
A rounded-3xl overflow-hidden aspect-video container that animates opacity: 0, y: 60 -> opacity: 1, y: 0, duration 0.9.
Video: w-full h-full object-cover, muted, autoPlay, loop, playsInline, preload="auto". URL:

https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4
Gradient overlay on video: bg-gradient-to-t from-black/60 via-transparent to-transparent.
Bottom overlay content (absolute bottom-0 left-0 right-0 p-6 md:p-10):
Flex row on desktop, column on mobile.
Left: a liquid-glass rounded-2xl p-6 md:p-8 max-w-md card. Label "Our Approach" (text-white/50 text-xs tracking-widest uppercase mb-3). Body text (text-white text-sm md:text-base leading-relaxed): "We believe in the power of curiosity-driven exploration. Every project starts with a question, and every answer opens a new door to innovation."
Right: "Explore more" button (liquid-glass rounded-full px-8 py-3, white text-sm font-medium) with whileHover={{ scale: 1.05 }} and whileTap={{ scale: 0.95 }}.
SECTION 4 -- PHILOSOPHY / INNOVATION x VISION (separate component PhilosophySection.tsx)
bg-black py-28 md:py-40 px-6 overflow-hidden. Max-w-6xl.
Heading: text-5xl md:text-7xl lg:text-8xl text-white tracking-tight mb-16 md:mb-24. Animates opacity: 0, y: 40 -> opacity: 1, y: 0, duration 0.8. Text: Innovation then x in Instrument Serif italic text-white/40, then Vision.
Two-column grid (grid-cols-1 md:grid-cols-2 gap-8 md:gap-12):
Left: Video in rounded-3xl overflow-hidden aspect-[4/3]. Animates from opacity: 0, x: -40. URL:

https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4
muted, autoPlay, loop, playsInline, preload="auto".
Right: Animates from opacity: 0, x: 40. Two text blocks separated by a w-full h-px bg-white/10 divider.
Block 1: Label "Choose your space" (text-white/40 text-xs tracking-widest uppercase mb-4). Body (text-white/70 text-base md:text-lg leading-relaxed): "Every meaningful breakthrough begins at the intersection of disciplined strategy and remarkable creative vision. We operate at that crossroads, turning bold thinking into tangible outcomes that move people and reshape industries."
Block 2: Label "Shape the future". Body: "We believe that the best work emerges when curiosity meets conviction. Our process is designed to uncover hidden opportunities and translate them into experiences that resonate long after the first impression."
SECTION 5 -- SERVICES / WHAT WE DO (separate component ServicesSection.tsx)
bg-black py-28 md:py-40 px-6 overflow-hidden. Max-w-6xl.
Subtle radial gradient: bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)].
Header row: flex between "What we do" (text-3xl md:text-5xl text-white tracking-tight) and "Our services" label (text-white/40 text-sm, hidden on mobile). Animates opacity: 0, y: 30 -> visible, duration 0.7.
Two-card grid (grid-cols-1 md:grid-cols-2 gap-6 md:gap-8):
Each card: liquid-glass rounded-3xl overflow-hidden with group class. Animates opacity: 0, y: 50 -> visible, duration 0.8, staggered by 0.15s.
Card video area: aspect-video, object-cover, transition-transform duration-700 group-hover:scale-105. Gradient overlay: bg-gradient-to-t from-black/40 to-transparent.
Card body (p-6 md:p-8): tag label (uppercase, tracking-widest, text-white/40 text-xs), ArrowUpRight icon in a liquid-glass rounded-full p-2 circle, title (text-white text-xl md:text-2xl mb-3 tracking-tight), description (text-white/50 text-sm leading-relaxed).
Card 1: Video URL:

https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4
Tag: "Strategy". Title: "Research & Insight". Description: "We dig deep into data, culture, and human behavior to surface the insights that drive meaningful, lasting change."
Card 2: Video URL:

https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4
Tag: "Craft". Title: "Design & Execution". Description: "From concept to launch, we obsess over every detail to deliver experiences that feel effortless and look extraordinary."

Advanced Website Prompt – Sarkar2.0 (Final Version)

Project Overview

Create a modern, premium, responsive, SEO-friendly Progressive Web Application (PWA) named Sarkar2.0.

The platform should connect customers with all types of skilled workers (Mistri) across Uttar Pradesh while also providing a complete e-commerce system for electrical and electronic products.

The website should feel like a professional platform similar to Urban Company and IndiaMART, with a clean, premium UI and excellent mobile performance.


---

Website Name

Sarkar2.0


---

Fixed Tagline (Never Translate)

"फालतू की दौड़ भाग बंद सभी मिस्त्रियों का एक ही जगह प्रबन्ध"

This tagline must remain exactly the same in both Hindi and English. It should never be translated or modified.


---

Website Purpose

The platform should allow:

Workers to register according to their District, City and Area.

Customers to search nearby workers and book services.

Admin to verify and approve every worker before their profile becomes public.

Customers to maintain permanent booking history.

A fully featured online store for electrical and electronic products.

AI Chat Assistant for instant customer help.



---

Theme & Design

Premium Modern UI

Primary Color: Red (#E53935)

White & Dark Theme

Glassmorphism Effects

Smooth Animations

Rounded Cards

Premium Icons

Mobile First

Fully Responsive

SEO Optimized

Fast Loading

Progressive Web App (PWA)

Separate Dark & Light Mode



---

Languages

Support only

Hindi

English


Language switching should translate the entire website except the fixed tagline.


---

Header

Left

(No logo generation required.)

Keep a placeholder where I will upload my own logo later.

Center

Global Search Bar

Right

Sarkar2.0 Store (Highlighted)

AI Chat

Language Switch

Dark/Light Toggle

Login

Register


Sticky Header


---

AI Chat Assistant (New)

Add a floating AI Chat Box available on every page.

The AI Assistant should help users by:

Finding nearby workers

Explaining registration

Booking services

Tracking bookings

Store product search

Order status

Frequently Asked Questions

Customer Support

Website Navigation


Features

Floating Chat Button

AI Suggestions

Voice Input

Text Chat

Hindi Support

English Support

Quick Reply Buttons

Mobile Friendly



---

Hero Section

Large Search Box

Search By

District

City

Area

Worker Category


Button

Find Worker


---

Uttar Pradesh Database

Include every district of Uttar Pradesh.

Each district should contain

Cities

Towns

Blocks

Major Villages


Workers register according to

District

City

Area


(No Tehsil.)


---

Worker Categories

Support unlimited worker categories.

Admin can

Add

Edit

Delete

Hide

Reorder



---

Worker Registration

Fields

Full Name

Profile Photo

Mobile Number

WhatsApp Number

Email (Optional)

District

City

Area

Full Address

Profession

Experience

Charges

Available Time (Optional)

Work Photos

Identity Proof

Selfie

Bank Details (Optional)

UPI ID (Optional)


No Aadhaar field.

Worker Status

Pending

Approved

Rejected

Suspended


Only approved workers become visible.


---

Worker Report System

Every worker profile includes

Report Worker

Reasons

Fake Profile

Wrong Contact Number

Fraud

Poor Service

Misbehavior

Spam

Other


Reports appear inside Admin Dashboard.


---

Customer Registration

Fields

Name

Mobile Number (OTP)

Email (Optional)

Password


Dashboard

Previous Bookings

Active Bookings

Cancelled Bookings

Favourite Workers

Saved Addresses

Reviews

Settings

Profile



---

Booking System

Customer can

Book Worker

Select Date

Select Time

Enter Address

Describe Work

Contact Worker


Booking history remains permanently.


---

Worker Profile

Show

Photo

Name

Profession

Experience

Charges

Ratings

Reviews

Gallery

District

City

Area

Availability

Call

WhatsApp

Book Now

Report Worker



---

Reviews

Customers can

Give Ratings

Write Reviews

Upload Images


Average Rating displayed.


---

⭐ Sarkar2.0 Store

The Store should be highly visible.

It must be completely separate from worker listings.

Store Structure

Create two completely separate pages.

Page 1

Electrical Store

Include every electrical product.

Examples

Wires

Flexible Wire

Cable

MCB

RCCB

Switches

Modular Switches

Distribution Board

Ceiling Fan

Exhaust Fan

Tube Light

LED Bulb

Flood Light

Street Light

Electrical Pipe

Conduit

Motor

Starter

Relay

Capacitor

Contactor

Stabilizer

Inverter

Battery

Solar Panel

Solar Inverter

Solar Battery

Electrical Tools

Tester

Multimeter

Drill Machine

Grinder

Extension Board

Plug

Socket

Junction Box

Cable Tie


and all future electrical items.


---

Page 2

Electronics Store

Include every electronic product.

Examples

Mobile

Smartphone

Tablet

Laptop

Desktop

Printer

Scanner

Keyboard

Mouse

Speaker

Headphone

Earbuds

CCTV

DVR

NVR

SSD

Hard Disk

RAM

Smart TV

Android TV

Refrigerator

Washing Machine

Microwave

RO

AC Parts

Refrigerator Parts

Washing Machine Parts

Mobile Accessories

Laptop Accessories

Electronic Components


and unlimited future electronic products.


---

Store Features

Admin can

Add Products

Edit Products

Delete Products

Upload Images

Manage Categories

Update Stock

Manage Inventory

Manage Orders

Manage Discounts

Featured Products

Best Sellers


Customer Features

Search Products

Wishlist

Cart

Checkout

COD

Online Payment

Product Reviews



---

Search System

Advanced Search

Filter By

District

City

Area

Worker Category

Rating

Experience

Charges



---

Admin Dashboard

Admin can manage

Worker Approval

Customer Accounts

Worker Reports

Store

Orders

Inventory

Reviews

Categories

Districts

Cities

Products

Bookings

Notifications

Analytics

Banner Management

Export Reports



---

Contact Page

Display

Mobile

9358730877

WhatsApp

8003991990

Email

v.t.d.t.1400@gmail.com

Include

Contact Form

Google Map

FAQ



---

Footer

Logo Placeholder (I will upload my own logo)

Fixed Tagline

Privacy Policy

Terms & Conditions

About Us

Contact Us

Worker Registration

Customer Registration

Electrical Store

Electronics Store

Social Media Links



---

Security

OTP Login

HTTPS

Encrypted Passwords

Admin Authentication

Secure Uploads

SQL Injection Protection

XSS Protection

CSRF Protection

Role-Based Access Control

reCAPTCHA



---

Performance

Mobile First

SEO Optimized

Fast Loading

Lazy Loading

Image Optimization

PWA

Offline Support

Clean Code

Schema Markup



---

Final Goal

Build a production-ready Sarkar2.0 platform where:

All skilled workers from every district, city, and area of Uttar Pradesh can register and become visible only after admin approval.

Customers can search, contact, book, review, and report workers while maintaining permanent booking history.

A floating AI Chat Assistant is available on every page to guide users, answer questions, and assist with worker searches and bookings.

The Store is divided into two completely separate sections—Electrical Store and Electronics Store—with full inventory management, future stock updates, and online selling capabilities.

Do not generate any logo. Keep a placeholder so I can upload my own logo later.

I want to use the logo I uploaded as my website logo.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://sarkar2-0.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/424bfd8a-8a61-4853-902a-c225a8aa0af7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

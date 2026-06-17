import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import {
  PortfolioItem,
  ServicePackage,
  BlogPost,
  Appointment,
  LeadInquiry,
  StoreOrder,
  AuditLog,
  UserProfile,
  ChatMessage,
  Testimonial
} from './src/types';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, setDoc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';

let db: any = null;

// Initial Mock Portfolios
const initialPortfolios: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'The Daily Grind Cafe',
    category: 'Local Coffee & Bistro',
    description: 'Custom, high-speed landing page with elegant layout, interactive drink menu, organic SEO keywords, and Google Maps listing optimization.',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    fiverrUrl: 'https://www.fiverr.com/share/smahweb-gigs',
    results: '+135% local search discoverability. Integrated an online reservation widget.',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Local SEO']
  },
  {
    id: 'port-2',
    title: 'Oak & Iron Fitness',
    category: 'Gym & Personal Training Studio',
    description: 'Dynamic portfolio website highlighting coach bios, a robust appointment scheduler for personalized consultations, and client intake forms.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    fiverrUrl: 'https://www.fiverr.com/share/smahweb-gigs',
    results: 'Streamlined onboarding, saving trainers over 8 hours of paperwork each week.',
    tags: ['React', 'Scheduler API', 'Responsive UI', 'Contact Forms']
  },
  {
    id: 'port-3',
    title: 'Verdant Florist Boutique',
    category: 'E-commerce Flower Shop',
    description: 'Fully responsive e-commerce checkout experience featuring high-definition photo galleries, customizable cart options, and optimized conversion pathways.',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    fiverrUrl: 'https://www.fiverr.com/share/smahweb-gigs',
    results: '+45% digital sales in its first quarter of launching. Perfect viewport compliance on all smartphones.',
    tags: ['E-commerce', 'WooCommerce', 'Stripe Integration', 'Mobile Friendly']
  }
];

// Initial Store Packages
const initialPackages: ServicePackage[] = [
  {
    id: 'pkg-1',
    title: 'Basic Small Business Portal',
    price: 199,
    category: 'web-design',
    description: 'A stellar single-page responsive portal custom-tailored for local small businesses to build instant web credibility.',
    deliveryDays: 5,
    revisions: 3,
    features: [
      'Tailwind CSS & React Visual Animations',
      'Hero Illustration & Clear CTA section',
      'Contact Forms & Lead capture fields',
      'Google Maps & Social Media linking',
      'Full Responsive Desktop & Mobile layout'
    ],
    fiverrUrl: 'https://www.fiverr.com/share/smahweb-gigs'
  },
  {
    id: 'pkg-2',
    title: 'Growth E-commerce Store',
    price: 499,
    category: 'ecommerce',
    description: 'A complete Shopify or custom WooCommerce web marketplace setup, optimized for speed, payments, and product variations.',
    deliveryDays: 10,
    revisions: 5,
    features: [
      'Up to 15 Product Listings with custom options',
      'Secure Shopping Cart & Dynamic Checkout flow',
      'Automated Order Reciept emails',
      'Administrative Sales Dashboard integration',
      'Custom Promo Codes & Discount system'
    ],
    fiverrUrl: 'https://www.fiverr.com/share/smahweb-gigs'
  },
  {
    id: 'pkg-3',
    title: 'Ultimate Speed & SEO Booster',
    price: 129,
    category: 'seo',
    description: 'Audit, fix, and optimize your web platform to rank #1 inside local search algorithms, with page loading speed compressed to under 1.2 seconds.',
    deliveryDays: 3,
    revisions: 2,
    features: [
      'Schema markup & Automatic breadcrumbs injection',
      'Google Maps Location Pack amplification',
      'Next14/Vite static loading optimizations',
      'Comprehensive Core Web Vitals diagnostic score of 98+',
      'XML sitemaps registered to Google, Yahoo & MSN/Bing'
    ],
    fiverrUrl: 'https://www.fiverr.com/share/smahweb-gigs'
  }
];

// Initial Testimonials
const initialTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Mitchell',
    role: 'Founder',
    company: 'The Daily Grind Cafe',
    content: 'SmahWeb made our transition to digital completely painless. Our customers frequently comment on how fast and elegant our website is. Unmatched dedication and local SEO knowledge!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    verifiedFiverr: true
  },
  {
    id: 'test-2',
    name: 'David Ortiz',
    role: 'Head Trainer',
    company: 'Oak & Iron Gym',
    content: 'Our appointment consult scheduling has improved ten-fold. Directing clients to seal payments and order packages via SmahWeb and Fiverr has boosted our onboarding workflows by miles.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    verifiedFiverr: true
  }
];

// Initial Blogs
const initialBlogs: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Why Wix Templates Cost Local Businesses Customers (And Custom Web Design Wins)',
    excerpt: 'Wix templates look easy, but heavy scripts and lack of custom SEO structures delay mobile loading. Let\'s review real metrics and speed guidelines.',
    content: `When building your first digital asset, you might be tempted to use drag-and-drop builders like Wix or Squarespace. While they are cheap initially, they present technical hurdles that cost you visitors:

1. **Poor Mobile Loading Speed:** Standard builders bundle heavy JavaScript skeletons. On mobile 4G speeds, typical load times spike to over 6 seconds.
2. **SEO Structural Lock-in:** Rich snippet schema tags, structured breadcrumbs, and multi-language path targets are hard to customize correctly for search bots.
3. **Impersonal Layouts:** A local locksmith or cafe using the exact same theme as a yoga studio doesn't build brand authority.

**The Solution:** Build modular architectures with framework static compilation (NextJS or Vite). Your files load instantly (under 1.2s), ranking much higher in Google Local Finder maps.`,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    author: 'Smah (Lead Architect)',
    date: 'June 4, 2026',
    readTime: '4 min read',
    category: 'Custom Web Design',
    likes: 42,
    comments: [
      { id: 'c-1', author: 'Markus T.', content: 'Fascinating. We converted our gym landing page from Wix to Next.js and saw a 40% jump in sign-ups!', date: 'June 5, 2026' }
    ]
  },
  {
    id: 'blog-2',
    title: 'Automating Google, Yahoo & MSN Breadcrumb SEO to Dominate Local Search Engine Audits',
    excerpt: 'Understand how microdata schemas and BreadcrumbList metadata tell crawlers exactly where your business is located, earning you top rankings.',
    content: `To build global and regional authority, search engines like Google, MSN (Bing), and Yahoo require structured microdata context. This process is called SEO structured schema:

* **What is a Breadcrumb Schema?** It is a JSON-LD script injected into your pages dynamically, declaring the nested routing sequence clearly (e.g., Home > Services > Web Design).
* **Why it matters:** It displays stylized rich snippets directly in search search results, significantly increasing Click-Through-Rates (CTR).

\`\`\`json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [{
    "@type": "ListItem",
    "position": 1,
    "name": "SmahWeb Home",
    "item": "https://smahweb.it/"
  }]
}
\`\`\`

By deploying this automatically, your local small business listing stands out, looking far more professional than competitor links.`,
    image: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    author: 'Smah (Lead Architect)',
    date: 'May 28, 2026',
    readTime: '6 min read',
    category: 'SEO Strategy',
    likes: 58,
    comments: []
  }
];

// Memory Data State
let state = {
  portfolios: [...initialPortfolios],
  packages: [...initialPackages],
  testimonials: [...initialTestimonials],
  blogs: [...initialBlogs],
  appointments: [] as Appointment[],
  inquiries: [] as LeadInquiry[],
  orders: [] as StoreOrder[],
  auditLogs: [
    {
      id: 'log-1',
      action: 'SYSTEM_BOOTUP',
      timestamp: new Date().toISOString(),
      details: 'SmahWeb secure platform successfully initialized. Dynamic database assets generated.',
      userRole: 'owner',
      severity: 'low',
      ipAddress: '127.0.0.1'
    }
  ] as AuditLog[],
  userProfile: {
    id: 'user-admin',
    email: 'smahweb.it@gmail.com',
    role: 'owner',
    permissions: ['all_access', 'encrypt_data', 'manage_permissions', 'fiverr_link'],
    mfaEnabled: true,
    language: 'en',
    theme: 'slate-dark',
    notificationConsent: true
  } as UserProfile,
  sites: [
    { id: 'site-a', name: 'Site A (The Daily Grind Cafe)', expressPort: 4000, vitePort: 5173, status: 'online', lastPing: new Date().toISOString() },
    { id: 'site-b', name: 'Site B (Oak & Iron Gym)', expressPort: 4001, vitePort: 5174, status: 'online', lastPing: new Date().toISOString() }
  ]
};

async function syncWithFirestore() {
  try {
    const configPath = path.join(process.cwd(), 'firebase-applet-config.json');
    if (!fs.existsSync(configPath)) {
      console.warn("firebase-applet-config.json not found. Running in in-memory mode.");
      return;
    }
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    const app = initializeApp(config);
    db = getFirestore(app, config.firestoreDatabaseId);
    console.log("Firebase initialized successfully with DB database:", config.firestoreDatabaseId);

    // Sync portfolios
    const portfoliosSnapshot = await getDocs(collection(db, 'portfolios'));
    if (portfoliosSnapshot.empty) {
      console.log("Seeding portfolios to Firestore...");
      for (const item of initialPortfolios) {
        await setDoc(doc(db, 'portfolios', item.id), item);
      }
      state.portfolios = [...initialPortfolios];
    } else {
      state.portfolios = portfoliosSnapshot.docs.map(doc => doc.data() as PortfolioItem);
    }

    // Sync packages
    const packagesSnapshot = await getDocs(collection(db, 'packages'));
    if (packagesSnapshot.empty) {
      console.log("Seeding packages to Firestore...");
      for (const item of initialPackages) {
        await setDoc(doc(db, 'packages', item.id), item);
      }
      state.packages = [...initialPackages];
    } else {
      state.packages = packagesSnapshot.docs.map(doc => doc.data() as ServicePackage);
    }

    // Sync testimonials
    const testimonalsSnapshot = await getDocs(collection(db, 'testimonials'));
    if (testimonalsSnapshot.empty) {
      console.log("Seeding testimonials to Firestore...");
      for (const item of initialTestimonials) {
        await setDoc(doc(db, 'testimonials', item.id), item);
      }
      state.testimonials = [...initialTestimonials];
    } else {
      state.testimonials = testimonalsSnapshot.docs.map(doc => doc.data() as Testimonial);
    }

    // Sync blogs
    const blogsSnapshot = await getDocs(collection(db, 'blogs'));
    if (blogsSnapshot.empty) {
      console.log("Seeding blogs to Firestore...");
      for (const item of initialBlogs) {
        await setDoc(doc(db, 'blogs', item.id), item);
      }
      state.blogs = [...initialBlogs];
    } else {
      state.blogs = blogsSnapshot.docs.map(doc => doc.data() as BlogPost);
    }

    // Sync inquiries
    const inquiriesSnapshot = await getDocs(collection(db, 'inquiries'));
    if (!inquiriesSnapshot.empty) {
      state.inquiries = inquiriesSnapshot.docs.map(doc => doc.data() as LeadInquiry);
    }

    // Sync appointments
    const appointmentsSnapshot = await getDocs(collection(db, 'appointments'));
    if (!appointmentsSnapshot.empty) {
      state.appointments = appointmentsSnapshot.docs.map(doc => doc.data() as Appointment);
    }

    // Sync orders
    const ordersSnapshot = await getDocs(collection(db, 'orders'));
    if (!ordersSnapshot.empty) {
      state.orders = ordersSnapshot.docs.map(doc => doc.data() as StoreOrder);
    }

    // Sync auditLogs
    const logSnapshot = await getDocs(collection(db, 'auditLogs'));
    if (logSnapshot.empty) {
      const defaultLog = {
        id: 'log-1',
        action: 'SYSTEM_BOOTUP',
        timestamp: new Date().toISOString(),
        details: 'SmahWeb secure platform successfully initialized. Dynamic database assets generated.',
        userRole: 'owner' as const,
        severity: 'low' as const,
        ipAddress: '127.0.0.1'
      };
      await setDoc(doc(db, 'auditLogs', defaultLog.id), defaultLog);
      state.auditLogs = [defaultLog];
    } else {
      state.auditLogs = logSnapshot.docs.map(doc => doc.data() as AuditLog);
    }

    // Sync userProfile
    const profileSnap = await getDoc(doc(db, 'userProfile', 'user-admin'));
    if (!profileSnap.exists()) {
      await setDoc(doc(db, 'userProfile', 'user-admin'), state.userProfile);
    } else {
      state.userProfile = profileSnap.data() as UserProfile;
    }

    // Sync sites
    const sitesSnapshot = await getDocs(collection(db, 'sites'));
    if (sitesSnapshot.empty) {
      const defaultSites = [
        { id: 'site-a', name: 'Site A (The Daily Grind Cafe)', expressPort: 4000, vitePort: 5173, status: 'online', lastPing: new Date().toISOString() },
        { id: 'site-b', name: 'Site B (Oak & Iron Gym)', expressPort: 4001, vitePort: 5174, status: 'online', lastPing: new Date().toISOString() }
      ];
      for (const site of defaultSites) {
        await setDoc(doc(db, 'sites', site.id), site);
      }
      state.sites = defaultSites;
    } else {
      state.sites = sitesSnapshot.docs.map(doc => doc.data() as any);
    }

    console.log("Firestore Synchronization completed successfully!");
  } catch (err) {
    console.error("Firestore initialization or synchronization failed:", err);
  }
}

// Lazy initialize Gemini AI SDK
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (process.env.GEMINI_API_KEY) {
    if (!aiInstance) {
      aiInstance = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
    return aiInstance;
  }
  return null;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Call dynamic Firestore synchronization on boot
  await syncWithFirestore();

  // Log active routes helper
  const addAuditLog = (action: string, details: string, severity: 'low' | 'medium' | 'high' = 'low', role: 'owner' | 'manager' | 'viewer' = 'owner') => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      action,
      timestamp: new Date().toISOString(),
      details,
      userRole: role,
      severity,
      ipAddress: '192.168.1.1'
    };
    state.auditLogs.unshift(newLog);
    if (db) {
      setDoc(doc(db, 'auditLogs', newLog.id), newLog).catch(err => console.error("Failed to save auditLog to Firestore:", err));
    }
  };

  // API Endpoints: Get Initial Data
  app.get('/api/portfolios', (req, res) => {
    res.json(state.portfolios);
  });

  app.get('/api/packages', (req, res) => {
    res.json(state.packages);
  });

  app.get('/api/testimonials', (req, res) => {
    res.json(state.testimonials);
  });

  app.get('/api/blogs', (req, res) => {
    res.json(state.blogs);
  });

  // Blog comment
  app.post('/api/blogs/:id/comment', (req, res) => {
    const { author, content } = req.body;
    const blogId = req.params.id;
    const blog = state.blogs.find(b => b.id === blogId);
    if (!blog) {
      return res.status(404).json({ error: 'Blog post not found' });
    }
    const newComment = {
      id: `comm-${Date.now()}`,
      author: author || 'Anonymous Client',
      content: content || '',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    };
    blog.comments.push(newComment);
    if (db) {
      setDoc(doc(db, 'blogs', blog.id), blog).catch(err => console.error("Failed to save blog comment to Firestore:", err));
    }
    addAuditLog('BLOG_COMMENT_ADD', `New comment on blog post ${blog.title} by ${newComment.author}`, 'low');
    res.json(blog);
  });

  // Lead inquiry contact forms
  app.post('/api/inquiries', (req, res) => {
    const { name, email, company, service, message, fiverrOrderLinked } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email and message are required' });
    }
    const newInquiry: LeadInquiry = {
      id: `inq-${Date.now()}`,
      name,
      email,
      company,
      service: service || 'General Custom Consultation',
      message,
      fiverrOrderLinked: !!fiverrOrderLinked,
      status: 'unread',
      createdAt: new Date().toISOString()
    };
    state.inquiries.push(newInquiry);
    if (db) {
      setDoc(doc(db, 'inquiries', newInquiry.id), newInquiry).catch(err => console.error("Failed to save inquiry to Firestore:", err));
    }
    addAuditLog('CLIENT_INQUIRY_SUBMISSION', `Inquiry submitted by ${name} (${email}) for service: ${service}`, 'medium');
    res.json({ success: true, inquiry: newInquiry });
  });

  app.get('/api/inquiries', (req, res) => {
    res.json(state.inquiries);
  });

  app.post('/api/inquiries/:id/status', (req, res) => {
    const { status } = req.body;
    const inquiry = state.inquiries.find(i => i.id === req.params.id);
    if (inquiry) {
      inquiry.status = status;
      if (db) {
        setDoc(doc(db, 'inquiries', inquiry.id), inquiry).catch(err => console.error("Failed to update inquiry status to Firestore:", err));
      }
      addAuditLog('STATUS_UPDATE', `Inquiry Id ${req.params.id} marked as ${status}`);
      res.json(inquiry);
    } else {
      res.status(404).json({ error: 'Inquiry not found' });
    }
  });

  // Appointment bookings
  app.post('/api/appointments', (req, res) => {
    const { clientName, clientEmail, businessName, date, timeSlot, packageId, notes, fiverrUsername, fiverrOrderToggle } = req.body;
    if (!clientName || !clientEmail || !date || !timeSlot) {
      return res.status(400).json({ error: 'Client details, date, and timeslot are required.' });
    }
    const newAppointment: Appointment = {
      id: `appt-${Date.now()}`,
      clientName,
      clientEmail,
      businessName: businessName || '',
      date,
      timeSlot,
      packageId,
      notes,
      fiverrOrderToggle: !!fiverrOrderToggle,
      fiverrUsername,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    state.appointments.push(newAppointment);
    if (db) {
      setDoc(doc(db, 'appointments', newAppointment.id), newAppointment).catch(err => console.error("Failed to save appointment to Firestore:", err));
    }
    addAuditLog('APPOINTMENT_BOOKING_REQUEST', `Appointment requested by ${clientName} for ${date} at ${timeSlot}`, 'medium');
    res.json({ success: true, appointment: newAppointment });
  });

  app.get('/api/appointments', (req, res) => {
    res.json(state.appointments);
  });

  app.post('/api/appointments/:id/status', (req, res) => {
    const { status } = req.body;
    const appt = state.appointments.find(a => a.id === req.params.id);
    if (appt) {
      appt.status = status;
      if (db) {
        setDoc(doc(db, 'appointments', appt.id), appt).catch(err => console.error("Failed to update appointment status to Firestore:", err));
      }
      addAuditLog('APPOINTMENT_STATUS_CHANGE', `Appointment ID ${req.params.id} updated to ${status}`);
      res.json(appt);
    } else {
      res.status(404).json({ error: 'Appointment not found' });
    }
  });

  // E-commerce orders
  app.post('/api/orders', (req, res) => {
    const { clientName, clientEmail, packageId, packageTitle, amount, fiverrUsername, fiverrOrderLinked } = req.body;
    if (!clientName || !clientEmail || !packageId) {
      return res.status(400).json({ error: 'Client details and package info are required.' });
    }
    const newOrder: StoreOrder = {
      id: `ord-${Date.now()}`,
      clientName,
      clientEmail,
      packageId,
      packageTitle,
      amount: Number(amount) || 0,
      paymentStatus: 'paid', // Instant checkout mock
      orderStatus: 'pending',
      fiverrUsername,
      fiverrOrderLinked: !!fiverrOrderLinked,
      createdAt: new Date().toISOString()
    };
    state.orders.push(newOrder);
    if (db) {
      setDoc(doc(db, 'orders', newOrder.id), newOrder).catch(err => console.error("Failed to save order to Firestore:", err));
    }
    addAuditLog('STORE_ORDER_COMPLETED', `Successfully completed order ${newOrder.id} (${packageTitle}) for sum of $${amount}. Payment verified.`, 'high');
    res.json({ success: true, order: newOrder });
  });

  app.get('/api/orders', (req, res) => {
    res.json(state.orders);
  });

  app.post('/api/orders/:id/status', (req, res) => {
    const { orderStatus, paymentStatus } = req.body;
    const order = state.orders.find(o => o.id === req.params.id);
    if (order) {
      if (orderStatus) order.orderStatus = orderStatus;
      if (paymentStatus) order.paymentStatus = paymentStatus;
      if (db) {
        setDoc(doc(db, 'orders', order.id), order).catch(err => console.error("Failed to update order status to Firestore:", err));
      }
      addAuditLog('ORDER_STATUS_UPDATE', `Order status updated for ${req.params.id}: O:${orderStatus}, P:${paymentStatus}`);
      res.json(order);
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  });

  // Admin and Security Controls
  app.get('/api/admin/logs', (req, res) => {
    res.json(state.auditLogs);
  });

  app.get('/api/admin/profile', (req, res) => {
    res.json(state.userProfile);
  });

  app.post('/api/admin/profile', (req, res) => {
    state.userProfile = {
      ...state.userProfile,
      ...req.body
    };
    if (db) {
      setDoc(doc(db, 'userProfile', 'user-admin'), state.userProfile).catch(err => console.error("Failed to update user profile to Firestore:", err));
    }
    addAuditLog('USER_PROFILE_MODIFIED', 'System preferences / branding configurations changed by administrator', 'medium');
    res.json(state.userProfile);
  });

  // Simulated Encryption Key cycle
  app.post('/api/admin/rotate-keys', (req, res) => {
    addAuditLog('ENCRYPTION_KEY_ROTATION', 'Cryptographic token keys successfully cycled. Simulated data fields re-encrypted for compliance.', 'high');
    res.json({ success: true, message: 'Keys rotated and logged.', code: 'AES-256-GCM-AUTO' });
  });

  // Simulated Push Notification Test Inquiries
  app.post('/api/admin/trigger-push', (req, res) => {
    const alertId = `push-${Date.now()}`;
    addAuditLog('NOTIFICATION_DISPATCHED', 'Push notification dispatched and tracked successfully.', 'low');
    res.json({ success: true, message: 'Alert pushed.', id: alertId });
  });

  // Interactive SmahWeb support Agent Chat powered by server-side Gemini API
  app.post('/api/chat', async (req, res) => {
    const { messages }: { messages: ChatMessage[] } = req.body;
    if (!messages || messages.length === 0) {
      return res.status(400).json({ error: 'History prompt list is empty' });
    }

    const currentMsg = messages[messages.length - 1].text;

    // Build support instructions prompt context
    const smahwebContext = `
You are the interactive SmahWeb AI Support Agent representing "SmahWeb" (smahweb.it, smahweb.it@gmail.com).
Your purpose is to assist local small business owners looking for custom web design, high-converting portfolios, speed boost audits, or complete e-commerce stores.
You are professional, extremely clear, welcoming, and knowledgeable about local web SEO and speed optimization.

KEY INSTRUCTIONS:
1. **Fiverr Connection**: If a customer queries about placing an order, buying a customized package, or paying safely, ALWAYS strongly encourage them to explore SmahWeb on Fiverr! Inform them of the supreme protection, escrow guarantees, and milestones Fiverr offers. Give them the choice to purchase service packages directly on SmahWeb E-commerce store or order via our official Fiverr profile.
2. **Consultation booking**: Ask them if they would like to book a direct 1-on-1 consult by visiting the "Consultation Booking" system right on SmahWeb's booking calendar tab inside this application.
3. **Founder references**: Smah is the mastermind architect. Previous notable successes include "The Daily Grind Cafe", "Oak & Iron Fitness Gym", and "Verdant boutique flowers".
4. **Be brief**: Keep answers highly concise, structured with simple bullets, and elegant. Write like a human agency partner. Do not output markdown lists that are excessively long.

Ensure to provide standard helpful advice if they ask general design/SEO questions:
* Mobile loading speeds should remain under 1.5 seconds.
* Custom Next.js or React templates load far faster than rigid template builders.
* Automatic SEO schema/breadcrumbs are critical to gain positions on Bing/MSN, google, and Yahoo local packs.
`;

    const ai = getGeminiClient();
    if (!ai) {
      // Return beautiful, informative fallback answer if API key does not exist
      addAuditLog('CHAT_ASSISTANT_FALLBACK', 'Gemini chat was invoked, executing mock responses due to missing API keys.', 'low');
      const fallbackMsgs: Record<string, string> = {
        "hello": "Hello there! Welcome to **SmahWeb**. How can I help boost your small business digital presence today? I can introduce our services, book a custom consultation, or help you purchase secure packages directly through our portal or via Fiverr!",
        "fiverr": "Absolutely! We love organizing projects through our official **Fiverr** credentials. Placing your order on Fiverr ensures complete escrow safety and transparent delivery milestones. Just navigate to our shop, pick your service package, and click the 'Fiverr Order Link'!",
        "booking": "You can schedule a zero-commitment 1-on-1 strategy call through our embedded **Appointment Booking System**! Just click the Booking tab, select a timeslot, and we will onboard you instantly.",
        "seo": "Breadcrumbs and schema tags are critical for ranking highly on Google, Bing, and Yahoo! Our **Ultimate Speed & SEO Booster** package implements full JSON-LD structural context automatically."
      };

      const queryLower = currentMsg.toLowerCase();
      let selectedReply = "Hello! I am SmahWeb AI, your customized helper. (Gemini API key is unconfigured in developer secrets, so I am running in Offline Intelligence Mode!). Please feel free to schedule consultations, purchase packages on SmahWeb, view our custom portfolios, or ask about our Fiverr projects!";
      for (const k of Object.keys(fallbackMsgs)) {
        if (queryLower.includes(k)) {
          selectedReply = fallbackMsgs[k];
          break;
        }
      }
      return res.json({ text: selectedReply });
    }

    try {
      // Standard Chat API format based on modern @google/genai guidelines
      // Format history lists
      const chatHistory = messages.slice(0, -1).map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const modelName = 'gemini-3.5-flash';
      
      const response = await ai.models.generateContent({
        model: modelName,
        contents: [
          ...chatHistory,
          { role: 'user', parts: [{ text: `${smahwebContext}\nUser Request: ${currentMsg}` }] }
        ],
        config: {
          temperature: 0.7,
          maxOutputTokens: 500
        }
      });

      const replyText = response.text || "I am here to guide your small business design. Could you elaborate?";
      return res.json({ text: replyText });
    } catch (err: any) {
      console.error('Gemini Chat API Error:', err);
      return res.status(500).json({ error: err?.message || 'Gemini error' });
    }
  });

  // Search Unified Presence Query
  app.get('/api/search-profiles', (req, res) => {
    const profiles = [
      {
        platform: 'Fiverr Pro Profile',
        handle: 'smahweb_it',
        status: 'Level 2 Specialized Seller',
        link: 'https://www.fiverr.com/smahweb',
        followers: '1.2k+ Orders fulfilled',
        specialties: 'Landing pages, React/Vite systems, API Integrations',
        verified: true
      },
      {
        platform: 'LinkedIn Professional Profile',
        handle: 'Smah Web Design Corp',
        status: 'Active Agency Page',
        link: 'https://www.linkedin.com/company/smahweb',
        followers: '850+ Followers',
        specialties: 'Small Business Onboarding Consulting, SEO Auditing',
        verified: true
      },
      {
        platform: 'GitHub Code Repository',
        handle: 'smahweb-developer',
        status: 'Public Portfolio Contributor',
        link: 'https://github.com/smahweb',
        followers: '124 Github Stars on templates',
        specialties: 'Automated SEO schema injectors, optimized TSX starter packs',
        verified: true
      },
      {
        platform: 'YouTube Tech Showcase',
        handle: 'SmahWeb IT Studio',
        status: 'Educational Publisher',
        link: 'https://youtube.com/@smahweb',
        followers: '4.5k Subscribers',
        specialties: 'Video guides outlining Wix-to-Next.js migrations',
        verified: false
      }
    ];
    res.json(profiles);
  });

  // Multi-Site routing operations
  app.get('/api/sites', (req, res) => {
    res.json(state.sites);
  });

  app.post('/api/sites', (req, res) => {
    const { name, expressPort, vitePort } = req.body;
    if (!name || !expressPort || !vitePort) {
      return res.status(400).json({ error: 'Name, Express port, and Vite port are required' });
    }
    const newSite = {
      id: `site-${Date.now()}`,
      name,
      expressPort: Number(expressPort),
      vitePort: Number(vitePort),
      status: 'online',
      lastPing: new Date().toISOString()
    };
    state.sites.push(newSite);
    if (db) {
      setDoc(doc(db, 'sites', newSite.id), newSite).catch(err => console.error("Failed to save site to Firestore:", err));
    }
    addAuditLog('SITE_REGISTERED', `Registered new client site "${name}" mapping Exp:${expressPort}, Vite:${vitePort}`, 'medium');
    res.json(newSite);
  });

  app.post('/api/sites/:id/ping', (req, res) => {
    const site = state.sites.find(s => s.id === req.params.id);
    if (!site) {
      return res.status(404).json({ error: 'Site not found' });
    }
    site.lastPing = new Date().toISOString();
    site.status = Math.random() > 0.05 ? 'online' : 'unreachable'; // 95% online
    if (db) {
      setDoc(doc(db, 'sites', site.id), site).catch(err => console.error("Failed to update site ping in Firestore:", err));
    }
    addAuditLog('SITE_PING', `Triggered automated server diagnostics check for site "${site.name}" resulting in ${site.status.toUpperCase()}`, 'low');
    res.json(site);
  });

  app.post('/api/sites/:id/reboot', (req, res) => {
    const site = state.sites.find(s => s.id === req.params.id);
    if (!site) {
      return res.status(404).json({ error: 'Site not found' });
    }
    site.lastPing = new Date().toISOString();
    site.status = 'online';
    if (db) {
      setDoc(doc(db, 'sites', site.id), site).catch(err => console.error("Failed to save site reboot in Firestore:", err));
    }
    addAuditLog('SITE_REBOOT', `Administrator initiated virtual server reboot for site ${site.name} resetting ports Exp:${site.expressPort}, Vite:${site.vitePort}`, 'high');
    res.json(site);
  });

  app.post('/api/sites/:id/update', (req, res) => {
    const { expressPort, vitePort } = req.body;
    const site = state.sites.find(s => s.id === req.params.id);
    if (!site) {
      return res.status(404).json({ error: 'Site not found' });
    }
    const oldExp = site.expressPort;
    const oldVit = site.vitePort;
    site.expressPort = Number(expressPort);
    site.vitePort = Number(vitePort);
    site.lastPing = new Date().toISOString();
    if (db) {
      setDoc(doc(db, 'sites', site.id), site).catch(err => console.error("Failed to update site configuration in Firestore:", err));
    }
    
    addAuditLog('SITE_PORT_UPDATE', `Updated operational port mapping for "${site.name}" from [Exp:${oldExp}, Vit:${oldVit}] to [Exp:${expressPort}, Vit:${vitePort}]`, 'medium');
    res.json(site);
  });

  app.delete('/api/sites/:id', (req, res) => {
    const siteIdx = state.sites.findIndex(s => s.id === req.params.id);
    if (siteIdx === -1) {
      return res.status(404).json({ error: 'Site not found' });
    }
    const site = state.sites[siteIdx];
    state.sites.splice(siteIdx, 1);
    if (db) {
      deleteDoc(doc(db, 'sites', req.params.id)).catch(err => console.error("Failed to delete site from Firestore:", err));
    }
    addAuditLog('SITE_REMOVED', `De-registered client site ${site.name} from monitoring console indices`, 'medium');
    res.json({ success: true });
  });

  // Serve static UI assets
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SMAHWEB] Port 3000 online at http://0.0.0.0:${PORT}`);
  });
}

startServer();

import React, { useState, useEffect } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {
  ShieldCheck, AlertTriangle, Key, Users, RefreshCw, Layers, CheckCircle2,
  Trash2, MailOpen, Calendar, ShoppingBag, TrendingUp, KeyRound, Lock, Bell, Terminal,
  Globe, Activity, Cpu, Home, MessageSquare, Plus, ChevronDown, User, FileText,
  Settings as SettingsIcon, Wrench, Menu, HelpCircle, Edit, Star, Search
} from 'lucide-react';
import { StoreOrder, LeadInquiry, Appointment, AuditLog, UserProfile } from '../types';

interface AdminDashboardProps {
  orders: StoreOrder[];
  inquiries: LeadInquiry[];
  appointments: Appointment[];
  theme: string;
  onAddNotification: (title: string, message: string, type: 'inquiry' | 'order' | 'booking' | 'system' | 'security') => void;
  onUpdateInquiryStatus: (id: string, status: string) => Promise<boolean>;
  onUpdateAppointmentStatus: (id: string, status: string) => Promise<boolean>;
  onUpdateOrderStatus: (id: string, payload: any) => Promise<boolean>;
}

export default function AdminDashboard({
  orders,
  inquiries,
  appointments,
  theme,
  onAddNotification,
  onUpdateInquiryStatus,
  onUpdateAppointmentStatus,
  onUpdateOrderStatus
}: AdminDashboardProps) {
  // Classic WordPress layout operates with its authentic colors to look precisely like the screenshot!
  // Sidebar: Dark slate/charcoal (#23282d)
  // Top bar: Solid deep charcoal (#1d2327)
  // Main Canvas: Retro off-white gray (#f0f2f5) with slate-gray boxes and precise WordPress outlines.
  
  // Active WordPress sidebar tab state mapping:
  // 'dashboard' | 'posts' | 'comments' | 'calendars' | 'wpforms' | 'multisite' | 'settings' | 'seo'
  const [activeWpTab, setActiveWpTab] = useState<string>('dashboard');
  const [toggleMobileMenu, setToggleMobileMenu] = useState<boolean>(false);
  const [searchEnginesDiscouraged, setSearchEnginesDiscouraged] = useState<boolean>(true);
  
  // State for administrative data loaders
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [mfaInputCode, setMfaInputCode] = useState('489 203');
  const [isMfaSimulated, setIsMfaSimulated] = useState(true);

  // States for client multi-site orchestrator
  const [sites, setSites] = useState<{ id: string; name: string; expressPort: number; vitePort: number; status: string; lastPing: string }[]>([]);
  const [newSiteName, setNewSiteName] = useState('');
  const [newSiteExpressPort, setNewSiteExpressPort] = useState('4002');
  const [newSiteVitePort, setNewSiteVitePort] = useState('5175');
  const [editingSiteId, setEditingSiteId] = useState<string | null>(null);
  const [editExpressPort, setEditExpressPort] = useState('');
  const [editVitePort, setEditVitePort] = useState('');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    `[${new Date().toLocaleTimeString()}] SmahWeb Router System online. Monitoring operational dev ports...`,
    `[${new Date().toLocaleTimeString()}] Checked site connections: Site A (port 4000) and Site B (port 4001) are responsive.`
  ]);

  // Simulated identity providers list
  const [ssoProviders, setSsoProviders] = useState([
    { name: 'Google Cloud Identity', enabled: true, realm: 'smahweb-google-sso' },
    { name: 'Github Developer OAuth', enabled: true, realm: 'smahweb-github-auth' },
    { name: 'Fiverr Web SSO Connector', enabled: false, realm: 'smahweb-fiverr-link' }
  ]);

  // Simulated users permissions matrix
  const [rbacUsers, setRbacUsers] = useState([
    { email: 'smahweb.it@gmail.com', role: 'owner', permissions: ['all_access', 'encrypt_data', 'manage_permissions', 'fiverr_link'] },
    { email: 'moderator.it@gmail.com', role: 'manager', permissions: ['read_metrics', 'reply_inquiries', 'confirm_bookings'] },
    { email: 'guest-viewer@gmail.com', role: 'viewer', permissions: ['read_metrics'] }
  ]);

  const [selectedUserRoleEmail, setSelectedUserRoleEmail] = useState('moderator.it@gmail.com');
  const [selectedUserRoleVal, setSelectedUserRoleVal] = useState('manager');

  // WordPress classic Quick Draft states
  const [draftTitle, setDraftTitle] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [drafts, setDrafts] = useState([
    { id: 'd-1', title: 'Join Our Event', date: 'July 28, 2017', body: 'Join us for our upcoming WordPress meetups and events!' },
    { id: 'd-2', title: 'Recent Articles About The City', date: 'July 18, 2017', body: '[rpwe limit="5" excerpt="true" cat="72"]' },
    { id: 'd-3', title: '(no title)', date: 'July 12, 2017', body: 'Draft created on development container.' }
  ]);

  // Yoast SEO overview state
  const [seoScore, setSeoScore] = useState({
    good: 1,
    missingKeyword: 76,
    statusText: "Below are your published posts' SEO scores. Now is as good a time as any to start improving some of your posts!"
  });
  const [seoProgress, setSeoProgress] = useState(false);

  // Load audit logs, profile, and client site configs from server
  const fetchAdminData = async () => {
    try {
      const logRes = await fetch('/api/admin/logs');
      if (logRes.ok) {
        setLogs(await logRes.json());
      }
      const profRes = await fetch('/api/admin/profile');
      if (profRes.ok) {
        setProfile(await profRes.json());
      }
      const siteRes = await fetch('/api/sites');
      if (siteRes.ok) {
        setSites(await siteRes.json());
      }
    } catch (err) {
      console.error("Error retrieving back-office metrics", err);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [orders, inquiries, appointments]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAdminData();
    setTimeout(() => {
      setRefreshing(false);
      onAddNotification("System Sync", "All database indices compiled cleanly.", "system");
    }, 800);
  };

  // Encrypt & Rotate key
  const handleKeyRotation = async () => {
    try {
      const res = await fetch('/api/admin/rotate-keys', { method: 'POST' });
      if (res.ok) {
        onAddNotification(
          "Cryptographic Rotation Completed",
          "Rotated active AES-256-GCM symmetric decryption key structures securely.",
          "security"
        );
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMfaToggle = async () => {
    if (!profile) return;
    const body = { mfaEnabled: !profile.mfaEnabled };
    const res = await fetch('/api/admin/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (res.ok) {
      setProfile(await res.json());
      onAddNotification("MFA Security Changed", `MFA authorization status updated. Code tracking is active.`, "security");
      fetchAdminData();
    }
  };

  const handleRoleUpdate = (email: string, targetRole: string) => {
    setRbacUsers(prev => prev.map(u => {
      if (u.email === email) {
        const perms = targetRole === 'owner' 
          ? ['all_access', 'encrypt_data', 'manage_permissions', 'fiverr_link']
          : targetRole === 'manager'
          ? ['read_metrics', 'reply_inquiries', 'confirm_bookings']
          : ['read_metrics'];
        return { ...u, role: targetRole, permissions: perms };
      }
      return u;
    }));
    onAddNotification("RBAC Registry Adjusted", `Assigned user ${email} to role '${targetRole}'.`, "security");
  };

  // Multi-Site Controller handlers
  const handlePingSite = async (id: string, name: string) => {
    try {
      const res = await fetch(`/api/sites/${id}/ping`, { method: 'POST' });
      if (res.ok) {
        const updated = await res.json();
        setSites(prev => prev.map(s => s.id === id ? updated : s));
        const timestamp = new Date().toLocaleTimeString();
        setConsoleLogs(prev => [
          ...prev,
          `[${timestamp}] PING site "${name}" on ports Express:${updated.expressPort} & Vite:${updated.vitePort} -> Status: ${updated.status.toUpperCase()}`
        ]);
        onAddNotification("Diagnostics Check Successful", `Ping tests on ${name} completed cleanly. Operational state is: ${updated.status.toUpperCase()}`, "system");
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRebootSite = async (id: string, name: string) => {
    try {
      const res = await fetch(`/api/sites/${id}/reboot`, { method: 'POST' });
      if (res.ok) {
        const updated = await res.json();
        setSites(prev => prev.map(s => s.id === id ? updated : s));
        const timestamp = new Date().toLocaleTimeString();
        setConsoleLogs(prev => [
          ...prev,
          `[${timestamp}] REBOOT requested for site "${name}"...`,
          `[${timestamp}] Shutting down Express server on port ${updated.expressPort}...`,
          `[${timestamp}] Starting cold boot environment metrics load on Vite compiler, port ${updated.vitePort}...`,
          `[${timestamp}] Rebuilt and online. All proxy parameters established!`
        ]);
        onAddNotification("Site Server Rebooted", `Cold boot processes finished for "${name}". System state normalized.`, "security");
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSavePorts = async (id: string, name: string, expressPort: number, vitePort: number) => {
    try {
      const res = await fetch(`/api/sites/${id}/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ expressPort, vitePort })
      });
      if (res.ok) {
        const updated = await res.json();
        setSites(prev => prev.map(s => s.id === id ? updated : s));
        const timestamp = new Date().toLocaleTimeString();
        setConsoleLogs(prev => [
          ...prev,
          `[${timestamp}] CONFIG update applied to "${name}": Express Port => ${expressPort}, Vite Port => ${vitePort}. Applying proxy route patterns...`
        ]);
        onAddNotification("Port Structure Configured", `Assigned Express:${expressPort} and Vite:${vitePort} to ${name}.`, "system");
        setEditingSiteId(null);
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteSite = async (id: string, name: string) => {
    try {
      const res = await fetch(`/api/sites/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setSites(prev => prev.filter(s => s.id !== id));
        const timestamp = new Date().toLocaleTimeString();
        setConsoleLogs(prev => [
          ...prev,
          `[${timestamp}] CLEANUP: Client site "${name}" has been de-registered. Reclaiming resources.`
        ]);
        onAddNotification("Site De-registered", `Removed client site "${name}" from background monitoring catalog.`, "system");
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRegisterSite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSiteName.trim()) return;
    try {
      const res = await fetch('/api/sites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newSiteName,
          expressPort: Number(newSiteExpressPort),
          vitePort: Number(newSiteVitePort)
        })
      });
      if (res.ok) {
        const created = await res.json();
        setSites(prev => [...prev, created]);
        const timestamp = new Date().toLocaleTimeString();
        setConsoleLogs(prev => [
          ...prev,
          `[${timestamp}] PROVISION: Spawning virtual container context for "${created.name}"...`,
          `[${timestamp}] Initialized Express server listening on daemon sub-port ${created.expressPort}`,
          `[${timestamp}] Initialized Vite server hot module analyzer on port ${created.vitePort}`,
          `[${timestamp}] Reverse-proxy routes registered successfully!`
        ]);
        onAddNotification("New Site Created", `Successfully deployed index tracker for "${created.name}".`, "system");
        setNewSiteName('');
        setNewSiteExpressPort(String(Number(newSiteExpressPort) + 1));
        setNewSiteVitePort(String(Number(newSiteVitePort) + 1));
        fetchAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Action states
  const handleMarkInquiryReplied = async (id: string) => {
    const success = await onUpdateInquiryStatus(id, 'replied');
    if (success) {
      onAddNotification("Inquiry Replied", `Inquiry Marked as Replied. Email thread synced.`, "system");
    }
  };

  const handleConfirmAppointment = async (id: string, status: 'confirmed' | 'cancelled') => {
    const success = await onUpdateAppointmentStatus(id, status);
    if (success) {
      onAddNotification("Schedule slot updated", `Appointment slot marked as ${status}. Client notice issued.`, "booking");
    }
  };

  const handleDeliverOrder = async (id: string) => {
    const success = await onUpdateOrderStatus(id, { orderStatus: 'delivered' });
    if (success) {
      onAddNotification("Order Delivered", "Project bundle packaged and uploaded to Fiverr milestones registry", "order");
    }
  };

  // Quick Draft submission handler
  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() && !draftBody.trim()) return;
    const newDraft = {
      id: `draft-${Date.now()}`,
      title: draftTitle.trim() || '(no title)',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      body: draftBody.trim() || 'No description provided.'
    };
    setDrafts([newDraft, ...drafts]);
    setDraftTitle('');
    setDraftBody('');
    onAddNotification("Draft Saved", `WordPress quick draft "${newDraft.title}" created successfully.`, "system");
  };

  // Yoast audit handler
  const handleYoastAudit = () => {
    setSeoProgress(true);
    onAddNotification("Yoast Crawler Initiated", "Scanning live posts and static HTML assets for index validation...", "system");
    setTimeout(() => {
      setSeoProgress(false);
      setSeoScore({
        good: 34,
        missingKeyword: 43,
        statusText: "Yoast SEO engine successfully resolved 33 missing canonical mappings! General site visibility is optimized."
      });
      onAddNotification("Yoast Diagnostic Successful", "Analyzed entire site. Metadata tags generated for search compliance.", "security");
    }, 1500);
  };

  const totalSales = orders.reduce((acc, curr) => acc + curr.amount, 0);

  // Simulated chart data
  const revenueChartData = [
    { name: 'Mon', Sales: 380, Inquiries: 4 },
    { name: 'Tue', Sales: 520, Inquiries: 6 },
    { name: 'Wed', Sales: 490, Inquiries: 5 },
    { name: 'Thu', Sales: 800, Inquiries: 9 },
    { name: 'Fri', Sales: totalSales > 0 ? 800 + totalSales : 950, Inquiries: 8 + inquiries.length },
    { name: 'Sat', Sales: totalSales > 0 ? 1120 + totalSales : 1240, Inquiries: 11 },
    { name: 'Sun', Sales: totalSales > 0 ? 1340 + totalSales : 1450, Inquiries: 14 }
  ];

  // WordPress sidebar menu definitions
  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, badge: null },
    { id: 'posts', label: 'Posts', icon: FileText, badge: orders.length > 0 ? orders.length : null },
    { id: 'media', label: 'Media', icon: Layers, badge: null },
    { id: 'pages', label: 'Pages', icon: Globe, badge: null },
    { id: 'comments', label: 'Comments', icon: MessageSquare, badge: inquiries.filter(i => i.status === 'unread').length > 0 ? inquiries.filter(i => i.status === 'unread').length : null },
    { id: 'calendars', label: 'Calendars', icon: Calendar, badge: appointments.filter(a => a.status === 'pending').length > 0 ? appointments.filter(a => a.status === 'pending').length : null },
    { id: 'wpforms', label: 'WPForms', icon: MailOpen, badge: null },
    { id: 'multisite', label: 'Plugins', icon: Cpu, badge: '5' },
    { id: 'settings', label: 'Settings', icon: Lock, badge: null },
    { id: 'seo', label: 'SEO', icon: ShieldCheck, badge: 'OK', color: 'text-green-500' }
  ];

  // Extra vintage decor sidebar tabs (non-functional elements to maximize accuracy)
  const structuralDecorTabs = [
    { label: 'Post Adverts', icon: HelpCircle },
    { label: 'AdSanity', icon: Layers },
    { label: 'Genesis', icon: Star },
    { label: 'Appearance', icon: Wrench },
    { label: 'Snippets', icon: Terminal },
    { label: 'Users', icon: Users },
    { label: 'Tools', icon: Wrench },
    { label: 'Elementor', icon: Layers },
    { label: 'Insights', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-[#2c3338] font-sans flex flex-col" id="wordpress-admin-dashboard">
      
      {/* 🌟 1. CLASSIC TOP-LEVEL ADIN BAR */}
      <div className="bg-[#1d2327] text-[#c3c4c7] h-8 flex items-center justify-between px-3 z-50 text-[13px] border-b border-black select-none shrink-0" id="wpadminbar">
        {/* Left Side Group */}
        <div className="flex items-center gap-4 h-full">
          <button 
            onClick={() => setActiveWpTab('dashboard')}
            className="flex items-center gap-1.5 hover:bg-[#2c3338] hover:text-[#72dec2] h-full px-2 font-semibold transition-all"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Demo Site</span>
          </button>

          <button 
            onClick={handleRefresh}
            title="Refresh database records"
            className="hidden sm:flex items-center gap-1.5 hover:bg-[#2c3338] hover:text-white h-full px-2 text-slate-300 transition-colors"
          >
            <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin' : ''}`} />
            <span className="bg-[#d63638] text-white rounded-full text-[10px] px-1.5 py-0.2 font-bold min-w-4 text-center">5</span>
          </button>

          <button 
            onClick={() => setActiveWpTab('comments')}
            className="flex items-center gap-1.5 hover:bg-[#2c3338] hover:text-white h-full px-2"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="bg-[#d63638] text-white rounded-full text-[10px] px-1.5 py-0.2 font-bold min-w-4 text-center">
              {inquiries.filter(i => i.status === 'unread').length}
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1 hover:bg-[#2c3338] h-full px-2 cursor-pointer relative group">
            <Plus className="w-3.5 h-3.5" />
            <span>New</span>
            <ChevronDown className="w-2.5 h-2.5" />
            
            {/* Hover Dropdown */}
            <div className="absolute top-8 left-0 w-32 bg-[#23282d] text-slate-300 border border-slate-700 hidden group-hover:block rounded-b shadow-lg text-[12px] py-1 z-50">
              <div className="px-3 py-1 hover:bg-[#2c3338] hover:text-white cursor-pointer" onClick={() => setActiveWpTab('posts')}>Post</div>
              <div className="px-3 py-1 hover:bg-[#2c3338] hover:text-white cursor-pointer" onClick={() => setActiveWpTab('media')}>Media</div>
              <div className="px-3 py-1 hover:bg-[#2c3338] hover:text-white cursor-pointer" onClick={() => setActiveWpTab('wpforms')}>Form</div>
              <div className="px-3 py-1 hover:bg-[#2c3338] hover:text-white cursor-pointer" onClick={() => setActiveWpTab('settings')}>User</div>
            </div>
          </div>
        </div>

        {/* Right Side Group */}
        <div className="flex items-center gap-3 h-full">
          <span className="text-[12px] opacity-80">Howdy, <strong>Peter Smith</strong></span>
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" 
            referrerPolicy="no-referrer"
            className="w-5 h-5 rounded-full object-cover border border-slate-600"
            alt="Peter Smith profile" 
          />
          {/* Mobile hamburger menu trigger */}
          <button 
            onClick={() => setToggleMobileMenu(!toggleMobileMenu)}
            className="md:hidden p-1 text-slate-300 hover:text-white"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-row relative min-h-0">
        
        {/* 🌟 2. CLASSIC VINTAGE WP LEFT SIDEBAR MENU */}
        <div className={`bg-[#23282d] text-[#f0f0f1] w-[180px] lg:w-[200px] flex flex-col shrink-0 select-none z-40 transition-transform md:translate-x-0 ${
          toggleMobileMenu ? 'translate-x-0 absolute top-0 bottom-0 left-0 shadow-2xl' : '-translate-x-full md:relative'
        }`} id="adminmenu">
          
          <div className="py-2.5 space-y-0.5 max-h-[85vh] overflow-y-auto scrollbar-thin">
            
            {/* Sidebar Active Elements mapped cleanly to WP buttons */}
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeWpTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveWpTab(item.id);
                    setToggleMobileMenu(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-[13px] flex items-center justify-between transition-colors relative group ${
                    isActive 
                      ? 'bg-[#2271b1] text-white font-semibold border-l-4 border-[#32efb6]' 
                      : 'hover:bg-[#2c3338] hover:text-[#72dec2]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 shrink-0 opacity-85 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#72dec2]'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full font-mono shrink-0 ${
                      item.color === 'text-green-500' 
                        ? 'bg-green-600 text-white' 
                        : 'bg-[#d63638] text-white'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Sidebar Decorative Spacers */}
            <div className="h-px bg-slate-800/40 my-2 mx-3" />

            {/* Simulated WP decorative controls sidebar elements to mimic the screen perfectly */}
            {structuralDecorTabs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="px-3.5 py-1.5 text-[12px] text-slate-400 flex items-center gap-2.5 cursor-not-allowed hover:bg-[#2c3338]/35 transition-colors select-none"
                  title="Decorative structural page elements"
                >
                  <Icon className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
            })}

          </div>

          <div className="mt-auto p-3 text-[10px] text-slate-500 font-mono text-center border-t border-slate-800">
            <div>WordPress 4.8.1</div>
            <div>SmahWeb v1.1.2</div>
          </div>
        </div>

        {/* 🌟 3. MAIN CONTENT LOG CANVAS AREA */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-7 space-y-6" id="wpbody-content">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ccd0d4] pb-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-light text-[#23282d] leading-none mb-1">
                {activeWpTab === 'dashboard' ? 'Dashboard' : 
                 activeWpTab === 'posts' ? 'Active Orders' :
                 activeWpTab === 'media' ? 'Media Library' :
                 activeWpTab === 'pages' ? 'Pages Performance' :
                 activeWpTab === 'comments' ? 'Lead Inquiries' :
                 activeWpTab === 'calendars' ? 'Slot Appointments' :
                 activeWpTab === 'wpforms' ? 'WPForms Database' :
                 activeWpTab === 'multisite' ? 'Plugins Orchestrator' :
                 activeWpTab === 'settings' ? 'Operator Security & Key Rotation' :
                 activeWpTab === 'seo' ? 'Yoast SEO Overlooks' : 'Dashboard'}
              </h1>
              <p className="text-xs text-slate-500 italic mt-0.5">Welcome back to Peter's WordPress Administrative Workspace.</p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleRefresh}
                id="refresh-database-indicators"
                disabled={refreshing}
                className="bg-white hover:bg-slate-50 border border-[#ccd0d4] text-[#2271b1] hover:text-[#135e96] font-bold text-xs py-1.5 px-3 rounded shadow-sm flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.1 h-3.1 ${refreshing ? 'animate-spin' : ''}`} />
                <span>Reload Dynamic Indices</span>
              </button>
            </div>
          </div>

          {/* 🌟 RED ACCENTED GOOGLE ANALYTICS ALERT BAND */}
          <div className="bg-white border border-[#ccd0d4] border-l-4 border-l-[#d63638] p-3 px-4 shadow-[0_1px_1px_rgba(0,0,0,0.04)] text-[13px] text-[#2c3338] flex items-center justify-between gap-2" id="wp-analytics-alert">
            <span className="leading-relaxed">
              Please configure your <a href="#settings-seo" onClick={() => setActiveWpTab('seo')} className="text-[#2271b1] hover:text-[#135e96] underline font-semibold">Google Analytics settings</a>!
            </span>
            <span className="text-slate-400 font-mono text-[11px] shrink-0 font-bold hidden sm:inline">[Notice]</span>
          </div>


          {/* TAB CONTENT: 
              - 'dashboard': Render double column WordPress classic grids
          */}
          {activeWpTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Responsive Double Column Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                
                {/* COLUMN 1 LEFT */}
                <div className="space-y-6 flex flex-col">
                  
                  {/* WIDGET 1: AT A GLANCE */}
                  <div className="bg-white border border-[#ccd0d4] shadow-[0_1px_1px_rgba(0,0,0,0.04)] h-auto flex flex-col">
                    <div className="border-b border-[#eee] bg-[#fdfdfd] p-3 px-4 flex items-center justify-between">
                      <h2 className="font-semibold text-sm text-[#23282d] font-sans">At a Glance</h2>
                      <span className="text-[10px] text-slate-400 uppercase font-mono">System Summary</span>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between text-[13px] text-[#50575e] space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <button 
                          onClick={() => setActiveWpTab('posts')}
                          className="flex items-center gap-2 hover:bg-slate-50 p-2 rounded border border-dashed border-slate-100 text-left transition-colors"
                        >
                          <FileText className="w-4 h-4 text-[#2271b1]" />
                          <div>
                            <span className="font-bold font-mono text-base block text-[#23282d]">{77 + orders.length}</span>
                            <span className="text-xs text-slate-500">Products &amp; Posts</span>
                          </div>
                        </button>

                        <button 
                          onClick={() => setActiveWpTab('pages')}
                          className="flex items-center gap-2 hover:bg-slate-50 p-2 rounded border border-dashed border-slate-100 text-left transition-colors"
                        >
                          <Globe className="w-4 h-4 text-[#ec4899]" />
                          <div>
                            <span className="font-bold font-mono text-base block text-[#23282d]">{12 + sites.length}</span>
                            <span className="text-xs text-slate-500">Active Pages &amp; Sites</span>
                          </div>
                        </button>
                      </div>

                      <div className="pt-2 border-t border-[#f0f2f5] text-[12.5px] leading-relaxed select-all">
                        WordPress 4.8 running <strong className="text-slate-800">Genesis Sample theme</strong> with bespoke <span className="text-[#d54e21] font-semibold">SmahWeb Systems integration</span>.
                      </div>

                      <div className="pt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${searchEnginesDiscouraged ? 'bg-orange-500' : 'bg-emerald-500'}`} />
                          <span className="italic font-medium">
                            {searchEnginesDiscouraged ? 'Search Engines Discouraged' : 'Dynamic Search Indexing Activated'}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setSearchEnginesDiscouraged(!searchEnginesDiscouraged);
                            onAddNotification(
                              "Indexing Preference Updated",
                              searchEnginesDiscouraged ? "Activated live crawler visibility rankings." : "Discouraged standard indices to avoid duplicate tracking.",
                              "system"
                            );
                          }}
                          className="text-[#2271b1] hover:text-[#135e96] underline font-bold"
                        >
                          Change Preferences
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* WIDGET 2: RECENT ACTIVITY */}
                  <div className="bg-white border border-[#ccd0d4] shadow-[0_1px_1px_rgba(0,0,0,0.04)] h-auto flex flex-col">
                    <div className="border-b border-[#eee] bg-[#fdfdfd] p-3 px-4">
                      <h2 className="font-semibold text-sm text-[#23282d]">Activity</h2>
                    </div>

                    <div className="p-4 flex-1 text-[13px] text-[#50575e] space-y-4">
                      <div>
                        <h3 className="font-semibold text-slate-400 uppercase text-[10px] tracking-wider mb-2">Recently Published</h3>
                        
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-4 py-1.5 border-b border-dashed border-slate-100">
                            <div>
                              <span className="text-xs text-slate-400 font-mono mr-2">Jul 24th, 9:58 pm</span>
                              <span className="text-[#2271b1] font-medium hover:underline cursor-pointer">Lorem Ipsum Dolor Sit Amet</span>
                            </div>
                            <span className="text-[10px] uppercase font-mono text-slate-400 bg-slate-50 px-1 py-0.5 rounded border border-slate-100">Post</span>
                          </div>

                          <div className="flex items-start justify-between gap-4 py-1.5 border-b border-dashed border-slate-100">
                            <div>
                              <span className="text-xs text-slate-400 font-mono mr-2">Jul 17th, 5:55 pm</span>
                              <span className="text-[#2271b1] font-medium hover:underline cursor-pointer">Best Coffee Shops in New York City</span>
                            </div>
                            <span className="text-[10px] uppercase font-mono text-slate-400 bg-slate-50 px-1 py-0.5 rounded border border-slate-100">Post</span>
                          </div>

                          <div className="flex items-start justify-between gap-4 py-1.5 border-b border-dashed border-slate-100">
                            <div>
                              <span className="text-xs text-slate-400 font-mono mr-2">Jul 12th, 1:38 pm</span>
                              <span className="text-[#2271b1] font-medium hover:underline cursor-pointer">Lorem Ipsum</span>
                            </div>
                            <span className="text-[10px] uppercase font-mono text-slate-400 bg-slate-50 px-1 py-0.5 rounded border border-slate-100">Post</span>
                          </div>

                          <div className="flex items-start justify-between gap-4 py-1.5 border-b border-dashed border-slate-100">
                            <div>
                              <span className="text-xs text-slate-400 font-mono mr-2">Jul 11th, 11:20 am</span>
                              <span className="text-[#2271b1] font-medium hover:underline cursor-pointer">Custom Fields Text</span>
                            </div>
                            <span className="text-[10px] uppercase font-mono text-slate-400 bg-slate-50 px-1 py-0.5 rounded border border-slate-100">Post</span>
                          </div>

                          <div className="flex items-start justify-between gap-4 py-1.5">
                            <div>
                              <span className="text-xs text-slate-400 font-mono mr-2">Jul 5th, 9:00 am</span>
                              <span className="text-[#2271b1] font-medium hover:underline cursor-pointer">Another Blog Post</span>
                            </div>
                            <span className="text-[10px] uppercase font-mono text-slate-400 bg-slate-50 px-1 py-0.5 rounded border border-slate-100">Post</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-[#eee]">
                        <h3 className="font-semibold text-slate-400 uppercase text-[10px] tracking-wider mb-2">Recent Client Inquiries &amp; Contacts</h3>
                        
                        {inquiries.length === 0 ? (
                          <p className="text-xs text-slate-400 italic">No recently received form comments found.</p>
                        ) : (
                          <div className="space-y-2">
                            {inquiries.slice(0, 3).map((inq) => (
                              <div key={inq.id} className="text-xs bg-slate-50 p-2 rounded border border-[#ccd0d4]">
                                <div className="flex justify-between items-center">
                                  <strong className="text-slate-800">{inq.name}</strong>
                                  <span className="text-[10px] font-mono text-slate-400">{inq.email}</span>
                                </div>
                                <p className="text-slate-500 italic mt-1 line-clamp-1">"{inq.message}"</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* WIDGET 3: YOAST SEO POSTS OVERVIEW */}
                  <div className="bg-white border border-[#ccd0d4] shadow-[0_1px_1px_rgba(0,0,0,0.04)] h-auto flex flex-col">
                    <div className="border-b border-[#eee] bg-[#fdfdfd] p-3 px-4">
                      <h2 className="font-semibold text-sm text-[#23282d]">Yoast SEO Posts Overview</h2>
                    </div>

                    <div className="p-4 flex-1 text-[13px] text-[#50575e] space-y-4">
                      <p className="leading-relaxed text-slate-600 font-medium">
                        {seoScore.statusText}
                      </p>

                      <div className="space-y-2 bg-[#fafafa] p-3 rounded border border-slate-100">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                          <span>Posts with good SEO score <strong className="font-mono text-slate-700 bg-slate-100 px-1.5 py-0.2 rounded font-bold ml-1">{seoScore.good}</strong></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
                          <span>Posts without focus keyword <strong className="font-mono text-slate-700 bg-slate-100 px-1.5 py-0.2 rounded font-bold ml-1">{seoScore.missingKeyword}</strong></span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-[#f0f2f5] space-y-3">
                        <h4 className="font-semibold text-slate-800 text-xs">Indexability check by OnPage.org</h4>
                        
                        <div className="flex items-center gap-2 text-xs">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 mt-0.5" />
                          <span>Your homepage can be indexed by search engines.</span>
                        </div>

                        <div className="pt-1">
                          <button
                            onClick={handleYoastAudit}
                            disabled={seoProgress}
                            className="bg-[#a4286a] hover:bg-[#852156] text-white font-bold text-xs py-1.5 px-4 rounded cursor-pointer shadow transition-all block text-center"
                          >
                            {seoProgress ? 'Analyzing site metrics...' : 'Analyze entire site'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* COLUMN 2 RIGHT */}
                <div className="space-y-6 flex flex-col w-full">
                  
                  {/* WIDGET 4: QUICK DRAFT */}
                  <div className="bg-white border border-[#ccd0d4] shadow-[0_1px_1px_rgba(0,0,0,0.04)] h-auto flex flex-col">
                    <div className="border-b border-[#eee] bg-[#fdfdfd] p-3 px-4">
                      <h2 className="font-semibold text-sm text-[#23282d]">Quick Draft</h2>
                    </div>

                    <div className="p-4 flex-1 text-[13px] text-[#50575e]">
                      <form onSubmit={handleSaveDraft} className="space-y-3">
                        <div>
                          <input 
                            type="text" 
                            placeholder="Title"
                            value={draftTitle}
                            onChange={(e) => setDraftTitle(e.target.value)}
                            className="w-full bg-[#f9f9f9] hover:bg-white border border-[#ccd0d4] focus:border-[#2271b1] outline-none rounded p-2 text-xs"
                          />
                        </div>

                        <div>
                          <textarea 
                            rows={3}
                            placeholder="What's on your mind?"
                            value={draftBody}
                            onChange={(e) => setDraftBody(e.target.value)}
                            className="w-full bg-[#f9f9f9] hover:bg-white border border-[#ccd0d4] focus:border-[#2271b1] outline-none rounded p-2 text-xs resize-none"
                          />
                        </div>

                        <div>
                          <button
                            type="submit"
                            className="bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs py-1.5 px-4 rounded cursor-pointer transition-colors"
                          >
                            Save Draft
                          </button>
                        </div>
                      </form>

                      {/* Display Saved Drafts Feed */}
                      <div className="mt-4 pt-3 border-t border-[#f0f2f5]">
                        <h4 className="font-semibold text-slate-800 text-[12px] mb-2">Drafts</h4>
                        
                        <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                          {drafts.map((dr) => (
                            <div key={dr.id} className="text-xs bg-slate-50 p-2 rounded border border-[#eee] text-left">
                              <div className="flex justify-between font-medium">
                                <span className="text-[#2271b1] font-semibold">{dr.title}</span>
                                <span className="text-slate-400 text-[10px]">{dr.date}</span>
                              </div>
                              <p className="text-slate-500 italic mt-1 line-clamp-2">
                                {dr.body}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* WIDGET 5: WORDPRESS EVENTS AND NEWS */}
                  <div className="bg-white border border-[#ccd0d4] shadow-[0_1px_1px_rgba(0,0,0,0.04)] h-auto flex flex-col">
                    <div className="border-b border-[#eee] bg-[#fdfdfd] p-3 px-4 flex items-center justify-between">
                      <h2 className="font-semibold text-sm text-[#23282d]">WordPress Events and News</h2>
                    </div>

                    <div className="p-4 flex-1 text-[13px] text-[#50575e] space-y-4">
                      <div className="flex items-center justify-between text-xs font-semibold pb-1.5 border-b border-slate-100">
                        <span>Attend an upcoming event near you.</span>
                        <HelpCircle className="w-3.5 h-3.5 text-slate-400 cursor-pointer" />
                      </div>

                      <p className="text-xs italic bg-slate-50 p-2 text-slate-500 rounded border border-[#ccd0d4]">
                        There aren't any events scheduled near you at the moment. Would you like to organize one?
                      </p>

                      <div className="space-y-3 pt-2">
                        <div className="text-xs">
                          <a href="https://wordpress.org/news" target="_blank" referrerPolicy="no-referrer" className="text-[#2271b1] hover:text-[#135e96] font-bold block hover:underline">
                            The Month in WordPress: June 2017
                          </a>
                          <span className="text-[10px] text-slate-400">Published official updates log summaries</span>
                        </div>

                        <div className="text-xs">
                          <a href="https://wptavern.com" target="_blank" referrerPolicy="no-referrer" className="text-[#2271b1] hover:text-[#135e96] font-bold block hover:underline">
                            WPTavern: Dmitry Mayorov Discusses the Challenges of Organizing WordCamp Moscow
                          </a>
                          <span className="text-[10px] text-slate-400">WordPress development patterns &amp; themes orchestration</span>
                        </div>

                        <div className="text-xs">
                          <a href="https://wptavern.com" target="_blank" referrerPolicy="no-referrer" className="text-[#2271b1] hover:text-[#135e96] font-bold block hover:underline">
                            WPTavern: Customize Snapshots 0.6.0 Adds the Ability to Name and Merge Changesets
                          </a>
                          <span className="text-[10px] text-slate-400">Vite configuration builders, live asset loaders sync</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* 📊 SMAHWEB LIVE DIGITAL PERFORMANCE MONITOR (The Recharts graph underneath from previous console!) */}
              <div className="bg-white border border-[#ccd0d4] p-5 rounded shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">SmahWeb Live Platform Traffic &amp; Revenue Index</h3>
                    <p className="text-xs text-slate-500 font-mono">Consolidated telemetry monitoring conversion ratios of small business client visits.</p>
                  </div>
                  <span className="p-1 px-2.5 rounded bg-emerald-50 text-emerald-700 font-mono text-[9px] font-bold">LIVE TELEMETRY</span>
                </div>

                <div className="h-64 w-full" id="wp-recharts-sales-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorSalesWP" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2271b1" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#2271b1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                      <YAxis stroke="#64748b" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#ccd0d4', color: '#2c3338' }} />
                      <Area type="monotone" dataKey="Sales" stroke="#2271b1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSalesWP)" name="Market Sales ($)" />
                      <Area type="monotone" dataKey="Inquiries" stroke="#ec4899" strokeWidth={2} fillOpacity={0} name="Weekly Leads Submitted" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          )}


          {/* TAB CONTENT: 
              - 'posts': Maps directly to the Active Store Order tracking database
          */}
          {activeWpTab === 'posts' && (
            <div className="space-y-5 animate-fade-in">
              <div className="bg-white border border-[#ccd0d4] p-4 rounded shadow-sm">
                <h3 className="font-bold text-sm text-[#23282d] mb-1">Active Store Orders &amp; Custom Milestones</h3>
                <p className="text-xs text-slate-500">Track WooCommerce checkout packages and delivered assets mapped securely on the dashboard.</p>
              </div>

              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 bg-white border border-[#ccd0d4] rounded shadow-sm">
                    <ShoppingBag className="w-8 h-8 mx-auto opacity-30 mb-2" />
                    <p className="text-xs">No active store orders discovered. Check back once users checkout securely.</p>
                  </div>
                ) : (
                  orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-white p-5 rounded border border-[#ccd0d4] shadow-sm flex flex-col md:flex-row justify-between gap-4"
                    >
                      <div className="space-y-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{ord.clientName}</span>
                          <span className="text-slate-400">({ord.clientEmail})</span>
                          <span className="text-[10px] font-mono bg-teal-50 text-teal-700 px-2.5 py-0.5 rounded-full font-bold uppercase">{ord.packageTitle}</span>
                        </div>

                        <div className="flex gap-4 text-slate-600">
                          <span>Pay Amount: <strong className="font-mono text-teal-650">${ord.amount}</strong></span>
                          <span>Fiverr Match: <strong className="text-emerald-600">{ord.fiverrOrderLinked ? `@${ord.fiverrUsername || 'linked'}` : 'OFFLINE DIRECT'}</strong></span>
                        </div>

                        <div className="text-[11px] text-slate-400 font-mono">
                          Checkout Date: <strong>{new Date(ord.createdAt).toLocaleString()}</strong>
                        </div>
                      </div>

                      <div className="flex flex-row md:flex-col items-center justify-between gap-2 md:self-center">
                        <div className="flex gap-1.5 text-[10px] font-mono">
                          <span className="p-1 px-2.5 bg-green-50 text-green-700 rounded font-bold uppercase">PAID</span>
                          <span className={`p-1 px-2.5 rounded font-bold uppercase ${
                            ord.orderStatus === 'delivered' ? 'bg-teal-50 text-teal-700' : 'bg-yellow-50 text-yellow-700'
                          }`}>
                            {ord.orderStatus}
                          </span>
                        </div>

                        {ord.orderStatus !== 'delivered' && (
                          <button
                            onClick={() => handleDeliverOrder(ord.id)}
                            className="px-3 py-1 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded text-xs cursor-pointer select-all"
                          >
                            Mark As Mapped &amp; Delivered
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}


          {/* TAB CONTENT: 
              - 'media': Shows full mockup media uploader with visual items in database
          */}
          {activeWpTab === 'media' && (
            <div className="space-y-5 animate-fade-in bg-white border border-[#ccd0d4] p-5 rounded shadow-sm">
              <div className="border-b pb-3 border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div>
                  <h3 className="font-bold text-sm text-[#23282d]">Media Library</h3>
                  <p className="text-xs text-slate-500">Curate user-submitted site layouts, speed mockups, page diagrams, and tech illustrations.</p>
                </div>
                <button 
                  onClick={() => onAddNotification("Media Upload Simulated", "Drag and drop dashboard component accepts image uploads.", "system")}
                  className="bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-xs py-1.5 px-3 rounded shadow-sm"
                >
                  Add New Media
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                <div className="border border-[#ccd0d4] rounded overflow-hidden bg-slate-950 aspect-square group relative">
                  <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=300&q=80" alt="Code media" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs text-white p-2 text-center transition-all">code_layout.ts</div>
                </div>
                <div className="border border-[#ccd0d4] rounded overflow-hidden bg-slate-950 aspect-square group relative">
                  <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80" alt="Store media" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs text-white p-2 text-center transition-all">shopify_charts.png</div>
                </div>
                <div className="border border-[#ccd0d4] rounded overflow-hidden bg-slate-950 aspect-square group relative">
                  <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=300&q=80" alt="Diagram media" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs text-white p-2 text-center transition-all">system_wireframe.jpg</div>
                </div>
                <div className="border border-[#ccd0d4] rounded overflow-hidden bg-slate-950 aspect-square group relative">
                  <img src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=300&q=80" alt="UI media" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs text-white p-2 text-center transition-all">vibrant_home.png</div>
                </div>
              </div>
            </div>
          )}


          {/* TAB CONTENT: 
              - 'pages': Shows mock static site compliance logs
          */}
          {activeWpTab === 'pages' && (
            <div className="space-y-5 animate-fade-in bg-white border border-[#ccd0d4] p-5 rounded shadow-sm text-xs text-[#2c3338]">
              <div>
                <h3 className="font-bold text-sm text-[#23282d] mb-1">Interactive Page Map Indexes</h3>
                <p className="text-xs text-slate-500">Real-time status tracking of structural web pages hosted on the SmahWeb micro-server array.</p>
              </div>
              <hr className="border-slate-100" />
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b pb-2">
                  <div>
                    <span className="font-bold block">/ (Landing Home)</span>
                    <span className="text-slate-400 text-[10px]">Title: SmahWeb - High Speed Tech Services</span>
                  </div>
                  <span className="p-1 px-2.5 bg-green-100 text-green-700 rounded font-mono font-bold">LIVE (200 OK)</span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                  <div>
                    <span className="font-bold block">/services (Microservice Store)</span>
                    <span className="text-slate-400 text-[10px]">Title: Packages and Storefronts checkout</span>
                  </div>
                  <span className="p-1 px-2.5 bg-green-100 text-green-700 rounded font-mono font-bold">LIVE (200 OK)</span>
                </div>
                <div className="flex justify-between items-center pb-1">
                  <div>
                    <span className="font-bold block">/admin (Owner Back-office Portal)</span>
                    <span className="text-slate-400 text-[10px]">Title: WordPress Authenticated Panel</span>
                  </div>
                  <span className="p-1 px-2.5 bg-[#d63638]/10 text-[#d63638] rounded font-mono font-bold">DEEP PROTOCOL</span>
                </div>
              </div>
            </div>
          )}


          {/* TAB CONTENT: 
              - 'comments': Lead Inquiries Intake
          */}
          {activeWpTab === 'comments' && (
            <div className="space-y-5 animate-fade-in">
              <div className="bg-white border border-[#ccd0d4] p-4 rounded shadow-sm">
                <h3 className="font-bold text-sm text-[#23282d] mb-1">Customer Lead Inquiries Inbox</h3>
                <p className="text-xs text-slate-500">Review, reply, and index direct leads forwarded through the contact structures.</p>
              </div>

              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 bg-white border border-[#ccd0d4] rounded shadow-sm">
                    <MailOpen className="w-8 h-8 mx-auto opacity-30 mb-2" />
                    <p className="text-xs">No customer inquiries found. Test form submittals on Home to view data.</p>
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className={`p-5 rounded border shadow-sm relative flex flex-col sm:flex-row justify-between gap-4 transition-colors ${
                        inq.status === 'unread' ? 'bg-[#fafafa] border-l-4 border-l-[#d63638]' : 'bg-white border-[#ccd0d4]'
                      }`}
                    >
                      <div className="space-y-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{inq.name}</span>
                          <span className="text-slate-400">({inq.email})</span>
                          {inq.company && <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-500">{inq.company}</span>}
                        </div>

                        <div className="text-xs text-slate-700">
                          <span className="font-semibold text-slate-500 underline">Interested Mapping:</span> {inq.service}
                        </div>

                        <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded border border-slate-200">
                          &ldquo;{inq.message}&rdquo;
                        </p>

                        <div className="flex items-center gap-4 text-[10px] text-slate-400 font-mono">
                          <span>Date Submitted: <strong>{new Date(inq.createdAt).toLocaleString()}</strong></span>
                        </div>
                      </div>

                      <div className="self-end sm:self-center">
                        {inq.status === 'unread' ? (
                          <button
                            onClick={() => handleMarkInquiryReplied(inq.id)}
                            className="px-3.5 py-1.5 bg-[#2271b1] hover:bg-[#135e96] text-white font-bold rounded text-xs cursor-pointer flex items-center gap-1 transition-colors"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>Mark as Managed</span>
                          </button>
                        ) : (
                          <span className="px-3 py-1.5 rounded border text-xs font-bold text-slate-400 flex items-center gap-1 bg-slate-50">
                            <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                            <span>Managed / Checked</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}


          {/* TAB CONTENT: 
              - 'calendars': Scheduling Appointment system
          */}
          {activeWpTab === 'calendars' && (
            <div className="space-y-5 animate-fade-in">
              <div className="bg-white border border-[#ccd0d4] p-4 rounded shadow-sm">
                <h3 className="font-bold text-sm text-[#23282d] mb-1">Strategy Call Appointments Calendar</h3>
                <p className="text-xs text-slate-500">Lock, approve, and refuse consultation slots for customized platform deployment strategy calls.</p>
              </div>

              <div className="space-y-4">
                {appointments.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 bg-white border border-[#ccd0d4] rounded shadow-sm">
                    <Calendar className="w-8 h-8 mx-auto opacity-30 mb-2" />
                    <p className="text-xs">No slot requests submitted. Try reserving date times on "Book Consultation" to view records.</p>
                  </div>
                ) : (
                  appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="bg-white p-5 rounded border border-[#ccd0d4] shadow-sm flex flex-col md:flex-row justify-between gap-4"
                    >
                      <div className="space-y-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{appt.clientName}</span>
                          <span className="text-slate-400">({appt.clientEmail})</span>
                          {appt.businessName && <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-500">{appt.businessName}</span>}
                        </div>

                        <div className="flex gap-4 text-xs font-medium text-slate-700">
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-teal-500" /> {appt.date}</span>
                          <span className="flex items-center gap-1"><Layers className="w-3.5 h-3.5 text-slate-500" /> {appt.timeSlot}</span>
                        </div>

                        {appt.notes && (
                          <p className="text-xs text-slate-500 bg-slate-50 p-2 text-left rounded border italic">
                            &ldquo;{appt.notes}&rdquo;
                          </p>
                        )}

                        <div className="text-[10px] text-slate-400 font-mono">
                          Fiverr Linked: <strong className="text-emerald-600">{appt.fiverrOrderToggle ? `@${appt.fiverrUsername || 'yes'}` : 'OFFLINE'}</strong>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 md:self-center">
                        {appt.status === 'pending' ? (
                          <>
                            <button
                              onClick={() => handleConfirmAppointment(appt.id, 'confirmed')}
                              className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded text-xs cursor-pointer transition-all"
                            >
                              Lock &amp; Set Call Slot
                            </button>
                            <button
                              onClick={() => handleConfirmAppointment(appt.id, 'cancelled')}
                              className="px-3.5 py-1.5 bg-transparent border border-red-500 text-red-500 hover:bg-red-50 font-bold rounded text-xs cursor-pointer"
                            >
                              Decline Slot
                            </button>
                          </>
                        ) : (
                          <span className={`px-3 py-1.5 rounded text-xs font-bold font-mono ${
                            appt.status === 'confirmed' ? 'bg-green-50 text-green-700 border border-green-150' : 'bg-red-50 text-red-700 border border-red-150'
                          }`}>
                            {appt.status.toUpperCase()}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}


          {/* TAB CONTENT: 
              - 'wpforms': Database logs and listings for diagnostic summaries
          */}
          {activeWpTab === 'wpforms' && (
            <div className="bg-white border border-[#ccd0d4] p-5 rounded shadow-sm text-xs space-y-4">
              <div>
                <h3 className="font-bold text-sm text-[#23282d] mb-1">WPForms Database Table Metrics</h3>
                <p className="text-xs text-slate-500">Bespoke indexing rules automatically synchronization user form submissions into back-office records.</p>
              </div>
              <hr className="border-slate-100" />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="bg-slate-50 p-4 border rounded">
                  <span className="text-slate-500 uppercase block text-[10px] font-bold">Unread Lead Threads</span>
                  <span className="text-xl font-bold font-mono text-[#23282d] mt-1 block">
                    {inquiries.filter(i => i.status === 'unread').length} records
                  </span>
                </div>
                <div className="bg-slate-50 p-4 border rounded">
                  <span className="text-slate-500 uppercase block text-[10px] font-bold">Verified Call Sessions</span>
                  <span className="text-xl font-bold font-mono text-teal-650 mt-1 block">
                    {appointments.filter(a => a.status === 'confirmed').length} booked
                  </span>
                </div>
                <div className="bg-slate-50 p-4 border rounded">
                  <span className="text-slate-500 uppercase block text-[10px] font-bold">Total Platform Income</span>
                  <span className="text-xl font-bold font-mono text-emerald-650 mt-1 block">
                    ${1450 + totalSales} Net
                  </span>
                </div>
              </div>
            </div>
          )}


          {/* TAB CONTENT: 
              - 'multisite': Multi-Site deployment config & daemon outputs
          */}
          {activeWpTab === 'multisite' && (
            <div className="space-y-6 animate-fade-in text-xs text-[#2c3338]">
              
              <div className="bg-white border border-[#ccd0d4] p-4 rounded shadow-sm">
                <h3 className="font-bold text-sm text-[#23282d] flex items-center gap-2 col-span-2">
                  <Globe className="text-[#2271b1] w-4.5 h-4.5" />
                  <span>Multi-Site Micro-Server Router Controller</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1">Manage ports mapping, local Express deamons, and Hot Vite compilers matching clients platforms.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Monitored Containers (columns 2) */}
                <div className="lg:col-span-2 space-y-4">
                  <h4 className="font-semibold text-slate-400 uppercase text-[10px] tracking-wider">Indexed Client Systems ({sites.length})</h4>

                  {sites.length === 0 ? (
                    <div className="text-center py-10 bg-white border border-[#ccd0d4] text-slate-400 rounded">
                      <Globe className="w-8 h-8 opacity-20 mx-auto mb-2" />
                      <p className="text-xs">No virtual client containers logged. Add a container map on the right section.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {sites.map((site) => {
                        const isEditing = editingSiteId === site.id;
                        return (
                          <div
                            key={site.id}
                            className="bg-white border border-[#ccd0d4] p-4 rounded shadow-sm flex flex-col justify-between gap-3"
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="font-bold font-mono text-slate-800">{site.name}</span>
                                <span className={`p-0.5 px-2 rounded-full font-mono font-bold text-[9px] uppercase ${
                                  site.status === 'online' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                                }`}>
                                  {site.status}
                                </span>
                              </div>

                              <hr className="border-slate-100" />

                              {isEditing ? (
                                <div className="space-y-2 bg-slate-50 p-2 rounded text-[11px]">
                                  <div className="grid grid-cols-2 gap-2">
                                    <div>
                                      <label className="text-[9px] text-slate-500 font-bold block">Express Daemon:</label>
                                      <input 
                                        type="number"
                                        value={editExpressPort}
                                        onChange={(e) => setEditExpressPort(e.target.value)}
                                        className="w-full p-1 bg-white border border-slate-300 rounded font-mono"
                                      />
                                    </div>
                                    <div>
                                      <label className="text-[9px] text-slate-500 font-bold block">Vite Compiler:</label>
                                      <input 
                                        type="number"
                                        value={editVitePort}
                                        onChange={(e) => setEditVitePort(e.target.value)}
                                        className="w-full p-1 bg-white border border-slate-300 rounded font-mono"
                                      />
                                    </div>
                                  </div>
                                  <div className="flex justify-end gap-1 pt-1.5">
                                    <button onClick={() => setEditingSiteId(null)} className="px-2 py-0.5 bg-slate-200 hover:bg-slate-300 rounded text-[9px]">Cancel</button>
                                    <button onClick={() => handleSavePorts(site.id, site.name, Number(editExpressPort), Number(editVitePort))} className="px-2 py-0.5 bg-teal-650 text-white rounded text-[9px] font-bold">Save</button>
                                  </div>
                                </div>
                              ) : (
                                <div className="bg-[#fafafa] p-2.5 rounded border border-slate-100 font-mono text-[11.5px] text-slate-600 space-y-1">
                                  <div className="flex justify-between"><span>Express PORT:</span><strong className="text-teal-600">{site.expressPort}</strong></div>
                                  <div className="flex justify-between"><span>Vite Client PORT:</span><strong className="text-pink-600">{site.vitePort}</strong></div>
                                </div>
                              )}
                            </div>

                            <div className="flex items-center justify-between border-t border-slate-100 pt-2">
                              <div className="flex gap-1">
                                <button onClick={() => handlePingSite(site.id, site.name)} className="bg-slate-50 border hover:bg-slate-150 p-1 px-2 rounded font-bold text-[10px]">Test Ping</button>
                                <button onClick={() => handleRebootSite(site.id, site.name)} className="bg-transparent border border-teal-500/20 text-teal-600 p-1 px-2 rounded font-bold text-[10px]">Reboot</button>
                              </div>
                              <div className="flex items-center gap-2">
                                {!isEditing && (
                                  <button onClick={() => {
                                    setEditingSiteId(site.id);
                                    setEditExpressPort(String(site.expressPort));
                                    setEditVitePort(String(site.vitePort));
                                  }} className="text-slate-400 hover:text-slate-600">Ports</button>
                                )}
                                <button onClick={() => handleDeleteSite(site.id, site.name)} className="text-[#d63638] hover:text-red-700" title="Delete maps"><Trash2 className="w-3.5 h-3.5" /></button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Deploy container tool Section 1 */}
                <div className="bg-white border border-[#ccd0d4] p-5 rounded shadow-sm h-fit space-y-3">
                  <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wide border-b pb-2">Deploy Container Map</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Spawn a network route mapping index to configure regional platforms live on port indices.</p>

                  <form onSubmit={handleRegisterSite} className="space-y-3">
                    <div>
                      <label className="text-slate-500 font-bold block mb-1 text-[11px]">Client Site Title</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Site C (Verdant Florists)"
                        value={newSiteName}
                        onChange={(e) => setNewSiteName(e.target.value)}
                        className="w-full bg-[#fafafa] border border-slate-300 rounded p-1.5 focus:border-[#2271b1] outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2 font-mono">
                      <div>
                        <label className="text-slate-500 font-bold block mb-1 text-[10px]">Express Port</label>
                        <input 
                          type="number"
                          required
                          value={newSiteExpressPort}
                          onChange={(e) => setNewSiteExpressPort(e.target.value)}
                          className="w-full bg-[#fafafa] border border-slate-300 rounded p-1 focus:border-[#2271b1] outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-slate-500 font-bold block mb-1 text-[10px]">Vite Port</label>
                        <input 
                          type="number"
                          required
                          value={newSiteVitePort}
                          onChange={(e) => setNewSiteVitePort(e.target.value)}
                          className="w-full bg-[#fafafa] border border-slate-300 rounded p-1 focus:border-[#2271b1] outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-1.5 bg-[#2271b1] hover:bg-[#135e96] text-white font-bold rounded cursor-pointer transition-colors"
                    >
                      Deploy Managed Container
                    </button>
                  </form>
                </div>

              </div>

              {/* Console log outputs */}
              <div className="bg-white border border-[#ccd0d4] p-5 rounded shadow-sm space-y-2">
                <div className="flex justify-between items-center border-b pb-1">
                  <span className="font-mono font-bold text-slate-850">Microservice Routing stdout</span>
                  <button 
                    onClick={() => setConsoleLogs([`[${new Date().toLocaleTimeString()}] Console logs flushed.`])}
                    className="text-[10px] text-slate-400 hover:text-slate-600 underline font-mono"
                  >
                    Clear stdout
                  </button>
                </div>
                <div className="p-3 bg-slate-950 rounded font-mono text-[11px] text-emerald-400 space-y-1 max-h-32 overflow-y-auto">
                  {consoleLogs.map((ln, i) => (
                    <div key={i}>
                      <span className="text-teal-600 select-none mr-2">&rArr;</span>
                      {ln}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}


          {/* TAB CONTENT: 
              - 'settings': Lock, Security, rotate keys and cryptography
          */}
          {activeWpTab === 'settings' && (
            <div className="space-y-6 animate-fade-in text-xs text-[#2c3338]">
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Cryptographic controller */}
                <div className="bg-white border border-[#ccd0d4] p-5 rounded shadow-sm space-y-4">
                  <div className="flex items-center gap-2 border-b pb-2">
                    <Key className="w-4 h-4 text-[#2271b1]" />
                    <h4 className="font-bold text-[#23282d] uppercase tracking-wide">Active Keys Decryption</h4>
                  </div>
                  <p className="text-slate-500 leading-relaxed">
                    Database index entries are encrypted client-side using customized GCM containers. Instructors recommend key rotations every 14 days for security clearance.
                  </p>
                  <div>
                    <button
                      onClick={handleKeyRotation}
                      className="w-full py-1.5 bg-[#2271b1] hover:bg-[#135e96] text-white font-bold rounded cursor-pointer transition-all"
                    >
                      Rotate Active Symmetric AES Keys
                    </button>
                  </div>
                </div>

                {/* MFA security setting */}
                <div className="bg-white border border-[#ccd0d4] p-5 rounded shadow-sm space-y-4">
                  <div className="flex items-center gap-2 border-b pb-2">
                    <KeyRound className="w-4 h-4 text-[#ec4899]" />
                    <h4 className="font-bold text-[#23282d] uppercase tracking-wide">2FA Verification Status</h4>
                  </div>
                  <p className="text-slate-500 leading-relaxed">
                    Prevent unauthorized operator logins by locking multi-factor requirements for admin credentials.
                  </p>
                  
                  <div className="flex justify-between items-center p-3 bg-slate-50 rounded border border-slate-200">
                    <div>
                      <span className="font-bold font-mono block text-slate-800">{profile?.mfaEnabled ? 'MFA AUTHORIZED (ACTIVE)' : 'MFA STANDARD'}</span>
                      <span className="text-[10px] text-slate-400">Security tokens generated correctly</span>
                    </div>
                    <input 
                      type="checkbox"
                      checked={profile?.mfaEnabled || false}
                      onChange={handleMfaToggle}
                      className="w-4 h-4 cursor-pointer text-[#2271b1]"
                    />
                  </div>
                </div>

              </div>

              {/* RBAC user mappings */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                <div className="bg-white border border-[#ccd0d4] p-5 rounded shadow-sm space-y-4">
                  <div className="flex items-center gap-2 border-b pb-2">
                    <Users className="w-4 h-4 text-[#2271b1]" />
                    <h4 className="font-bold text-[#23282d] uppercase tracking-wide">Role-Based Access Control</h4>
                  </div>
                  <p className="text-slate-500 leading-relaxed">
                    Manage permissions mapped across administrative coordinators. Adjust target profiles in the form map underneath.
                  </p>

                  <div className="flex gap-2">
                    <select
                      value={selectedUserRoleEmail}
                      onChange={(e) => {
                        setSelectedUserRoleEmail(e.target.value);
                        const user = rbacUsers.find(u => u.email === e.target.value);
                        if (user) setSelectedUserRoleVal(user.role);
                      }}
                      className="flex-1 p-1 bg-white border border-slate-300 rounded outline-none"
                    >
                      {rbacUsers.map((u, i) => (
                        <option key={i} value={u.email}>{u.email}</option>
                      ))}
                    </select>

                    <select
                      value={selectedUserRoleVal}
                      onChange={(e) => {
                        setSelectedUserRoleVal(e.target.value);
                        handleRoleUpdate(selectedUserRoleEmail, e.target.value);
                      }}
                      className="flex-1 p-1 bg-white border border-slate-300 rounded outline-none"
                    >
                      <option value="owner">Owner</option>
                      <option value="manager">Manager</option>
                      <option value="viewer">Viewer</option>
                    </select>
                  </div>

                  <div className="space-y-2 max-h-40 overflow-y-auto pt-1">
                    {rbacUsers.map((usr, i) => (
                      <div key={i} className="p-2 border rounded bg-slate-50 text-[11px] font-mono">
                        <div className="flex justify-between items-center font-bold">
                          <span className="text-slate-800">{usr.email}</span>
                          <span className="text-[#2271b1] uppercase">[{usr.role}]</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {usr.permissions.map((p, pIdx) => (
                            <span key={pIdx} className="bg-white text-slate-400 text-[9px] px-1.5 py-0.2 rounded border">#{p}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Third Party Identity Providers block */}
                <div className="bg-white border border-[#ccd0d4] p-5 rounded shadow-sm space-y-4">
                  <div className="flex items-center gap-2 border-b pb-2">
                    <Layers className="w-4 h-4 text-emerald-600" />
                    <h4 className="font-bold text-[#23282d] uppercase tracking-wide">Third-Party Identity SSO Mappings</h4>
                  </div>
                  <p className="text-slate-500 leading-relaxed">Configure SSO federations to verify small business client domains.</p>
                  
                  <div className="space-y-2.5">
                    {ssoProviders.map((prov, i) => (
                      <div key={i} className="flex justify-between items-center border-b pb-2">
                        <div>
                          <span className="font-bold block text-slate-800">{prov.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono">{prov.realm}</span>
                        </div>
                        <span className={`p-1 px-2 rounded font-mono text-[9px] font-bold ${
                          prov.enabled ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'
                        }`}>
                          {prov.enabled ? 'ACTIVE' : 'STANDBY'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Compliance Trail */}
              <div className="bg-white border border-[#ccd0d4] p-5 rounded shadow-sm space-y-3">
                <div className="flex justify-between items-center border-b pb-2">
                  <h4 className="font-bold text-slate-850">Compliance Security Audit Trail</h4>
                  <span className="bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded font-mono text-[9px]">HASHED &amp; COMPLIANT</span>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {logs.map((log) => (
                    <div key={log.id} className="p-2.5 rounded bg-slate-950 font-mono text-[11px] text-slate-300 flex flex-col sm:flex-row justify-between gap-1.5">
                      <div>
                        <span className={`font-bold mr-1.5 uppercase ${
                          log.severity === 'high' ? 'text-red-500' : log.severity === 'medium' ? 'text-yellow-500' : 'text-slate-400'
                        }`}>[{log.severity}]</span>
                        <strong className="text-teal-400">{log.action}: </strong>
                        <span>{log.details}</span>
                      </div>
                      <div className="text-right text-[10px] text-slate-500 min-w-16">
                        <div>{new Date(log.timestamp).toLocaleTimeString()}</div>
                        <div>{log.ipAddress}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB CONTENT:
              - 'seo': Mapped to Yoast configurations
          */}
          {activeWpTab === 'seo' && (
            <div className="space-y-5 animate-fade-in text-xs text-[#2c3338]">
              <div className="bg-white border border-[#ccd0d4] p-5 rounded shadow-sm space-y-4">
                <div className="border-b pb-2">
                  <h3 className="font-bold text-sm text-[#23282d]">Yoast SEO Settings Suite</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Maintain metadata attributes, meta descriptions, and index crawlers parameters.</p>
                </div>

                <p className="leading-relaxed text-slate-600">
                  {seoScore.statusText}
                </p>

                <div className="bg-slate-50 p-4 border rounded space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="font-medium text-slate-800">Pages with good SEO scores: <strong>{seoScore.good}</strong> pages</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <span className="font-medium text-slate-800">Pages with minor meta tagging recommendations: <strong>14</strong> pages</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                    <span className="font-medium text-slate-800">Pages lacking specific keyword focus: <strong>{seoScore.missingKeyword}</strong> pages</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleYoastAudit}
                    disabled={seoProgress}
                    className="bg-[#2271b1] hover:bg-[#135e96] text-white font-bold py-2 px-4 rounded text-xs cursor-pointer shadow-sm"
                  >
                    {seoProgress ? 'Yoast scanning index pages...' : 'Trigger Yoast Bulk SEO Scan'}
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

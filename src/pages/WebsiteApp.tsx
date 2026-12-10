import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  BookOpen,
  CalendarClock,
  CheckCheck,
  CheckCircle2,
  FileCheck2,
  FileWarning,
  FolderCheck,
  RotateCcw,
  Search,
  ShieldCheck,
  UserCog,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  WebsiteNotificationKind,
  WebsiteProvider,
  WebsiteTabId,
  useWebsite,
} from '../state/websiteStore';
import { SchemeFinderPage } from '../components/webapp/SchemeFinderPage';
import { DocumentsLockerPage } from '../components/webapp/DocumentsLockerPage';
import { ApplicationsPage } from '../components/webapp/ApplicationsPage';
import { CircularsDirectoryPage } from '../components/webapp/CircularsDirectoryPage';
import { OperatorPortalPage } from '../components/webapp/OperatorPortalPage';

function notificationKindIcon(kind: WebsiteNotificationKind): React.ReactNode {
  if (kind === 'expiry') {
    return <AlertTriangle className="w-4 h-4 text-saffron shrink-0" />;
  }
  if (kind === 'deadline') {
    return <CalendarClock className="w-4 h-4 text-primary shrink-0" />;
  }
  if (kind === 'status') {
    return <CheckCircle2 className="w-4 h-4 text-verified shrink-0" />;
  }
  return <FileWarning className="w-4 h-4 text-saffron-dark shrink-0" />;
}

const WebsiteShell: React.FC = () => {
  const [activeTab, setActiveTab] = useState<WebsiteTabId>('finder');
  const [notifOpen, setNotifOpen] = useState(false);
  const notifContainerRef = useRef<HTMLDivElement | null>(null);

  const {
    language,
    setLanguage,
    voiceEnabled,
    setVoiceEnabled,
    applications,
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
    resetWebsiteData,
  } = useWebsite();

  useEffect(() => {
    if (!notifOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        notifContainerRef.current &&
        !notifContainerRef.current.contains(e.target as Node)
      ) {
        setNotifOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotifOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [notifOpen]);

  const navigateTab = (tab: WebsiteTabId) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navItems: Array<{
    id: WebsiteTabId;
    label: string;
    mobileLabel: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    {
      id: 'finder',
      label: 'Find Schemes',
      mobileLabel: 'Schemes',
      icon: <Search className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'documents',
      label: 'Documents',
      mobileLabel: 'Docs',
      icon: <FolderCheck className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'applications',
      label: 'My Applications',
      mobileLabel: 'Status',
      icon: <FileCheck2 className="w-4 h-4 shrink-0" />,
      badge: applications.length,
    },
    {
      id: 'circulars',
      label: 'Rules & Circulars',
      mobileLabel: 'Rules',
      icon: <BookOpen className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'operator',
      label: 'e-Mitra Desk',
      mobileLabel: 'Desk',
      icon: <UserCog className="w-4 h-4 shrink-0" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink font-sans overflow-x-hidden">
      {/* Subtle 28px Top Integrity Bar */}
      <div className="w-full h-7 bg-primary-dark text-cyan-100 px-3 sm:px-6 flex items-center justify-between text-[10.5px] sm:text-[11px] font-mono print:hidden">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 truncate">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span className="truncate">
            Simulated Public-Service Portal · Demo Scheme Rules (DEMO) · Local Browser Persistence
          </span>
        </div>
        <button
          type="button"
          onClick={resetWebsiteData}
          className="hidden sm:inline-flex items-center gap-1 text-[10.5px] text-cyan-200 hover:text-white transition-colors shrink-0 ml-2"
          title="Reset locally persisted demo data"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Demo</span>
        </button>
      </div>

      {/* Sticky White Civic Navbar (Single-row clean on 375px-390px mobile) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-border shadow-sm print:hidden">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => navigateTab('finder')}
            className="flex items-center gap-2 sm:gap-2.5 text-left group min-w-0 shrink-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-primary text-white font-display font-extrabold text-xs sm:text-sm flex items-center justify-center shadow-sm group-hover:bg-primary-dark transition-colors shrink-0">
              यS
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-sm sm:text-lg text-ink leading-none whitespace-nowrap">
                  Scheme Saathi
                </span>
                <span className="hidden 2xl:inline font-display font-bold text-sm text-primary leading-none whitespace-nowrap">
                  (योजना साथी)
                </span>
              </div>
              <p className="hidden sm:block text-[11px] text-ink-muted mt-0.5 whitespace-nowrap">
                Citizen Welfare &amp; e-Mitra Portal
              </p>
            </div>
          </button>

          {/* 5 Primary Desktop Tabs (Hidden on mobile; Bottom Bar used on < md) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 overflow-x-auto xl:overflow-visible no-scrollbar"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[40px] px-2.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors shrink-0 ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-ink-muted hover:text-ink hover:bg-canvas'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span
                      className={`ml-0.5 px-1.5 py-0.5 rounded-full font-mono text-[10px] font-bold leading-none ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-primary-soft text-primary-dark'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Notification Bell + Voice Audio + Language Switcher */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Notification Bell + Mobile-Safe Popover */}
            <div className="relative" ref={notifContainerRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifications"
                aria-expanded={notifOpen}
                className={`touch-target min-h-[38px] px-2 sm:px-2.5 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors relative ${
                  notifOpen
                    ? 'bg-primary-soft text-primary-dark border-primary'
                    : 'bg-white text-ink border-border hover:border-primary/50'
                }`}
              >
                <Bell className="w-4 h-4 text-primary shrink-0" />
                <span className="hidden lg:inline">Alerts</span>
                {unreadNotificationCount > 0 && (
                  <span
                    data-testid="unread-notification-count"
                    className="px-1.5 py-0.5 rounded-full bg-saffron text-white font-mono text-[10px] font-bold leading-none"
                  >
                    {unreadNotificationCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div
                  role="dialog"
                  aria-label="Citizen Alerts and Reminders"
                  className="fixed inset-x-3 top-14 sm:absolute sm:right-0 sm:inset-x-auto sm:top-auto sm:mt-2 sm:w-[360px] rounded-xl bg-white border border-border shadow-elevated z-50 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-border bg-surface-warm flex items-center justify-between gap-2">
                    <div>
                      <h2 className="font-display text-sm font-extrabold text-ink">
                        Alerts &amp; Reminders
                      </h2>
                      <p className="text-[11px] text-ink-muted">
                        {unreadNotificationCount > 0
                          ? `${unreadNotificationCount} unread update${unreadNotificationCount > 1 ? 's' : ''}`
                          : 'All caught up'}
                      </p>
                    </div>
                    {unreadNotificationCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-border text-[11px] font-bold text-primary-dark hover:border-primary transition-colors"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>Mark all read</span>
                      </button>
                    )}
                  </div>

                  <div className="max-h-[65vh] sm:max-h-[380px] overflow-y-auto scroll-touch divide-y divide-border">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-8 text-center text-xs text-ink-muted">
                        No pending alerts or reminders right now.
                      </div>
                    ) : (
                      notifications.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            markNotificationRead(item.id);
                            setNotifOpen(false);
                            navigateTab(item.targetTab);
                          }}
                          className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors hover:bg-canvas/70 ${
                            item.read ? 'bg-white opacity-80' : 'bg-saffron-soft/25'
                          }`}
                        >
                          <div className="mt-0.5">{notificationKindIcon(item.kind)}</div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-xs font-bold text-ink leading-snug">
                                {item.title}
                              </span>
                              {!item.read && (
                                <span
                                  aria-label="Unread"
                                  className="w-2 h-2 rounded-full bg-saffron shrink-0"
                                />
                              )}
                            </div>
                            <p className="text-[11px] text-ink-muted mt-0.5 leading-snug">
                              {item.message}
                            </p>
                            <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono text-primary-dark">
                              <span>{item.timestamp}</span>
                              <span className="inline-flex items-center gap-0.5 font-semibold">
                                Open <ArrowRight className="w-3 h-3" />
                              </span>
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              aria-pressed={voiceEnabled}
              aria-label={voiceEnabled ? 'Mute voice audio' : 'Enable voice audio'}
              title="Toggle spoken read-aloud audio"
              className={`touch-target min-h-[38px] px-2 sm:px-2.5 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                voiceEnabled
                  ? 'bg-verified-soft text-verified border-verified/40'
                  : 'bg-canvas text-ink-muted border-border hover:text-ink'
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="w-4 h-4 shrink-0" />
              ) : (
                <VolumeX className="w-4 h-4 shrink-0" />
              )}
              <span className="hidden lg:inline whitespace-nowrap">
                {voiceEnabled ? 'Audio' : 'Muted'}
              </span>
            </button>

            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex rounded-lg bg-canvas p-0.5 border border-border"
            >
              {(['hi', 'hinglish', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`px-1.5 sm:px-2 py-1.5 rounded-md text-[11px] sm:text-xs font-semibold transition-colors ${
                    language === lang
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {lang === 'hi' ? 'हिन्दी' : lang === 'hinglish' ? 'Hinglish' : 'EN'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="mobile-safe-main flex-1 w-full max-w-[1320px] mx-auto px-3 sm:px-6 py-4 sm:py-8 min-w-0">
        {activeTab === 'finder' && (
          <SchemeFinderPage
            onGoToApplications={() => navigateTab('applications')}
            onGoToDocuments={() => navigateTab('documents')}
            onGoToCirculars={() => navigateTab('circulars')}
          />
        )}
        {activeTab === 'documents' && <DocumentsLockerPage />}
        {activeTab === 'applications' && (
          <ApplicationsPage
            onGoToFinder={() => navigateTab('finder')}
            onGoToOperator={() => navigateTab('operator')}
          />
        )}
        {activeTab === 'circulars' && (
          <CircularsDirectoryPage onOpenFinder={() => navigateTab('finder')} />
        )}
        {activeTab === 'operator' && <OperatorPortalPage />}
      </main>

      {/* Civic Footer */}
      <footer className="border-t border-border bg-white/85 mt-6 md:mt-8 mb-16 md:mb-0 print:hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="space-y-1 max-w-2xl">
            <div className="font-display font-bold text-ink">
              Scheme Saathi (योजना साथी): Simulated Citizen Welfare &amp; e-Mitra Portal
            </div>
            <p className="leading-relaxed">
              Civic Disclaimer: This web application runs simulated, synthetic scheme rules (DEMO) and masked demo citizen profiles in your browser. It is not connected to live Aadhaar, DigiLocker, or Government of Rajasthan portals and never promises benefit approval.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 font-medium">
            <button
              type="button"
              onClick={resetWebsiteData}
              className="inline-flex items-center gap-1 text-ink-muted hover:text-ink underline underline-offset-2"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Local State</span>
            </button>
            <span aria-hidden="true">·</span>
            <Link
              to="/gallery"
              className="text-primary-dark hover:text-primary underline underline-offset-2"
            >
              Design &amp; Deck Screenshots
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/demo-sandbox"
              className="text-ink-muted hover:text-ink underline underline-offset-2"
            >
              Interactive Pitch Sandbox
            </Link>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Navigation Bar (< md) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-border shadow-[0_-4px_20px_rgba(14,27,36,0.08)] pb-[env(safe-area-inset-bottom)] print:hidden"
      >
        <div className="grid grid-cols-5 items-stretch">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`touch-target relative flex flex-col items-center justify-center gap-1 py-2 px-1 text-[11px] font-bold transition-colors ${
                  isActive
                    ? 'text-primary bg-primary-soft/55'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <div className="relative">
                  {item.icon}
                  {item.badge !== undefined && (
                    <span
                      className={`absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full font-mono text-[9px] font-bold inline-flex items-center justify-center leading-none ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'bg-saffron text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="truncate max-w-full leading-none">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export const WebsiteApp: React.FC = () => {
  return (
    <WebsiteProvider>
      <WebsiteShell />
    </WebsiteProvider>
  );
};

export default WebsiteApp;

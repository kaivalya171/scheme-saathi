import React, { useMemo, useState } from 'react';
import {
  Bell,
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  GitCompareArrows,
  ShieldCheck,
  Volume2,
  ArrowRight,
  Sparkles,
  CheckCheck,
  X,
} from 'lucide-react';
import { formatINR, useScenario } from '../../state/scenarioStore';

export interface SmartNotification {
  id: string;
  severity: 'saffron' | 'conflict' | 'verified' | 'primary';
  category: string;
  title: string;
  body: string;
  spokenText: string;
  time: string;
  actionLabel?: string;
  targetStep?: 'intake' | 'shortlist' | 'documents' | 'consent' | 'tracking' | 'conflict' | 'operator';
}

interface SmartNotificationBellProps {
  onNavigate: (
    target: 'intake' | 'shortlist' | 'documents' | 'consent' | 'tracking' | 'conflict' | 'operator'
  ) => void;
}

export const SmartNotificationBell: React.FC<SmartNotificationBellProps> = ({ onNavigate }) => {
  const {
    toggles,
    language,
    declaredIncome,
    readbackConfirmed,
    consentGranted,
    operatorStatus,
    speakText,
    appendAuditEvent,
  } = useScenario();

  const [open, setOpen] = useState(false);
  const [dismissedIds, setDismissedIds] = useState<Record<string, boolean>>({});
  const [pushedAlert, setPushedAlert] = useState<SmartNotification | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  const notifications = useMemo<SmartNotification[]>(() => {
    const list: SmartNotification[] = [];

    if (toggles.certExpired) {
      list.push({
        id: 'notif-expired-cert',
        severity: 'saffron',
        category: 'MISSING / EXPIRED DOC',
        title:
          language === 'hi'
            ? 'आय प्रमाण पत्र की अवधि समाप्त — ई-मित्र पर नवीनीकरण करें'
            : language === 'en'
            ? 'Income Certificate Expired — Renew at e-Mitra'
            : 'Aay Praman Patra Expired — e-Mitra par renew karein',
        body: `Required by Clause DEMO-VS-1.4 before 30 Jul 2026 (Synthetic). Inserted as Step #1 in your checklist.`,
        spokenText:
          language === 'hi'
            ? 'सूचना: आपका आय प्रमाण पत्र समाप्त हो गया है। कृपया 30 जुलाई से पहले ई-मित्र पर नवीनीकरण करें।'
            : 'Alert: Your Income Certificate is expired. Please renew at your nearest e-Mitra counter before 30 July.',
        time: 'Just now',
        actionLabel: 'Fix Document',
        targetStep: 'documents',
      });
    }

    if (toggles.circularFlipped) {
      list.push({
        id: 'notif-circular-conflict',
        severity: 'conflict',
        category: 'SOURCE CONFLICT',
        title: 'Stale 2024 Brochure Active — Circular #41 Controls',
        body: `Circular #41 (Jun 2025) sets cap at ₹1,00,000 vs your ${formatINR(declaredIncome)} (Synthetic).`,
        spokenText:
          'Policy update: June 2025 Department Circular supersedes the 2024 brochure.',
        time: '1m ago',
        actionLabel: 'Inspect Conflict',
        targetStep: 'conflict',
      });
    }

    if (readbackConfirmed && !consentGranted) {
      list.push({
        id: 'notif-consent-needed',
        severity: 'primary',
        category: 'HUMAN CHECKPOINT',
        title:
          language === 'hi'
            ? 'आपकी मंज़ूरी बाकी है (Consent Gate)'
            : 'Consent Gate Waiting for Your Approval',
        body: 'Tracking Agent is paused until you approve shared fields by tap or voice.',
        spokenText:
          language === 'hi'
            ? 'कृपया आवेदन भेजने से पहले कंसेंट गेट पर अपनी मंज़ूरी दें।'
            : 'Consent Gate is waiting for your approval before submission.',
        time: '2m ago',
        actionLabel: 'Open Consent',
        targetStep: 'consent',
      });
    }

    if (toggles.portal503) {
      list.push({
        id: 'notif-503-recovered',
        severity: 'verified',
        category: 'AUTO-RECOVERY',
        title: 'GovPortal 503 Timeout Recovered (No Duplicate)',
        body: 'Idempotency key IDEM-SYN-4471-VS01 completed submission cleanly: SYN-REF-2026-8841 (Synthetic).',
        spokenText:
          'Good news: Portal timeout recovered automatically with zero duplicate submission.',
        time: '3m ago',
        actionLabel: 'View Tracker',
        targetStep: 'tracking',
      });
    }

    list.push({
      id: 'notif-deadline',
      severity: operatorStatus === 'Ready' ? 'verified' : 'saffron',
      category: operatorStatus === 'Ready' ? 'READY TO COLLECT' : 'DEADLINE REMINDER',
      title:
        operatorStatus === 'Ready'
          ? 'Verification Slip Ready at Jaipur e-Mitra Counter'
          : 'Deadline: Submit Physical Fee Receipt by 30 Jul 2026 (Synthetic)',
      body:
        operatorStatus === 'Ready'
          ? 'Operator marked case SYN-CASE-2026-0419 Ready. Bring masked ID XXXX-XXXX-4471.'
          : 'Vidya Setu Girls College Grant (DEMO) requires physical receipt check within 20 days.',
      spokenText:
        operatorStatus === 'Ready'
          ? 'Your verification slip is ready to collect at your Jaipur e-Mitra counter.'
          : 'Reminder: Please submit your college fee receipt before 30 July 2026.',
      time: '5m ago',
      actionLabel: operatorStatus === 'Ready' ? 'Operator View' : 'Check Status',
      targetStep: operatorStatus === 'Ready' ? 'operator' : 'tracking',
    });

    if (pushedAlert) {
      list.unshift(pushedAlert);
    }

    return list;
  }, [
    toggles.certExpired,
    toggles.circularFlipped,
    toggles.portal503,
    language,
    declaredIncome,
    readbackConfirmed,
    consentGranted,
    operatorStatus,
    pushedAlert,
  ]);

  const unreadCount = notifications.filter((n) => !dismissedIds[n.id]).length;

  const handleSimulatePush = () => {
    const newAlert: SmartNotification = {
      id: `notif-push-${Date.now()}`,
      severity: 'saffron',
      category: 'LIVE SMS / VOICE PUSH',
      title:
        language === 'hi'
          ? 'ई-मित्र टोकन #14 आज 4:00 PM पर उपलब्ध (Synthetic)'
          : 'e-Mitra Renewal Slot #14 Reserved Today at 4:00 PM (Synthetic)',
      body: 'Auto-scheduled nearby Jaipur Rural kiosk for expired Income Certificate renewal.',
      spokenText:
        language === 'hi'
          ? 'नई सूचना: आज शाम चार बजे जयपुर ई-मित्र केंद्र पर टोकन नंबर 14 बुक हो गया है।'
          : 'New alert: e-Mitra renewal slot number 14 is reserved today at 4 PM.',
      time: 'Now',
      actionLabel: 'Open Docs',
      targetStep: 'documents',
    };
    setPushedAlert(newAlert);
    setToastVisible(true);
    appendAuditEvent('Notification Agent', 'RULE', 'PROACTIVE_SLOT_REMINDER_PUSHED');
    speakText(newAlert.spokenText, language);
    setTimeout(() => setToastVisible(false), 5000);
  };

  const severityStyle = (sev: SmartNotification['severity']) => {
    if (sev === 'conflict') {
      return {
        card: 'bg-conflict-soft border-conflict/50',
        badge: 'bg-conflict text-white',
        icon: <GitCompareArrows className="w-4 h-4 text-conflict shrink-0" />,
      };
    }
    if (sev === 'verified') {
      return {
        card: 'bg-verified-soft border-verified/40',
        badge: 'bg-verified text-white',
        icon: <CheckCircle2 className="w-4 h-4 text-verified shrink-0" />,
      };
    }
    if (sev === 'primary') {
      return {
        card: 'bg-primary-soft border-primary/40',
        badge: 'bg-primary text-white',
        icon: <ShieldCheck className="w-4 h-4 text-primary shrink-0" />,
      };
    }
    return {
      card: 'bg-saffron-soft border-saffron/60',
      badge: 'bg-saffron text-white',
      icon: <AlertTriangle className="w-4 h-4 text-saffron-dark shrink-0" />,
    };
  };

  return (
    <div className="relative">
      {/* Smart Notification Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Smart Notifications (${unreadCount} active)`}
        className={`relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all ${
          open
            ? 'bg-primary text-white border-primary-dark shadow-sm'
            : unreadCount > 0
            ? 'bg-saffron-soft text-saffron-dark border-saffron/60 hover:bg-saffron hover:text-white'
            : 'bg-canvas text-ink-muted border-border hover:text-ink'
        }`}
      >
        <Bell className={`w-3.5 h-3.5 ${unreadCount > 0 && !open ? 'animate-bounce' : ''}`} />
        <span>Alerts</span>
        {unreadCount > 0 && (
          <span
            className={`px-1.5 py-0.5 rounded-full font-mono text-[10px] font-extrabold tabular-nums leading-none ${
              open ? 'bg-white text-primary' : 'bg-saffron text-white'
            }`}
          >
            {unreadCount}
          </span>
        )}
      </button>

      {/* Live Push Toast */}
      {toastVisible && pushedAlert && !open && (
        <div className="fixed top-20 right-6 z-50 w-[350px] rounded-2xl bg-primary-dark text-white border-2 border-saffron shadow-phone p-3.5 flex items-start gap-2.5">
          <CalendarClock className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="font-mono text-[10px] font-bold text-amber-300 uppercase">
              {pushedAlert.category}
            </div>
            <div className="font-display font-bold text-xs mt-0.5 leading-snug">
              {pushedAlert.title}
            </div>
            <p className="text-[11px] text-cyan-100 mt-1 leading-snug">{pushedAlert.body}</p>
          </div>
          <button
            type="button"
            onClick={() => setToastVisible(false)}
            className="p-1 rounded-lg hover:bg-white/10 text-cyan-200"
            aria-label="Dismiss notification toast"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Dropdown Smart Notification Tray */}
      {open && (
        <div
          role="region"
          aria-label="Smart Citizen & Deadline Alerts"
          className="absolute right-0 mt-2 w-[390px] max-w-[92vw] rounded-2xl bg-white border-2 border-primary shadow-phone z-50 overflow-hidden"
        >
          <div className="bg-primary-dark text-white px-4 py-3 flex items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 font-display font-bold text-sm">
                <Sparkles className="w-4 h-4 text-saffron" />
                <span>Smart Deadline &amp; Doc Alerts</span>
              </div>
              <p className="text-[10.5px] text-cyan-100 mt-0.5">
                Live state-aware nudges with 1-tap audio read-back (Simulated)
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const all: Record<string, boolean> = {};
                notifications.forEach((n) => (all[n.id] = true));
                setDismissedIds(all);
              }}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[10.5px] font-semibold"
              title="Mark all read"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>

          <div className="p-3 space-y-2.5 max-h-[420px] overflow-y-auto bg-canvas/60">
            {notifications.map((n) => {
              const st = severityStyle(n.severity);
              const isRead = !!dismissedIds[n.id];
              return (
                <div
                  key={n.id}
                  className={`rounded-xl border p-3 transition-opacity ${st.card} ${
                    isRead ? 'opacity-60' : 'shadow-card'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[9.5px] font-bold ${st.badge}`}
                    >
                      {n.category}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted">{n.time}</span>
                  </div>

                  <div className="flex items-start gap-2 mt-1">
                    <div className="mt-0.5">{st.icon}</div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-display font-bold text-xs text-ink leading-snug">
                        {n.title}
                      </h4>
                      <p className="text-[11px] text-ink-muted mt-1 leading-snug">{n.body}</p>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => speakText(n.spokenText, language)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-border text-[10.5px] font-bold text-ink hover:bg-surface-warm"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-primary" />
                      <span>Listen</span>
                    </button>

                    {n.targetStep && (
                      <button
                        type="button"
                        onClick={() => {
                          setDismissedIds((prev) => ({ ...prev, [n.id]: true }));
                          setOpen(false);
                          onNavigate(n.targetStep!);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary text-white text-[10.5px] font-bold hover:bg-primary-dark"
                      >
                        <span>{n.actionLabel ?? 'Open'}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="px-3 py-2.5 bg-white border-t border-border flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleSimulatePush}
              className="flex-1 py-2 px-3 rounded-xl bg-saffron text-white font-display font-bold text-xs hover:bg-saffron-dark transition-colors shadow-sm"
            >
              Simulate Live SMS / Voice Push
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="py-2 px-3 rounded-xl bg-canvas border border-border text-xs font-semibold text-ink-muted hover:text-ink"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

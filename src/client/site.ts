/**
 * Ultra-lightweight vanilla client interactions & Google Ads click tracking
 * for C Taxi Services static pages.
 */

const GOOGLE_ADS_TAG_ID = 'AW-333870129';
const GOOGLE_ADS_PHONE_CONVERSION_ID = 'AW-333870129/NGyOCOaojbEdELHomZ8B';
const GOOGLE_ADS_PHONE_NUMBER = '90892 23344';

const lastTracked: Record<string, number> = {};

function shouldTrack(key: string): boolean {
  const now = Date.now();
  const prev = lastTracked[key] || 0;
  if (now - prev < 2000) return false;
  lastTracked[key] = now;
  return true;
}

function sendGtag(command: string, target: string, params?: Record<string, unknown>) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === 'function') {
    try {
      w.gtag(command, target, params);
    } catch {
      // Never block user navigation if analytics fails or is blocked
    }
  }
}

export function initSiteInteractions(): () => void {
  const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const mobileMenu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  const openIcon = document.querySelector<HTMLElement>('[data-menu-icon-open]');
  const closeIcon = document.querySelector<HTMLElement>('[data-menu-icon-close]');

  const setMenuOpen = (open: boolean) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      mobileMenu.removeAttribute('hidden');
      openIcon?.classList.add('hidden');
      closeIcon?.classList.remove('hidden');
    } else {
      mobileMenu.setAttribute('hidden', '');
      openIcon?.classList.remove('hidden');
      closeIcon?.classList.add('hidden');
    }
  };

  const onMenuToggleClick = () => {
    const isExpanded = menuToggle?.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isExpanded);
  };

  menuToggle?.addEventListener('click', onMenuToggleClick);

  // Policy modal controls
  const policyModal = document.querySelector<HTMLElement>('[data-policy-modal]');
  const policyTabs = Array.from(document.querySelectorAll<HTMLElement>('[data-policy-tab]'));
  const policyPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-policy-panel]'));

  const setActivePolicyTab = (tabName: string) => {
    policyTabs.forEach((tab) => {
      const active = tab.getAttribute('data-policy-tab') === tabName;
      tab.classList.toggle('border-[#FFBF00]', active);
      tab.classList.toggle('text-[#FFBF00]', active);
      tab.classList.toggle('border-transparent', !active);
      tab.classList.toggle('text-zinc-400', !active);
    });
    policyPanels.forEach((panel) => {
      const match = panel.getAttribute('data-policy-panel') === tabName;
      if (match) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });
  };

  const openPolicy = (tabName: string) => {
    if (!policyModal) return;
    setActivePolicyTab(tabName);
    policyModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closePolicy = () => {
    if (!policyModal) return;
    policyModal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  };

  const onDocumentClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    // Policy open trigger
    const openBtn = target.closest<HTMLElement>('[data-open-policy]');
    if (openBtn) {
      e.preventDefault();
      openPolicy(openBtn.getAttribute('data-open-policy') || 'privacy');
      return;
    }

    // Policy tab switch
    const tabBtn = target.closest<HTMLElement>('[data-policy-tab]');
    if (tabBtn) {
      setActivePolicyTab(tabBtn.getAttribute('data-policy-tab') || 'privacy');
      return;
    }

    // Policy close button or backdrop click
    if (target.closest('[data-close-policy]') || target === policyModal) {
      closePolicy();
      return;
    }

    // Close mobile drawer when clicking a link inside it
    if (target.closest('[data-mobile-menu] a')) {
      setMenuOpen(false);
    }

    // Google Ads click conversion tracking (de-duplicated)
    const anchor = target.closest('a') as HTMLAnchorElement | null;
    if (!anchor) return;

    const href = anchor.getAttribute('href') || '';
    if (href.startsWith('tel:')) {
      const placement = anchor.getAttribute('data-track-phone') || 'phone_link';
      if (shouldTrack(`phone_${placement}`)) {
        sendGtag('event', 'conversion', {
          send_to: GOOGLE_ADS_PHONE_CONVERSION_ID,
          placement,
          phone_number: GOOGLE_ADS_PHONE_NUMBER,
        });
      }
    } else if (href.includes('wa.me') || href.includes('whatsapp.com')) {
      const placement = anchor.getAttribute('data-track-whatsapp') || 'whatsapp_link';
      if (shouldTrack(`wa_${placement}`)) {
        sendGtag('event', 'whatsapp_click', {
          send_to: GOOGLE_ADS_TAG_ID,
          placement,
          channel: 'whatsapp',
        });
      }
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      setMenuOpen(false);
      closePolicy();
    }
  };

  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', onKeyDown);

  return () => {
    menuToggle?.removeEventListener('click', onMenuToggleClick);
    document.removeEventListener('click', onDocumentClick);
    document.removeEventListener('keydown', onKeyDown);
  };
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const boot = () => {
    // Skip auto-boot inside React dev runtime (React App.tsx initializes it cleanly per route)
    if ((window as unknown as { __CTAXI_DEV_REACT__?: boolean }).__CTAXI_DEV_REACT__) {
      return;
    }
    initSiteInteractions();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
}

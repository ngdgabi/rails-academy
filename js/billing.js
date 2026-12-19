// Ruby on Rails Academy — Monetization & Entitlement Engine (Prepared for Stripe Paid Launch)
window.RAILS_ACADEMY_BILLING = (function () {
  const STORAGE_KEY = "rails_academy_entitlement_v1";
  const WAITLIST_KEY = "rails_academy_waitlist_v1";

  // Flip `mode` from "prelaunch" to "stripe" once Stripe Payment Links or Checkout API are live.
  const CONFIG = {
    mode: "prelaunch", // "prelaunch" | "stripe"
    checkoutEndpoint: "/api/create-checkout-session",
    paymentLinks: {
      pro_monthly: "", // e.g. https://buy.stripe.com/...
      pro_annual: "",
      team_monthly: "",
      team_annual: ""
    },
    validCoupons: {
      RAILSLAUNCH25: { pct: 25, label: "Launch 25% OFF" },
      BUDAPEST2026: { pct: 30, label: "Budapest Ruby 30% OFF" },
      AGENTIC50: { pct: 50, label: "Early Agentic 50% OFF" }
    }
  };

  function getState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { tier: "free", founderPreview: false, coupon: null };
  }

  function saveState(next) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch (_) {}
    return next;
  }

  function hasProAccess() {
    const s = getState();
    return s.tier === "pro" || s.tier === "team" || Boolean(s.founderPreview);
  }

  function setFounderPreview(enabled) {
    const s = getState();
    s.founderPreview = Boolean(enabled);
    return saveState(s);
  }

  function validateCoupon(code) {
    const clean = (code || "").trim().toUpperCase();
    const hit = CONFIG.validCoupons[clean] || null;
    if (hit) {
      const s = getState();
      s.coupon = { code: clean, ...hit };
      saveState(s);
    }
    return hit;
  }

  function recordWaitlist(email, plan, billingCycle) {
    const list = (() => {
      try { return JSON.parse(localStorage.getItem(WAITLIST_KEY) || "[]"); } catch (_) { return []; }
    })();
    list.push({
      email,
      plan,
      billingCycle,
      coupon: getState().coupon?.code || null,
      ts: new Date().toISOString()
    });
    try { localStorage.setItem(WAITLIST_KEY, JSON.stringify(list)); } catch (_) {}
    return list.length;
  }

  async function startCheckout(plan, billingCycle, email) {
    const key = `${plan}_${billingCycle}`;
    if (CONFIG.mode === "stripe" && CONFIG.paymentLinks[key]) {
      window.open(CONFIG.paymentLinks[key], "_blank", "noopener");
      return { redirected: true };
    }
    if (CONFIG.mode === "stripe" && CONFIG.checkoutEndpoint) {
      const res = await fetch(CONFIG.checkoutEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, billingCycle, email, coupon: getState().coupon?.code })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.url) window.location.href = data.url;
        return { redirected: true };
      }
    }
    recordWaitlist(email, plan, billingCycle);
    return { redirected: false, waitlisted: true };
  }

  return {
    CONFIG,
    getState,
    hasProAccess,
    setFounderPreview,
    validateCoupon,
    recordWaitlist,
    startCheckout
  };
})();

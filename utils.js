const Utils = {
    icon(name) { return '<span class="material-symbols-outlined">' + name + '</span>'; },
    formatCurrency(amount) { return '$' + Number(amount).toFixed(2); },
    formatDate(iso) { if (!iso) return 'N/A'; return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); },
    formatDateTime(iso) { if (!iso) return 'N/A'; return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }); },
    timeAgo(iso) { const s = Math.floor((Date.now() - new Date(iso)) / 1000); if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + 'm ago'; if (s < 86400) return Math.floor(s / 3600) + 'h ago'; if (s < 604800) return Math.floor(s / 86400) + 'd ago'; return Utils.formatDate(iso); },
    getTimeUntilNextClaim(lc) { if (!lc) return { ready: true, hours: 0, minutes: 0, seconds: 0 }; const n = new Date(lc).getTime() + 5000; const now = Date.now(); if (now >= n) return { ready: true, hours: 0, minutes: 0, seconds: 0 }; const d = n - now; return { ready: false, hours: Math.floor(d / 3600000), minutes: Math.floor((d % 3600000) / 60000), seconds: Math.floor((d % 60000) / 1000) }; },
    getCycleReward(day) { if (day >= 30) return 1; if (day % 7 === 0) return 0.1; return 0.01; },
    isCycleExpired(lc) { if (!lc) return false; return Date.now() - new Date(lc).getTime() > 25000; },
    generateReferralCode() { const c = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'; let code = ''; for (let i = 0; i < 8; i++) code += c[Math.floor(Math.random() * c.length)]; return code; },
    getReferralLink(code) { return window.location.origin + window.location.pathname + '#/register?ref=' + code; },
    showToast(msg, type = 'success') { let c = document.querySelector('.toast-container'); if (!c) { c = document.createElement('div'); c.className = 'toast-container'; document.body.appendChild(c); } const t = document.createElement('div'); t.className = 'toast toast-' + type; const iconName = type === 'success' ? 'check_circle' : type === 'error' ? 'error' : 'info'; t.innerHTML = Utils.icon(iconName) + ' ' + msg; c.appendChild(t); setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(80px)'; setTimeout(() => t.remove(), 300); }, 3000); },
    escapeHtml(t) { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
};

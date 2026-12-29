/* ============================================================
   VyaparLedger — Complete Client-Side Business Application
   Pure Vanilla JS + localStorage Persistence + Hash Routing
   Zero build step required — ready for GitHub Pages / Netlify
   ============================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'vyaparledger_state_v1';
  const TODAY_ISO = new Date().toISOString().slice(0, 10);

  // ---------- Default Seed Data ----------
  function createSeedState() {
    const daysAgo = (n) => {
      const d = new Date();
      d.setDate(d.getDate() - n);
      return d.toISOString().slice(0, 10);
    };

    return {
      settings: {
        brandName: 'VyaparLedger',
        tagline: 'GST Billing & Stock',
        businessName: 'Shree Ganesh Hardware & Tools',
        ownerName: 'Rajesh Sharma',
        ownerRole: 'Owner',
        gstin: '27AABCS4821M1Z5',
        phone: '+91 98220 45120',
        email: 'billing@shreeganeshhardware.in',
        address: 'Shop 14, Shivaji Market Yard, Pune 411037',
        city: 'Pune, Maharashtra',
        state: 'Maharashtra',
        stateCode: '27',
        financialYear: 'FY 2026–27',
        invoicePrefix: 'INV-2026-',
        nextInvoiceSeq: 413,
        nextPurchaseSeq: 105,
        bankDetails: 'HDFC Bank • A/C 50200048192011 • IFSC HDFC0000142 • UPI: shreeganesh@hdfcbank',
        terms: '1. Goods once sold will not be taken back.\n2. Subject to Pune jurisdiction.\n3. Delayed payments attract 18% p.a. interest.'
      },
      categories: [
        'Power Tools',
        'Plumbing & Pipes',
        'Electrical',
        'Paints & Finishes',
        'Building Materials'
      ],
      products: [
        { id: 'p1', name: 'Bosch Angle Grinder GWS 600', sku: 'SKU-PT-104', hsn: '8467', category: 'Power Tools', unit: 'Nos', qty: 0, cost: 2450, price: 3150, gst: 18, reorder: 5 },
        { id: 'p2', name: 'Tata GI Pipe 1.5 inch (20ft)', sku: 'SKU-PL-218', hsn: '7306', category: 'Plumbing & Pipes', unit: 'Pcs', qty: 0, cost: 1180, price: 1450, gst: 18, reorder: 15 },
        { id: 'p3', name: 'Finolex FR PVC Wire 2.5 sqmm', sku: 'SKU-EL-082', hsn: '8544', category: 'Electrical', unit: 'Coils', qty: 4, cost: 1850, price: 2290, gst: 18, reorder: 12 },
        { id: 'p4', name: 'Asian Paints Apex Primer 20L', sku: 'SKU-PT-309', hsn: '3209', category: 'Paints & Finishes', unit: 'Buckets', qty: 3, cost: 2600, price: 3250, gst: 18, reorder: 8 },
        { id: 'p5', name: 'UltraTech Cement 50kg Bag', sku: 'SKU-BM-014', hsn: '2523', category: 'Building Materials', unit: 'Bags', qty: 140, cost: 345, price: 410, gst: 28, reorder: 40 },
        { id: 'p6', name: 'L&T MCB 32A Double Pole', sku: 'SKU-EL-144', hsn: '8536', category: 'Electrical', unit: 'Nos', qty: 48, cost: 390, price: 520, gst: 18, reorder: 15 },
        { id: 'p7', name: 'Jaquar Pillar Cock Chrome', sku: 'SKU-PL-095', hsn: '8481', category: 'Plumbing & Pipes', unit: 'Nos', qty: 26, cost: 920, price: 1250, gst: 18, reorder: 10 },
        { id: 'p8', name: 'Makita Cordless Drill 12V', sku: 'SKU-PT-201', hsn: '8467', category: 'Power Tools', unit: 'Nos', qty: 12, cost: 5800, price: 7200, gst: 18, reorder: 4 }
      ],
      customers: [
        { id: 'c1', name: 'Kaveri Infra Developers', phone: '9823110045', gstin: '27AADCK9120B1Z2', address: 'Baner Road, Pune', state: 'Maharashtra', creditLimit: 75000 },
        { id: 'c2', name: 'Deshmukh Constructions', phone: '9764228810', gstin: '27ABCFD4419R1Z8', address: 'Kothrud, Pune', state: 'Maharashtra', creditLimit: 100000 },
        { id: 'c3', name: 'Om Sai Electricals', phone: '9422556633', gstin: '27BBNPO7721Q1Z1', address: 'Pimpri-Chinchwad', state: 'Maharashtra', creditLimit: 40000 },
        { id: 'c4', name: 'Narmada Interiors', phone: '9850123456', gstin: '24AAECN3312M1Z4', address: 'Surat, Gujarat', state: 'Gujarat', creditLimit: 60000 }
      ],
      suppliers: [
        { id: 's1', name: 'Bharat Tools Distribution', contact: 'Vikram Kulkarni', phone: '9822991100', gstin: '27AABCB6610K1Z7', address: 'Gultekdi, Pune', state: 'Maharashtra' },
        { id: 's2', name: 'Deccan Pipes & Fittings', contact: 'Sanjay Patil', phone: '9890334455', gstin: '27AACCD2290L1Z3', address: 'Hadapsar MIDC, Pune', state: 'Maharashtra' },
        { id: 's3', name: 'West India Electrical Mart', contact: 'Anil Mehta', phone: '9820778899', gstin: '27AAFCW8823P1Z6', address: 'Lamington Road, Mumbai', state: 'Maharashtra' }
      ],
      invoices: [
        {
          id: 'inv-409',
          number: 'INV-2026-0409',
          customerId: 'c1',
          customerName: 'Kaveri Infra Developers',
          date: daysAgo(12),
          dueDate: daysAgo(4),
          taxType: 'intra',
          paymentMode: 'Credit',
          discount: 0,
          paidAmount: 0,
          notes: 'Site delivery — Baner Phase 2',
          items: [
            { productId: 'p5', name: 'UltraTech Cement 50kg Bag', sku: 'SKU-BM-014', hsn: '2523', unit: 'Bags', qty: 30, price: 410, cost: 345, gst: 28 },
            { productId: 'p6', name: 'L&T MCB 32A Double Pole', sku: 'SKU-EL-144', hsn: '8536', unit: 'Nos', qty: 5, price: 520, cost: 390, gst: 18 }
          ],
          subtotal: 14900,
          taxTotal: 3500,
          grandTotal: 18400
        },
        {
          id: 'inv-410',
          number: 'INV-2026-0410',
          customerId: 'c2',
          customerName: 'Deshmukh Constructions',
          date: daysAgo(6),
          dueDate: daysAgo(-9),
          taxType: 'intra',
          paymentMode: 'UPI',
          discount: 450,
          paidAmount: 24728,
          notes: 'Paid via Google Pay',
          items: [
            { productId: 'p8', name: 'Makita Cordless Drill 12V', sku: 'SKU-PT-201', hsn: '8467', unit: 'Nos', qty: 2, price: 7200, cost: 5800, gst: 18 },
            { productId: 'p7', name: 'Jaquar Pillar Cock Chrome', sku: 'SKU-PL-095', hsn: '8481', unit: 'Nos', qty: 6, price: 1250, cost: 920, gst: 18 }
          ],
          subtotal: 21900,
          taxTotal: 3861,
          grandTotal: 25311
        },
        {
          id: 'inv-411',
          number: 'INV-2026-0411',
          customerId: 'c3',
          customerName: 'Om Sai Electricals',
          date: daysAgo(2),
          dueDate: daysAgo(-12),
          taxType: 'intra',
          paymentMode: 'Bank Transfer',
          discount: 0,
          paidAmount: 6000,
          notes: 'Balance due next week',
          items: [
            { productId: 'p3', name: 'Finolex FR PVC Wire 2.5 sqmm', sku: 'SKU-EL-082', hsn: '8544', unit: 'Coils', qty: 3, price: 2290, cost: 1850, gst: 18 },
            { productId: 'p6', name: 'L&T MCB 32A Double Pole', sku: 'SKU-EL-144', hsn: '8536', unit: 'Nos', qty: 4, price: 520, cost: 390, gst: 18 }
          ],
          subtotal: 8950,
          taxTotal: 1611,
          grandTotal: 10561
        },
        {
          id: 'inv-412',
          number: 'INV-2026-0412',
          customerId: 'c4',
          customerName: 'Narmada Interiors',
          date: TODAY_ISO,
          dueDate: daysAgo(-15),
          taxType: 'inter',
          paymentMode: 'UPI',
          discount: 200,
          paidAmount: 14750,
          notes: 'Inter-state IGST supply to Gujarat',
          items: [
            { productId: 'p4', name: 'Asian Paints Apex Primer 20L', sku: 'SKU-PT-309', hsn: '3209', unit: 'Buckets', qty: 2, price: 3250, cost: 2600, gst: 18 },
            { productId: 'p7', name: 'Jaquar Pillar Cock Chrome', sku: 'SKU-PL-095', hsn: '8481', unit: 'Nos', qty: 5, price: 1250, cost: 920, gst: 18 }
          ],
          subtotal: 12750,
          taxTotal: 2259,
          grandTotal: 14809
        }
      ],
      purchases: [
        {
          id: 'pur-101',
          billNo: 'BT-2026-881',
          supplierId: 's1',
          supplierName: 'Bharat Tools Distribution',
          date: daysAgo(18),
          taxType: 'intra',
          paidAmount: 82128,
          notes: 'Power tools restock',
          items: [
            { productId: 'p8', name: 'Makita Cordless Drill 12V', sku: 'SKU-PT-201', unit: 'Nos', qty: 12, cost: 5800, gst: 18 }
          ],
          subtotal: 69600,
          taxTotal: 12528,
          grandTotal: 82128
        },
        {
          id: 'pur-102',
          billNo: 'DP-2026-340',
          supplierId: 's2',
          supplierName: 'Deccan Pipes & Fittings',
          date: daysAgo(10),
          taxType: 'intra',
          paidAmount: 18000,
          notes: 'Partial payment via NEFT',
          items: [
            { productId: 'p7', name: 'Jaquar Pillar Cock Chrome', sku: 'SKU-PL-095', unit: 'Nos', qty: 30, cost: 920, gst: 18 }
          ],
          subtotal: 27600,
          taxTotal: 4968,
          grandTotal: 32568
        },
        {
          id: 'pur-103',
          billNo: 'WI-2026-509',
          supplierId: 's3',
          supplierName: 'West India Electrical Mart',
          date: daysAgo(4),
          taxType: 'intra',
          paidAmount: 22090,
          notes: 'Cleared on receipt',
          items: [
            { productId: 'p6', name: 'L&T MCB 32A Double Pole', sku: 'SKU-EL-144', unit: 'Nos', qty: 48, cost: 390, gst: 18 }
          ],
          subtotal: 18720,
          taxTotal: 3370,
          grandTotal: 22090
        }
      ],
      stockLogs: [
        { id: 'log-1', date: daysAgo(18), productId: 'p8', productName: 'Makita Cordless Drill 12V', type: 'purchase', change: +12, afterQty: 12, reason: 'Supplier Bill BT-2026-881', notes: 'Bharat Tools Distribution' },
        { id: 'log-2', date: daysAgo(10), productId: 'p7', productName: 'Jaquar Pillar Cock Chrome', type: 'purchase', change: +30, afterQty: 30, reason: 'Supplier Bill DP-2026-340', notes: 'Deccan Pipes & Fittings' },
        { id: 'log-3', date: daysAgo(4), productId: 'p6', productName: 'L&T MCB 32A Double Pole', type: 'purchase', change: +48, afterQty: 48, reason: 'Supplier Bill WI-2026-509', notes: 'West India Electrical Mart' },
        { id: 'log-4', date: daysAgo(2), productId: 'p3', productName: 'Finolex FR PVC Wire 2.5 sqmm', type: 'sale', change: -3, afterQty: 4, reason: 'Invoice INV-2026-0411', notes: 'Om Sai Electricals' },
        { id: 'log-5', date: TODAY_ISO, productId: 'p4', productName: 'Asian Paints Apex Primer 20L', type: 'sale', change: -2, afterQty: 3, reason: 'Invoice INV-2026-0412', notes: 'Narmada Interiors' }
      ]
    };
  }

  // ---------- Fix Seed Invoice Arithmetic Precisely ----------
  function reconcileInvoiceTotals(s) {
    s.invoices.forEach((inv) => {
      const calc = computeDocTotals(inv.items, inv.discount || 0, inv.taxType || 'intra', 'price');
      inv.subtotal = calc.subtotal;
      inv.taxTotal = calc.taxTotal;
      inv.grandTotal = calc.grandTotal;
      if (inv.id === 'inv-409') {
        inv.paidAmount = 0; // Unpaid overdue sample
      } else if (inv.paidAmount > inv.grandTotal) {
        inv.paidAmount = inv.grandTotal;
      }
    });
    s.purchases.forEach((pur) => {
      const calc = computeDocTotals(pur.items, 0, pur.taxType || 'intra', 'cost');
      pur.subtotal = calc.subtotal;
      pur.taxTotal = calc.taxTotal;
      pur.grandTotal = calc.grandTotal;
      if (pur.paidAmount > pur.grandTotal) pur.paidAmount = pur.grandTotal;
    });
  }

  // ---------- State Management ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.settings && Array.isArray(parsed.products)) {
          return parsed;
        }
      }
    } catch (_) { /* ignore */ }
    const seed = createSeedState();
    reconcileInvoiceTotals(seed);
    return seed;
  }

  let state = loadState();
  saveState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast('Storage quota reached — please export a JSON backup.', 'warning');
    }
  }

  // Ephemeral UI State
  const ui = {
    route: 'dashboard',
    dashChartRange: '7d',
    invSearch: '',
    invCategory: 'all',
    invStatus: 'all',
    invSort: { key: 'name', dir: 'asc' },
    custSearch: '',
    custFilter: 'all',
    supSearch: '',
    billSearch: '',
    billFilter: 'all',
    saleSearch: '',
    saleFilter: 'all',
    reportRange: 'all',
    reportTab: 'gst',
    saleDraft: null,
    purchaseDraft: null
  };

  function getFreshSaleDraft() {
    const due = new Date();
    due.setDate(due.getDate() + 14);
    const firstProd = state.products[0];
    return {
      customerId: state.customers[0] ? state.customers[0].id : '',
      walkInName: '',
      date: TODAY_ISO,
      dueDate: due.toISOString().slice(0, 10),
      taxType: 'intra',
      paymentMode: 'Cash',
      discount: 0,
      paidMode: 'full',
      paidAmount: 0,
      notes: '',
      items: firstProd ? [{ productId: firstProd.id, qty: 1, price: firstProd.price, gst: firstProd.gst }] : []
    };
  }

  function getFreshPurchaseDraft() {
    const firstProd = state.products[0];
    return {
      supplierId: state.suppliers[0] ? state.suppliers[0].id : '',
      billNo: 'PB-' + new Date().getFullYear() + '-' + String(state.settings.nextPurchaseSeq).padStart(3, '0'),
      date: TODAY_ISO,
      taxType: 'intra',
      paidMode: 'full',
      paidAmount: 0,
      notes: '',
      items: firstProd ? [{ productId: firstProd.id, qty: 5, cost: firstProd.cost, gst: firstProd.gst }] : []
    };
  }

  // ---------- Helpers ----------
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function formatINR(num, decimals = 0) {
    const n = Number(num) || 0;
    return '₹' + n.toLocaleString('en-IN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const parts = String(iso).split('-');
    if (parts.length !== 3) return iso;
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }

  function getInitials(name) {
    return String(name || 'VL')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0] ? w[0].toUpperCase() : '')
      .join('') || 'VL';
  }

  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function getStockStatus(p) {
    if (Number(p.qty) <= 0) return 'out-of-stock';
    if (Number(p.qty) <= Number(p.reorder)) return 'low-stock';
    return 'in-stock';
  }

  function stockBadge(status) {
    if (status === 'out-of-stock') return '<span class="pill pill-error">Out of Stock</span>';
    if (status === 'low-stock') return '<span class="pill pill-warning">Low Stock</span>';
    return '<span class="pill pill-success">In Stock</span>';
  }

  function payStatus(doc) {
    const due = round2(doc.grandTotal - (doc.paidAmount || 0));
    if (due <= 0.5) return 'paid';
    if ((doc.paidAmount || 0) > 0) return 'partial';
    if (doc.dueDate && doc.dueDate < TODAY_ISO) return 'overdue';
    return 'unpaid';
  }

  function payBadge(status) {
    if (status === 'paid') return '<span class="pill pill-success">Paid</span>';
    if (status === 'partial') return '<span class="pill pill-info">Partial</span>';
    if (status === 'overdue') return '<span class="pill pill-error">Overdue</span>';
    return '<span class="pill pill-warning">Unpaid</span>';
  }

  function computeDocTotals(items, discount, taxType, rateKey) {
    let subtotal = 0;
    let rawTax = 0;
    (items || []).forEach((it) => {
      const line = (Number(it.qty) || 0) * (Number(it[rateKey]) || 0);
      const gst = Number(it.gst) || 0;
      subtotal += line;
      rawTax += line * (gst / 100);
    });
    const disc = Math.min(Math.max(Number(discount) || 0, 0), subtotal);
    const ratio = subtotal > 0 ? (subtotal - disc) / subtotal : 0;
    const taxable = round2(subtotal - disc);
    const taxTotal = round2(rawTax * ratio);
    const cgst = taxType === 'intra' ? round2(taxTotal / 2) : 0;
    const sgst = taxType === 'intra' ? round2(taxTotal - cgst) : 0;
    const igst = taxType === 'inter' ? taxTotal : 0;
    const grandTotal = round2(taxable + taxTotal);
    return { subtotal: round2(subtotal), discount: round2(disc), taxable, taxTotal, cgst, sgst, igst, grandTotal };
  }

  function exportCSV(filename, headers, rows) {
    const cell = (v) => {
      const s = String(v == null ? '' : v).replace(/"/g, '""');
      return /[",\n\r]/.test(s) ? `"${s}"` : s;
    };
    const csv = '\uFEFF' + [headers.map(cell).join(',')]
      .concat(rows.map((r) => r.map(cell).join(',')))
      .join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Exported ${filename}`);
  }

  function exportBackupJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vyaparledger-backup-${TODAY_ISO}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Backup downloaded successfully');
  }

  function showToast(msg, type = 'success') {
    const stack = document.getElementById('toast-container');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' is-error' : type === 'warning' ? ' is-warning' : '');
    const icon = type === 'error' ? 'error' : type === 'warning' ? 'warning' : 'check_circle';
    el.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">${icon}</span><span>${esc(msg)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(() => el.remove(), 200);
    }, 3000);
  }

  // ---------- Modal System ----------
  const modalRoot = document.getElementById('modal-root');
  const modalDialog = document.getElementById('modal-dialog');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalBody = document.getElementById('modal-body');
  const modalFooter = document.getElementById('modal-footer');
  let modalOnMount = null;

  function openModal({ title, subtitle = '', bodyHTML = '', footerHTML = '', size = 'md', onMount = null }) {
    modalTitle.textContent = title;
    if (subtitle) {
      modalSubtitle.textContent = subtitle;
      modalSubtitle.hidden = false;
    } else {
      modalSubtitle.hidden = true;
    }
    modalDialog.className = 'modal-card card-elevated' + (size === 'sm' ? ' size-sm' : size === 'lg' ? ' size-lg' : '');
    modalBody.innerHTML = bodyHTML;
    if (footerHTML) {
      modalFooter.innerHTML = footerHTML;
      modalFooter.hidden = false;
    } else {
      modalFooter.innerHTML = '';
      modalFooter.hidden = true;
    }
    modalRoot.hidden = false;
    document.body.style.overflow = 'hidden';
    modalOnMount = onMount;
    if (typeof onMount === 'function') onMount(modalBody, modalFooter);
    const firstFocus = modalDialog.querySelector('input:not([type="hidden"]), select, textarea, button');
    if (firstFocus && firstFocus.id !== 'modal-close-btn') firstFocus.focus();
  }

  function closeModal() {
    modalRoot.hidden = true;
    document.body.style.overflow = '';
    modalBody.innerHTML = '';
    modalFooter.innerHTML = '';
    modalOnMount = null;
  }

  function confirmDialog({ title, message, confirmLabel = 'Confirm', danger = true, onConfirm }) {
    openModal({
      title,
      size: 'sm',
      bodyHTML: `<p class="body-md text-muted">${esc(message)}</p>`,
      footerHTML: `
        <button type="button" class="btn btn-secondary" data-modal-cancel>Cancel</button>
        <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="modal-confirm-btn">${esc(confirmLabel)}</button>
      `,
      onMount: (_, footer) => {
        footer.querySelector('[data-modal-cancel]').addEventListener('click', closeModal);
        footer.querySelector('#modal-confirm-btn').addEventListener('click', () => {
          closeModal();
          onConfirm();
        });
      }
    });
  }

  // ---------- Shell Sync ----------
  function syncShell() {
    const s = state.settings;
    document.getElementById('sidebar-brand-name').textContent = s.brandName || 'VyaparLedger';
    document.getElementById('sidebar-brand-sub').textContent = s.tagline || 'GST Billing & Stock';
    document.getElementById('sidebar-fy').textContent = `${s.financialYear || 'FY 2026–27'} • GST Ready`;
    document.getElementById('topbar-biz-name').textContent = s.businessName || 'My Business';
    document.getElementById('topbar-biz-gstin').textContent = s.gstin ? `GSTIN: ${s.gstin}` : 'Composition / Non-GST';
    document.getElementById('topbar-avatar').textContent = getInitials(s.ownerName);
    document.getElementById('topbar-owner-name').textContent = s.ownerName || 'Owner';
    document.getElementById('topbar-owner-role').textContent = s.ownerRole || 'Owner';
    document.getElementById('profile-menu-biz').textContent = s.businessName || 'My Business';
    document.getElementById('profile-menu-loc').textContent = s.city || s.state || '';
    document.getElementById('footer-biz-line').textContent = `${s.businessName || 'VyaparLedger'} • ${s.financialYear || 'FY 2026–27'}`;

    // Low stock badge
    const lowItems = state.products.filter((p) => getStockStatus(p) !== 'in-stock');
    const overdueInvs = state.invoices.filter((inv) => payStatus(inv) === 'overdue');
    const sbBadge = document.getElementById('sidebar-alert-badge');
    sbBadge.textContent = lowItems.length;
    sbBadge.classList.toggle('is-zero', lowItems.length === 0);

    // Alerts popover
    const totalAlerts = lowItems.length + overdueInvs.length;
    const notifBadge = document.getElementById('notif-badge');
    notifBadge.textContent = totalAlerts;
    notifBadge.classList.toggle('is-zero', totalAlerts === 0);
    document.getElementById('notif-count-label').textContent = `${totalAlerts} Action Needed`;
    document.getElementById('notif-btn').setAttribute('aria-label', `${totalAlerts} store alerts`);

    const notifList = document.getElementById('notif-list');
    const alerts = [];
    lowItems.slice(0, 6).forEach((p) => {
      const isOut = p.qty <= 0;
      alerts.push(`
        <li>
          <span class="material-symbols-outlined ${isOut ? 'text-error' : 'text-warning'}" aria-hidden="true">${isOut ? 'error' : 'warning'}</span>
          <div>
            <p class="body-sm"><strong>${esc(p.name)}</strong> is ${isOut ? 'out of stock' : 'running low'} (${p.qty} ${esc(p.unit)})</p>
            <p class="body-sm text-muted">${esc(p.sku)} • Reorder level: ${p.reorder} ${esc(p.unit)}</p>
          </div>
        </li>
      `);
    });
    overdueInvs.slice(0, 4).forEach((inv) => {
      const due = round2(inv.grandTotal - (inv.paidAmount || 0));
      alerts.push(`
        <li>
          <span class="material-symbols-outlined text-warning" aria-hidden="true">schedule</span>
          <div>
            <p class="body-sm"><strong>${esc(inv.number)}</strong> overdue from ${esc(inv.customerName)} (${formatINR(due)})</p>
            <p class="body-sm text-muted">Due date: ${formatDate(inv.dueDate)}</p>
          </div>
        </li>
      `);
    });
    notifList.innerHTML = alerts.length
      ? alerts.join('')
      : '<li class="alert-empty">All caught up! No low-stock items or overdue bills.</li>';

    // Highlight active nav item
    document.querySelectorAll('.nav-item').forEach((link) => {
      const active = link.getAttribute('data-nav') === ui.route;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  // ---------- Router ----------
  const ROUTES = {
    dashboard: { title: 'Dashboard', render: renderDashboard },
    inventory: { title: 'Stock / Inventory', render: renderInventory },
    'add-purchase': { title: 'Add Stock from Supplier', render: renderAddPurchase },
    'sales-billing': { title: 'Sales Billing', render: renderSalesBilling },
    customers: { title: 'Customers', render: renderCustomers },
    suppliers: { title: 'Suppliers', render: renderSuppliers },
    'purchase-bills': { title: 'Purchase Bills', render: renderPurchaseBills },
    reports: { title: 'Reports', render: renderReports },
    settings: { title: 'Settings', render: renderSettings }
  };

  function navigate(route) {
    const clean = ROUTES[route] ? route : 'dashboard';
    ui.route = clean;
    if (location.hash !== '#' + clean) {
      history.replaceState(null, '', '#' + clean);
    }
    setSidebarOpen(false);
    closePopovers();
    renderCurrentView();
  }

  function renderCurrentView() {
    const main = document.getElementById('app-main');
    const prev = document.activeElement;
    const prevId = prev && main.contains(prev) && prev.id ? prev.id : null;
    const prevSel = prevId && typeof prev.selectionStart === 'number' ? [prev.selectionStart, prev.selectionEnd] : null;
    const routeDef = ROUTES[ui.route] || ROUTES.dashboard;
    document.title = `${routeDef.title} — ${state.settings.brandName || 'VyaparLedger'}`;
    syncShell();
    main.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'view-enter';
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.gap = '24px';
    routeDef.render(wrap);
    main.appendChild(wrap);
    if (prevId) {
      const next = document.getElementById(prevId);
      if (next) {
        next.focus();
        if (prevSel && typeof next.setSelectionRange === 'function') {
          try { next.setSelectionRange(prevSel[0], prevSel[1]); } catch (_) {}
        }
      }
    }
  }

  // ---------- Print Helper ----------
  function printHTML(html) {
    const area = document.getElementById('print-area');
    area.innerHTML = html;
    setTimeout(() => {
      window.print();
    }, 60);
  }

  function buildDocumentSheetHTML(doc, type) {
    const s = state.settings;
    const isSale = type === 'sale';
    const party = isSale
      ? state.customers.find((c) => c.id === doc.customerId) || { name: doc.customerName || 'Walk-in Customer', address: '', gstin: '', phone: '', state: s.state }
      : state.suppliers.find((c) => c.id === doc.supplierId) || { name: doc.supplierName || 'Supplier', address: '', gstin: '', phone: '', state: s.state };
    const rateKey = isSale ? 'price' : 'cost';
    const totals = computeDocTotals(doc.items, doc.discount || 0, doc.taxType || 'intra', rateKey);
    const due = Math.max(0, round2(doc.grandTotal - (doc.paidAmount || 0)));

    const rowsHTML = doc.items.map((it, idx) => {
      const rate = Number(it[rateKey]) || 0;
      const qty = Number(it.qty) || 0;
      const base = qty * rate;
      const gst = Number(it.gst) || 0;
      const lineTotal = base * (1 + gst / 100);
      return `
        <tr>
          <td>${idx + 1}</td>
          <td><strong>${esc(it.name)}</strong><br><span class="mono-sm text-muted">${esc(it.sku || '')}</span></td>
          <td class="mono-sm">${esc(it.hsn || '—')}</td>
          <td class="text-right mono-sm">${qty} ${esc(it.unit || '')}</td>
          <td class="text-right mono-sm">${formatINR(rate, 2)}</td>
          <td class="text-right mono-sm">${gst}%</td>
          <td class="text-right mono-sm"><strong>${formatINR(lineTotal, 2)}</strong></td>
        </tr>
      `;
    }).join('');

    return `
      <div class="invoice-sheet">
        <div class="inv-head">
          <div>
            <p class="inv-doc-type">${isSale ? 'Tax Invoice' : 'Purchase Bill'}</p>
            <p class="title-lg" style="margin-top:4px;">${esc(s.businessName)}</p>
            <p class="body-sm text-muted">${esc(s.address)}</p>
            <p class="body-sm mono-sm text-muted">GSTIN: ${esc(s.gstin || 'N/A')} • Ph: ${esc(s.phone || '—')}</p>
          </div>
          <div style="text-align:right;">
            <p class="label-sm text-muted">${isSale ? 'INVOICE NO.' : 'BILL NO.'}</p>
            <p class="title-lg mono-md">${esc(isSale ? doc.number : doc.billNo)}</p>
            <p class="body-sm text-muted" style="margin-top:6px;">Date: <strong class="mono-sm">${formatDate(doc.date)}</strong></p>
            ${isSale && doc.dueDate ? `<p class="body-sm text-muted">Due Date: <strong class="mono-sm">${formatDate(doc.dueDate)}</strong></p>` : ''}
            <p style="margin-top:6px;">${payBadge(payStatus(doc))}</p>
          </div>
        </div>

        <div class="inv-parties">
          <div>
            <p class="label-sm text-muted">${isSale ? 'BILLED TO' : 'SUPPLIER'}</p>
            <p class="title-md" style="margin-top:3px;">${esc(party.name)}</p>
            ${party.address ? `<p class="body-sm text-muted">${esc(party.address)}</p>` : ''}
            ${party.phone ? `<p class="body-sm mono-sm text-muted">Ph: ${esc(party.phone)}</p>` : ''}
            ${party.gstin ? `<p class="body-sm mono-sm text-muted">GSTIN: ${esc(party.gstin)}</p>` : ''}
          </div>
          <div>
            <p class="label-sm text-muted">SUPPLY DETAILS</p>
            <p class="body-sm" style="margin-top:3px;">Tax Regime: <strong>${doc.taxType === 'inter' ? 'Inter-State (IGST)' : 'Intra-State (CGST + SGST)'}</strong></p>
            <p class="body-sm">Place of Supply: <strong>${esc(party.state || s.state)}</strong></p>
            ${isSale && doc.paymentMode ? `<p class="body-sm">Payment Mode: <strong>${esc(doc.paymentMode)}</strong></p>` : ''}
            ${doc.notes ? `<p class="body-sm text-muted" style="margin-top:4px;">Note: ${esc(doc.notes)}</p>` : ''}
          </div>
        </div>

        <div class="table-wrap">
          <table class="inv-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Item Description</th>
                <th>HSN</th>
                <th class="text-right">Qty</th>
                <th class="text-right">Rate</th>
                <th class="text-right">GST</th>
                <th class="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>${rowsHTML}</tbody>
          </table>
        </div>

        <div class="inv-bottom">
          <div>
            ${isSale && s.bankDetails ? `<p class="label-sm text-muted">BANK / UPI DETAILS</p><p class="body-sm mono-sm" style="margin-top:3px;">${esc(s.bankDetails)}</p>` : ''}
            ${isSale && s.terms ? `<p class="label-sm text-muted" style="margin-top:12px;">TERMS &amp; CONDITIONS</p><p class="body-sm text-muted" style="white-space:pre-line;margin-top:3px;">${esc(s.terms)}</p>` : ''}
          </div>
          <div class="totals-panel">
            <div class="totals-row"><span>Subtotal</span><strong>${formatINR(totals.subtotal, 2)}</strong></div>
            ${totals.discount > 0 ? `<div class="totals-row"><span>Discount</span><strong>−${formatINR(totals.discount, 2)}</strong></div>` : ''}
            <div class="totals-row"><span>Taxable Value</span><strong>${formatINR(totals.taxable, 2)}</strong></div>
            ${doc.taxType === 'inter'
              ? `<div class="totals-row"><span>IGST</span><strong>${formatINR(totals.igst, 2)}</strong></div>`
              : `<div class="totals-row"><span>CGST</span><strong>${formatINR(totals.cgst, 2)}</strong></div>
                 <div class="totals-row"><span>SGST</span><strong>${formatINR(totals.sgst, 2)}</strong></div>`}
            <div class="totals-row totals-grand"><span>Grand Total</span><strong>${formatINR(totals.grandTotal, 2)}</strong></div>
            <div class="totals-row"><span>Paid Amount</span><strong>${formatINR(doc.paidAmount || 0, 2)}</strong></div>
            <div class="totals-row"><span>Balance Due</span><strong class="${due > 0 ? 'text-error' : 'text-success'}">${formatINR(due, 2)}</strong></div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:16px;padding-top:12px;border-top:1px dashed var(--border);">
          <p class="body-sm text-muted">This is a computer-generated GST document.</p>
          <div style="text-align:right;">
            <p class="body-sm">For <strong>${esc(s.businessName)}</strong></p>
            <p class="body-sm text-muted" style="margin-top:26px;">Authorised Signatory</p>
          </div>
        </div>
      </div>
    `;
  }

  function openDocumentPreviewModal(doc, type) {
    const html = buildDocumentSheetHTML(doc, type);
    const label = type === 'sale' ? doc.number : doc.billNo;
    openModal({
      title: `${type === 'sale' ? 'GST Invoice' : 'Purchase Bill'} • ${label}`,
      size: 'lg',
      bodyHTML: html,
      footerHTML: `
        <button type="button" class="btn btn-secondary" data-modal-cancel>Close</button>
        <button type="button" class="btn btn-primary" id="print-doc-btn">
          <span class="material-symbols-outlined" aria-hidden="true">print</span>
          <span>Print / Save PDF</span>
        </button>
      `,
      onMount: (_, footer) => {
        footer.querySelector('[data-modal-cancel]').addEventListener('click', closeModal);
        footer.querySelector('#print-doc-btn').addEventListener('click', () => printHTML(html));
      }
    });
  }

  // ---------- Reusable Record Payment Modal ----------
  function openPaymentModal(doc, type, onDone) {
    const due = round2(doc.grandTotal - (doc.paidAmount || 0));
    if (due <= 0) {
      showToast('This bill is already fully paid.');
      return;
    }
    const label = type === 'sale' ? doc.number : doc.billNo;
    openModal({
      title: type === 'sale' ? 'Record Customer Payment' : 'Record Supplier Payment',
      subtitle: `${label} • Balance due: ${formatINR(due, 2)}`,
      size: 'sm',
      bodyHTML: `
        <form id="pay-form" class="form-grid" novalidate>
          <label class="field">
            <span class="field-label">Amount (₹) *</span>
            <input id="pay-amount" type="number" step="0.01" min="0.01" max="${due}" value="${due}" class="input-field input-mono" required>
          </label>
          <label class="field">
            <span class="field-label">Payment Mode</span>
            <select id="pay-mode" class="select-field">
              <option value="UPI">UPI / Google Pay / PhonePe</option>
              <option value="Bank Transfer">Bank Transfer (NEFT / IMPS)</option>
              <option value="Cash">Cash</option>
              <option value="Cheque">Cheque</option>
            </select>
          </label>
          <p id="pay-error" class="form-error" hidden></p>
        </form>
      `,
      footerHTML: `
        <button type="button" class="btn btn-secondary" data-modal-cancel>Cancel</button>
        <button type="submit" form="pay-form" class="btn btn-primary">Save Payment</button>
      `,
      onMount: (body, footer) => {
        footer.querySelector('[data-modal-cancel]').addEventListener('click', closeModal);
        body.querySelector('#pay-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const amt = round2(Number(body.querySelector('#pay-amount').value));
          const err = body.querySelector('#pay-error');
          if (!amt || amt <= 0 || amt > due + 0.01) {
            err.textContent = `Enter an amount between ₹0.01 and ${formatINR(due, 2)}.`;
            err.hidden = false;
            return;
          }
          doc.paidAmount = round2((doc.paidAmount || 0) + Math.min(amt, due));
          doc.paymentMode = body.querySelector('#pay-mode').value;
          saveState();
          closeModal();
          showToast(`Recorded ${formatINR(Math.min(amt, due), 2)} for ${label}`);
          if (onDone) onDone();
          else renderCurrentView();
        });
      }
    });
  }

  // ---------- 1. DASHBOARD VIEW ----------
  function renderDashboard(root) {
    const totalStockCost = state.products.reduce((s, p) => s + p.qty * p.cost, 0);
    const totalStockRetail = state.products.reduce((s, p) => s + p.qty * p.price, 0);
    const totalSales = state.invoices.reduce((s, i) => s + i.grandTotal, 0);
    const receivables = state.invoices.reduce((s, i) => s + Math.max(0, i.grandTotal - (i.paidAmount || 0)), 0);
    const payables = state.purchases.reduce((s, p) => s + Math.max(0, p.grandTotal - (p.paidAmount || 0)), 0);
    const lowStock = state.products.filter((p) => getStockStatus(p) !== 'in-stock');
    const overdueCount = state.invoices.filter((i) => payStatus(i) === 'overdue').length;

    const todaySales = state.invoices
      .filter((i) => i.date === TODAY_ISO)
      .reduce((s, i) => s + i.grandTotal, 0);

    // Chart data (7d or 14d/30d bucketed)
    const rangeDays = ui.dashChartRange === '30d' ? 30 : 7;
    const buckets = [];
    if (rangeDays === 7) {
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const iso = d.toISOString().slice(0, 10);
        const label = d.toLocaleDateString('en-IN', { weekday: 'short' });
        const saleSum = state.invoices.filter((x) => x.date === iso).reduce((s, x) => s + x.grandTotal, 0);
        const purSum = state.purchases.filter((x) => x.date === iso).reduce((s, x) => s + x.grandTotal, 0);
        buckets.push({ label, sales: saleSum, purchases: purSum });
      }
    } else {
      for (let w = 4; w >= 0; w--) {
        const end = new Date(); end.setDate(end.getDate() - w * 6);
        const start = new Date(); start.setDate(start.getDate() - (w * 6 + 5));
        const sIso = start.toISOString().slice(0, 10);
        const eIso = end.toISOString().slice(0, 10);
        const label = `${start.getDate()}/${start.getMonth() + 1}`;
        const saleSum = state.invoices.filter((x) => x.date >= sIso && x.date <= eIso).reduce((s, x) => s + x.grandTotal, 0);
        const purSum = state.purchases.filter((x) => x.date >= sIso && x.date <= eIso).reduce((s, x) => s + x.grandTotal, 0);
        buckets.push({ label, sales: saleSum, purchases: purSum });
      }
    }

    const maxVal = Math.max(10000, ...buckets.map((b) => Math.max(b.sales, b.purchases)));
    const svgW = 540, svgH = 210, padL = 48, padR = 12, padT = 16, padB = 30;
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;
    const groupW = plotW / buckets.length;
    const barW = Math.min(22, groupW * 0.34);

    const gridLines = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const y = padT + plotH * (1 - t);
      const val = Math.round((maxVal * t) / 1000);
      return `
        <line x1="${padL}" y1="${y}" x2="${svgW - padR}" y2="${y}" stroke="#E2DDD2" stroke-dasharray="${t === 0 ? '' : '3,3'}" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#64748B" font-size="10" font-family="Red Hat Mono, monospace">${val === 0 ? '0' : '₹' + val + 'k'}</text>
      `;
    }).join('');

    const bars = buckets.map((b, i) => {
      const cx = padL + i * groupW + groupW / 2;
      const sH = Math.max(b.sales > 0 ? 3 : 0, (b.sales / maxVal) * plotH);
      const pH = Math.max(b.purchases > 0 ? 3 : 0, (b.purchases / maxVal) * plotH);
      return `
        <g>
          <rect x="${cx - barW - 2}" y="${padT + plotH - sH}" width="${barW}" height="${sH}" rx="4" fill="#005C55">
            <title>${esc(b.label)} Sales: ${formatINR(b.sales)}</title>
          </rect>
          <rect x="${cx + 2}" y="${padT + plotH - pH}" width="${barW}" height="${pH}" rx="4" fill="#94A3B8">
            <title>${esc(b.label)} Purchases: ${formatINR(b.purchases)}</title>
          </rect>
          <text x="${cx}" y="${svgH - 8}" text-anchor="middle" fill="#475569" font-size="11" font-family="Instrument Sans, sans-serif">${esc(b.label)}</text>
        </g>
      `;
    }).join('');

    const recentInvoices = [...state.invoices].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

    root.innerHTML = `
      <section class="page-head">
        <div class="page-head-titles">
          <h1 class="page-title">Business Overview</h1>
          <p class="page-sub">Welcome back, ${esc(state.settings.ownerName)} • Live summary for ${esc(state.settings.businessName)}</p>
        </div>
        <div class="page-actions">
          <a href="#add-purchase" class="btn btn-secondary">
            <span class="material-symbols-outlined text-primary" aria-hidden="true">local_shipping</span>
            <span>Add Purchase</span>
          </a>
          <a href="#sales-billing" class="btn btn-primary">
            <span class="material-symbols-outlined" aria-hidden="true">receipt_long</span>
            <span>Create Sale Bill</span>
          </a>
        </div>
      </section>

      <section class="kpi-grid cols-4" aria-label="Key business metrics">
        <article class="card-elevated kpi-card is-clickable" data-goto="sales-billing">
          <div class="kpi-meta">
            <span class="kpi-label">Total Sales (${state.invoices.length} Bills)</span>
            <span class="kpi-value">${formatINR(totalSales)}</span>
            <span class="kpi-sub">Today: ${formatINR(todaySales)}</span>
          </div>
          <span class="kpi-icon tone-teal"><span class="material-symbols-outlined" aria-hidden="true">trending_up</span></span>
        </article>

        <article class="card-elevated kpi-card is-clickable" data-goto="inventory">
          <div class="kpi-meta">
            <span class="kpi-label">Stock Value (Cost)</span>
            <span class="kpi-value">${formatINR(totalStockCost)}</span>
            <span class="kpi-sub">Retail value: ${formatINR(totalStockRetail)}</span>
          </div>
          <span class="kpi-icon tone-info"><span class="material-symbols-outlined" aria-hidden="true">inventory_2</span></span>
        </article>

        <article class="card-elevated kpi-card is-clickable" data-goto="customers">
          <div class="kpi-meta">
            <span class="kpi-label">Pending Receivables</span>
            <span class="kpi-value ${receivables > 0 ? 'text-warning' : 'text-success'}">${formatINR(receivables)}</span>
            <span class="kpi-sub">${overdueCount} overdue • Payable: ${formatINR(payables)}</span>
          </div>
          <span class="kpi-icon tone-warning"><span class="material-symbols-outlined" aria-hidden="true">account_balance_wallet</span></span>
        </article>

        <article class="card-elevated kpi-card is-clickable" data-goto="inventory">
          <div class="kpi-meta">
            <span class="kpi-label">Low / Out of Stock</span>
            <span class="kpi-value ${lowStock.length > 0 ? 'text-error' : 'text-success'}">${lowStock.length} Items</span>
            <span class="kpi-sub">Out of ${state.products.length} active SKUs</span>
          </div>
          <span class="kpi-icon ${lowStock.length > 0 ? 'tone-error' : 'tone-success'}"><span class="material-symbols-outlined" aria-hidden="true">warning</span></span>
        </article>
      </section>

      <section class="card-elevated card-pad">
        <div class="quick-actions-grid">
          <button type="button" class="quick-tile" data-goto="sales-billing">
            <span class="kpi-icon tone-teal"><span class="material-symbols-outlined" aria-hidden="true">point_of_sale</span></span>
            <span><span class="quick-tile-title">New GST Invoice</span><br><span class="quick-tile-sub">Bill customer &amp; deduct stock</span></span>
          </button>
          <button type="button" class="quick-tile" id="dash-add-product">
            <span class="kpi-icon tone-info"><span class="material-symbols-outlined" aria-hidden="true">add_box</span></span>
            <span><span class="quick-tile-title">Add New Product</span><br><span class="quick-tile-sub">SKU, HSN, cost &amp; GST rate</span></span>
          </button>
          <button type="button" class="quick-tile" data-goto="add-purchase">
            <span class="kpi-icon tone-success"><span class="material-symbols-outlined" aria-hidden="true">local_shipping</span></span>
            <span><span class="quick-tile-title">Stock In (Purchase)</span><br><span class="quick-tile-sub">Log supplier bill &amp; restock</span></span>
          </button>
          <button type="button" class="quick-tile" data-goto="reports">
            <span class="kpi-icon tone-neutral"><span class="material-symbols-outlined" aria-hidden="true">bar_chart</span></span>
            <span><span class="quick-tile-title">GST &amp; Profit Reports</span><br><span class="quick-tile-sub">Export CSV or print summary</span></span>
          </button>
        </div>
      </section>

      <section class="grid-asymmetric">
        <article class="card-elevated">
          <header class="card-header">
            <div>
              <h2 class="title-lg">Sales vs Purchases</h2>
              <p class="body-sm text-muted">Track billing flow and restock spend</p>
            </div>
            <div class="tabs-bar" role="tablist">
              <button type="button" class="tab-btn ${ui.dashChartRange === '7d' ? 'is-active' : ''}" data-chart-range="7d">7 Days</button>
              <button type="button" class="tab-btn ${ui.dashChartRange === '30d' ? 'is-active' : ''}" data-chart-range="30d">30 Days</button>
            </div>
          </header>
          <div class="chart-box">
            <svg viewBox="0 0 ${svgW} ${svgH}" class="chart-svg" role="img" aria-label="Sales versus Purchases bar chart">
              ${gridLines}
              ${bars}
            </svg>
            <div class="chart-legend">
              <span class="legend-swatch"><span class="legend-dot" style="background:#005C55;"></span>Sales Billing</span>
              <span class="legend-swatch"><span class="legend-dot" style="background:#94A3B8;"></span>Supplier Purchases</span>
            </div>
          </div>
        </article>

        <article class="card-elevated">
          <header class="card-header">
            <div>
              <h2 class="title-lg">Reorder Watchlist</h2>
              <p class="body-sm text-muted">${lowStock.length} items need restocking</p>
            </div>
            <a href="#inventory" class="link-primary">View All</a>
          </header>
          <div class="stack-list">
            ${lowStock.length === 0
              ? '<div class="empty-state"><span class="material-symbols-outlined text-success" style="font-size:32px;">check_circle</span><p class="body-md">All items are well stocked!</p></div>'
              : lowStock.slice(0, 5).map((p) => `
                  <div class="stack-item">
                    <div class="stack-item-left">
                      <span class="kpi-icon ${p.qty <= 0 ? 'tone-error' : 'tone-warning'}" style="width:36px;height:36px;">
                        <span class="material-symbols-outlined" aria-hidden="true">${p.qty <= 0 ? 'error' : 'warning'}</span>
                      </span>
                      <div class="stack-item-text">
                        <p class="stack-item-title">${esc(p.name)}</p>
                        <p class="stack-item-sub">${esc(p.sku)} • Qty: ${p.qty} / Min: ${p.reorder} ${esc(p.unit)}</p>
                      </div>
                    </div>
                    <button type="button" class="btn btn-soft btn-xs" data-quick-adjust="${p.id}">Restock</button>
                  </div>
                `).join('')}
          </div>
        </article>
      </section>

      <section class="grid-asymmetric">
        <article class="card-elevated">
          <header class="card-header">
            <h2 class="title-lg">Recent Sales Invoices</h2>
            <a href="#sales-billing" class="link-primary">Manage Bills</a>
          </header>
          <div class="table-wrap">
            <table class="data-table compact">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th class="text-right">Amount</th>
                  <th>Status</th>
                  <th class="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                ${recentInvoices.length === 0
                  ? '<tr><td colspan="6" class="text-center text-muted" style="padding:24px;">No sales invoices yet.</td></tr>'
                  : recentInvoices.map((inv) => `
                      <tr>
                        <td class="mono-sm"><strong>${esc(inv.number)}</strong></td>
                        <td class="body-md">${esc(inv.customerName)}</td>
                        <td class="mono-sm text-muted">${formatDate(inv.date)}</td>
                        <td class="text-right mono-md"><strong>${formatINR(inv.grandTotal)}</strong></td>
                        <td>${payBadge(payStatus(inv))}</td>
                        <td class="text-right">
                          <button type="button" class="btn btn-secondary btn-xs" data-preview-inv="${inv.id}">Print</button>
                        </td>
                      </tr>
                    `).join('')}
              </tbody>
            </table>
          </div>
        </article>

        <article class="card-elevated">
          <header class="card-header">
            <h2 class="title-lg">Recent Stock Activity</h2>
            <a href="#reports" class="link-primary">Full Audit Log</a>
          </header>
          <div class="stack-list">
            ${state.stockLogs.slice(0, 5).map((log) => `
              <div class="stack-item">
                <div class="stack-item-left">
                  <span class="pill ${log.change >= 0 ? 'pill-success' : 'pill-warning'} mono-sm">${log.change >= 0 ? '+' + log.change : log.change}</span>
                  <div class="stack-item-text">
                    <p class="stack-item-title">${esc(log.productName)}</p>
                    <p class="stack-item-sub">${esc(log.reason)} • ${formatDate(log.date)}</p>
                  </div>
                </div>
                <span class="mono-sm text-muted">Bal: ${log.afterQty}</span>
              </div>
            `).join('') || '<div class="alert-empty">No stock movement logged yet.</div>'}
          </div>
        </article>
      </section>
    `;

    root.querySelectorAll('[data-goto]').forEach((el) => {
      el.addEventListener('click', () => navigate(el.getAttribute('data-goto')));
    });
    root.querySelectorAll('[data-chart-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.dashChartRange = btn.getAttribute('data-chart-range');
        renderCurrentView();
      });
    });
    root.querySelector('#dash-add-product').addEventListener('click', () => openProductModal(null));
    root.querySelectorAll('[data-quick-adjust]').forEach((btn) => {
      btn.addEventListener('click', () => openAdjustModal(btn.getAttribute('data-quick-adjust')));
    });
    root.querySelectorAll('[data-preview-inv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const inv = state.invoices.find((x) => x.id === btn.getAttribute('data-preview-inv'));
        if (inv) openDocumentPreviewModal(inv, 'sale');
      });
    });
  }

  // ---------- 2. STOCK / INVENTORY VIEW (Enhanced from code.html) ----------
  function renderInventory(root) {
    const totalCostVal = state.products.reduce((s, p) => s + p.qty * p.cost, 0);
    const totalRetailVal = state.products.reduce((s, p) => s + p.qty * p.price, 0);
    const alertCount = state.products.filter((p) => getStockStatus(p) !== 'in-stock').length;

    const getFiltered = () => {
      const q = ui.invSearch.trim().toLowerCase();
      return state.products
        .filter((p) => {
          const st = getStockStatus(p);
          const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || (p.hsn || '').toLowerCase().includes(q);
          const matchCat = ui.invCategory === 'all' || p.category === ui.invCategory;
          const matchSt = ui.invStatus === 'all' || st === ui.invStatus;
          return matchQ && matchCat && matchSt;
        })
        .sort((a, b) => {
          const k = ui.invSort.key;
          const dir = ui.invSort.dir === 'asc' ? 1 : -1;
          let va = k === 'stockVal' ? a.qty * a.cost : a[k];
          let vb = k === 'stockVal' ? b.qty * b.cost : b[k];
          if (typeof va === 'string') return va.localeCompare(vb) * dir;
          return ((Number(va) || 0) - (Number(vb) || 0)) * dir;
        });
    };

    const sortArrow = (key) => {
      if (ui.invSort.key !== key) return '<span class="sort-ind">↕</span>';
      return `<span class="sort-ind">${ui.invSort.dir === 'asc' ? '↑' : '↓'}</span>`;
    };

    root.innerHTML = `
      <section class="page-head">
        <div class="page-head-titles">
          <h1 class="page-title">Stock / Inventory</h1>
          <p class="page-sub">Track live quantities, HSN/GST rates, purchase cost, selling price, and audit adjustments</p>
        </div>
        <div class="page-actions">
          <button type="button" id="inv-export-btn" class="btn btn-secondary">
            <span class="material-symbols-outlined" aria-hidden="true">download</span>
            <span>Export CSV</span>
          </button>
          <button type="button" id="inv-adjust-btn" class="btn btn-secondary">
            <span class="material-symbols-outlined text-primary" aria-hidden="true">tune</span>
            <span>Adjust Stock</span>
          </button>
          <button type="button" id="inv-add-btn" class="btn btn-primary">
            <span class="material-symbols-outlined" aria-hidden="true">add</span>
            <span>Add Product</span>
          </button>
        </div>
      </section>

      <section class="kpi-grid cols-4" aria-label="Inventory summary">
        <article class="card-elevated kpi-card">
          <div class="kpi-meta">
            <span class="kpi-label">Active Products</span>
            <span class="kpi-value">${state.products.length} SKUs</span>
            <span class="kpi-sub">${state.categories.length} categories</span>
          </div>
          <span class="kpi-icon tone-teal"><span class="material-symbols-outlined" aria-hidden="true">category</span></span>
        </article>
        <article class="card-elevated kpi-card">
          <div class="kpi-meta">
            <span class="kpi-label">Stock Value (Cost)</span>
            <span class="kpi-value">${formatINR(totalCostVal)}</span>
            <span class="kpi-sub">Capital tied in stock</span>
          </div>
          <span class="kpi-icon tone-info"><span class="material-symbols-outlined" aria-hidden="true">currency_rupee</span></span>
        </article>
        <article class="card-elevated kpi-card">
          <div class="kpi-meta">
            <span class="kpi-label">Retail Value (Est.)</span>
            <span class="kpi-value">${formatINR(totalRetailVal)}</span>
            <span class="kpi-sub">Est. margin: ${formatINR(totalRetailVal - totalCostVal)}</span>
          </div>
          <span class="kpi-icon tone-success"><span class="material-symbols-outlined" aria-hidden="true">sell</span></span>
        </article>
        <article class="card-elevated kpi-card">
          <div class="kpi-meta">
            <span class="kpi-label">Low / Out of Stock</span>
            <span class="kpi-value ${alertCount > 0 ? 'text-error' : 'text-success'}">${alertCount} Items</span>
            <span class="kpi-sub">Click status filter to inspect</span>
          </div>
          <span class="kpi-icon ${alertCount > 0 ? 'tone-error' : 'tone-success'}"><span class="material-symbols-outlined" aria-hidden="true">warning</span></span>
        </article>
      </section>

      <section class="card-elevated toolbar" aria-label="Filter inventory">
        <div class="toolbar-controls">
          <div class="search-input-wrap" style="position:relative;">
            <span class="material-symbols-outlined search-icon" aria-hidden="true">search</span>
            <input id="inv-search" type="search" class="input-field input-search" value="${esc(ui.invSearch)}" placeholder="Filter by product, SKU, or HSN...">
          </div>
          <select id="inv-cat" class="select-field" style="width:auto;min-width:170px;" aria-label="Category filter">
            <option value="all">All Categories</option>
            ${state.categories.map((c) => `<option value="${esc(c)}" ${ui.invCategory === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
          </select>
          <select id="inv-status" class="select-field" style="width:auto;min-width:155px;" aria-label="Status filter">
            <option value="all" ${ui.invStatus === 'all' ? 'selected' : ''}>All Stock Status</option>
            <option value="in-stock" ${ui.invStatus === 'in-stock' ? 'selected' : ''}>In Stock</option>
            <option value="low-stock" ${ui.invStatus === 'low-stock' ? 'selected' : ''}>Low Stock</option>
            <option value="out-of-stock" ${ui.invStatus === 'out-of-stock' ? 'selected' : ''}>Out of Stock</option>
          </select>
        </div>
        <div class="toolbar-meta">
          <span id="inv-count-label" class="body-sm text-muted tabular"></span>
          <button type="button" id="inv-reset-btn" class="link-primary">Reset Filters</button>
        </div>
      </section>

      <section class="card-elevated">
        <div class="table-wrap">
          <table class="data-table wide">
            <thead>
              <tr>
                <th class="is-sortable" data-sort="name">Product &amp; SKU ${sortArrow('name')}</th>
                <th class="is-sortable" data-sort="category">Category ${sortArrow('category')}</th>
                <th class="text-right is-sortable" data-sort="qty">Qty ${sortArrow('qty')}</th>
                <th class="text-right is-sortable" data-sort="cost">Cost ${sortArrow('cost')}</th>
                <th class="text-right is-sortable" data-sort="price">Price ${sortArrow('price')}</th>
                <th class="text-right">GST</th>
                <th class="text-right is-sortable" data-sort="stockVal">Value ${sortArrow('stockVal')}</th>
                <th>Status</th>
                <th class="text-right">Actions</th>
              </tr>
            </thead>
            <tbody id="inv-tbody"></tbody>
          </table>
        </div>
        <div id="inv-empty" class="empty-state" hidden>
          <span class="empty-icon"><span class="material-symbols-outlined" aria-hidden="true">inventory_2</span></span>
          <h2 class="title-lg">No matching products found</h2>
          <p class="body-md text-muted">Try clearing your search or status filters, or add a new product.</p>
          <button type="button" id="inv-empty-reset" class="btn btn-secondary">Clear Filters</button>
        </div>
      </section>
    `;

    const tbody = root.querySelector('#inv-tbody');
    const empty = root.querySelector('#inv-empty');
    const countLabel = root.querySelector('#inv-count-label');

    function paintRows() {
      const list = getFiltered();
      countLabel.textContent = `Showing ${list.length} of ${state.products.length} items`;
      empty.hidden = list.length > 0;
      tbody.innerHTML = list.map((p) => {
        const st = getStockStatus(p);
        const val = p.qty * p.cost;
        return `
          <tr>
            <td>
              <p class="cell-main">${esc(p.name)}</p>
              <p class="cell-sub">${esc(p.sku)} • HSN: ${esc(p.hsn || '—')} • Min: ${p.reorder} ${esc(p.unit)}</p>
            </td>
            <td class="body-md text-muted">${esc(p.category)}</td>
            <td class="text-right mono-md tabular"><strong>${p.qty}</strong> ${esc(p.unit)}</td>
            <td class="text-right mono-md text-muted tabular">${formatINR(p.cost)}</td>
            <td class="text-right mono-md tabular">${formatINR(p.price)}</td>
            <td class="text-right mono-sm text-muted">${p.gst || 0}%</td>
            <td class="text-right mono-md tabular"><strong>${formatINR(val)}</strong></td>
            <td>${stockBadge(st)}</td>
            <td class="text-right">
              <div class="row-actions">
                <button type="button" class="icon-ghost" data-inv-view="${p.id}" aria-label="View ${esc(p.name)}"><span class="material-symbols-outlined" aria-hidden="true">visibility</span></button>
                <button type="button" class="icon-ghost" data-inv-edit="${p.id}" aria-label="Edit ${esc(p.name)}"><span class="material-symbols-outlined" aria-hidden="true">edit</span></button>
                <button type="button" class="icon-ghost danger" data-inv-del="${p.id}" aria-label="Delete ${esc(p.name)}"><span class="material-symbols-outlined" aria-hidden="true">delete</span></button>
                <button type="button" class="btn btn-soft btn-xs" data-inv-adj="${p.id}">Adjust</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
    paintRows();

    root.querySelector('#inv-search').addEventListener('input', (e) => { ui.invSearch = e.target.value; paintRows(); });
    root.querySelector('#inv-cat').addEventListener('change', (e) => { ui.invCategory = e.target.value; paintRows(); });
    root.querySelector('#inv-status').addEventListener('change', (e) => { ui.invStatus = e.target.value; paintRows(); });
    const resetAll = () => { ui.invSearch = ''; ui.invCategory = 'all'; ui.invStatus = 'all'; renderCurrentView(); };
    root.querySelector('#inv-reset-btn').addEventListener('click', resetAll);
    root.querySelector('#inv-empty-reset').addEventListener('click', resetAll);

    root.querySelectorAll('th[data-sort]').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.getAttribute('data-sort');
        if (ui.invSort.key === key) ui.invSort.dir = ui.invSort.dir === 'asc' ? 'desc' : 'asc';
        else ui.invSort = { key, dir: 'asc' };
        renderCurrentView();
      });
    });

    root.querySelector('#inv-add-btn').addEventListener('click', () => openProductModal(null));
    root.querySelector('#inv-adjust-btn').addEventListener('click', () => openAdjustModal(state.products[0] ? state.products[0].id : null));
    root.querySelector('#inv-export-btn').addEventListener('click', () => {
      exportCSV(
        `vyaparledger-inventory-${TODAY_ISO}.csv`,
        ['Product Name', 'SKU', 'HSN', 'Category', 'Qty', 'Unit', 'Purchase Cost', 'Selling Price', 'GST %', 'Reorder Level', 'Stock Value', 'Status'],
        getFiltered().map((p) => [p.name, p.sku, p.hsn || '', p.category, p.qty, p.unit, p.cost, p.price, p.gst || 0, p.reorder, p.qty * p.cost, getStockStatus(p)])
      );
    });

    tbody.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.invView) openProductDetailModal(btn.dataset.invView);
      if (btn.dataset.invEdit) openProductModal(btn.dataset.invEdit);
      if (btn.dataset.invAdj) openAdjustModal(btn.dataset.invAdj);
      if (btn.dataset.invDel) {
        const p = state.products.find((x) => x.id === btn.dataset.invDel);
        if (!p) return;
        confirmDialog({
          title: 'Delete Product?',
          message: `Remove "${p.name}" (${p.sku}) from inventory? Past invoices will keep their recorded line items.`,
          confirmLabel: 'Delete Product',
          onConfirm: () => {
            state.products = state.products.filter((x) => x.id !== p.id);
            saveState();
            showToast(`Deleted ${p.name}`);
            renderCurrentView();
          }
        });
      }
    });
  }

  function openProductModal(productId) {
    const existing = productId ? state.products.find((p) => p.id === productId) : null;
    const isEdit = Boolean(existing);
    const units = ['Nos', 'Pcs', 'Coils', 'Buckets', 'Bags', 'Kg', 'Ltr', 'Box', 'Set', 'Mtr'];
    const gstRates = [0, 5, 12, 18, 28];

    openModal({
      title: isEdit ? 'Edit Product' : 'Add New Product',
      subtitle: isEdit ? `Updating ${existing.sku}` : 'Add product details, HSN code, pricing, and low-stock alert threshold',
      bodyHTML: `
        <form id="prod-form" class="form-grid cols-2" novalidate>
          <label class="field span-2">
            <span class="field-label">Product Name *</span>
            <input id="pf-name" type="text" class="input-field" value="${esc(existing ? existing.name : '')}" placeholder="e.g. Havells 16A Modular Socket" required>
          </label>
          <label class="field">
            <span class="field-label">SKU / Item Code *</span>
            <input id="pf-sku" type="text" class="input-field input-mono" value="${esc(existing ? existing.sku : '')}" placeholder="e.g. SKU-EL-115" required>
          </label>
          <label class="field">
            <span class="field-label">HSN Code</span>
            <input id="pf-hsn" type="text" class="input-field input-mono" value="${esc(existing ? existing.hsn || '' : '')}" placeholder="e.g. 8536">
          </label>
          <label class="field">
            <span class="field-label">Category *</span>
            <select id="pf-cat" class="select-field">
              ${state.categories.map((c) => `<option value="${esc(c)}" ${existing && existing.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </label>
          <label class="field">
            <span class="field-label">Unit *</span>
            <select id="pf-unit" class="select-field">
              ${units.map((u) => `<option value="${u}" ${existing && existing.unit === u ? 'selected' : ''}>${u}</option>`).join('')}
            </select>
          </label>
          <label class="field">
            <span class="field-label">${isEdit ? 'Current Quantity *' : 'Opening Quantity *'}</span>
            <input id="pf-qty" type="number" min="0" class="input-field input-mono" value="${existing ? existing.qty : 0}" required>
          </label>
          <label class="field">
            <span class="field-label">Reorder Level (Alert) *</span>
            <input id="pf-reorder" type="number" min="0" class="input-field input-mono" value="${existing ? existing.reorder : 5}" required>
          </label>
          <label class="field">
            <span class="field-label">Purchase Cost (₹) *</span>
            <input id="pf-cost" type="number" min="0" step="0.01" class="input-field input-mono" value="${existing ? existing.cost : ''}" placeholder="0.00" required>
          </label>
          <label class="field">
            <span class="field-label">Selling Price (₹) *</span>
            <input id="pf-price" type="number" min="0" step="0.01" class="input-field input-mono" value="${existing ? existing.price : ''}" placeholder="0.00" required>
          </label>
          <label class="field">
            <span class="field-label">GST Rate (%)</span>
            <select id="pf-gst" class="select-field">
              ${gstRates.map((r) => `<option value="${r}" ${(existing ? existing.gst : 18) === r ? 'selected' : ''}>${r}% GST</option>`).join('')}
            </select>
          </label>
          <div class="field" style="justify-content:center;">
            <span class="field-label">Estimated Margin</span>
            <p id="pf-margin" class="mono-md text-primary" style="padding:8px 0;">—</p>
          </div>
          <p id="pf-error" class="form-error span-2" hidden></p>
        </form>
      `,
      footerHTML: `
        <button type="button" class="btn btn-secondary" data-modal-cancel>Cancel</button>
        <button type="submit" form="prod-form" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Add Product'}</button>
      `,
      onMount: (body, footer) => {
        footer.querySelector('[data-modal-cancel]').addEventListener('click', closeModal);
        const costIn = body.querySelector('#pf-cost');
        const priceIn = body.querySelector('#pf-price');
        const marginEl = body.querySelector('#pf-margin');
        const updateMargin = () => {
          const c = Number(costIn.value) || 0;
          const p = Number(priceIn.value) || 0;
          if (p > 0) {
            const diff = p - c;
            const pct = c > 0 ? ((diff / c) * 100).toFixed(1) : '—';
            marginEl.textContent = `${formatINR(diff, 2)} (${pct}%)`;
            marginEl.className = 'mono-md ' + (diff >= 0 ? 'text-success' : 'text-error');
          } else {
            marginEl.textContent = '—';
          }
        };
        costIn.addEventListener('input', updateMargin);
        priceIn.addEventListener('input', updateMargin);
        updateMargin();

        body.querySelector('#prod-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const name = body.querySelector('#pf-name').value.trim();
          const sku = body.querySelector('#pf-sku').value.trim().toUpperCase();
          const hsn = body.querySelector('#pf-hsn').value.trim();
          const category = body.querySelector('#pf-cat').value;
          const unit = body.querySelector('#pf-unit').value;
          const qty = Number(body.querySelector('#pf-qty').value);
          const reorder = Number(body.querySelector('#pf-reorder').value);
          const cost = Number(body.querySelector('#pf-cost').value);
          const price = Number(body.querySelector('#pf-price').value);
          const gst = Number(body.querySelector('#pf-gst').value);
          const err = body.querySelector('#pf-error');

          if (!name || !sku || isNaN(qty) || qty < 0 || isNaN(cost) || cost < 0 || isNaN(price) || price < 0) {
            err.textContent = 'Please fill all required fields with valid non-negative values.';
            err.hidden = false;
            return;
          }
          const dup = state.products.find((x) => x.sku.toUpperCase() === sku && (!existing || x.id !== existing.id));
          if (dup) {
            err.textContent = `SKU "${sku}" is already used by ${dup.name}.`;
            err.hidden = false;
            return;
          }

          if (existing) {
            const diff = qty - existing.qty;
            Object.assign(existing, { name, sku, hsn, category, unit, qty, reorder, cost, price, gst });
            if (diff !== 0) {
              state.stockLogs.unshift({
                id: uid('log'),
                date: TODAY_ISO,
                productId: existing.id,
                productName: existing.name,
                type: 'adjustment',
                change: diff,
                afterQty: qty,
                reason: 'Manual Edit',
                notes: 'Updated via Edit Product dialog'
              });
            }
            showToast(`Updated ${name}`);
          } else {
            const np = { id: uid('p'), name, sku, hsn, category, unit, qty, reorder, cost, price, gst };
            state.products.unshift(np);
            if (qty > 0) {
              state.stockLogs.unshift({
                id: uid('log'),
                date: TODAY_ISO,
                productId: np.id,
                productName: np.name,
                type: 'opening',
                change: qty,
                afterQty: qty,
                reason: 'Opening Stock',
                notes: 'Initial entry'
              });
            }
            showToast(`Added ${name} to inventory`);
          }
          saveState();
          closeModal();
          renderCurrentView();
        });
      }
    });
  }

  function openAdjustModal(productId) {
    if (!state.products.length) {
      showToast('Add a product first before adjusting stock.', 'warning');
      return;
    }
    const selId = productId || state.products[0].id;
    openModal({
      title: 'Manual Stock Adjustment',
      subtitle: 'Update available quantity with a tracked audit reason',
      size: 'sm',
      bodyHTML: `
        <form id="adj-form" class="form-grid" novalidate>
          <label class="field">
            <span class="field-label">Select Product</span>
            <select id="adj-prod" class="select-field">
              ${state.products.map((p) => `<option value="${p.id}" ${p.id === selId ? 'selected' : ''}>${esc(p.name)} (${p.qty} ${esc(p.unit)})</option>`).join('')}
            </select>
          </label>
          <div class="form-grid cols-2">
            <label class="field">
              <span class="field-label">Adjustment Type</span>
              <select id="adj-type" class="select-field">
                <option value="add">Add Stock (+)</option>
                <option value="reduce">Reduce Stock (−)</option>
              </select>
            </label>
            <label class="field">
              <span class="field-label">Quantity *</span>
              <input id="adj-qty" type="number" min="1" class="input-field input-mono" placeholder="e.g. 5" required>
            </label>
          </div>
          <div class="form-grid cols-2">
            <label class="field">
              <span class="field-label">Reason</span>
              <select id="adj-reason" class="select-field">
                <option>Stock Count Correction</option>
                <option>Quick Restock</option>
                <option>Damaged Goods</option>
                <option>Customer Return</option>
                <option>Supplier Return</option>
                <option>Other</option>
              </select>
            </label>
            <label class="field">
              <span class="field-label">Date</span>
              <input id="adj-date" type="date" class="input-field input-mono" value="${TODAY_ISO}" required>
            </label>
          </div>
          <label class="field">
            <span class="field-label">Notes (Optional)</span>
            <textarea id="adj-notes" class="textarea-field" placeholder="e.g. Found 2 extra units during shelf count"></textarea>
          </label>
          <p id="adj-error" class="form-error" hidden></p>
        </form>
      `,
      footerHTML: `
        <button type="button" class="btn btn-secondary" data-modal-cancel>Cancel</button>
        <button type="submit" form="adj-form" class="btn btn-primary">Confirm Adjustment</button>
      `,
      onMount: (body, footer) => {
        footer.querySelector('[data-modal-cancel]').addEventListener('click', closeModal);
        body.querySelector('#adj-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const prod = state.products.find((x) => x.id === body.querySelector('#adj-prod').value);
          const type = body.querySelector('#adj-type').value;
          const qty = Number(body.querySelector('#adj-qty').value);
          const reason = body.querySelector('#adj-reason').value;
          const date = body.querySelector('#adj-date').value || TODAY_ISO;
          const notes = body.querySelector('#adj-notes').value.trim();
          const err = body.querySelector('#adj-error');

          if (!prod || !qty || qty <= 0) {
            err.textContent = 'Enter a valid quantity greater than 0.';
            err.hidden = false;
            return;
          }
          if (type === 'reduce' && qty > prod.qty) {
            err.textContent = `Cannot reduce by ${qty} — only ${prod.qty} ${prod.unit} available.`;
            err.hidden = false;
            return;
          }
          const delta = type === 'add' ? qty : -qty;
          prod.qty += delta;
          state.stockLogs.unshift({
            id: uid('log'),
            date,
            productId: prod.id,
            productName: prod.name,
            type: 'adjustment',
            change: delta,
            afterQty: prod.qty,
            reason,
            notes
          });
          saveState();
          closeModal();
          showToast(`Stock updated for ${prod.name} (New qty: ${prod.qty} ${prod.unit})`);
          renderCurrentView();
        });
      }
    });
  }

  function openProductDetailModal(productId) {
    const p = state.products.find((x) => x.id === productId);
    if (!p) return;
    const logs = state.stockLogs.filter((l) => l.productId === p.id).slice(0, 6);
    const margin = p.price - p.cost;
    const marginPct = p.cost > 0 ? ((margin / p.cost) * 100).toFixed(1) : '—';

    openModal({
      title: p.name,
      subtitle: `${p.sku} • ${p.category} • HSN: ${p.hsn || '—'}`,
      bodyHTML: `
        <div style="display:flex;align-items:center;justify-content:space-between;">
          ${stockBadge(getStockStatus(p))}
          <span class="mono-sm text-muted">GST Slab: ${p.gst || 0}%</span>
        </div>
        <div class="kv-grid">
          <div><p class="kv-label">Available Stock</p><p class="kv-value">${p.qty} ${esc(p.unit)}</p></div>
          <div><p class="kv-label">Reorder Threshold</p><p class="kv-value">${p.reorder} ${esc(p.unit)}</p></div>
          <div><p class="kv-label">Purchase Cost</p><p class="kv-value">${formatINR(p.cost, 2)}</p></div>
          <div><p class="kv-label">Selling Price</p><p class="kv-value">${formatINR(p.price, 2)}</p></div>
          <div><p class="kv-label">Unit Margin</p><p class="kv-value ${margin >= 0 ? 'text-success' : 'text-error'}">${formatINR(margin, 2)} (${marginPct}%)</p></div>
          <div><p class="kv-label">Total Stock Value</p><p class="kv-value">${formatINR(p.qty * p.cost)}</p></div>
        </div>
        <div>
          <h3 class="label-md" style="margin-bottom:8px;">Recent Stock History</h3>
          <div class="card-elevated" style="box-shadow:none;">
            ${logs.length === 0
              ? '<p class="body-sm text-muted" style="padding:12px;">No stock movements recorded yet for this item.</p>'
              : logs.map((l) => `
                  <div class="stack-item" style="padding:9px 12px;">
                    <div>
                      <p class="body-sm"><strong>${esc(l.reason)}</strong></p>
                      <p class="cell-sub">${formatDate(l.date)}${l.notes ? ' • ' + esc(l.notes) : ''}</p>
                    </div>
                    <div style="text-align:right;">
                      <span class="pill ${l.change >= 0 ? 'pill-success' : 'pill-warning'} mono-sm">${l.change >= 0 ? '+' + l.change : l.change}</span>
                      <p class="cell-sub">Bal: ${l.afterQty}</p>
                    </div>
                  </div>
                `).join('')}
          </div>
        </div>
      `,
      footerHTML: `
        <button type="button" class="btn btn-secondary" id="det-edit-btn">Edit Product</button>
        <button type="button" class="btn btn-primary" id="det-adj-btn">Adjust Stock</button>
      `,
      onMount: (_, footer) => {
        footer.querySelector('#det-edit-btn').addEventListener('click', () => { closeModal(); openProductModal(p.id); });
        footer.querySelector('#det-adj-btn').addEventListener('click', () => { closeModal(); openAdjustModal(p.id); });
      }
    });
  }

  // ---------- 3. ADD STOCK FROM SUPPLIER (PURCHASE ENTRY) ----------
  function renderAddPurchase(root) {
    if (!ui.purchaseDraft) ui.purchaseDraft = getFreshPurchaseDraft();
    const draft = ui.purchaseDraft;

    const recalcTotals = () => {
      const totals = computeDocTotals(draft.items, 0, draft.taxType, 'cost');
      if (draft.paidMode === 'full') draft.paidAmount = totals.grandTotal;
      else if (draft.paidMode === 'unpaid') draft.paidAmount = 0;
      const box = root.querySelector('#pur-totals-box');
      if (box) {
        box.innerHTML = `
          <div class="totals-row"><span>Subtotal</span><strong>${formatINR(totals.subtotal, 2)}</strong></div>
          ${draft.taxType === 'inter'
            ? `<div class="totals-row"><span>IGST</span><strong>${formatINR(totals.igst, 2)}</strong></div>`
            : `<div class="totals-row"><span>CGST</span><strong>${formatINR(totals.cgst, 2)}</strong></div>
               <div class="totals-row"><span>SGST</span><strong>${formatINR(totals.sgst, 2)}</strong></div>`}
          <div class="totals-row totals-grand"><span>Grand Total</span><strong>${formatINR(totals.grandTotal, 2)}</strong></div>
          <div class="totals-row"><span>Balance Payable</span><strong class="${totals.grandTotal - draft.paidAmount > 0 ? 'text-warning' : 'text-success'}">${formatINR(Math.max(0, totals.grandTotal - draft.paidAmount), 2)}</strong></div>
        `;
      }
      const paidInput = root.querySelector('#pur-paid-amt');
      if (paidInput && draft.paidMode !== 'partial') paidInput.value = draft.paidAmount.toFixed(2);
      return totals;
    };

    root.innerHTML = `
      <section class="page-head">
        <div class="page-head-titles">
          <h1 class="page-title">Add Stock from Supplier</h1>
          <p class="page-sub">Record a supplier purchase bill — inventory quantities and cost prices update automatically</p>
        </div>
        <div class="page-actions">
          <a href="#purchase-bills" class="btn btn-secondary">
            <span class="material-symbols-outlined" aria-hidden="true">description</span>
            <span>View Purchase Bills</span>
          </a>
        </div>
      </section>

      <div class="grid-builder">
        <section class="card-elevated card-pad" style="display:flex;flex-direction:column;gap:16px;">
          <div class="form-grid cols-2">
            <div class="field">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="field-label">Supplier *</span>
                <button type="button" id="pur-quick-sup" class="link-primary">+ Quick Add</button>
              </div>
              <select id="pur-supplier" class="select-field">
                ${state.suppliers.length === 0 ? '<option value="">No suppliers — add one</option>' : state.suppliers.map((s) => `<option value="${s.id}" ${draft.supplierId === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
              </select>
            </div>
            <label class="field">
              <span class="field-label">Supplier Bill No. *</span>
              <input id="pur-billno" type="text" class="input-field input-mono" value="${esc(draft.billNo)}" placeholder="e.g. PB-2026-105">
            </label>
            <label class="field">
              <span class="field-label">Bill Date *</span>
              <input id="pur-date" type="date" class="input-field input-mono" value="${esc(draft.date)}">
            </label>
            <label class="field">
              <span class="field-label">GST Type</span>
              <select id="pur-taxtype" class="select-field">
                <option value="intra" ${draft.taxType === 'intra' ? 'selected' : ''}>Intra-State (CGST + SGST)</option>
                <option value="inter" ${draft.taxType === 'inter' ? 'selected' : ''}>Inter-State (IGST)</option>
              </select>
            </label>
          </div>

          <div class="table-wrap" style="border:1px solid var(--border);border-radius:var(--radius);">
            <table class="line-items-table">
              <thead>
                <tr>
                  <th style="width:40%;">Product</th>
                  <th style="width:14%;">Qty</th>
                  <th style="width:18%;">Unit Cost (₹)</th>
                  <th style="width:13%;">GST %</th>
                  <th style="width:15%;" class="text-right">Line Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody id="pur-items-body"></tbody>
            </table>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <button type="button" id="pur-add-line" class="btn btn-soft btn-sm">
              <span class="material-symbols-outlined" aria-hidden="true">add</span>
              <span>Add Item Row</span>
            </button>
            <button type="button" id="pur-new-prod" class="link-primary">+ Create New Product</button>
          </div>

          <label class="field">
            <span class="field-label">Notes / Transporter / Reference</span>
            <textarea id="pur-notes" class="textarea-field" placeholder="Optional delivery or bill notes">${esc(draft.notes)}</textarea>
          </label>
        </section>

        <aside class="card-elevated card-pad" style="display:flex;flex-direction:column;gap:14px;">
          <h2 class="title-lg">Bill Summary</h2>
          <div id="pur-totals-box" class="totals-panel"></div>

          <label class="field">
            <span class="field-label">Payment Status</span>
            <select id="pur-paid-mode" class="select-field">
              <option value="full" ${draft.paidMode === 'full' ? 'selected' : ''}>Paid in Full</option>
              <option value="partial" ${draft.paidMode === 'partial' ? 'selected' : ''}>Partial Payment</option>
              <option value="unpaid" ${draft.paidMode === 'unpaid' ? 'selected' : ''}>Unpaid / On Credit</option>
            </select>
          </label>

          <label class="field" id="pur-paid-wrap" ${draft.paidMode === 'partial' ? '' : 'hidden'}>
            <span class="field-label">Amount Paid Now (₹)</span>
            <input id="pur-paid-amt" type="number" min="0" step="0.01" class="input-field input-mono" value="${draft.paidAmount}">
          </label>

          <p id="pur-error" class="form-error" hidden></p>

          <button type="button" id="pur-save-btn" class="btn btn-primary" style="width:100%;">
            <span class="material-symbols-outlined" aria-hidden="true">check_circle</span>
            <span>Save Purchase &amp; Update Stock</span>
          </button>
        </aside>
      </div>
    `;

    const bodyEl = root.querySelector('#pur-items-body');
    function paintLines() {
      bodyEl.innerHTML = draft.items.map((row, idx) => {
        const lineAmt = (Number(row.qty) || 0) * (Number(row.cost) || 0) * (1 + (Number(row.gst) || 0) / 100);
        return `
          <tr>
            <td>
              <select class="select-field input-sm" data-pur-prod="${idx}">
                ${state.products.map((p) => `<option value="${p.id}" ${row.productId === p.id ? 'selected' : ''}>${esc(p.name)} (${p.qty} ${esc(p.unit)})</option>`).join('')}
              </select>
            </td>
            <td><input type="number" min="1" class="input-field input-sm input-mono" data-pur-qty="${idx}" value="${row.qty}"></td>
            <td><input type="number" min="0" step="0.01" class="input-field input-sm input-mono" data-pur-cost="${idx}" value="${row.cost}"></td>
            <td>
              <select class="select-field input-sm" data-pur-gst="${idx}">
                ${[0, 5, 12, 18, 28].map((r) => `<option value="${r}" ${Number(row.gst) === r ? 'selected' : ''}>${r}%</option>`).join('')}
              </select>
            </td>
            <td class="text-right mono-sm" style="padding-top:14px;"><strong>${formatINR(lineAmt, 2)}</strong></td>
            <td class="text-right">
              <button type="button" class="icon-ghost danger" data-pur-rm="${idx}" aria-label="Remove row" ${draft.items.length === 1 ? 'disabled' : ''}>
                <span class="material-symbols-outlined" aria-hidden="true">delete</span>
              </button>
            </td>
          </tr>
        `;
      }).join('');
      recalcTotals();
    }
    paintLines();

    root.querySelector('#pur-supplier').addEventListener('change', (e) => { draft.supplierId = e.target.value; });
    root.querySelector('#pur-billno').addEventListener('input', (e) => { draft.billNo = e.target.value; });
    root.querySelector('#pur-date').addEventListener('change', (e) => { draft.date = e.target.value; });
    root.querySelector('#pur-taxtype').addEventListener('change', (e) => { draft.taxType = e.target.value; recalcTotals(); });
    root.querySelector('#pur-notes').addEventListener('input', (e) => { draft.notes = e.target.value; });
    root.querySelector('#pur-paid-mode').addEventListener('change', (e) => {
      draft.paidMode = e.target.value;
      root.querySelector('#pur-paid-wrap').hidden = draft.paidMode !== 'partial';
      recalcTotals();
    });
    root.querySelector('#pur-paid-amt').addEventListener('input', (e) => {
      draft.paidAmount = Number(e.target.value) || 0;
      recalcTotals();
    });

    bodyEl.addEventListener('change', (e) => {
      if (e.target.dataset.purProd !== undefined) {
        const i = Number(e.target.dataset.purProd);
        const p = state.products.find((x) => x.id === e.target.value);
        if (p) {
          draft.items[i].productId = p.id;
          draft.items[i].cost = p.cost;
          draft.items[i].gst = p.gst || 18;
          paintLines();
        }
      }
      if (e.target.dataset.purGst !== undefined) {
        draft.items[Number(e.target.dataset.purGst)].gst = Number(e.target.value);
        paintLines();
      }
    });
    bodyEl.addEventListener('input', (e) => {
      const idx = e.target.dataset.purQty !== undefined ? Number(e.target.dataset.purQty) : (e.target.dataset.purCost !== undefined ? Number(e.target.dataset.purCost) : -1);
      if (idx < 0) return;
      if (e.target.dataset.purQty !== undefined) draft.items[idx].qty = Number(e.target.value) || 0;
      if (e.target.dataset.purCost !== undefined) draft.items[idx].cost = Number(e.target.value) || 0;
      const row = draft.items[idx];
      const tr = e.target.closest('tr');
      const totalCell = tr && tr.querySelector('td.text-right.mono-sm strong');
      if (totalCell) totalCell.textContent = formatINR((Number(row.qty) || 0) * (Number(row.cost) || 0) * (1 + (Number(row.gst) || 0) / 100), 2);
      recalcTotals();
    });
    bodyEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pur-rm]');
      if (!btn || draft.items.length <= 1) return;
      draft.items.splice(Number(btn.dataset.purRm), 1);
      paintLines();
    });

    root.querySelector('#pur-add-line').addEventListener('click', () => {
      const p = state.products[0];
      if (!p) { showToast('Create a product first.', 'warning'); return; }
      draft.items.push({ productId: p.id, qty: 1, cost: p.cost, gst: p.gst || 18 });
      paintLines();
    });
    root.querySelector('#pur-quick-sup').addEventListener('click', () => openSupplierModal(null, (s) => { draft.supplierId = s.id; renderCurrentView(); }));
    root.querySelector('#pur-new-prod').addEventListener('click', () => openProductModal(null));

    root.querySelector('#pur-save-btn').addEventListener('click', () => {
      const err = root.querySelector('#pur-error');
      const sup = state.suppliers.find((s) => s.id === draft.supplierId);
      if (!sup) { err.textContent = 'Please select or add a supplier.'; err.hidden = false; return; }
      if (!draft.billNo.trim()) { err.textContent = 'Enter a supplier bill number.'; err.hidden = false; return; }
      const validLines = draft.items.filter((x) => x.productId && x.qty > 0);
      if (!validLines.length) { err.textContent = 'Add at least one item with quantity greater than 0.'; err.hidden = false; return; }

      const lineRecords = validLines.map((row) => {
        const p = state.products.find((x) => x.id === row.productId);
        return { productId: p.id, name: p.name, sku: p.sku, hsn: p.hsn || '', unit: p.unit, qty: Number(row.qty), cost: Number(row.cost), gst: Number(row.gst) };
      });
      const totals = computeDocTotals(lineRecords, 0, draft.taxType, 'cost');
      const paid = draft.paidMode === 'full' ? totals.grandTotal : draft.paidMode === 'unpaid' ? 0 : Math.min(totals.grandTotal, Math.max(0, round2(draft.paidAmount)));

      const newBill = {
        id: uid('pur'),
        billNo: draft.billNo.trim(),
        supplierId: sup.id,
        supplierName: sup.name,
        date: draft.date || TODAY_ISO,
        taxType: draft.taxType,
        paidAmount: paid,
        notes: draft.notes.trim(),
        items: lineRecords,
        subtotal: totals.subtotal,
        taxTotal: totals.taxTotal,
        grandTotal: totals.grandTotal
      };

      // Update inventory & stock logs
      lineRecords.forEach((lr) => {
        const p = state.products.find((x) => x.id === lr.productId);
        if (!p) return;
        p.qty += lr.qty;
        p.cost = lr.cost;
        state.stockLogs.unshift({
          id: uid('log'),
          date: newBill.date,
          productId: p.id,
          productName: p.name,
          type: 'purchase',
          change: +lr.qty,
          afterQty: p.qty,
          reason: `Supplier Bill ${newBill.billNo}`,
          notes: sup.name
        });
      });

      state.purchases.unshift(newBill);
      state.settings.nextPurchaseSeq = (state.settings.nextPurchaseSeq || 105) + 1;
      ui.purchaseDraft = null;
      saveState();
      showToast(`Purchase ${newBill.billNo} saved — stock increased!`);
      navigate('purchase-bills');
      openDocumentPreviewModal(newBill, 'purchase');
    });
  }

  // ---------- 4. SALES BILLING VIEW ----------
  function renderSalesBilling(root) {
    if (!ui.saleDraft) ui.saleDraft = getFreshSaleDraft();
    const draft = ui.saleDraft;

    const recalcTotals = () => {
      const totals = computeDocTotals(draft.items, draft.discount, draft.taxType, 'price');
      if (draft.paidMode === 'full') draft.paidAmount = totals.grandTotal;
      else if (draft.paidMode === 'unpaid') draft.paidAmount = 0;
      const box = root.querySelector('#sale-totals-box');
      if (box) {
        box.innerHTML = `
          <div class="totals-row"><span>Subtotal</span><strong>${formatINR(totals.subtotal, 2)}</strong></div>
          ${totals.discount > 0 ? `<div class="totals-row"><span>Discount</span><strong>−${formatINR(totals.discount, 2)}</strong></div>` : ''}
          <div class="totals-row"><span>Taxable Value</span><strong>${formatINR(totals.taxable, 2)}</strong></div>
          ${draft.taxType === 'inter'
            ? `<div class="totals-row"><span>IGST</span><strong>${formatINR(totals.igst, 2)}</strong></div>`
            : `<div class="totals-row"><span>CGST</span><strong>${formatINR(totals.cgst, 2)}</strong></div>
               <div class="totals-row"><span>SGST</span><strong>${formatINR(totals.sgst, 2)}</strong></div>`}
          <div class="totals-row totals-grand"><span>Grand Total</span><strong>${formatINR(totals.grandTotal, 2)}</strong></div>
          <div class="totals-row"><span>Balance Due</span><strong class="${totals.grandTotal - draft.paidAmount > 0 ? 'text-error' : 'text-success'}">${formatINR(Math.max(0, totals.grandTotal - draft.paidAmount), 2)}</strong></div>
        `;
      }
      const paidInput = root.querySelector('#sale-paid-amt');
      if (paidInput && draft.paidMode !== 'partial') paidInput.value = draft.paidAmount.toFixed(2);
      return totals;
    };

    const nextInvNo = (state.settings.invoicePrefix || 'INV-2026-') + String(state.settings.nextInvoiceSeq || 413).padStart(4, '0');
    const filteredInvs = state.invoices.filter((inv) => {
      const q = ui.saleSearch.trim().toLowerCase();
      const matchQ = !q || inv.number.toLowerCase().includes(q) || inv.customerName.toLowerCase().includes(q);
      const matchSt = ui.saleFilter === 'all' || payStatus(inv) === ui.saleFilter;
      return matchQ && matchSt;
    });

    root.innerHTML = `
      <section class="page-head">
        <div class="page-head-titles">
          <h1 class="page-title">Sales Billing</h1>
          <p class="page-sub">Create GST Tax Invoices (${esc(nextInvNo)}), deduct stock automatically, and print crisp A4 bills</p>
        </div>
        <div class="page-actions">
          <button type="button" id="sales-export-btn" class="btn btn-secondary">
            <span class="material-symbols-outlined" aria-hidden="true">download</span>
            <span>Export Invoices CSV</span>
          </button>
        </div>
      </section>

      <div class="grid-builder">
        <section class="card-elevated card-pad" style="display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <h2 class="title-lg">New GST Invoice</h2>
            <span class="pill pill-teal mono-sm">${esc(nextInvNo)}</span>
          </div>

          <div class="form-grid cols-2">
            <div class="field">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="field-label">Customer</span>
                <button type="button" id="sale-quick-cust" class="link-primary">+ Quick Add</button>
              </div>
              <select id="sale-customer" class="select-field">
                <option value="">Walk-in / Cash Customer</option>
                ${state.customers.map((c) => `<option value="${c.id}" ${draft.customerId === c.id ? 'selected' : ''}>${esc(c.name)} (${esc(c.state)})</option>`).join('')}
              </select>
            </div>
            <label class="field">
              <span class="field-label">Tax Type</span>
              <select id="sale-taxtype" class="select-field">
                <option value="intra" ${draft.taxType === 'intra' ? 'selected' : ''}>Intra-State (CGST + SGST)</option>
                <option value="inter" ${draft.taxType === 'inter' ? 'selected' : ''}>Inter-State (IGST)</option>
              </select>
            </label>
            <label class="field">
              <span class="field-label">Invoice Date</span>
              <input id="sale-date" type="date" class="input-field input-mono" value="${esc(draft.date)}">
            </label>
            <label class="field">
              <span class="field-label">Due Date</span>
              <input id="sale-duedate" type="date" class="input-field input-mono" value="${esc(draft.dueDate)}">
            </label>
          </div>

          <div class="table-wrap" style="border:1px solid var(--border);border-radius:var(--radius);">
            <table class="line-items-table">
              <thead>
                <tr>
                  <th style="width:40%;">Product (Available Stock)</th>
                  <th style="width:14%;">Qty</th>
                  <th style="width:18%;">Rate (₹)</th>
                  <th style="width:13%;">GST %</th>
                  <th style="width:15%;" class="text-right">Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody id="sale-items-body"></tbody>
            </table>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <button type="button" id="sale-add-line" class="btn btn-soft btn-sm">
              <span class="material-symbols-outlined" aria-hidden="true">add</span>
              <span>Add Item Row</span>
            </button>
            <span class="body-sm text-muted">Out-of-stock items are highlighted and protected from overselling.</span>
          </div>

          <label class="field">
            <span class="field-label">Invoice Notes / Delivery Address</span>
            <input id="sale-notes" type="text" class="input-field" value="${esc(draft.notes)}" placeholder="e.g. Site delivery, Vehicle no., PO reference">
          </label>
        </section>

        <aside class="card-elevated card-pad" style="display:flex;flex-direction:column;gap:14px;">
          <h2 class="title-lg">Invoice Totals</h2>
          <label class="field">
            <span class="field-label">Bill Discount (₹)</span>
            <input id="sale-discount" type="number" min="0" step="0.01" class="input-field input-mono" value="${draft.discount}">
          </label>

          <div id="sale-totals-box" class="totals-panel"></div>

          <div class="form-grid cols-2">
            <label class="field">
              <span class="field-label">Payment Mode</span>
              <select id="sale-paymode" class="select-field">
                <option ${draft.paymentMode === 'Cash' ? 'selected' : ''}>Cash</option>
                <option ${draft.paymentMode === 'UPI' ? 'selected' : ''}>UPI</option>
                <option ${draft.paymentMode === 'Bank Transfer' ? 'selected' : ''}>Bank Transfer</option>
                <option ${draft.paymentMode === 'Credit' ? 'selected' : ''}>Credit</option>
              </select>
            </label>
            <label class="field">
              <span class="field-label">Payment Status</span>
              <select id="sale-paid-mode" class="select-field">
                <option value="full" ${draft.paidMode === 'full' ? 'selected' : ''}>Paid</option>
                <option value="partial" ${draft.paidMode === 'partial' ? 'selected' : ''}>Partial</option>
                <option value="unpaid" ${draft.paidMode === 'unpaid' ? 'selected' : ''}>Unpaid</option>
              </select>
            </label>
          </div>

          <label class="field" id="sale-paid-wrap" ${draft.paidMode === 'partial' ? '' : 'hidden'}>
            <span class="field-label">Received Amount (₹)</span>
            <input id="sale-paid-amt" type="number" min="0" step="0.01" class="input-field input-mono" value="${draft.paidAmount}">
          </label>

          <p id="sale-error" class="form-error" hidden></p>

          <button type="button" id="sale-save-btn" class="btn btn-primary" style="width:100%;">
            <span class="material-symbols-outlined" aria-hidden="true">print</span>
            <span>Generate &amp; Preview GST Bill</span>
          </button>
        </aside>
      </div>

      <!-- Recent Sales Invoices Table -->
      <section class="card-elevated">
        <header class="card-header">
          <div>
            <h2 class="title-lg">All Sales Invoices (${state.invoices.length})</h2>
            <p class="body-sm text-muted">Search, collect pending dues, or reprint GST tax invoices</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <input id="sale-search" type="search" class="input-field input-sm" style="width:210px;" value="${esc(ui.saleSearch)}" placeholder="Search bill no. or customer...">
            <select id="sale-filter" class="select-field input-sm" style="width:130px;">
              <option value="all" ${ui.saleFilter === 'all' ? 'selected' : ''}>All Status</option>
              <option value="paid" ${ui.saleFilter === 'paid' ? 'selected' : ''}>Paid</option>
              <option value="partial" ${ui.saleFilter === 'partial' ? 'selected' : ''}>Partial</option>
              <option value="unpaid" ${ui.saleFilter === 'unpaid' ? 'selected' : ''}>Unpaid</option>
              <option value="overdue" ${ui.saleFilter === 'overdue' ? 'selected' : ''}>Overdue</option>
            </select>
          </div>
        </header>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Invoice No.</th>
                <th>Customer</th>
                <th>Date</th>
                <th class="text-right">Grand Total</th>
                <th class="text-right">Balance Due</th>
                <th>Status</th>
                <th class="text-right">Actions</th>
              </tr>
            </thead>
            <tbody id="sales-list-tbody">
              ${filteredInvs.length === 0
                ? '<tr><td colspan="7" class="text-center text-muted" style="padding:28px;">No matching invoices found.</td></tr>'
                : filteredInvs.map((inv) => {
                    const due = Math.max(0, round2(inv.grandTotal - (inv.paidAmount || 0)));
                    const st = payStatus(inv);
                    return `
                      <tr>
                        <td class="mono-sm"><strong>${esc(inv.number)}</strong><p class="cell-sub">${inv.taxType === 'inter' ? 'IGST' : 'CGST+SGST'}</p></td>
                        <td class="body-md"><strong>${esc(inv.customerName)}</strong><p class="cell-sub">${esc(inv.paymentMode || '—')}</p></td>
                        <td class="mono-sm text-muted">${formatDate(inv.date)}</td>
                        <td class="text-right mono-md tabular"><strong>${formatINR(inv.grandTotal, 2)}</strong></td>
                        <td class="text-right mono-md tabular ${due > 0 ? 'text-error' : 'text-success'}">${formatINR(due, 2)}</td>
                        <td>${payBadge(st)}</td>
                        <td class="text-right">
                          <div class="row-actions">
                            ${due > 0 ? `<button type="button" class="btn btn-soft btn-xs" data-inv-pay="${inv.id}">Collect</button>` : ''}
                            <button type="button" class="icon-ghost" data-inv-view="${inv.id}" aria-label="View and print ${esc(inv.number)}"><span class="material-symbols-outlined" aria-hidden="true">print</span></button>
                            <button type="button" class="icon-ghost danger" data-inv-del="${inv.id}" aria-label="Delete ${esc(inv.number)}"><span class="material-symbols-outlined" aria-hidden="true">delete</span></button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    const bodyEl = root.querySelector('#sale-items-body');
    function paintLines() {
      bodyEl.innerHTML = draft.items.map((row, idx) => {
        const lineAmt = (Number(row.qty) || 0) * (Number(row.price) || 0) * (1 + (Number(row.gst) || 0) / 100);
        return `
          <tr>
            <td>
              <select class="select-field input-sm" data-s-prod="${idx}">
                ${state.products.map((p) => `<option value="${p.id}" ${row.productId === p.id ? 'selected' : ''}>${esc(p.name)} — ${p.qty} ${esc(p.unit)} left</option>`).join('')}
              </select>
            </td>
            <td><input type="number" min="1" class="input-field input-sm input-mono" data-s-qty="${idx}" value="${row.qty}"></td>
            <td><input type="number" min="0" step="0.01" class="input-field input-sm input-mono" data-s-price="${idx}" value="${row.price}"></td>
            <td>
              <select class="select-field input-sm" data-s-gst="${idx}">
                ${[0, 5, 12, 18, 28].map((r) => `<option value="${r}" ${Number(row.gst) === r ? 'selected' : ''}>${r}%</option>`).join('')}
              </select>
            </td>
            <td class="text-right mono-sm" style="padding-top:14px;"><strong>${formatINR(lineAmt, 2)}</strong></td>
            <td class="text-right">
              <button type="button" class="icon-ghost danger" data-s-rm="${idx}" aria-label="Remove row" ${draft.items.length === 1 ? 'disabled' : ''}>
                <span class="material-symbols-outlined" aria-hidden="true">delete</span>
              </button>
            </td>
          </tr>
        `;
      }).join('');
      recalcTotals();
    }
    paintLines();

    root.querySelector('#sale-customer').addEventListener('change', (e) => {
      draft.customerId = e.target.value;
      const c = state.customers.find((x) => x.id === draft.customerId);
      if (c && c.state && state.settings.state) {
        draft.taxType = c.state.toLowerCase() === state.settings.state.toLowerCase() ? 'intra' : 'inter';
        root.querySelector('#sale-taxtype').value = draft.taxType;
        recalcTotals();
      }
    });
    root.querySelector('#sale-taxtype').addEventListener('change', (e) => { draft.taxType = e.target.value; recalcTotals(); });
    root.querySelector('#sale-date').addEventListener('change', (e) => { draft.date = e.target.value; });
    root.querySelector('#sale-duedate').addEventListener('change', (e) => { draft.dueDate = e.target.value; });
    root.querySelector('#sale-notes').addEventListener('input', (e) => { draft.notes = e.target.value; });
    root.querySelector('#sale-discount').addEventListener('input', (e) => { draft.discount = Number(e.target.value) || 0; recalcTotals(); });
    root.querySelector('#sale-paymode').addEventListener('change', (e) => { draft.paymentMode = e.target.value; });
    root.querySelector('#sale-paid-mode').addEventListener('change', (e) => {
      draft.paidMode = e.target.value;
      root.querySelector('#sale-paid-wrap').hidden = draft.paidMode !== 'partial';
      recalcTotals();
    });
    root.querySelector('#sale-paid-amt').addEventListener('input', (e) => { draft.paidAmount = Number(e.target.value) || 0; recalcTotals(); });

    bodyEl.addEventListener('change', (e) => {
      if (e.target.dataset.sProd !== undefined) {
        const i = Number(e.target.dataset.sProd);
        const p = state.products.find((x) => x.id === e.target.value);
        if (p) {
          draft.items[i].productId = p.id;
          draft.items[i].price = p.price;
          draft.items[i].gst = p.gst || 18;
          paintLines();
        }
      }
      if (e.target.dataset.sGst !== undefined) {
        draft.items[Number(e.target.dataset.sGst)].gst = Number(e.target.value);
        paintLines();
      }
    });
    bodyEl.addEventListener('input', (e) => {
      const idx = e.target.dataset.sQty !== undefined ? Number(e.target.dataset.sQty) : (e.target.dataset.sPrice !== undefined ? Number(e.target.dataset.sPrice) : -1);
      if (idx < 0) return;
      if (e.target.dataset.sQty !== undefined) draft.items[idx].qty = Number(e.target.value) || 0;
      if (e.target.dataset.sPrice !== undefined) draft.items[idx].price = Number(e.target.value) || 0;
      const row = draft.items[idx];
      const tr = e.target.closest('tr');
      const totalCell = tr && tr.querySelector('td.text-right.mono-sm strong');
      if (totalCell) totalCell.textContent = formatINR((Number(row.qty) || 0) * (Number(row.price) || 0) * (1 + (Number(row.gst) || 0) / 100), 2);
      recalcTotals();
    });
    bodyEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-s-rm]');
      if (!btn || draft.items.length <= 1) return;
      draft.items.splice(Number(btn.dataset.sRm), 1);
      paintLines();
    });

    root.querySelector('#sale-add-line').addEventListener('click', () => {
      const p = state.products.find((x) => x.qty > 0) || state.products[0];
      if (!p) { showToast('Add a product first.', 'warning'); return; }
      draft.items.push({ productId: p.id, qty: 1, price: p.price, gst: p.gst || 18 });
      paintLines();
    });
    root.querySelector('#sale-quick-cust').addEventListener('click', () => openCustomerModal(null, (c) => { draft.customerId = c.id; renderCurrentView(); }));

    root.querySelector('#sale-save-btn').addEventListener('click', () => {
      const err = root.querySelector('#sale-error');
      const validLines = draft.items.filter((x) => x.productId && x.qty > 0);
      if (!validLines.length) { err.textContent = 'Add at least one product with quantity greater than 0.'; err.hidden = false; return; }

      // Validate aggregate stock per product
      const reqByProd = {};
      validLines.forEach((l) => { reqByProd[l.productId] = (reqByProd[l.productId] || 0) + Number(l.qty); });
      for (const pid of Object.keys(reqByProd)) {
        const p = state.products.find((x) => x.id === pid);
        if (!p || reqByProd[pid] > p.qty) {
          err.textContent = `Insufficient stock for ${p ? p.name : 'selected item'} — available: ${p ? p.qty : 0} ${p ? p.unit : ''}.`;
          err.hidden = false;
          return;
        }
      }

      const cust = state.customers.find((c) => c.id === draft.customerId);
      const lineRecords = validLines.map((row) => {
        const p = state.products.find((x) => x.id === row.productId);
        return { productId: p.id, name: p.name, sku: p.sku, hsn: p.hsn || '', unit: p.unit, qty: Number(row.qty), price: Number(row.price), cost: p.cost, gst: Number(row.gst) };
      });
      const totals = computeDocTotals(lineRecords, draft.discount, draft.taxType, 'price');
      const paid = draft.paidMode === 'full' ? totals.grandTotal : draft.paidMode === 'unpaid' ? 0 : Math.min(totals.grandTotal, Math.max(0, round2(draft.paidAmount)));

      const newInv = {
        id: uid('inv'),
        number: nextInvNo,
        customerId: cust ? cust.id : '',
        customerName: cust ? cust.name : 'Walk-in Customer',
        date: draft.date || TODAY_ISO,
        dueDate: draft.dueDate || TODAY_ISO,
        taxType: draft.taxType,
        paymentMode: draft.paymentMode,
        discount: totals.discount,
        paidAmount: paid,
        notes: draft.notes.trim(),
        items: lineRecords,
        subtotal: totals.subtotal,
        taxTotal: totals.taxTotal,
        grandTotal: totals.grandTotal
      };

      lineRecords.forEach((lr) => {
        const p = state.products.find((x) => x.id === lr.productId);
        if (!p) return;
        p.qty -= lr.qty;
        state.stockLogs.unshift({
          id: uid('log'),
          date: newInv.date,
          productId: p.id,
          productName: p.name,
          type: 'sale',
          change: -lr.qty,
          afterQty: p.qty,
          reason: `Invoice ${newInv.number}`,
          notes: newInv.customerName
        });
      });

      state.invoices.unshift(newInv);
      state.settings.nextInvoiceSeq = (state.settings.nextInvoiceSeq || 413) + 1;
      ui.saleDraft = null;
      saveState();
      showToast(`Invoice ${newInv.number} created — stock deducted!`);
      renderCurrentView();
      openDocumentPreviewModal(newInv, 'sale');
    });

    root.querySelector('#sale-search').addEventListener('input', (e) => { ui.saleSearch = e.target.value; renderCurrentView(); });
    root.querySelector('#sale-filter').addEventListener('change', (e) => { ui.saleFilter = e.target.value; renderCurrentView(); });
    root.querySelector('#sales-export-btn').addEventListener('click', () => {
      exportCSV(
        `vyaparledger-invoices-${TODAY_ISO}.csv`,
        ['Invoice No', 'Customer', 'Date', 'Due Date', 'Tax Type', 'Subtotal', 'Discount', 'GST', 'Grand Total', 'Paid', 'Balance', 'Status'],
        state.invoices.map((i) => [i.number, i.customerName, i.date, i.dueDate, i.taxType, i.subtotal, i.discount || 0, i.taxTotal, i.grandTotal, i.paidAmount || 0, Math.max(0, i.grandTotal - (i.paidAmount || 0)), payStatus(i)])
      );
    });

    root.querySelector('#sales-list-tbody').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.invView) {
        const inv = state.invoices.find((x) => x.id === btn.dataset.invView);
        if (inv) openDocumentPreviewModal(inv, 'sale');
      } else if (btn.dataset.invPay) {
        const inv = state.invoices.find((x) => x.id === btn.dataset.invPay);
        if (inv) openPaymentModal(inv, 'sale');
      } else if (btn.dataset.invDel) {
        const inv = state.invoices.find((x) => x.id === btn.dataset.invDel);
        if (!inv) return;
        confirmDialog({
          title: `Delete ${inv.number}?`,
          message: 'Deleting this invoice will also restore its sold item quantities back to inventory.',
          confirmLabel: 'Delete & Restore Stock',
          onConfirm: () => {
            inv.items.forEach((lr) => {
              const p = state.products.find((x) => x.id === lr.productId);
              if (p) {
                p.qty += lr.qty;
                state.stockLogs.unshift({
                  id: uid('log'), date: TODAY_ISO, productId: p.id, productName: p.name,
                  type: 'adjustment', change: +lr.qty, afterQty: p.qty, reason: `Reversed ${inv.number}`, notes: 'Invoice deleted'
                });
              }
            });
            state.invoices = state.invoices.filter((x) => x.id !== inv.id);
            saveState();
            showToast(`Deleted ${inv.number} and restored stock`);
            renderCurrentView();
          }
        });
      }
    });
  }

  // ---------- 5. CUSTOMERS VIEW ----------
  function renderCustomers(root) {
    const custStats = (id) => {
      const invs = state.invoices.filter((i) => i.customerId === id);
      const billed = invs.reduce((s, i) => s + i.grandTotal, 0);
      const paid = invs.reduce((s, i) => s + (i.paidAmount || 0), 0);
      return { count: invs.length, billed, paid, due: Math.max(0, round2(billed - paid)), invs };
    };
    const totalBilled = state.customers.reduce((s, c) => s + custStats(c.id).billed, 0);
    const totalDue = state.customers.reduce((s, c) => s + custStats(c.id).due, 0);

    const list = state.customers.filter((c) => {
      const q = ui.custSearch.trim().toLowerCase();
      const matchQ = !q || c.name.toLowerCase().includes(q) || (c.phone || '').includes(q) || (c.gstin || '').toLowerCase().includes(q);
      const due = custStats(c.id).due;
      const matchF = ui.custFilter === 'all' || (ui.custFilter === 'due' ? due > 0 : due <= 0);
      return matchQ && matchF;
    });

    root.innerHTML = `
      <section class="page-head">
        <div class="page-head-titles">
          <h1 class="page-title">Customers</h1>
          <p class="page-sub">Manage party profiles, GSTINs, credit limits, and collect pending balances</p>
        </div>
        <div class="page-actions">
          <button type="button" id="cust-export-btn" class="btn btn-secondary"><span class="material-symbols-outlined" aria-hidden="true">download</span><span>Export CSV</span></button>
          <button type="button" id="cust-add-btn" class="btn btn-primary"><span class="material-symbols-outlined" aria-hidden="true">person_add</span><span>Add Customer</span></button>
        </div>
      </section>

      <section class="kpi-grid cols-3">
        <article class="card-elevated kpi-card">
          <div class="kpi-meta"><span class="kpi-label">Total Customers</span><span class="kpi-value">${state.customers.length}</span></div>
          <span class="kpi-icon tone-teal"><span class="material-symbols-outlined" aria-hidden="true">group</span></span>
        </article>
        <article class="card-elevated kpi-card">
          <div class="kpi-meta"><span class="kpi-label">Total Billed</span><span class="kpi-value">${formatINR(totalBilled)}</span></div>
          <span class="kpi-icon tone-info"><span class="material-symbols-outlined" aria-hidden="true">receipt_long</span></span>
        </article>
        <article class="card-elevated kpi-card">
          <div class="kpi-meta"><span class="kpi-label">Pending Receivable</span><span class="kpi-value ${totalDue > 0 ? 'text-warning' : 'text-success'}">${formatINR(totalDue)}</span></div>
          <span class="kpi-icon tone-warning"><span class="material-symbols-outlined" aria-hidden="true">payments</span></span>
        </article>
      </section>

      <section class="card-elevated toolbar">
        <div class="toolbar-controls">
          <div class="search-input-wrap" style="position:relative;">
            <span class="material-symbols-outlined search-icon" aria-hidden="true">search</span>
            <input id="cust-search" type="search" class="input-field input-search" value="${esc(ui.custSearch)}" placeholder="Search name, phone, or GSTIN...">
          </div>
          <select id="cust-filter" class="select-field" style="width:auto;min-width:150px;">
            <option value="all" ${ui.custFilter === 'all' ? 'selected' : ''}>All Customers</option>
            <option value="due" ${ui.custFilter === 'due' ? 'selected' : ''}>Has Pending Due</option>
            <option value="clear" ${ui.custFilter === 'clear' ? 'selected' : ''}>Cleared (₹0 Due)</option>
          </select>
        </div>
        <span class="body-sm text-muted">Showing ${list.length} of ${state.customers.length}</span>
      </section>

      <section class="card-elevated">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Customer &amp; GSTIN</th>
                <th>Phone / State</th>
                <th class="text-right">Bills</th>
                <th class="text-right">Total Billed</th>
                <th class="text-right">Pending Due</th>
                <th class="text-right">Actions</th>
              </tr>
            </thead>
            <tbody id="cust-tbody">
              ${list.length === 0
                ? '<tr><td colspan="6" class="text-center text-muted" style="padding:28px;">No matching customers found.</td></tr>'
                : list.map((c) => {
                    const st = custStats(c.id);
                    return `
                      <tr>
                        <td><p class="cell-main">${esc(c.name)}</p><p class="cell-sub">${esc(c.gstin || 'Unregistered')} • ${esc(c.address || '')}</p></td>
                        <td class="mono-sm">${esc(c.phone || '—')}<p class="cell-sub">${esc(c.state || '')}</p></td>
                        <td class="text-right mono-sm">${st.count}</td>
                        <td class="text-right mono-md tabular">${formatINR(st.billed)}</td>
                        <td class="text-right mono-md tabular ${st.due > 0 ? 'text-error' : 'text-success'}"><strong>${formatINR(st.due)}</strong></td>
                        <td class="text-right">
                          <div class="row-actions">
                            <button type="button" class="btn btn-soft btn-xs" data-cust-ledger="${c.id}">Ledger</button>
                            <button type="button" class="icon-ghost" data-cust-edit="${c.id}" aria-label="Edit ${esc(c.name)}"><span class="material-symbols-outlined" aria-hidden="true">edit</span></button>
                            <button type="button" class="icon-ghost danger" data-cust-del="${c.id}" aria-label="Delete ${esc(c.name)}"><span class="material-symbols-outlined" aria-hidden="true">delete</span></button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    root.querySelector('#cust-search').addEventListener('input', (e) => { ui.custSearch = e.target.value; renderCurrentView(); });
    root.querySelector('#cust-filter').addEventListener('change', (e) => { ui.custFilter = e.target.value; renderCurrentView(); });
    root.querySelector('#cust-add-btn').addEventListener('click', () => openCustomerModal(null));
    root.querySelector('#cust-export-btn').addEventListener('click', () => {
      exportCSV('vyaparledger-customers.csv', ['Name', 'Phone', 'GSTIN', 'State', 'Address', 'Total Billed', 'Pending Due'],
        state.customers.map((c) => { const st = custStats(c.id); return [c.name, c.phone, c.gstin, c.state, c.address, st.billed, st.due]; }));
    });
    root.querySelector('#cust-tbody').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.custEdit) openCustomerModal(btn.dataset.custEdit);
      if (btn.dataset.custLedger) {
        const c = state.customers.find((x) => x.id === btn.dataset.custLedger);
        if (!c) return;
        const st = custStats(c.id);
        openModal({
          title: `Ledger — ${c.name}`,
          subtitle: `${c.phone || ''} • GSTIN: ${c.gstin || 'N/A'} • Pending: ${formatINR(st.due, 2)}`,
          size: 'lg',
          bodyHTML: st.invs.length === 0
            ? '<p class="body-md text-muted">No invoices recorded for this customer yet.</p>'
            : `<div class="table-wrap"><table class="data-table compact"><thead><tr><th>Invoice</th><th>Date</th><th class="text-right">Total</th><th class="text-right">Due</th><th>Status</th><th class="text-right">Action</th></tr></thead><tbody>
                ${st.invs.map((inv) => {
                  const due = Math.max(0, round2(inv.grandTotal - (inv.paidAmount || 0)));
                  return `<tr><td class="mono-sm"><strong>${esc(inv.number)}</strong></td><td class="mono-sm">${formatDate(inv.date)}</td><td class="text-right mono-sm">${formatINR(inv.grandTotal, 2)}</td><td class="text-right mono-sm ${due > 0 ? 'text-error' : 'text-success'}">${formatINR(due, 2)}</td><td>${payBadge(payStatus(inv))}</td><td class="text-right">${due > 0 ? `<button type="button" class="btn btn-soft btn-xs" data-led-pay="${inv.id}">Collect</button>` : `<button type="button" class="btn btn-secondary btn-xs" data-led-view="${inv.id}">Print</button>`}</td></tr>`;
                }).join('')}
              </tbody></table></div>`,
          onMount: (body) => {
            body.querySelectorAll('[data-led-pay]').forEach((b) => b.addEventListener('click', () => {
              const inv = state.invoices.find((x) => x.id === b.dataset.ledPay);
              if (inv) openPaymentModal(inv, 'sale');
            }));
            body.querySelectorAll('[data-led-view]').forEach((b) => b.addEventListener('click', () => {
              const inv = state.invoices.find((x) => x.id === b.dataset.ledView);
              if (inv) openDocumentPreviewModal(inv, 'sale');
            }));
          }
        });
      }
      if (btn.dataset.custDel) {
        const c = state.customers.find((x) => x.id === btn.dataset.custDel);
        if (!c) return;
        confirmDialog({
          title: `Delete ${c.name}?`,
          message: 'Remove this customer profile? Existing invoices keep the customer name.',
          confirmLabel: 'Delete Customer',
          onConfirm: () => { state.customers = state.customers.filter((x) => x.id !== c.id); saveState(); showToast(`Deleted ${c.name}`); renderCurrentView(); }
        });
      }
    });
  }

  function openCustomerModal(custId, onSaved) {
    const existing = custId ? state.customers.find((c) => c.id === custId) : null;
    openModal({
      title: existing ? 'Edit Customer' : 'Add Customer',
      size: 'sm',
      bodyHTML: `
        <form id="cust-form" class="form-grid cols-2" novalidate>
          <label class="field span-2"><span class="field-label">Customer / Firm Name *</span><input id="cf-name" class="input-field" value="${esc(existing ? existing.name : '')}" required></label>
          <label class="field"><span class="field-label">Phone Number</span><input id="cf-phone" class="input-field input-mono" value="${esc(existing ? existing.phone || '' : '')}"></label>
          <label class="field"><span class="field-label">GSTIN</span><input id="cf-gstin" class="input-field input-mono" value="${esc(existing ? existing.gstin || '' : '')}" placeholder="Optional"></label>
          <label class="field"><span class="field-label">State</span><input id="cf-state" class="input-field" value="${esc(existing ? existing.state || state.settings.state : state.settings.state)}"></label>
          <label class="field"><span class="field-label">Credit Limit (₹)</span><input id="cf-limit" type="number" min="0" class="input-field input-mono" value="${existing ? existing.creditLimit || 0 : 50000}"></label>
          <label class="field span-2"><span class="field-label">Address</span><input id="cf-addr" class="input-field" value="${esc(existing ? existing.address || '' : '')}"></label>
          <p id="cf-err" class="form-error span-2" hidden></p>
        </form>
      `,
      footerHTML: `<button type="button" class="btn btn-secondary" data-modal-cancel>Cancel</button><button type="submit" form="cust-form" class="btn btn-primary">${existing ? 'Save Changes' : 'Add Customer'}</button>`,
      onMount: (body, footer) => {
        footer.querySelector('[data-modal-cancel]').addEventListener('click', closeModal);
        body.querySelector('#cust-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const name = body.querySelector('#cf-name').value.trim();
          if (!name) { const er = body.querySelector('#cf-err'); er.textContent = 'Customer name is required.'; er.hidden = false; return; }
          const data = {
            name,
            phone: body.querySelector('#cf-phone').value.trim(),
            gstin: body.querySelector('#cf-gstin').value.trim().toUpperCase(),
            state: body.querySelector('#cf-state').value.trim() || state.settings.state,
            creditLimit: Number(body.querySelector('#cf-limit').value) || 0,
            address: body.querySelector('#cf-addr').value.trim()
          };
          let saved;
          if (existing) { Object.assign(existing, data); saved = existing; showToast(`Updated ${name}`); }
          else { saved = { id: uid('c'), ...data }; state.customers.unshift(saved); showToast(`Added ${name}`); }
          saveState();
          closeModal();
          if (onSaved) onSaved(saved); else renderCurrentView();
        });
      }
    });
  }

  // ---------- 6. SUPPLIERS VIEW ----------
  function renderSuppliers(root) {
    const supStats = (id) => {
      const bills = state.purchases.filter((p) => p.supplierId === id);
      const total = bills.reduce((s, p) => s + p.grandTotal, 0);
      const paid = bills.reduce((s, p) => s + (p.paidAmount || 0), 0);
      return { count: bills.length, total, paid, due: Math.max(0, round2(total - paid)), bills };
    };
    const totalBought = state.suppliers.reduce((s, sup) => s + supStats(sup.id).total, 0);
    const totalPayable = state.suppliers.reduce((s, sup) => s + supStats(sup.id).due, 0);
    const list = state.suppliers.filter((s) => {
      const q = ui.supSearch.trim().toLowerCase();
      return !q || s.name.toLowerCase().includes(q) || (s.contact || '').toLowerCase().includes(q) || (s.gstin || '').toLowerCase().includes(q);
    });

    root.innerHTML = `
      <section class="page-head">
        <div class="page-head-titles">
          <h1 class="page-title">Suppliers</h1>
          <p class="page-sub">Track vendor contacts, GST details, purchase history, and pending payables</p>
        </div>
        <div class="page-actions">
          <button type="button" id="sup-export-btn" class="btn btn-secondary"><span class="material-symbols-outlined" aria-hidden="true">download</span><span>Export CSV</span></button>
          <button type="button" id="sup-add-btn" class="btn btn-primary"><span class="material-symbols-outlined" aria-hidden="true">add_business</span><span>Add Supplier</span></button>
        </div>
      </section>

      <section class="kpi-grid cols-3">
        <article class="card-elevated kpi-card"><div class="kpi-meta"><span class="kpi-label">Active Suppliers</span><span class="kpi-value">${state.suppliers.length}</span></div><span class="kpi-icon tone-teal"><span class="material-symbols-outlined" aria-hidden="true">storefront</span></span></article>
        <article class="card-elevated kpi-card"><div class="kpi-meta"><span class="kpi-label">Total Purchased</span><span class="kpi-value">${formatINR(totalBought)}</span></div><span class="kpi-icon tone-info"><span class="material-symbols-outlined" aria-hidden="true">local_shipping</span></span></article>
        <article class="card-elevated kpi-card"><div class="kpi-meta"><span class="kpi-label">Total Payable</span><span class="kpi-value ${totalPayable > 0 ? 'text-warning' : 'text-success'}">${formatINR(totalPayable)}</span></div><span class="kpi-icon tone-warning"><span class="material-symbols-outlined" aria-hidden="true">account_balance</span></span></article>
      </section>

      <section class="card-elevated toolbar">
        <div class="search-input-wrap" style="position:relative;max-width:340px;">
          <span class="material-symbols-outlined search-icon" aria-hidden="true">search</span>
          <input id="sup-search" type="search" class="input-field input-search" value="${esc(ui.supSearch)}" placeholder="Search supplier, contact, or GSTIN...">
        </div>
        <span class="body-sm text-muted">Showing ${list.length} of ${state.suppliers.length}</span>
      </section>

      <section class="card-elevated">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Supplier &amp; GSTIN</th>
                <th>Contact Person</th>
                <th class="text-right">Bills</th>
                <th class="text-right">Total Purchased</th>
                <th class="text-right">Payable Due</th>
                <th class="text-right">Actions</th>
              </tr>
            </thead>
            <tbody id="sup-tbody">
              ${list.length === 0
                ? '<tr><td colspan="6" class="text-center text-muted" style="padding:28px;">No matching suppliers found.</td></tr>'
                : list.map((s) => {
                    const st = supStats(s.id);
                    return `
                      <tr>
                        <td><p class="cell-main">${esc(s.name)}</p><p class="cell-sub">${esc(s.gstin || '—')} • ${esc(s.address || '')}</p></td>
                        <td class="body-md">${esc(s.contact || '—')}<p class="cell-sub">${esc(s.phone || '')}</p></td>
                        <td class="text-right mono-sm">${st.count}</td>
                        <td class="text-right mono-md tabular">${formatINR(st.total)}</td>
                        <td class="text-right mono-md tabular ${st.due > 0 ? 'text-warning' : 'text-success'}"><strong>${formatINR(st.due)}</strong></td>
                        <td class="text-right">
                          <div class="row-actions">
                            <button type="button" class="btn btn-soft btn-xs" data-sup-ledger="${s.id}">Ledger</button>
                            <button type="button" class="icon-ghost" data-sup-edit="${s.id}" aria-label="Edit ${esc(s.name)}"><span class="material-symbols-outlined" aria-hidden="true">edit</span></button>
                            <button type="button" class="icon-ghost danger" data-sup-del="${s.id}" aria-label="Delete ${esc(s.name)}"><span class="material-symbols-outlined" aria-hidden="true">delete</span></button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    root.querySelector('#sup-search').addEventListener('input', (e) => { ui.supSearch = e.target.value; renderCurrentView(); });
    root.querySelector('#sup-add-btn').addEventListener('click', () => openSupplierModal(null));
    root.querySelector('#sup-export-btn').addEventListener('click', () => {
      exportCSV('vyaparledger-suppliers.csv', ['Name', 'Contact', 'Phone', 'GSTIN', 'State', 'Total Purchased', 'Payable Due'],
        state.suppliers.map((s) => { const st = supStats(s.id); return [s.name, s.contact, s.phone, s.gstin, s.state, st.total, st.due]; }));
    });
    root.querySelector('#sup-tbody').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.supEdit) openSupplierModal(btn.dataset.supEdit);
      if (btn.dataset.supLedger) {
        const s = state.suppliers.find((x) => x.id === btn.dataset.supLedger);
        if (!s) return;
        const st = supStats(s.id);
        openModal({
          title: `Supplier Ledger — ${s.name}`,
          subtitle: `Payable: ${formatINR(st.due, 2)} • Total bills: ${st.count}`,
          size: 'lg',
          bodyHTML: st.bills.length === 0
            ? '<p class="body-md text-muted">No purchase bills recorded for this supplier yet.</p>'
            : `<div class="table-wrap"><table class="data-table compact"><thead><tr><th>Bill No.</th><th>Date</th><th class="text-right">Total</th><th class="text-right">Due</th><th>Status</th><th class="text-right">Action</th></tr></thead><tbody>
                ${st.bills.map((b) => {
                  const due = Math.max(0, round2(b.grandTotal - (b.paidAmount || 0)));
                  return `<tr><td class="mono-sm"><strong>${esc(b.billNo)}</strong></td><td class="mono-sm">${formatDate(b.date)}</td><td class="text-right mono-sm">${formatINR(b.grandTotal, 2)}</td><td class="text-right mono-sm ${due > 0 ? 'text-warning' : 'text-success'}">${formatINR(due, 2)}</td><td>${payBadge(payStatus(b))}</td><td class="text-right">${due > 0 ? `<button type="button" class="btn btn-soft btn-xs" data-spay="${b.id}">Pay</button>` : `<button type="button" class="btn btn-secondary btn-xs" data-sview="${b.id}">Print</button>`}</td></tr>`;
                }).join('')}
              </tbody></table></div>`,
          onMount: (body) => {
            body.querySelectorAll('[data-spay]').forEach((b) => b.addEventListener('click', () => {
              const bill = state.purchases.find((x) => x.id === b.dataset.spay);
              if (bill) openPaymentModal(bill, 'purchase');
            }));
            body.querySelectorAll('[data-sview]').forEach((b) => b.addEventListener('click', () => {
              const bill = state.purchases.find((x) => x.id === b.dataset.sview);
              if (bill) openDocumentPreviewModal(bill, 'purchase');
            }));
          }
        });
      }
      if (btn.dataset.supDel) {
        const s = state.suppliers.find((x) => x.id === btn.dataset.supDel);
        if (!s) return;
        confirmDialog({
          title: `Delete ${s.name}?`,
          message: 'Remove this supplier from your list? Historical purchase bills remain intact.',
          confirmLabel: 'Delete Supplier',
          onConfirm: () => { state.suppliers = state.suppliers.filter((x) => x.id !== s.id); saveState(); showToast(`Deleted ${s.name}`); renderCurrentView(); }
        });
      }
    });
  }

  function openSupplierModal(supId, onSaved) {
    const existing = supId ? state.suppliers.find((s) => s.id === supId) : null;
    openModal({
      title: existing ? 'Edit Supplier' : 'Add Supplier',
      size: 'sm',
      bodyHTML: `
        <form id="sup-form" class="form-grid cols-2" novalidate>
          <label class="field span-2"><span class="field-label">Supplier / Company Name *</span><input id="sf-name" class="input-field" value="${esc(existing ? existing.name : '')}" required></label>
          <label class="field"><span class="field-label">Contact Person</span><input id="sf-contact" class="input-field" value="${esc(existing ? existing.contact || '' : '')}"></label>
          <label class="field"><span class="field-label">Phone Number</span><input id="sf-phone" class="input-field input-mono" value="${esc(existing ? existing.phone || '' : '')}"></label>
          <label class="field"><span class="field-label">GSTIN</span><input id="sf-gstin" class="input-field input-mono" value="${esc(existing ? existing.gstin || '' : '')}"></label>
          <label class="field"><span class="field-label">State</span><input id="sf-state" class="input-field" value="${esc(existing ? existing.state || state.settings.state : state.settings.state)}"></label>
          <label class="field span-2"><span class="field-label">Address</span><input id="sf-addr" class="input-field" value="${esc(existing ? existing.address || '' : '')}"></label>
          <p id="sf-err" class="form-error span-2" hidden></p>
        </form>
      `,
      footerHTML: `<button type="button" class="btn btn-secondary" data-modal-cancel>Cancel</button><button type="submit" form="sup-form" class="btn btn-primary">${existing ? 'Save Changes' : 'Add Supplier'}</button>`,
      onMount: (body, footer) => {
        footer.querySelector('[data-modal-cancel]').addEventListener('click', closeModal);
        body.querySelector('#sup-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const name = body.querySelector('#sf-name').value.trim();
          if (!name) { const er = body.querySelector('#sf-err'); er.textContent = 'Supplier name is required.'; er.hidden = false; return; }
          const data = {
            name,
            contact: body.querySelector('#sf-contact').value.trim(),
            phone: body.querySelector('#sf-phone').value.trim(),
            gstin: body.querySelector('#sf-gstin').value.trim().toUpperCase(),
            state: body.querySelector('#sf-state').value.trim() || state.settings.state,
            address: body.querySelector('#sf-addr').value.trim()
          };
          let saved;
          if (existing) { Object.assign(existing, data); saved = existing; showToast(`Updated ${name}`); }
          else { saved = { id: uid('s'), ...data }; state.suppliers.unshift(saved); showToast(`Added ${name}`); }
          saveState();
          closeModal();
          if (onSaved) onSaved(saved); else renderCurrentView();
        });
      }
    });
  }

  // ---------- 7. PURCHASE BILLS VIEW ----------
  function renderPurchaseBills(root) {
    const totalPur = state.purchases.reduce((s, p) => s + p.grandTotal, 0);
    const totalPaid = state.purchases.reduce((s, p) => s + (p.paidAmount || 0), 0);
    const totalDue = Math.max(0, round2(totalPur - totalPaid));
    const list = state.purchases.filter((b) => {
      const q = ui.billSearch.trim().toLowerCase();
      const matchQ = !q || b.billNo.toLowerCase().includes(q) || b.supplierName.toLowerCase().includes(q);
      const matchF = ui.billFilter === 'all' || payStatus(b) === ui.billFilter;
      return matchQ && matchF;
    });

    root.innerHTML = `
      <section class="page-head">
        <div class="page-head-titles">
          <h1 class="page-title">Purchase Bills</h1>
          <p class="page-sub">Review all supplier stock-in bills, input GST credits, and pending payments</p>
        </div>
        <div class="page-actions">
          <button type="button" id="pb-export-btn" class="btn btn-secondary"><span class="material-symbols-outlined" aria-hidden="true">download</span><span>Export CSV</span></button>
          <a href="#add-purchase" class="btn btn-primary"><span class="material-symbols-outlined" aria-hidden="true">add</span><span>New Purchase Bill</span></a>
        </div>
      </section>

      <section class="kpi-grid cols-3">
        <article class="card-elevated kpi-card"><div class="kpi-meta"><span class="kpi-label">Total Purchase Value</span><span class="kpi-value">${formatINR(totalPur)}</span></div><span class="kpi-icon tone-teal"><span class="material-symbols-outlined" aria-hidden="true">description</span></span></article>
        <article class="card-elevated kpi-card"><div class="kpi-meta"><span class="kpi-label">Paid to Suppliers</span><span class="kpi-value text-success">${formatINR(totalPaid)}</span></div><span class="kpi-icon tone-success"><span class="material-symbols-outlined" aria-hidden="true">check_circle</span></span></article>
        <article class="card-elevated kpi-card"><div class="kpi-meta"><span class="kpi-label">Pending Payable</span><span class="kpi-value ${totalDue > 0 ? 'text-warning' : 'text-success'}">${formatINR(totalDue)}</span></div><span class="kpi-icon tone-warning"><span class="material-symbols-outlined" aria-hidden="true">schedule</span></span></article>
      </section>

      <section class="card-elevated toolbar">
        <div class="toolbar-controls">
          <div class="search-input-wrap" style="position:relative;">
            <span class="material-symbols-outlined search-icon" aria-hidden="true">search</span>
            <input id="pb-search" type="search" class="input-field input-search" value="${esc(ui.billSearch)}" placeholder="Search bill no. or supplier...">
          </div>
          <select id="pb-filter" class="select-field" style="width:auto;min-width:150px;">
            <option value="all" ${ui.billFilter === 'all' ? 'selected' : ''}>All Status</option>
            <option value="paid" ${ui.billFilter === 'paid' ? 'selected' : ''}>Paid</option>
            <option value="partial" ${ui.billFilter === 'partial' ? 'selected' : ''}>Partial</option>
            <option value="unpaid" ${ui.billFilter === 'unpaid' ? 'selected' : ''}>Unpaid</option>
          </select>
        </div>
        <span class="body-sm text-muted">Showing ${list.length} of ${state.purchases.length}</span>
      </section>

      <section class="card-elevated">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Bill No.</th>
                <th>Supplier</th>
                <th>Date</th>
                <th class="text-right">GST Input</th>
                <th class="text-right">Grand Total</th>
                <th class="text-right">Balance</th>
                <th>Status</th>
                <th class="text-right">Actions</th>
              </tr>
            </thead>
            <tbody id="pb-tbody">
              ${list.length === 0
                ? '<tr><td colspan="8" class="text-center text-muted" style="padding:28px;">No matching purchase bills found.</td></tr>'
                : list.map((b) => {
                    const due = Math.max(0, round2(b.grandTotal - (b.paidAmount || 0)));
                    return `
                      <tr>
                        <td class="mono-sm"><strong>${esc(b.billNo)}</strong></td>
                        <td class="body-md"><strong>${esc(b.supplierName)}</strong><p class="cell-sub">${b.items.length} line item(s)</p></td>
                        <td class="mono-sm text-muted">${formatDate(b.date)}</td>
                        <td class="text-right mono-sm text-muted">${formatINR(b.taxTotal, 2)}</td>
                        <td class="text-right mono-md tabular"><strong>${formatINR(b.grandTotal, 2)}</strong></td>
                        <td class="text-right mono-md tabular ${due > 0 ? 'text-warning' : 'text-success'}">${formatINR(due, 2)}</td>
                        <td>${payBadge(payStatus(b))}</td>
                        <td class="text-right">
                          <div class="row-actions">
                            ${due > 0 ? `<button type="button" class="btn btn-soft btn-xs" data-pb-pay="${b.id}">Pay</button>` : ''}
                            <button type="button" class="icon-ghost" data-pb-view="${b.id}" aria-label="View ${esc(b.billNo)}"><span class="material-symbols-outlined" aria-hidden="true">print</span></button>
                            <button type="button" class="icon-ghost danger" data-pb-del="${b.id}" aria-label="Delete ${esc(b.billNo)}"><span class="material-symbols-outlined" aria-hidden="true">delete</span></button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    root.querySelector('#pb-search').addEventListener('input', (e) => { ui.billSearch = e.target.value; renderCurrentView(); });
    root.querySelector('#pb-filter').addEventListener('change', (e) => { ui.billFilter = e.target.value; renderCurrentView(); });
    root.querySelector('#pb-export-btn').addEventListener('click', () => {
      exportCSV('vyaparledger-purchase-bills.csv', ['Bill No', 'Supplier', 'Date', 'Subtotal', 'GST Input', 'Grand Total', 'Paid', 'Balance', 'Status'],
        state.purchases.map((b) => [b.billNo, b.supplierName, b.date, b.subtotal, b.taxTotal, b.grandTotal, b.paidAmount || 0, Math.max(0, b.grandTotal - (b.paidAmount || 0)), payStatus(b)]));
    });
    root.querySelector('#pb-tbody').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.dataset.pbView) {
        const b = state.purchases.find((x) => x.id === btn.dataset.pbView);
        if (b) openDocumentPreviewModal(b, 'purchase');
      } else if (btn.dataset.pbPay) {
        const b = state.purchases.find((x) => x.id === btn.dataset.pbPay);
        if (b) openPaymentModal(b, 'purchase');
      } else if (btn.dataset.pbDel) {
        const b = state.purchases.find((x) => x.id === btn.dataset.pbDel);
        if (!b) return;
        confirmDialog({
          title: `Delete ${b.billNo}?`,
          message: 'This removes the purchase bill record from your list (inventory counts stay unchanged unless manually adjusted).',
          confirmLabel: 'Delete Bill',
          onConfirm: () => { state.purchases = state.purchases.filter((x) => x.id !== b.id); saveState(); showToast(`Deleted ${b.billNo}`); renderCurrentView(); }
        });
      }
    });
  }

  // ---------- 8. REPORTS VIEW ----------
  function renderReports(root) {
    const cutoff = ui.reportRange === '30d'
      ? new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10)
      : ui.reportRange === 'month'
        ? TODAY_ISO.slice(0, 7) + '-01'
        : '0000-01-01';

    const invs = state.invoices.filter((i) => i.date >= cutoff);
    const purs = state.purchases.filter((p) => p.date >= cutoff);

    const salesExTax = invs.reduce((s, i) => s + (i.subtotal - (i.discount || 0)), 0);
    const outputGst = invs.reduce((s, i) => s + i.taxTotal, 0);
    const purExTax = purs.reduce((s, p) => s + p.subtotal, 0);
    const inputGst = purs.reduce((s, p) => s + p.taxTotal, 0);
    const netGst = round2(outputGst - inputGst);

    const cogs = invs.reduce((sum, inv) => {
      return sum + inv.items.reduce((ls, it) => {
        const prod = state.products.find((p) => p.id === it.productId);
        const unitCost = it.cost != null ? it.cost : (prod ? prod.cost : 0);
        return ls + unitCost * it.qty;
      }, 0);
    }, 0);
    const grossProfit = round2(salesExTax - cogs);

    // Rate-wise GST summary
    const slabs = {};
    [0, 5, 12, 18, 28].forEach((r) => { slabs[r] = { taxable: 0, cgst: 0, sgst: 0, igst: 0 }; });
    invs.forEach((inv) => {
      const ratio = inv.subtotal > 0 ? (inv.subtotal - (inv.discount || 0)) / inv.subtotal : 0;
      inv.items.forEach((it) => {
        const r = Number(it.gst) || 0;
        if (!slabs[r]) slabs[r] = { taxable: 0, cgst: 0, sgst: 0, igst: 0 };
        const taxBase = (it.qty * it.price) * ratio;
        const taxAmt = taxBase * (r / 100);
        slabs[r].taxable += taxBase;
        if (inv.taxType === 'inter') slabs[r].igst += taxAmt;
        else { slabs[r].cgst += taxAmt / 2; slabs[r].sgst += taxAmt / 2; }
      });
    });

    // Category valuation
    const catTotals = {};
    let totalCatVal = 0;
    state.products.forEach((p) => {
      const v = p.qty * p.cost;
      catTotals[p.category] = (catTotals[p.category] || 0) + v;
      totalCatVal += v;
    });
    const catRows = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);

    const lowItems = state.products.filter((p) => getStockStatus(p) !== 'in-stock');

    root.innerHTML = `
      <section class="page-head">
        <div class="page-head-titles">
          <h1 class="page-title">Reports &amp; GST Summary</h1>
          <p class="page-sub">Profit estimates, slab-wise GST return summary, stock valuation, and complete audit log</p>
        </div>
        <div class="page-actions">
          <select id="rep-range" class="select-field" style="width:auto;min-width:155px;">
            <option value="all" ${ui.reportRange === 'all' ? 'selected' : ''}>All Time</option>
            <option value="30d" ${ui.reportRange === '30d' ? 'selected' : ''}>Last 30 Days</option>
            <option value="month" ${ui.reportRange === 'month' ? 'selected' : ''}>This Month</option>
          </select>
          <button type="button" id="rep-print-btn" class="btn btn-secondary"><span class="material-symbols-outlined" aria-hidden="true">print</span><span>Print</span></button>
          <button type="button" id="rep-export-btn" class="btn btn-primary"><span class="material-symbols-outlined" aria-hidden="true">download</span><span>Export GST CSV</span></button>
        </div>
      </section>

      <section class="kpi-grid cols-4">
        <article class="card-elevated kpi-card"><div class="kpi-meta"><span class="kpi-label">Net Sales (Excl. GST)</span><span class="kpi-value">${formatINR(salesExTax)}</span><span class="kpi-sub">Output GST: ${formatINR(outputGst)}</span></div><span class="kpi-icon tone-teal"><span class="material-symbols-outlined" aria-hidden="true">trending_up</span></span></article>
        <article class="card-elevated kpi-card"><div class="kpi-meta"><span class="kpi-label">Purchases (Excl. GST)</span><span class="kpi-value">${formatINR(purExTax)}</span><span class="kpi-sub">Input ITC: ${formatINR(inputGst)}</span></div><span class="kpi-icon tone-info"><span class="material-symbols-outlined" aria-hidden="true">shopping_cart</span></span></article>
        <article class="card-elevated kpi-card"><div class="kpi-meta"><span class="kpi-label">Net GST ${netGst >= 0 ? 'Payable' : 'Credit'}</span><span class="kpi-value ${netGst >= 0 ? 'text-warning' : 'text-success'}">${formatINR(Math.abs(netGst))}</span><span class="kpi-sub">Output − Input credit</span></div><span class="kpi-icon tone-warning"><span class="material-symbols-outlined" aria-hidden="true">receipt</span></span></article>
        <article class="card-elevated kpi-card"><div class="kpi-meta"><span class="kpi-label">Est. Gross Profit</span><span class="kpi-value ${grossProfit >= 0 ? 'text-success' : 'text-error'}">${formatINR(grossProfit)}</span><span class="kpi-sub">Margin: ${salesExTax > 0 ? ((grossProfit / salesExTax) * 100).toFixed(1) : '0.0'}%</span></div><span class="kpi-icon tone-success"><span class="material-symbols-outlined" aria-hidden="true">savings</span></span></article>
      </section>

      <div class="tabs-bar">
        <button type="button" class="tab-btn ${ui.reportTab === 'gst' ? 'is-active' : ''}" data-rep-tab="gst">GST Rate Summary</button>
        <button type="button" class="tab-btn ${ui.reportTab === 'stock' ? 'is-active' : ''}" data-rep-tab="stock">Stock Valuation &amp; Reorder</button>
        <button type="button" class="tab-btn ${ui.reportTab === 'audit' ? 'is-active' : ''}" data-rep-tab="audit">Stock Audit Log</button>
      </div>

      ${ui.reportTab === 'gst' ? `
        <section class="card-elevated" id="rep-printable">
          <header class="card-header"><h2 class="title-lg">GST Rate-Wise Sales Breakdown</h2><span class="body-sm text-muted">${invs.length} invoice(s) included</span></header>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>GST Slab</th><th class="text-right">Taxable Value</th><th class="text-right">CGST</th><th class="text-right">SGST</th><th class="text-right">IGST</th><th class="text-right">Total Tax</th></tr>
              </thead>
              <tbody>
                ${Object.entries(slabs).map(([rate, v]) => `
                  <tr>
                    <td class="mono-md"><strong>${rate}% GST</strong></td>
                    <td class="text-right mono-md">${formatINR(v.taxable, 2)}</td>
                    <td class="text-right mono-md text-muted">${formatINR(v.cgst, 2)}</td>
                    <td class="text-right mono-md text-muted">${formatINR(v.sgst, 2)}</td>
                    <td class="text-right mono-md text-muted">${formatINR(v.igst, 2)}</td>
                    <td class="text-right mono-md"><strong>${formatINR(v.cgst + v.sgst + v.igst, 2)}</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      ` : ui.reportTab === 'stock' ? `
        <section class="grid-asymmetric" id="rep-printable">
          <article class="card-elevated card-pad" style="display:flex;flex-direction:column;gap:14px;">
            <h2 class="title-lg">Inventory Value by Category</h2>
            ${catRows.map(([cat, val]) => {
              const pct = totalCatVal > 0 ? Math.round((val / totalCatVal) * 100) : 0;
              return `
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:13px;">
                    <strong>${esc(cat)}</strong>
                    <span class="mono-sm">${formatINR(val)} (${pct}%)</span>
                  </div>
                  <div class="bar-meter"><div class="bar-meter-fill" style="width:${pct}%;"></div></div>
                </div>
              `;
            }).join('')}
          </article>
          <article class="card-elevated">
            <header class="card-header"><h2 class="title-lg">Reorder Report (${lowItems.length})</h2></header>
            <div class="stack-list">
              ${lowItems.length === 0 ? '<div class="alert-empty">All products are above reorder levels!</div>' : lowItems.map((p) => `
                <div class="stack-item">
                  <div>
                    <p class="stack-item-title">${esc(p.name)}</p>
                    <p class="stack-item-sub">Have: ${p.qty} • Reorder: ${p.reorder} ${esc(p.unit)}</p>
                  </div>
                  <span class="mono-sm text-primary">Order ~${Math.max(1, p.reorder * 2 - p.qty)}</span>
                </div>
              `).join('')}
            </div>
          </article>
        </section>
      ` : `
        <section class="card-elevated" id="rep-printable">
          <header class="card-header"><h2 class="title-lg">Complete Stock Audit Log (${state.stockLogs.length})</h2></header>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Date</th><th>Product</th><th>Reason / Reference</th><th class="text-right">Change</th><th class="text-right">Balance After</th></tr></thead>
              <tbody>
                ${state.stockLogs.map((l) => `
                  <tr>
                    <td class="mono-sm text-muted">${formatDate(l.date)}</td>
                    <td class="body-md"><strong>${esc(l.productName)}</strong></td>
                    <td class="body-sm">${esc(l.reason)}${l.notes ? `<span class="text-muted"> • ${esc(l.notes)}</span>` : ''}</td>
                    <td class="text-right"><span class="pill ${l.change >= 0 ? 'pill-success' : 'pill-warning'} mono-sm">${l.change >= 0 ? '+' + l.change : l.change}</span></td>
                    <td class="text-right mono-md">${l.afterQty}</td>
                  </tr>
                `).join('') || '<tr><td colspan="5" class="text-center text-muted" style="padding:24px;">No stock movements yet.</td></tr>'}
              </tbody>
            </table>
          </div>
        </section>
      `}
    `;

    root.querySelector('#rep-range').addEventListener('change', (e) => { ui.reportRange = e.target.value; renderCurrentView(); });
    root.querySelectorAll('[data-rep-tab]').forEach((btn) => btn.addEventListener('click', () => { ui.reportTab = btn.getAttribute('data-rep-tab'); renderCurrentView(); }));
    root.querySelector('#rep-export-btn').addEventListener('click', () => {
      exportCSV(`vyaparledger-gst-report-${TODAY_ISO}.csv`, ['GST Slab', 'Taxable Value', 'CGST', 'SGST', 'IGST', 'Total Tax'],
        Object.entries(slabs).map(([rate, v]) => [`${rate}%`, round2(v.taxable), round2(v.cgst), round2(v.sgst), round2(v.igst), round2(v.cgst + v.sgst + v.igst)]));
    });
    root.querySelector('#rep-print-btn').addEventListener('click', () => {
      const target = root.querySelector('#rep-printable');
      printHTML(`<div class="invoice-sheet"><h2>${esc(state.settings.businessName)} — Report</h2><p class="body-sm text-muted">Generated on ${formatDate(TODAY_ISO)} • GSTIN: ${esc(state.settings.gstin || 'N/A')}</p>${target ? target.innerHTML : ''}</div>`);
    });
  }

  // ---------- 9. SETTINGS VIEW ----------
  function renderSettings(root) {
    const s = state.settings;
    root.innerHTML = `
      <section class="page-head">
        <div class="page-head-titles">
          <h1 class="page-title">Settings</h1>
          <p class="page-sub">Personalize this website for your business, manage categories, and back up your data</p>
        </div>
      </section>

      <div class="info-banner">
        <span class="material-symbols-outlined" aria-hidden="true">verified_user</span>
        <div>
          <strong>Private &amp; Ready to Publish:</strong> Every product, bill, customer, and setting is saved privately inside your browser's local storage. Customize your shop name and GSTIN below before using it for personal or business work, and download JSON backups anytime.
        </div>
      </div>

      <section class="card-elevated card-pad-lg">
        <h2 class="title-lg" style="margin-bottom:14px;">Business &amp; Invoice Profile</h2>
        <form id="settings-form" class="form-grid cols-2">
          <label class="field"><span class="field-label">Website / Brand Title</span><input id="st-brand" class="input-field" value="${esc(s.brandName)}"></label>
          <label class="field"><span class="field-label">Tagline</span><input id="st-tagline" class="input-field" value="${esc(s.tagline)}"></label>
          <label class="field span-2"><span class="field-label">Business / Shop Name *</span><input id="st-biz" class="input-field" value="${esc(s.businessName)}" required></label>
          <label class="field"><span class="field-label">Owner Name *</span><input id="st-owner" class="input-field" value="${esc(s.ownerName)}" required></label>
          <label class="field"><span class="field-label">Role</span><input id="st-role" class="input-field" value="${esc(s.ownerRole)}"></label>
          <label class="field"><span class="field-label">GSTIN</span><input id="st-gstin" class="input-field input-mono" value="${esc(s.gstin)}"></label>
          <label class="field"><span class="field-label">Phone</span><input id="st-phone" class="input-field input-mono" value="${esc(s.phone)}"></label>
          <label class="field"><span class="field-label">City &amp; State Label</span><input id="st-city" class="input-field" value="${esc(s.city)}"></label>
          <label class="field"><span class="field-label">Home State (for CGST/IGST)</span><input id="st-state" class="input-field" value="${esc(s.state)}"></label>
          <label class="field"><span class="field-label">Financial Year</span><input id="st-fy" class="input-field input-mono" value="${esc(s.financialYear)}"></label>
          <label class="field"><span class="field-label">Invoice Number Prefix</span><input id="st-prefix" class="input-field input-mono" value="${esc(s.invoicePrefix)}"></label>
          <label class="field span-2"><span class="field-label">Business Address</span><input id="st-addr" class="input-field" value="${esc(s.address)}"></label>
          <label class="field span-2"><span class="field-label">Bank / UPI Details (Shown on Invoices)</span><input id="st-bank" class="input-field input-mono" value="${esc(s.bankDetails)}"></label>
          <label class="field span-2"><span class="field-label">Invoice Terms &amp; Conditions</span><textarea id="st-terms" class="textarea-field">${esc(s.terms)}</textarea></label>
          <div class="span-2" style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary"><span class="material-symbols-outlined" aria-hidden="true">save</span><span>Save Business Settings</span></button>
          </div>
        </form>
      </section>

      <div class="grid-2">
        <section class="card-elevated card-pad" style="display:flex;flex-direction:column;gap:14px;">
          <h2 class="title-lg">Product Categories</h2>
          <div class="chip-list">
            ${state.categories.map((c) => `
              <span class="cat-chip">${esc(c)} <button type="button" data-del-cat="${esc(c)}" aria-label="Remove ${esc(c)}"><span class="material-symbols-outlined" style="font-size:16px;">close</span></button></span>
            `).join('')}
          </div>
          <form id="cat-form" style="display:flex;gap:8px;">
            <input id="new-cat-name" type="text" class="input-field input-sm" placeholder="Add new category (e.g. Fasteners)">
            <button type="submit" class="btn btn-soft btn-sm">Add</button>
          </form>
        </section>

        <section class="card-elevated card-pad" style="display:flex;flex-direction:column;gap:12px;">
          <h2 class="title-lg">Backup, Restore &amp; Reset</h2>
          <p class="body-sm text-muted">Export a JSON backup before switching devices or browsers. Restore brings back all products, bills, and settings.</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="st-backup-btn" class="btn btn-secondary btn-sm"><span class="material-symbols-outlined" aria-hidden="true">download</span><span>Download Backup</span></button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              <span class="material-symbols-outlined" aria-hidden="true">upload</span>
              <span>Restore Backup</span>
              <input id="st-restore-file" type="file" accept="application/json" hidden>
            </label>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);">
            <button type="button" id="st-demo-btn" class="btn btn-soft btn-sm">Reset to Demo Data</button>
            <button type="button" id="st-clear-btn" class="btn btn-danger-soft btn-sm">Start Fresh (Clear Records)</button>
          </div>
        </section>
      </div>
    `;

    root.querySelector('#settings-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.settings.brandName = root.querySelector('#st-brand').value.trim() || 'VyaparLedger';
      state.settings.tagline = root.querySelector('#st-tagline').value.trim();
      state.settings.businessName = root.querySelector('#st-biz').value.trim() || 'My Business';
      state.settings.ownerName = root.querySelector('#st-owner').value.trim() || 'Owner';
      state.settings.ownerRole = root.querySelector('#st-role').value.trim() || 'Owner';
      state.settings.gstin = root.querySelector('#st-gstin').value.trim().toUpperCase();
      state.settings.phone = root.querySelector('#st-phone').value.trim();
      state.settings.city = root.querySelector('#st-city').value.trim();
      state.settings.state = root.querySelector('#st-state').value.trim() || 'Maharashtra';
      state.settings.financialYear = root.querySelector('#st-fy').value.trim() || 'FY 2026–27';
      state.settings.invoicePrefix = root.querySelector('#st-prefix').value.trim() || 'INV-';
      state.settings.address = root.querySelector('#st-addr').value.trim();
      state.settings.bankDetails = root.querySelector('#st-bank').value.trim();
      state.settings.terms = root.querySelector('#st-terms').value;
      saveState();
      syncShell();
      showToast('Business settings saved!');
    });

    root.querySelector('#cat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = root.querySelector('#new-cat-name').value.trim();
      if (!val) return;
      if (state.categories.some((c) => c.toLowerCase() === val.toLowerCase())) {
        showToast('Category already exists.', 'warning');
        return;
      }
      state.categories.push(val);
      saveState();
      showToast(`Added category "${val}"`);
      renderCurrentView();
    });

    root.querySelectorAll('[data-del-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.categories.length <= 1) { showToast('Keep at least one category.', 'warning'); return; }
        const name = btn.getAttribute('data-del-cat');
        state.categories = state.categories.filter((c) => c !== name);
        saveState();
        renderCurrentView();
      });
    });

    root.querySelector('#st-backup-btn').addEventListener('click', exportBackupJSON);
    root.querySelector('#st-restore-file').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed.settings || !Array.isArray(parsed.products)) throw new Error('Invalid format');
          state = parsed;
          ui.saleDraft = null;
          ui.purchaseDraft = null;
          saveState();
          showToast('Backup restored successfully!');
          renderCurrentView();
        } catch (_) {
          showToast('Could not restore — invalid backup JSON file.', 'error');
        }
      };
      reader.readAsText(file);
    });

    root.querySelector('#st-demo-btn').addEventListener('click', () => {
      confirmDialog({
        title: 'Reset to Demo Data?',
        message: 'This will replace all current data with the default Shree Ganesh Hardware sample data.',
        confirmLabel: 'Reset Demo Data',
        onConfirm: () => {
          state = createSeedState();
          reconcileInvoiceTotals(state);
          ui.saleDraft = null;
          ui.purchaseDraft = null;
          saveState();
          showToast('Restored default demo data');
          renderCurrentView();
        }
      });
    });

    root.querySelector('#st-clear-btn').addEventListener('click', () => {
      confirmDialog({
        title: 'Start Fresh?',
        message: 'Clear all sample products, invoices, purchases, customers, suppliers, and stock logs while keeping your business settings?',
        confirmLabel: 'Clear All Records',
        onConfirm: () => {
          state.products = [];
          state.customers = [];
          state.suppliers = [];
          state.invoices = [];
          state.purchases = [];
          state.stockLogs = [];
          state.settings.nextInvoiceSeq = 1;
          state.settings.nextPurchaseSeq = 1;
          ui.saleDraft = null;
          ui.purchaseDraft = null;
          saveState();
          showToast('Workspace cleared — ready for your own records!');
          renderCurrentView();
        }
      });
    });
  }

  // ---------- Global Shell Interactions ----------
  const sidebar = document.getElementById('app-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  function setSidebarOpen(open) {
    sidebar.classList.toggle('is-open', open);
    backdrop.hidden = !open;
  }

  document.getElementById('open-sidebar-btn').addEventListener('click', () => setSidebarOpen(true));
  document.getElementById('close-sidebar-btn').addEventListener('click', () => setSidebarOpen(false));
  backdrop.addEventListener('click', () => setSidebarOpen(false));

  const notifBtn = document.getElementById('notif-btn');
  const notifPop = document.getElementById('notif-popover');
  const profBtn = document.getElementById('profile-btn');
  const profPop = document.getElementById('profile-popover');
  const searchInput = document.getElementById('global-search');
  const searchDrop = document.getElementById('global-search-results');

  function closePopovers() {
    notifPop.hidden = true; notifBtn.setAttribute('aria-expanded', 'false');
    profPop.hidden = true; profBtn.setAttribute('aria-expanded', 'false');
    searchDrop.hidden = true;
  }

  notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = notifPop.hidden;
    closePopovers();
    notifPop.hidden = !open;
    notifBtn.setAttribute('aria-expanded', String(open));
  });
  profBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = profPop.hidden;
    closePopovers();
    profPop.hidden = !open;
    profBtn.setAttribute('aria-expanded', String(open));
  });
  document.getElementById('menu-export-backup').addEventListener('click', () => { closePopovers(); exportBackupJSON(); });
  document.getElementById('quick-bill-btn').addEventListener('click', () => navigate('sales-billing'));
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  modalRoot.addEventListener('click', (e) => { if (e.target === modalRoot) closeModal(); });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.popover-anchor') && !e.target.closest('.global-search-wrap')) closePopovers();
  });
  document.querySelectorAll('[data-close-popovers]').forEach((el) => el.addEventListener('click', closePopovers));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!modalRoot.hidden) closeModal();
      else closePopovers();
    }
  });

  // Global Quick Search
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { searchDrop.hidden = true; return; }
    const hits = [];
    const prodHits = state.products.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)).slice(0, 4);
    if (prodHits.length) {
      hits.push('<div class="search-group-label">Products</div>');
      prodHits.forEach((p) => hits.push(`<button type="button" class="search-result-item" data-gs-type="product" data-gs-id="${p.id}"><div><p class="search-result-title">${esc(p.name)}</p><p class="search-result-sub">${esc(p.sku)} • ${p.qty} ${esc(p.unit)}</p></div><span class="mono-sm">${formatINR(p.price)}</span></button>`));
    }
    const invHits = state.invoices.filter((i) => i.number.toLowerCase().includes(q) || i.customerName.toLowerCase().includes(q)).slice(0, 3);
    if (invHits.length) {
      hits.push('<div class="search-group-label">Sales Invoices</div>');
      invHits.forEach((i) => hits.push(`<button type="button" class="search-result-item" data-gs-type="invoice" data-gs-id="${i.id}"><div><p class="search-result-title">${esc(i.number)}</p><p class="search-result-sub">${esc(i.customerName)}</p></div><span class="mono-sm">${formatINR(i.grandTotal)}</span></button>`));
    }
    const custHits = state.customers.filter((c) => c.name.toLowerCase().includes(q) || (c.phone || '').includes(q)).slice(0, 3);
    if (custHits.length) {
      hits.push('<div class="search-group-label">Customers</div>');
      custHits.forEach((c) => hits.push(`<button type="button" class="search-result-item" data-gs-type="customer" data-gs-id="${c.id}"><div><p class="search-result-title">${esc(c.name)}</p><p class="search-result-sub">${esc(c.phone || c.gstin || '')}</p></div><span class="link-primary">Open</span></button>`));
    }
    const supHits = state.suppliers.filter((s) => s.name.toLowerCase().includes(q)).slice(0, 2);
    if (supHits.length) {
      hits.push('<div class="search-group-label">Suppliers</div>');
      supHits.forEach((s) => hits.push(`<button type="button" class="search-result-item" data-gs-type="supplier" data-gs-id="${s.id}"><div><p class="search-result-title">${esc(s.name)}</p><p class="search-result-sub">${esc(s.contact || '')}</p></div><span class="link-primary">Open</span></button>`));
    }
    searchDrop.innerHTML = hits.length ? hits.join('') : '<div class="alert-empty">No results for "' + esc(searchInput.value) + '"</div>';
    searchDrop.hidden = false;
  });

  searchDrop.addEventListener('click', (e) => {
    const item = e.target.closest('.search-result-item');
    if (!item) return;
    const t = item.dataset.gsType;
    const id = item.dataset.gsId;
    searchDrop.hidden = true;
    searchInput.value = '';
    if (t === 'product') { navigate('inventory'); openProductDetailModal(id); }
    else if (t === 'invoice') {
      const inv = state.invoices.find((x) => x.id === id);
      navigate('sales-billing');
      if (inv) openDocumentPreviewModal(inv, 'sale');
    } else if (t === 'customer') { navigate('customers'); }
    else if (t === 'supplier') { navigate('suppliers'); }
  });

  window.addEventListener('hashchange', () => {
    const h = location.hash.replace(/^#/, '');
    if (ROUTES[h] && h !== ui.route) {
      ui.route = h;
      renderCurrentView();
    }
  });

  // Boot
  const initialHash = location.hash.replace(/^#/, '');
  ui.route = ROUTES[initialHash] ? initialHash : 'dashboard';
  renderCurrentView();
})();

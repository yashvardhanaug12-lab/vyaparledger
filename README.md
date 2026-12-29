# VyaparLedger — GST Billing, Stock & Inventory Manager

A fast, responsive, zero-dependency web application for managing **inventory, supplier purchases, GST sales billing, customers, suppliers, and financial reports** right in your browser.

All data is stored privately on your device using `localStorage`, with one-click **JSON Backup / Restore** and **CSV Exports**.

## Included Screens

1. **Dashboard** — Live KPI cards, Sales vs Purchases SVG chart (7D / 30D), Reorder Watchlist, Recent Invoices, and Stock Activity feed
2. **Stock / Inventory** — Search, category & status filters, sortable columns, HSN & GST %, Add / Edit / Delete Product, Margin preview, Manual Stock Adjustment with audit history, and CSV export
3. **Add Stock from Supplier** — Multi-line purchase bill entry with CGST/SGST or IGST calculation; automatically updates inventory quantities & purchase costs
4. **Sales Billing** — Full GST Tax Invoice builder with oversell protection, discount, live tax calculation, printable A4 invoice preview, and payment collection
5. **Customers** — Party profiles, GSTINs, credit limits, pending dues, and individual customer ledgers
6. **Suppliers** — Vendor directory, purchase totals, payables, and supplier ledgers
7. **Purchase Bills** — Filterable list of all supplier bills, payment tracking, and print preview
8. **Reports** — Profit estimation, Input vs Output GST summary, slab-wise GST table (0/5/12/18/28%), category stock valuation, reorder report, and full stock audit log
9. **Settings** — Customize business name, owner, GSTIN, address, bank/UPI details, invoice prefix, product categories, backup/restore JSON, reset to demo data, or clear records to start fresh

## Running Locally

No build step or installation is needed. Simply open `index.html` in any modern browser, or serve it with:

```bash
python3 -m http.server 8000
```

## Publishing Free with GitHub Pages

1. Push `index.html`, `styles.css`, `app.js`, and `README.md` to a GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

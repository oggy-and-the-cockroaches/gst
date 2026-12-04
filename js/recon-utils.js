// ── Client-Side GST Reconciliation & Export Utilities ──────────────────

export function parseCSV(text) {
    const lines = text.trim().split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    return lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim());
        const obj = {};
        headers.forEach((h, i) => {
            obj[h] = values[i] ?? '';
        });
        return obj;
    });
}

export function reconcileGSTR(gstr1Rows, gstr2bRows) {
    const map2b = new Map();
    gstr2bRows.forEach(row => {
        const key = `${(row.gstin || '').toUpperCase()}::${(row.invoice_no || '').toUpperCase()}`;
        map2b.set(key, row);
    });

    const results = [];
    let matched = 0, mismatched = 0, missing = 0, itcAtRisk = 0;

    gstr1Rows.forEach(row => {
        const gstin = (row.gstin || '').toUpperCase();
        const inv = (row.invoice_no || '').toUpperCase();
        const key = `${gstin}::${inv}`;
        const amt1 = Number(row.amount || 0);
        const itc1 = Number(row.itc_amount || amt1 * 0.18);
        const match = map2b.get(key);

        if (!match) {
            missing++;
            itcAtRisk += itc1;
            results.push({ invoice_no: inv, gstin, vendor_name: row.vendor_name || gstin, amount: amt1, itc_amount: itc1, status: 'MISSING_2B', risk_score: 90 });
        } else {
            const amt2 = Number(match.amount || 0);
            if (Math.abs(amt1 - amt2) > 1) {
                mismatched++;
                itcAtRisk += Math.abs(itc1 - Number(match.itc_amount || amt2 * 0.18));
                results.push({ invoice_no: inv, gstin, vendor_name: row.vendor_name || gstin, amount: amt1, itc_amount: itc1, status: 'MISMATCH', risk_score: 75 });
            } else {
                matched++;
                results.push({ invoice_no: inv, gstin, vendor_name: row.vendor_name || gstin, amount: amt1, itc_amount: itc1, status: 'MATCHED', risk_score: 10 });
            }
        }
    });

    return {
        summary: { total: gstr1Rows.length, matched, mismatched, missing, itcAtRisk },
        results,
    };
}

export function exportToCSV(filename, rows) {
    if (!rows || !rows.length) return;
    const headers = Object.keys(rows[0]);
    const csv = [
        headers.join(','),
        ...rows.map(r => headers.map(h => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

export function exportToJSON(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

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

const STATE_CODES = {
    '01': 'Jammu & Kashmir', '02': 'Himachal Pradesh', '03': 'Punjab', '04': 'Chandigarh',
    '05': 'Uttarakhand', '06': 'Haryana', '07': 'Delhi', '08': 'Rajasthan',
    '09': 'Uttar Pradesh', '10': 'Bihar', '11': 'Sikkim', '12': 'Arunachal Pradesh',
    '13': 'Nagaland', '14': 'Manipur', '15': 'Mizoram', '16': 'Tripura',
    '17': 'Meghalaya', '18': 'Assam', '19': 'West Bengal', '20': 'Jharkhand',
    '21': 'Odisha', '22': 'Chhattisgarh', '23': 'Madhya Pradesh', '24': 'Gujarat',
    '27': 'Maharashtra', '29': 'Karnataka', '30': 'Goa', '32': 'Kerala',
    '33': 'Tamil Nadu', '36': 'Telangana', '37': 'Andhra Pradesh',
};

export function validateGSTIN(gstin) {
    const clean = String(gstin || '').trim().toUpperCase();
    const regex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    const valid = regex.test(clean);
    const stateCode = clean.slice(0, 2);
    return {
        valid,
        gstin: clean,
        state: STATE_CODES[stateCode] || (valid ? 'Other/UT' : 'Invalid'),
        pan: valid ? clean.slice(2, 12) : null,
    };
}

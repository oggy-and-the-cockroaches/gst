// ── Realistic Demo Data for Offline / GitHub Pages Preview ─────────────
export const DEMO_PROFILE = {
    id: 'demo-user-01',
    name: 'Ajay Sharma',
    email: 'ajay@gstrecon.in',
    gst_number: '27AABCU9603R1ZM',
    role: 'admin',
    profile_pic: null,
};

export const DEMO_DASHBOARD_STATS = {
    total_invoices: 1428,
    matched_invoices: 1184,
    mismatched_invoices: 162,
    missing_in_2b: 82,
    total_itc_claimed: 4865000,
    eligible_itc: 4120000,
    at_risk_itc: 745000,
    compliance_score: 84.6,
};

export const DEMO_RECENT_ACTIVITY = [
    {
        invoice_no: 'INV-2026-0891',
        vendor_name: 'Apex Steel & Alloys Pvt Ltd',
        gstin: '27AAACA1234B1Z5',
        amount: 425000,
        itc_amount: 76500,
        status: 'MISMATCH',
        risk_score: 82,
        date: '2026-12-03',
    },
    {
        invoice_no: 'INV-2026-0890',
        vendor_name: 'Kaveri Logistics Solutions',
        gstin: '29AABCK5678C1Z2',
        amount: 180000,
        itc_amount: 32400,
        status: 'MATCHED',
        risk_score: 12,
        date: '2026-12-03',
    },
    {
        invoice_no: 'INV-2026-0889',
        vendor_name: 'zenith Traders & Co.',
        gstin: '07AAACZ9988D1Z9',
        amount: 610000,
        itc_amount: 109800,
        status: 'MISSING_2B',
        risk_score: 91,
        date: '2026-12-02',
    },
    {
        invoice_no: 'INV-2026-0888',
        vendor_name: 'Nova Packaging Industries',
        gstin: '24AAACN4455E1Z1',
        amount: 95000,
        itc_amount: 17100,
        status: 'MATCHED',
        risk_score: 8,
        date: '2026-12-02',
    },
    {
        invoice_no: 'INV-2026-0887',
        vendor_name: 'Shree Ganesh Enterprises',
        gstin: '27AAACS7711F1Z4',
        amount: 312000,
        itc_amount: 56160,
        status: 'MISMATCH',
        risk_score: 64,
        date: '2026-12-01',
    },
];

export const DEMO_VENDOR_RISKS = [
    { vendor_name: 'Zenith Traders & Co.', gstin: '07AAACZ9988D1Z9', risk_score: 91, itc_at_risk: 285000, filing_status: 'GSTR-1 Delayed' },
    { vendor_name: 'Apex Steel & Alloys Pvt Ltd', gstin: '27AAACA1234B1Z5', risk_score: 82, itc_at_risk: 194000, filing_status: 'Amount Mismatch' },
    { vendor_name: 'Shree Ganesh Enterprises', gstin: '27AAACS7711F1Z4', risk_score: 64, itc_at_risk: 112000, filing_status: 'GSTR-3B Pending' },
    { vendor_name: 'Kaveri Logistics Solutions', gstin: '29AABCK5678C1Z2', risk_score: 12, itc_at_risk: 0, filing_status: 'Compliant' },
];

export const DEMO_ANALYTICS = {
    monthly_trends: [
        { month: 'Jul', matched: 180, mismatched: 24, itc_claimed: 620000 },
        { month: 'Aug', matched: 210, mismatched: 31, itc_claimed: 740000 },
        { month: 'Sep', matched: 195, mismatched: 19, itc_claimed: 690000 },
        { month: 'Oct', matched: 240, mismatched: 38, itc_claimed: 890000 },
        { month: 'Nov', matched: 265, mismatched: 29, itc_claimed: 980000 },
        { month: 'Dec', matched: 294, mismatched: 21, itc_claimed: 945000 },
    ],
    mismatch_breakdown: {
        amount_mismatch: 42,
        missing_in_2b: 31,
        gstin_error: 14,
        date_mismatch: 13,
    },
    top_risky_states: [
        { state: 'Maharashtra (27)', risk_amount: 310000 },
        { state: 'Delhi (07)', risk_amount: 245000 },
        { state: 'Gujarat (24)', risk_amount: 115000 },
        { state: 'Karnataka (29)', risk_amount: 75000 },
    ],
};

export const DEMO_GRAPH = {
    nodes: [
        { id: '27AABCU9603R1ZM', label: 'Your Company (27AABCU9603R1ZM)', type: 'self', risk: 10 },
        { id: '27AAACA1234B1Z5', label: 'Apex Steel & Alloys', type: 'vendor', risk: 82 },
        { id: '07AAACZ9988D1Z9', label: 'Zenith Traders & Co.', type: 'vendor', risk: 91 },
        { id: '27AAACS7711F1Z4', label: 'Shree Ganesh Ent.', type: 'vendor', risk: 64 },
        { id: '29AABCK5678C1Z2', label: 'Kaveri Logistics', type: 'vendor', risk: 12 },
        { id: '24AAACN4455E1Z1', label: 'Nova Packaging', type: 'vendor', risk: 8 },
    ],
    edges: [
        { source: '27AAACA1234B1Z5', target: '27AABCU9603R1ZM', value: 425000, status: 'MISMATCH' },
        { source: '07AAACZ9988D1Z9', target: '27AABCU9603R1ZM', value: 610000, status: 'MISSING_2B' },
        { source: '27AAACS7711F1Z4', target: '27AABCU9603R1ZM', value: 312000, status: 'MISMATCH' },
        { source: '29AABCK5678C1Z2', target: '27AABCU9603R1ZM', value: 180000, status: 'MATCHED' },
        { source: '24AAACN4455E1Z1', target: '27AABCU9603R1ZM', value: 95000, status: 'MATCHED' },
        { source: '07AAACZ9988D1Z9', target: '27AAACA1234B1Z5', value: 290000, status: 'CIRCULAR_RISK' },
        { source: '27AAACA1234B1Z5', target: '27AAACS7711F1Z4', value: 195000, status: 'CIRCULAR_RISK' },
        { source: '27AAACS7711F1Z4', target: '07AAACZ9988D1Z9', value: 210000, status: 'CIRCULAR_RISK' },
    ],
};

export const DEMO_CYCLES = {
    cycles_detected: 1,
    cycles: [
        {
            id: 'CYCLE-01',
            entities: ['07AAACZ9988D1Z9', '27AAACA1234B1Z5', '27AAACS7711F1Z4'],
            total_value: 695000,
            risk_score: 94,
            description: 'Circular trading loop detected across 3 GSTINs',
        },
    ],
};

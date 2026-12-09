// ============================================================================
// PREDEFINED ID CARD BACKGROUND TEMPLATES (10 HORIZONTAL + 10 VERTICAL)
// ============================================================================
const makeHorizBg = (c1, c2, accent, style = 'wave') => {
    let shapes = '';
    if (style === 'wave') {
        shapes = `<path d="M0,460 Q320,390 650,490 T1011,440 L1011,638 L0,638 Z" fill="${accent}" opacity="0.22"/>
                  <circle cx="910" cy="110" r="140" fill="${accent}" opacity="0.12"/>`;
    } else if (style === 'geo') {
        shapes = `<polygon points="0,638 420,638 180,450 0,520" fill="${accent}" opacity="0.24"/>
                  <polygon points="1011,0 1011,260 760,0" fill="${accent}" opacity="0.18"/>`;
    } else if (style === 'stripe') {
        shapes = `<rect x="0" y="585" width="1011" height="53" fill="${accent}" opacity="0.85"/>
                  <rect x="0" y="568" width="1011" height="10" fill="${accent}" opacity="0.35"/>`;
    } else {
        shapes = `<circle cx="80" cy="580" r="180" fill="${accent}" opacity="0.16"/>
                  <circle cx="940" cy="540" r="150" fill="${accent}" opacity="0.22"/>`;
    }
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="1011" height="638" viewBox="0 0 1011 638">
            <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
            <rect width="1011" height="638" fill="url(#g)"/>
            ${shapes}
        </svg>`
    );
};

const makeVertBg = (c1, c2, accent, style = 'wave') => {
    let shapes = '';
    if (style === 'wave') {
        shapes = `<path d="M0,780 Q220,710 430,800 T638,760 L638,1011 L0,1011 Z" fill="${accent}" opacity="0.24"/>
                  <circle cx="540" cy="180" r="130" fill="${accent}" opacity="0.12"/>`;
    } else if (style === 'geo') {
        shapes = `<polygon points="0,1011 638,1011 638,820 0,910" fill="${accent}" opacity="0.24"/>
                  <polygon points="0,0 240,0 0,220" fill="${accent}" opacity="0.15"/>`;
    } else if (style === 'stripe') {
        shapes = `<rect x="0" y="945" width="638" height="66" fill="${accent}" opacity="0.88"/>
                  <rect x="0" y="925" width="638" height="12" fill="${accent}" opacity="0.35"/>`;
    } else {
        shapes = `<circle cx="319" cy="960" r="220" fill="${accent}" opacity="0.18"/>
                  <circle cx="90" cy="240" r="110" fill="${accent}" opacity="0.10"/>`;
    }
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="638" height="1011" viewBox="0 0 638 1011">
            <defs><linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
            <rect width="638" height="1011" fill="url(#gv)"/>
            ${shapes}
        </svg>`
    );
};

export const ID_BACKGROUND_TEMPLATES = [
    { id: 'h-01', orientation: 'horizontal', name: 'H1. Royal School Blue', category: 'School', front: makeHorizBg('#ffffff', '#dbeafe', '#1d4ed8', 'wave'), back: makeHorizBg('#ffffff', '#eff6ff', '#1d4ed8', 'stripe'), accent: '#1d4ed8' },
    { id: 'h-02', orientation: 'horizontal', name: 'H2. Emerald College', category: 'College', front: makeHorizBg('#ffffff', '#d1fae5', '#047857', 'geo'), back: makeHorizBg('#ffffff', '#ecfdf5', '#047857', 'stripe'), accent: '#047857' },
    { id: 'h-03', orientation: 'horizontal', name: 'H3. Corporate Slate', category: 'Company', front: makeHorizBg('#f8fafc', '#cbd5e1', '#0f172a', 'stripe'), back: makeHorizBg('#f8fafc', '#e2e8f0', '#0f172a', 'geo'), accent: '#0f172a' },
    { id: 'h-04', orientation: 'horizontal', name: 'H4. Crimson Academy', category: 'School', front: makeHorizBg('#ffffff', '#ffe4e6', '#be123c', 'wave'), back: makeHorizBg('#ffffff', '#fff1f2', '#be123c', 'stripe'), accent: '#be123c' },
    { id: 'h-05', orientation: 'horizontal', name: 'H5. Golden Institute', category: 'College', front: makeHorizBg('#ffffff', '#fef3c7', '#b45309', 'circle'), back: makeHorizBg('#ffffff', '#fffbeb', '#b45309', 'stripe'), accent: '#b45309' },
    { id: 'h-06', orientation: 'horizontal', name: 'H6. Cyan Tech Staff', category: 'Company', front: makeHorizBg('#ffffff', '#cffafe', '#0e7490', 'geo'), back: makeHorizBg('#ffffff', '#ecfeff', '#0e7490', 'wave'), accent: '#0e7490' },
    { id: 'h-07', orientation: 'horizontal', name: 'H7. Indigo University', category: 'College', front: makeHorizBg('#ffffff', '#e0e7ff', '#4338ca', 'wave'), back: makeHorizBg('#ffffff', '#eef2ff', '#4338ca', 'stripe'), accent: '#4338ca' },
    { id: 'h-08', orientation: 'horizontal', name: 'H8. Saffron Public School', category: 'School', front: makeHorizBg('#ffffff', '#ffedd5', '#c2410c', 'stripe'), back: makeHorizBg('#ffffff', '#fff7ed', '#c2410c', 'circle'), accent: '#c2410c' },
    { id: 'h-09', orientation: 'horizontal', name: 'H9. Purple Studio Pass', category: 'Company', front: makeHorizBg('#ffffff', '#f3e8ff', '#7e22ce', 'circle'), back: makeHorizBg('#ffffff', '#faf5ff', '#7e22ce', 'geo'), accent: '#7e22ce' },
    { id: 'h-10', orientation: 'horizontal', name: 'H10. Teal Medical ID', category: 'Company', front: makeHorizBg('#ffffff', '#ccfbf1', '#0f766e', 'geo'), back: makeHorizBg('#ffffff', '#f0fdfa', '#0f766e', 'stripe'), accent: '#0f766e' },

    { id: 'v-01', orientation: 'vertical', name: 'V1. Royal School Blue', category: 'School', front: makeVertBg('#ffffff', '#dbeafe', '#1d4ed8', 'wave'), back: makeVertBg('#ffffff', '#eff6ff', '#1d4ed8', 'stripe'), accent: '#1d4ed8' },
    { id: 'v-02', orientation: 'vertical', name: 'V2. Emerald College', category: 'College', front: makeVertBg('#ffffff', '#d1fae5', '#047857', 'geo'), back: makeVertBg('#ffffff', '#ecfdf5', '#047857', 'stripe'), accent: '#047857' },
    { id: 'v-03', orientation: 'vertical', name: 'V3. Corporate Executive', category: 'Company', front: makeVertBg('#f8fafc', '#cbd5e1', '#0f172a', 'stripe'), back: makeVertBg('#f8fafc', '#e2e8f0', '#0f172a', 'geo'), accent: '#0f172a' },
    { id: 'v-04', orientation: 'vertical', name: 'V4. Crimson Convent', category: 'School', front: makeVertBg('#ffffff', '#ffe4e6', '#be123c', 'wave'), back: makeVertBg('#ffffff', '#fff1f2', '#be123c', 'stripe'), accent: '#be123c' },
    { id: 'v-05', orientation: 'vertical', name: 'V5. Golden Degree Card', category: 'College', front: makeVertBg('#ffffff', '#fef3c7', '#b45309', 'circle'), back: makeVertBg('#ffffff', '#fffbeb', '#b45309', 'stripe'), accent: '#b45309' },
    { id: 'v-06', orientation: 'vertical', name: 'V6. Cyan IT Employee', category: 'Company', front: makeVertBg('#ffffff', '#cffafe', '#0e7490', 'geo'), back: makeVertBg('#ffffff', '#ecfeff', '#0e7490', 'wave'), accent: '#0e7490' },
    { id: 'v-07', orientation: 'vertical', name: 'V7. Indigo Campus ID', category: 'College', front: makeVertBg('#ffffff', '#e0e7ff', '#4338ca', 'wave'), back: makeVertBg('#ffffff', '#eef2ff', '#4338ca', 'stripe'), accent: '#4338ca' },
    { id: 'v-08', orientation: 'vertical', name: 'V8. Saffron Vidya Mandir', category: 'School', front: makeVertBg('#ffffff', '#ffedd5', '#c2410c', 'stripe'), back: makeVertBg('#ffffff', '#fff7ed', '#c2410c', 'circle'), accent: '#c2410c' },
    { id: 'v-09', orientation: 'vertical', name: 'V9. Violet Event / Staff', category: 'Company', front: makeVertBg('#ffffff', '#f3e8ff', '#7e22ce', 'circle'), back: makeVertBg('#ffffff', '#faf5ff', '#7e22ce', 'geo'), accent: '#7e22ce' },
    { id: 'v-10', orientation: 'vertical', name: 'V10. Teal Hospital Staff', category: 'Company', front: makeVertBg('#ffffff', '#ccfbf1', '#0f766e', 'geo'), back: makeVertBg('#ffffff', '#f0fdfa', '#0f766e', 'stripe'), accent: '#0f766e' }
];

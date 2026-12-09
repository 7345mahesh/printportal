import { PrintUtils } from '../shared/utils.js';

export const IdCardTab = {
    id: 'card-print',
    label: '2. Card Print',
    loadedDocUrl: null,
    transform: { front: { x: 0, y: 0, scale: 1 }, back: { x: 0, y: 0, scale: 1 } },
    photoBox: { top: 19, left: 5.5, width: 27.5, height: 64 },
    borderTarget: 'card',
    borderStyle: 'solid',
    enhanceTarget: 'photo',
    cutMarksOn: true,
    showPhotoGuide: false,

    styles: `
        [data-tab="card-print"] .cards-stage { display: flex; gap: 10mm; justify-content: center; margin-top: 2mm; }
        [data-tab="card-print"] .pvc-card {
            width: 85.6mm; height: 54mm; position: relative; background: #f8fafc;
            border: 1px solid #cbd5e1; overflow: hidden; display: flex;
            align-items: center; justify-content: center; user-select: none; cursor: grab;
            touch-action: none;
        }
        [data-tab="card-print"] .pvc-card:active { cursor: grabbing; }
        [data-tab="card-print"] .pvc-card.cut-marks { outline: 1.2px dashed #334155; outline-offset: 2.5px; }
        [data-tab="card-print"] .pvc-card.cut-marks::before {
            content: '✂'; position: absolute; top: 0; left: 3px; font-size: 11px; color: #1e293b; z-index: 15; pointer-events: none;
        }
        [data-tab="card-print"] .card-box { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
        [data-tab="card-print"] .card-layer { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill; pointer-events: none; }
        [data-tab="card-print"] .photo-zone { z-index: 5; }
        [data-tab="card-print"] .photo-guide {
            position: absolute; border: 1.5px dashed #0ea5e9; background: rgba(14, 165, 233, 0.08);
            border-radius: 3px; z-index: 20; cursor: move; pointer-events: auto; display: none;
            touch-action: none;
        }
        [data-tab="card-print"] .photo-resize-handle {
            position: absolute; right: -6px; bottom: -6px; width: 14px; height: 14px;
            background: #0ea5e9; border: 2px solid white; border-radius: 3px; cursor: nwse-resize;
        }
        [data-tab="card-print"] .empty-label { text-align: center; color: #94a3b8; font-size: 0.8rem; pointer-events: none; }
    `,

    template() {
        return `
        <style>${this.styles}</style>
        <div class="app-shell" data-tab="card-print">
            <aside class="left-panel">
                <div class="panel-scroll">
                    <div class="panel-box">
                        <div class="panel-title">1. Document & Crop (300+ DPI)</div>
                        <label class="btn btn-primary" style="margin-bottom:8px;">
                            📂 Upload PDF / Image
                            <input type="file" id="idFileInput" accept="application/pdf,image/*" hidden>
                        </label>
                        <button class="btn btn-dark" id="idReCropBtn" style="display:none;">⛶ Full-Screen Re-Crop</button>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">2. Cut Marks & Bleed Fit</div>
                        <button class="btn btn-dark active" id="idCutBtn" style="margin-bottom:10px;">✂️ Cut Marks: ON</button>
                        <div class="slider-block">
                            <div class="slider-head"><span>Expand Card Area</span><span id="idExpVal">0%</span></div>
                            <input type="range" id="idExpSlider" min="0" max="15" value="0">
                        </div>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">3. Card / Outside Border</div>
                        <div class="mode-pills">
                            <button class="mode-btn active" id="idBdrCard">🪪 Card Border</button>
                            <button class="mode-btn" id="idBdrOut">⬜ Outside Cut Border</button>
                        </div>
                        <div class="slider-block">
                            <div class="slider-head"><span>Thickness</span><span id="idBdrVal">0.0 px</span></div>
                            <input type="range" id="idBdrSlider" min="0" max="4" step="0.5" value="0">
                        </div>
                        <div class="btn-row" style="margin-top:8px;">
                            <button class="btn btn-dark active" id="idBdrSolid" style="padding:5px;font-size:0.76rem;">Solid</button>
                            <button class="btn btn-dark" id="idBdrDash" style="padding:5px;font-size:0.76rem;">Dashed</button>
                        </div>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">4. Photo Brightness & Contrast</div>
                        <div class="mode-pills">
                            <button class="mode-btn active" id="idModePhoto">👤 Photo Only</button>
                            <button class="mode-btn" id="idModeFull">🪪 Full Card</button>
                        </div>
                        <button class="btn btn-dark" id="idTogglePhotoBox" style="margin-bottom:8px;font-size:0.78rem;padding:6px;">
                            🎯 Adjust Photo Box Position
                        </button>
                        <button class="btn btn-amber" id="idAutoBtn" style="margin-bottom:10px;">✨ Auto Photo Fix</button>
                        <div class="slider-block">
                            <div class="slider-head"><span>Brightness</span><span id="idBrVal">100%</span></div>
                            <input type="range" id="idBrSlider" min="60" max="160" value="100">
                        </div>
                        <div class="slider-block">
                            <div class="slider-head"><span>Contrast</span><span id="idCtVal">100%</span></div>
                            <input type="range" id="idCtSlider" min="60" max="170" value="100">
                        </div>
                        <button class="btn btn-dark" id="idResetFilter" style="margin-top:8px;font-size:0.78rem;padding:6px;">↺ Reset Filter</button>
                    </div>
                </div>

                <div class="panel-bottom-dock">
                    <button class="btn btn-print" onclick="window.print()">🖨️ Print A4 Sheet</button>
                    <div class="btn-row">
                        <button class="btn btn-dark" id="idResetPos" style="font-size:0.78rem;">↺ Reset Pan/Zoom</button>
                        <button class="btn btn-danger" id="idClearAll" style="font-size:0.78rem;">🗑️ Clear</button>
                    </div>
                    <div style="text-align:center;margin-top:2px;">
                        <span class="creator-badge">✨ Created by <strong>Mahesh</strong></span>
                    </div>
                </div>
            </aside>

            <main class="right-desk">
                <div class="desk-meta">
                    <span>📄 <strong>A4 Sheet</strong> (210×297mm) • <strong>300+ DPI</strong></span>
                    <span>👆 <strong>Drag / Touch</strong> to move | <strong>Scroll / Pinch</strong> to Zoom</span>
                </div>
                <div class="a4-sheet printable-sheet">
                    <div class="cards-stage">
                        <div class="pvc-card cut-marks" id="idFrontSlot"><div class="empty-label no-print"><strong>FRONT SIDE</strong><br>Upload PDF / Image</div></div>
                        <div class="pvc-card cut-marks" id="idBackSlot"><div class="empty-label no-print"><strong>BACK SIDE</strong><br>Upload PDF / Image</div></div>
                    </div>
                </div>
            </main>
        </div>`;
    },

    mount(container) {
        container.innerHTML = this.template();
        window.ActiveIdTab = this;

        document.getElementById('idFileInput').addEventListener('change', (e) => {
            const file = e.target.files[0];
            PrintUtils.loadFile(file, (dataUrl) => {
                this.loadedDocUrl = dataUrl;
                document.getElementById('idReCropBtn').style.display = 'inline-flex';
                this.openCropPopup();
            });
            e.target.value = '';
        });

        document.getElementById('idReCropBtn').addEventListener('click', () => this.openCropPopup());

        ['front', 'back'].forEach(side => {
            const slot = document.getElementById(side === 'front' ? 'idFrontSlot' : 'idBackSlot');
            let dragging = false, sx = 0, sy = 0;

            const startDrag = (cx, cy) => {
                if (!slot.querySelector('.card-box')) return;
                dragging = true;
                sx = cx - this.transform[side].x;
                sy = cy - this.transform[side].y;
            };
            const moveDrag = (cx, cy) => {
                if (!dragging) return;
                this.transform[side].x = cx - sx;
                this.transform[side].y = cy - sy;
                this.updateEffects();
            };

            slot.addEventListener('mousedown', (e) => {
                if (e.target.closest('.photo-guide')) return;
                startDrag(e.clientX, e.clientY);
            });
            window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
            window.addEventListener('mouseup', () => dragging = false);

            slot.addEventListener('touchstart', (e) => {
                if (e.target.closest('.photo-guide') || e.touches.length !== 1) return;
                startDrag(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: true });
            slot.addEventListener('touchmove', (e) => {
                if (!dragging || e.touches.length !== 1) return;
                e.preventDefault();
                moveDrag(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: false });
            slot.addEventListener('touchend', () => dragging = false);

            slot.addEventListener('wheel', (e) => {
                if (!slot.querySelector('.card-box')) return;
                e.preventDefault();
                const delta = e.deltaY < 0 ? 0.03 : -0.03;
                this.transform[side].scale = Math.min(1.5, Math.max(0.85, +(this.transform[side].scale + delta).toFixed(2)));
                this.updateEffects();
            }, { passive: false });

            slot.addEventListener('dblclick', (e) => {
                if (e.target.closest('.photo-guide')) return;
                this.transform[side] = { x: 0, y: 0, scale: 1 };
                this.updateEffects();
            });
        });

        document.getElementById('idCutBtn').addEventListener('click', (e) => {
            this.cutMarksOn = !this.cutMarksOn;
            e.target.textContent = this.cutMarksOn ? '✂️ Cut Marks: ON' : '✂️ Cut Marks: OFF';
            e.target.classList.toggle('active', this.cutMarksOn);
            this.updateBorders();
        });

        document.getElementById('idBdrCard').addEventListener('click', () => { this.borderTarget = 'card'; this.syncBorderBtns(); });
        document.getElementById('idBdrOut').addEventListener('click', () => { this.borderTarget = 'outside'; this.syncBorderBtns(); });
        document.getElementById('idBdrSolid').addEventListener('click', () => { this.borderStyle = 'solid'; this.syncBorderBtns(); });
        document.getElementById('idBdrDash').addEventListener('click', () => { this.borderStyle = 'dashed'; this.syncBorderBtns(); });
        document.getElementById('idBdrSlider').addEventListener('input', () => this.updateBorders());

        document.getElementById('idModePhoto').addEventListener('click', () => { this.enhanceTarget = 'photo'; this.syncEnhanceBtns(); });
        document.getElementById('idModeFull').addEventListener('click', () => { this.enhanceTarget = 'full'; this.syncEnhanceBtns(); });

        document.getElementById('idTogglePhotoBox').addEventListener('click', (e) => {
            this.showPhotoGuide = !this.showPhotoGuide;
            e.target.classList.toggle('active', this.showPhotoGuide);
            const guide = document.getElementById('idPhotoGuide');
            if (guide) guide.style.display = this.showPhotoGuide ? 'block' : 'none';
        });

        ['idExpSlider', 'idBrSlider', 'idCtSlider'].forEach(id => {
            document.getElementById(id).addEventListener('input', () => this.updateEffects());
        });

        document.getElementById('idAutoBtn').addEventListener('click', () => {
            document.getElementById('idBrSlider').value = 110;
            document.getElementById('idCtSlider').value = 122;
            this.updateEffects();
        });

        document.getElementById('idResetFilter').addEventListener('click', () => {
            document.getElementById('idBrSlider').value = 100;
            document.getElementById('idCtSlider').value = 100;
            this.updateEffects();
        });

        document.getElementById('idResetPos').addEventListener('click', () => {
            this.transform = { front: { x: 0, y: 0, scale: 1 }, back: { x: 0, y: 0, scale: 1 } };
            document.getElementById('idExpSlider').value = 0;
            this.updateEffects();
        });

        document.getElementById('idClearAll').addEventListener('click', () => {
            document.getElementById('idFrontSlot').innerHTML = '<div class="empty-label no-print"><strong>FRONT SIDE</strong><br>Upload PDF / Image</div>';
            document.getElementById('idBackSlot').innerHTML = '<div class="empty-label no-print"><strong>BACK SIDE</strong><br>Upload PDF / Image</div>';
            document.getElementById('idReCropBtn').style.display = 'none';
            this.loadedDocUrl = null;
        });
    },

    openCropPopup() {
        PrintUtils.openCropper({
            imageSrc: this.loadedDocUrl,
            title: '⛶ ID Card Cropper (85.6mm × 54mm • 350+ DPI)',
            aspectRatio: 85.6 / 54,
            buttonsHtml: `
                <div style="display:flex;gap:8px;color:#94a3b8;font-size:0.85rem;">
                    <span id="idFrontChip">Front: Ready</span> | <span id="idBackChip">Back: Ready</span>
                </div>
                <div class="fs-actions">
                    <button class="btn btn-dark" onclick="PrintUtils.cropper.zoom(0.15)">➕ Zoom</button>
                    <button class="btn btn-dark" onclick="PrintUtils.cropper.zoom(-0.15)">➖ Zoom</button>
                    <button class="btn btn-primary" onclick="ActiveIdTab.captureSide('front')">1️⃣ Set Front</button>
                    <button class="btn btn-primary" style="background:#6366f1;" onclick="ActiveIdTab.captureSide('back')">2️⃣ Set Back</button>
                    <button class="btn btn-print" onclick="PrintUtils.closeCropper()">✅ Done</button>
                </div>`
        });
    },

    captureSide(side) {
        const url = PrintUtils.getCroppedDataUrl(1200, 757);
        if (!url) return;
        this.transform[side] = { x: 0, y: 0, scale: 1 };

        if (side === 'front') {
            document.getElementById('idFrontSlot').innerHTML = `
                <div class="card-box" id="idFrontBox">
                    <img src="${url}" class="card-layer front-base">
                    <img src="${url}" class="card-layer photo-zone front-photo">
                    <div class="photo-guide no-print" id="idPhotoGuide">
                        <div class="photo-resize-handle" id="idPhotoHandle"></div>
                    </div>
                </div>`;
            document.getElementById('idFrontChip').innerHTML = '<strong style="color:#10b981;">Front: Set ✓</strong>';
            this.initPhotoZoneDragResize();
            this.applyPhotoClip();
        } else {
            document.getElementById('idBackSlot').innerHTML = `
                <div class="card-box" id="idBackBox">
                    <img src="${url}" class="card-layer back-base">
                </div>`;
            document.getElementById('idBackChip').innerHTML = '<strong style="color:#10b981;">Back: Set ✓</strong>';
        }
        this.updateEffects();
    },

    initPhotoZoneDragResize() {
        const guide = document.getElementById('idPhotoGuide');
        const handle = document.getElementById('idPhotoHandle');
        const slot = document.getElementById('idFrontSlot');
        if (!guide || !handle || !slot) return;

        let mode = null, sx = 0, sy = 0, orig = null;

        const begin = (target, cx, cy) => {
            mode = target === handle ? 'resize' : 'drag';
            sx = cx;
            sy = cy;
            orig = { ...this.photoBox };
        };
        const move = (cx, cy) => {
            if (!mode) return;
            const rect = slot.getBoundingClientRect();
            const dxPct = ((cx - sx) / rect.width) * 100;
            const dyPct = ((cy - sy) / rect.height) * 100;

            if (mode === 'drag') {
                this.photoBox.left = Math.max(0, Math.min(100 - orig.width, orig.left + dxPct));
                this.photoBox.top = Math.max(0, Math.min(100 - orig.height, orig.top + dyPct));
            } else {
                this.photoBox.width = Math.max(12, Math.min(100 - orig.left, orig.width + dxPct));
                this.photoBox.height = Math.max(15, Math.min(100 - orig.top, orig.height + dyPct));
            }
            this.applyPhotoClip();
        };

        guide.addEventListener('mousedown', (e) => {
            e.stopPropagation();
            begin(e.target, e.clientX, e.clientY);
        });
        window.addEventListener('mousemove', (e) => move(e.clientX, e.clientY));
        window.addEventListener('mouseup', () => mode = null);

        guide.addEventListener('touchstart', (e) => {
            e.stopPropagation();
            if (e.touches.length === 1) begin(e.target, e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: true });
        guide.addEventListener('touchmove', (e) => {
            if (!mode || e.touches.length !== 1) return;
            e.preventDefault();
            move(e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: false });
        guide.addEventListener('touchend', () => mode = null);
    },

    applyPhotoClip() {
        const { top, left, width, height } = this.photoBox;
        const right = Math.max(0, 100 - (left + width));
        const bottom = Math.max(0, 100 - (top + height));

        const photo = document.querySelector('.front-photo');
        const guide = document.getElementById('idPhotoGuide');
        if (photo) {
            photo.style.clipPath = `inset(${top.toFixed(1)}% ${right.toFixed(1)}% ${bottom.toFixed(1)}% ${left.toFixed(1)}% round 3px)`;
        }
        if (guide) {
            guide.style.top = `${top}%`;
            guide.style.left = `${left}%`;
            guide.style.width = `${width}%`;
            guide.style.height = `${height}%`;
            guide.style.display = this.showPhotoGuide ? 'block' : 'none';
        }
    },

    syncBorderBtns() {
        document.getElementById('idBdrCard').classList.toggle('active', this.borderTarget === 'card');
        document.getElementById('idBdrOut').classList.toggle('active', this.borderTarget === 'outside');
        document.getElementById('idBdrSolid').classList.toggle('active', this.borderStyle === 'solid');
        document.getElementById('idBdrDash').classList.toggle('active', this.borderStyle === 'dashed');
        this.updateBorders();
    },

    updateBorders() {
        const th = parseFloat(document.getElementById('idBdrSlider').value);
        document.getElementById('idBdrVal').textContent = th.toFixed(1) + ' px';

        ['idFrontSlot', 'idBackSlot'].forEach(id => {
            const slot = document.getElementById(id);
            slot.classList.toggle('cut-marks', this.cutMarksOn);
            if (th === 0) {
                slot.style.border = '1px solid #cbd5e1';
                slot.style.outline = this.cutMarksOn ? '1.2px dashed #334155' : 'none';
            } else if (this.borderTarget === 'card') {
                slot.style.border = `${th}px ${this.borderStyle} #0f172a`;
                slot.style.outline = this.cutMarksOn ? '1.2px dashed #334155' : 'none';
            } else {
                slot.style.border = '1px solid #e2e8f0';
                slot.style.outline = `${th}px ${this.borderStyle} #0f172a`;
            }
        });
    },

    syncEnhanceBtns() {
        document.getElementById('idModePhoto').classList.toggle('active', this.enhanceTarget === 'photo');
        document.getElementById('idModeFull').classList.toggle('active', this.enhanceTarget === 'full');
        this.updateEffects();
    },

    updateEffects() {
        const exp = parseFloat(document.getElementById('idExpSlider').value);
        const br = document.getElementById('idBrSlider').value;
        const ct = document.getElementById('idCtSlider').value;

        document.getElementById('idExpVal').textContent = exp + '%';
        document.getElementById('idBrVal').textContent = br + '%';
        document.getElementById('idCtVal').textContent = ct + '%';

        const expScale = 1 + (exp / 100);
        ['front', 'back'].forEach(side => {
            const box = document.getElementById(side === 'front' ? 'idFrontBox' : 'idBackBox');
            if (box) {
                const t = this.transform[side];
                box.style.transform = `translate(${t.x}px, ${t.y}px) scale(${+(t.scale * expScale).toFixed(3)})`;
            }
        });

        const filterCss = `brightness(${br}%) contrast(${ct}%) saturate(108%)`;
        const photo = document.querySelector('.front-photo');
        const fBase = document.querySelector('.front-base');
        const bBase = document.querySelector('.back-base');

        if (this.enhanceTarget === 'photo') {
            if (photo) photo.style.filter = filterCss;
            if (fBase) fBase.style.filter = 'none';
            if (bBase) bBase.style.filter = 'none';
        } else {
            if (photo) photo.style.filter = 'none';
            if (fBase) fBase.style.filter = filterCss;
            if (bBase) bBase.style.filter = filterCss;
        }
    }
};

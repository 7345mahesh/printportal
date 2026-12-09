import { PrintUtils } from '../shared/utils.js';

export const PassportTab = {
    id: 'photo-studio',
    label: '1. Photo Studio',

    photoBatches: [],
    activeBatchIndex: -1,
    pendingCroppedUrl: null,
    pendingAppendMode: false,

    paperType: '6x4',
    photoSize: '35x45',

    innerBorderWidth: 1.5,
    innerBorderColor: '#0f172a',
    cutMarginMm: 1.8,
    showDottedCut: true,

    bgColor: '#ffffff',
    nameLabelText: '',
    nameDateText: '',
    showNameLabel: false,
    bwMode: false,

    styles: `
        [data-tab="photo-studio"] .square-preview-holder {
            background: #0b1120; border: 1px solid #334155; border-radius: 10px;
            padding: 10px; display: flex; flex-direction: column; align-items: center;
        }
        [data-tab="photo-studio"] .square-preview-box {
            width: 240px; height: 240px; background: #0f172a; border: 1.5px solid #475569;
            border-radius: 8px; display: flex; align-items: center; justify-content: center;
            background-image: radial-gradient(#334155 1px, transparent 1px);
            background-size: 14px 14px; overflow: hidden;
        }
        [data-tab="photo-studio"] .hero-cut-frame {
            background: white; display: flex; align-items: center; justify-content: center;
            box-shadow: 0 8px 20px rgba(0,0,0,0.5); transition: all 0.18s;
        }
        [data-tab="photo-studio"] .hero-photo-inner {
            width: 146px; height: 188px; display: flex; flex-direction: column;
            overflow: hidden; transition: all 0.18s;
        }
        [data-tab="photo-studio"] .hero-photo-inner.is-2x2 { width: 176px; height: 176px; }
        [data-tab="photo-studio"] .hero-img-box { flex: 1; width: 100%; height: 100%; overflow: hidden; }
        [data-tab="photo-studio"] .hero-img-box img { width: 100%; height: 100%; object-fit: cover; display: block; }
        [data-tab="photo-studio"] .hero-name-strip {
            background: white; color: #0f172a; font-size: 9.5px; font-weight: 800;
            text-align: center; padding: 2.5px 3px; line-height: 1.15;
            border-top: 1px solid #cbd5e1; text-transform: uppercase;
        }
        [data-tab="photo-studio"] .hero-name-strip span { display: block; font-size: 8px; font-weight: 600; color: #334155; }

        [data-tab="photo-studio"] .final-layout-col {
            display: flex; flex-direction: column; height: 100%; overflow: hidden; background: #cbd5e1;
        }
        [data-tab="photo-studio"] .final-layout-topbar {
            background: #1e293b; color: white; padding: 8px 18px; font-size: 0.82rem;
            display: flex; justify-content: space-between; align-items: center;
            border-bottom: 1px solid #334155; flex-shrink: 0; gap: 8px; flex-wrap: wrap;
        }
        [data-tab="photo-studio"] .auto-paper-pill {
            background: #10b981; color: #022c22; font-weight: 800; padding: 3px 10px;
            border-radius: 12px; font-size: 0.74rem;
        }
        [data-tab="photo-studio"] .final-sheet-desk {
            flex: 1; overflow: auto; display: flex; justify-content: center; align-items: flex-start;
            padding: 18px;
        }
        [data-tab="photo-studio"] .final-sheet-desk .a4-sheet {
            transform: scale(0.72); transform-origin: top center; margin-bottom: -80mm;
        }

        [data-tab="photo-studio"] .right-bottom-dock {
            background: #0f172a; border-top: 1px solid #334155; padding: 10px 18px;
            display: flex; justify-content: space-between; align-items: center; gap: 10px;
            flex-shrink: 0; flex-wrap: wrap;
        }

        [data-tab="photo-studio"] .pp-grid {
            display: grid; gap: 0; justify-content: center; align-content: start;
        }
        [data-tab="photo-studio"] .a4-sheet .pp-grid.grid-35x45 { grid-template-columns: repeat(5, 36mm); }
        [data-tab="photo-studio"] .a4-sheet .pp-grid.grid-2x2 { grid-template-columns: repeat(3, 53mm); }
        [data-tab="photo-studio"] .sheet-6x4 .pp-grid.grid-35x45 { grid-template-columns: repeat(4, 36mm); }
        [data-tab="photo-studio"] .sheet-6x4 .pp-grid.grid-2x2 { grid-template-columns: repeat(3, 47mm); }

        [data-tab="photo-studio"] .pp-cut-cell {
            background: white; display: flex; align-items: center; justify-content: center; box-sizing: border-box;
        }
        [data-tab="photo-studio"] .a4-sheet .pp-cut-cell.cell-35x45 { width: 36mm; height: 46mm; }
        [data-tab="photo-studio"] .a4-sheet .pp-cut-cell.cell-2x2 { width: 53mm; height: 53mm; }
        [data-tab="photo-studio"] .sheet-6x4 .pp-cut-cell.cell-35x45 { width: 36mm; height: 46mm; }
        [data-tab="photo-studio"] .sheet-6x4 .pp-cut-cell.cell-2x2 { width: 47mm; height: 47mm; }

        [data-tab="photo-studio"] .pp-photo-box {
            width: 100%; height: 100%; overflow: hidden; display: flex; flex-direction: column;
        }
        [data-tab="photo-studio"] .pp-img-wrap { flex: 1; width: 100%; height: 100%; overflow: hidden; }
        [data-tab="photo-studio"] .pp-photo-box img { width: 100%; height: 100%; object-fit: cover; display: block; }
        [data-tab="photo-studio"] .pp-name-strip {
            background: white; color: #0f172a; font-size: 7pt; font-weight: 700;
            text-align: center; padding: 1.5px 2px; line-height: 1.15;
            border-top: 1px solid #cbd5e1; text-transform: uppercase; flex-shrink: 0;
        }
        [data-tab="photo-studio"] .pp-name-strip span { display: block; font-size: 6.2pt; font-weight: 600; color: #334155; }
        [data-tab="photo-studio"] .pp-empty { grid-column: 1 / -1; text-align: center; color: #94a3b8; padding: 25px; font-size: 0.92rem; }

        [data-tab="photo-studio"] .batch-chip {
            display: flex; align-items: center; justify-content: space-between;
            background: #0f172a; border: 1px solid #334155; padding: 6px 8px;
            border-radius: 6px; margin-bottom: 6px; font-size: 0.78rem; cursor: pointer;
        }
        [data-tab="photo-studio"] .batch-chip.active { border-color: #38bdf8; background: #1e3a8a; }

        .copies-modal-backdrop {
            position: fixed; inset: 0; background: rgba(2, 6, 23, 0.85);
            display: none; align-items: center; justify-content: center; z-index: 130;
        }
        .copies-modal-backdrop.open { display: flex; }
        .copies-modal-card {
            background: #1e293b; color: white; padding: 22px; border-radius: 12px;
            width: 92%; max-width: 410px; border: 1px solid #475569; text-align: center;
        }
        .quick-copy-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 14px 0; }
        .quick-copy-btn {
            background: #0f172a; border: 1.5px solid #38bdf8; color: #38bdf8;
            padding: 10px 6px; border-radius: 8px; font-weight: 800; font-size: 0.9rem; cursor: pointer;
        }
        .quick-copy-btn:hover { background: #0ea5e9; color: white; }
    `,

    template() {
        return `
        <style>${this.styles}</style>
        <style id="ppDynamicPrintStyle">@media print { @page { size: 6in 4in; margin: 0; } }</style>
        <div class="app-shell-3col" data-tab="photo-studio">

            <aside class="left-panel">
                <div class="panel-scroll">
                    <div class="panel-box">
                        <div class="panel-title">1. Photos on Sheet (300+ DPI)</div>
                        <label class="btn btn-primary" style="margin-bottom:7px;">
                            📸 Upload / Camera Photo
                            <input type="file" id="ppFileInput" accept="application/pdf,image/*" hidden>
                        </label>
                        <label class="btn btn-dark" style="margin-bottom:7px;">
                            ➕ Add More Photos on Sheet
                            <input type="file" id="ppAddMoreInput" accept="application/pdf,image/*" hidden>
                        </label>
                        <div id="ppBatchList"></div>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">2. Photo Size & Quantity</div>
                        <div style="margin-bottom:9px;">
                            <div class="slider-head"><span>Photo Standard</span></div>
                            <select class="dark-select" id="ppSizeSelect">
                                <option value="35x45" selected>Passport (35 × 45 mm)</option>
                                <option value="2x2">Visa Square (2 × 2 inch)</option>
                            </select>
                        </div>
                        <div class="slider-block">
                            <div class="slider-head"><span>Copies (Active Photo)</span><span id="ppCountVal">8</span></div>
                            <input type="range" id="ppCountSlider" min="1" max="35" value="8">
                        </div>
                        <div class="btn-row" style="margin-top:7px;">
                            <button class="btn btn-dark" onclick="ActivePassportTab.setCopies(4)" style="padding:4px;font-size:0.74rem;">4 (Auto 6×4)</button>
                            <button class="btn btn-dark" onclick="ActivePassportTab.setCopies(8)" style="padding:4px;font-size:0.74rem;">8 (Auto 6×4)</button>
                            <button class="btn btn-dark" onclick="ActivePassportTab.setCopies(12)" style="padding:4px;font-size:0.74rem;">12 (Auto A4)</button>
                            <button class="btn btn-dark" onclick="ActivePassportTab.setCopies(20)" style="padding:4px;font-size:0.74rem;">20 (Auto A4)</button>
                        </div>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">3. Photo Border & Cutting Guide</div>
                        <div class="slider-block">
                            <div class="slider-head"><span>Solid Photo Border</span><span id="ppInnerBdrVal">1.5 px</span></div>
                            <input type="range" id="ppInnerBdrSlider" min="0" max="4" step="0.5" value="1.5">
                        </div>
                        <div class="slider-block">
                            <div class="slider-head"><span>White Cutting Margin</span><span id="ppMarginVal">1.8 mm</span></div>
                            <input type="range" id="ppMarginSlider" min="0.5" max="3.5" step="0.3" value="1.8">
                        </div>
                        <button class="btn btn-dark active" id="ppDottedToggleBtn" style="margin-top:6px;font-size:0.78rem;padding:6px;">
                            ✂️ Shared Dotted Line: ON
                        </button>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">4. Govt Portal Resizer</div>
                        <select class="dark-select" id="ppPortalPreset" style="margin-bottom:7px;">
                            <option value="200x230|50">SSC / Railway (200×230px, &lt;50KB)</option>
                            <option value="350x350|100">UPSC / Civil (350×350px, &lt;100KB)</option>
                            <option value="200x230|40">IBPS / Banking (200×230px, &lt;40KB)</option>
                            <option value="213x213|30">NSDL / UTI PAN (213×213px, &lt;30KB)</option>
                            <option value="custom">Custom Pixels & Max KB...</option>
                        </select>
                        <div id="ppCustomPortalFields" style="display:none;grid-template-columns:1fr 1fr 1fr;gap:5px;margin-bottom:7px;">
                            <input type="number" class="dark-input" id="ppCustomW" value="200" placeholder="W px">
                            <input type="number" class="dark-input" id="ppCustomH" value="230" placeholder="H px">
                            <input type="number" class="dark-input" id="ppCustomKB" value="50" placeholder="Max KB">
                        </div>
                        <button class="btn btn-primary" id="ppDownloadPortalBtn" style="font-size:0.78rem;">
                            ⬇️ Resize & Download JPG
                        </button>
                        <div id="ppPortalStatus" style="font-size:0.73rem;color:#6ee7b7;margin-top:6px;text-align:center;"></div>
                    </div>
                </div>
            </aside>

            <section class="attached-studio-panel">
                <div class="panel-scroll">
                    <div class="square-preview-holder">
                        <div style="width:100%;display:flex;justify-content:space-between;font-size:0.74rem;color:#94a3b8;margin-bottom:7px;">
                            <span>🖼️ <strong>ACTIVE PHOTO PREVIEW</strong></span>
                            <span id="ppActiveTag" style="color:#38bdf8;font-weight:700;">No Photo</span>
                        </div>
                        <div class="square-preview-box" id="ppHeroStage">
                            <div style="color:#94a3b8;text-align:center;padding:14px;font-size:0.8rem;">
                                <div style="font-size:1.8rem;margin-bottom:5px;">📸</div>
                                Upload & Crop photo to preview
                            </div>
                        </div>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">
                            <span>AI Background Studio</span>
                            <span class="ai-badge">AI PRO</span>
                        </div>
                        <button class="btn btn-ai" id="ppRemoveBgBtn" style="margin-bottom:7px;">
                            🪄 Remove Background (AI)
                        </button>
                        <button class="btn btn-dark" id="ppRestoreBgBtn" style="display:none;margin-bottom:7px;font-size:0.76rem;padding:5px;">
                            ↺ Restore Original BG
                        </button>
                        <div class="slider-head"><span>Studio Background Color</span></div>
                        <div class="swatch-row">
                            <div class="swatch active" style="background:#ffffff;" title="Pure White" onclick="ActivePassportTab.setBgColor('#ffffff', this)"></div>
                            <div class="swatch" style="background:#38bdf8;" title="Sky Blue" onclick="ActivePassportTab.setBgColor('#38bdf8', this)"></div>
                            <div class="swatch" style="background:#1d4ed8;" title="Royal Blue" onclick="ActivePassportTab.setBgColor('#1d4ed8', this)"></div>
                            <div class="swatch" style="background:#dc2626;" title="Studio Red" onclick="ActivePassportTab.setBgColor('#dc2626', this)"></div>
                            <div class="swatch" style="background:#cbd5e1;" title="Light Grey" onclick="ActivePassportTab.setBgColor('#cbd5e1', this)"></div>
                            <input type="color" id="ppCustomBgPicker" value="#ffffff" title="Custom Color" style="width:26px;height:26px;border:none;background:none;cursor:pointer;">
                        </div>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">Color & Tone Retouch</div>
                        <div class="mode-pills">
                            <button class="mode-btn active" id="ppColorBtn">🌈 Color</button>
                            <button class="mode-btn" id="ppBwBtn">⚫ B / W</button>
                        </div>
                        <button class="btn btn-amber" id="ppAutoBtn" style="margin-bottom:9px;padding:6px;font-size:0.78rem;">✨ Auto Studio Glow</button>
                        <div class="slider-block">
                            <div class="slider-head"><span>Brightness</span><span id="ppBrVal">100%</span></div>
                            <input type="range" id="ppBrSlider" min="65" max="155" value="100">
                        </div>
                        <div class="slider-block">
                            <div class="slider-head"><span>Contrast</span><span id="ppCtVal">100%</span></div>
                            <input type="range" id="ppCtSlider" min="65" max="165" value="100">
                        </div>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">Name & Date Label</div>
                        <button class="btn btn-dark" id="ppToggleNameBtn" style="margin-bottom:8px;font-size:0.78rem;padding:6px;">
                            🏷️ Name / Date Label: OFF
                        </button>
                        <input type="text" class="dark-input" id="ppNameInput" placeholder="Candidate Name (e.g. RAHUL KUMAR)" style="margin-bottom:6px;">
                        <input type="text" class="dark-input" id="ppDateInput" placeholder="Date of Photo (e.g. 06-12-2026)">
                    </div>
                </div>
            </section>

            <main class="final-layout-col">
                <div class="final-layout-topbar">
                    <span>📄 <strong>Final Print Sheet Layout</strong> (<span id="ppTotalCopiesBadge">0 Photos</span> • 300+ DPI)</span>
                    <span class="auto-paper-pill" id="ppAutoPaperBadge">AUTO PAPER: 6×4 SHEET</span>
                </div>

                <div class="final-sheet-desk">
                    <div class="sheet-6x4 printable-sheet" id="ppSheetContainer">
                        <div class="pp-grid grid-35x45" id="ppGridStage">
                            <div class="pp-empty no-print">Final print sheet layout will appear here</div>
                        </div>
                    </div>
                </div>

                <div class="right-bottom-dock">
                    <span class="creator-badge">✨ Created by <strong>Mahesh</strong></span>
                    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;">
                        <button class="btn btn-danger" id="ppClearBtn" style="width:auto;padding:9px 12px;">🗑️ Clear</button>
                        <button class="btn btn-primary" onclick="ActivePassportTab.downloadSheetImage()" style="width:auto;padding:9px 14px;">📲 Save Sheet (Mobile/PC)</button>
                        <button class="btn btn-print" onclick="window.print()" style="width:auto;padding:10px 20px;">🖨️ Print Sheet</button>
                    </div>
                </div>
            </main>
        </div>

        <div class="copies-modal-backdrop" id="ppCopiesAskModal">
            <div class="copies-modal-card">
                <h3 style="margin-bottom:6px;">🖨️ Kitni Copies Print Karni Hain?</h3>
                <p style="font-size:0.82rem;color:#cbd5e1;">
                    4 ya 8 copies par <strong>6×4 Sheet</strong> auto-select hogi, aur usse zyada par <strong>A4 Sheet</strong> auto-select hogi.
                </p>
                <div class="quick-copy-grid">
                    <button class="quick-copy-btn" onclick="ActivePassportTab.finalizeWithCopies(4)">4<br><span style="font-size:0.65rem;font-weight:500;">6×4 Sheet</span></button>
                    <button class="quick-copy-btn" onclick="ActivePassportTab.finalizeWithCopies(8)">8<br><span style="font-size:0.65rem;font-weight:500;">6×4 Sheet</span></button>
                    <button class="quick-copy-btn" onclick="ActivePassportTab.finalizeWithCopies(12)">12<br><span style="font-size:0.65rem;font-weight:500;">A4 Sheet</span></button>
                    <button class="quick-copy-btn" onclick="ActivePassportTab.finalizeWithCopies(20)">20<br><span style="font-size:0.65rem;font-weight:500;">A4 Sheet</span></button>
                </div>
                <div style="display:flex;gap:8px;margin-top:8px;">
                    <input type="number" class="dark-input" id="ppCustomCopiesInput" value="8" min="1" max="40" style="text-align:center;font-weight:700;font-size:1rem;">
                    <button class="btn btn-print" style="width:auto;padding:8px 18px;" onclick="ActivePassportTab.finalizeWithCopies(parseInt(document.getElementById('ppCustomCopiesInput').value, 10) || 8)">
                        ✅ Send to Sheet
                    </button>
                </div>
            </div>
        </div>`;
    },

    mount(container) {
        container.innerHTML = this.template();
        window.ActivePassportTab = this;

        document.getElementById('ppFileInput').addEventListener('change', (e) => {
            const file = e.target.files[0];
            PrintUtils.loadFile(file, (dataUrl) => this.openCropModalForBatch(dataUrl, false));
            e.target.value = '';
        });

        document.getElementById('ppAddMoreInput').addEventListener('change', (e) => {
            const file = e.target.files[0];
            PrintUtils.loadFile(file, (dataUrl) => this.openCropModalForBatch(dataUrl, true));
            e.target.value = '';
        });

        document.getElementById('ppSizeSelect').addEventListener('change', (e) => {
            this.photoSize = e.target.value;
            this.renderAll();
        });

        document.getElementById('ppCountSlider').addEventListener('input', (e) => {
            this.setCopies(parseInt(e.target.value, 10));
        });

        document.getElementById('ppInnerBdrSlider').addEventListener('input', (e) => {
            this.innerBorderWidth = parseFloat(e.target.value);
            document.getElementById('ppInnerBdrVal').textContent = this.innerBorderWidth.toFixed(1) + ' px';
            this.renderAll();
        });

        document.getElementById('ppMarginSlider').addEventListener('input', (e) => {
            this.cutMarginMm = parseFloat(e.target.value);
            document.getElementById('ppMarginVal').textContent = this.cutMarginMm.toFixed(1) + ' mm';
            this.renderAll();
        });

        document.getElementById('ppDottedToggleBtn').addEventListener('click', (e) => {
            this.showDottedCut = !this.showDottedCut;
            e.target.textContent = this.showDottedCut ? '✂️ Shared Dotted Line: ON' : '✂️ Shared Dotted Line: OFF';
            e.target.classList.toggle('active', this.showDottedCut);
            this.renderAll();
        });

        document.getElementById('ppRemoveBgBtn').addEventListener('click', async (e) => {
            const batch = this.photoBatches[this.activeBatchIndex];
            if (!batch) return alert('Pehle koi photo upload karein!');

            const btn = e.target;
            const origText = btn.textContent;
            btn.textContent = '⏳ AI Processing...';
            btn.disabled = true;

            try {
                batch.cutoutUrl = await PrintUtils.removeBackgroundAI(batch.croppedUrl);
                document.getElementById('ppRestoreBgBtn').style.display = 'inline-flex';
                this.renderAll();
            } catch (err) {
                alert('AI Background Remover error: ' + err.message);
            } finally {
                btn.textContent = origText;
                btn.disabled = false;
            }
        });

        document.getElementById('ppRestoreBgBtn').addEventListener('click', () => {
            const batch = this.photoBatches[this.activeBatchIndex];
            if (!batch) return;
            batch.cutoutUrl = null;
            document.getElementById('ppRestoreBgBtn').style.display = 'none';
            this.renderAll();
        });

        document.getElementById('ppCustomBgPicker').addEventListener('input', (e) => {
            this.bgColor = e.target.value;
            this.renderAll();
        });

        document.getElementById('ppToggleNameBtn').addEventListener('click', (e) => {
            this.showNameLabel = !this.showNameLabel;
            e.target.textContent = this.showNameLabel ? '🏷️ Name / Date Label: ON' : '🏷️ Name / Date Label: OFF';
            e.target.classList.toggle('active', this.showNameLabel);
            this.renderAll();
        });
        document.getElementById('ppNameInput').addEventListener('input', (e) => {
            this.nameLabelText = e.target.value;
            if (!this.showNameLabel && this.nameLabelText.trim()) {
                this.showNameLabel = true;
                const btn = document.getElementById('ppToggleNameBtn');
                btn.textContent = '🏷️ Name / Date Label: ON';
                btn.classList.add('active');
            }
            this.renderAll();
        });
        document.getElementById('ppDateInput').addEventListener('input', (e) => {
            this.nameDateText = e.target.value;
            this.renderAll();
        });

        document.getElementById('ppColorBtn').addEventListener('click', () => {
            this.bwMode = false;
            document.getElementById('ppColorBtn').classList.add('active');
            document.getElementById('ppBwBtn').classList.remove('active');
            this.applyFilters();
        });
        document.getElementById('ppBwBtn').addEventListener('click', () => {
            this.bwMode = true;
            document.getElementById('ppBwBtn').classList.add('active');
            document.getElementById('ppColorBtn').classList.remove('active');
            this.applyFilters();
        });

        ['ppBrSlider', 'ppCtSlider'].forEach(id => {
            document.getElementById(id).addEventListener('input', () => this.applyFilters());
        });
        document.getElementById('ppAutoBtn').addEventListener('click', () => {
            document.getElementById('ppBrSlider').value = 108;
            document.getElementById('ppCtSlider').value = 115;
            this.applyFilters();
        });

        document.getElementById('ppPortalPreset').addEventListener('change', (e) => {
            document.getElementById('ppCustomPortalFields').style.display = e.target.value === 'custom' ? 'grid' : 'none';
        });

        document.getElementById('ppDownloadPortalBtn').addEventListener('click', async () => {
            const batch = this.photoBatches[this.activeBatchIndex];
            if (!batch) return alert('Pehle photo upload karein!');

            const preset = document.getElementById('ppPortalPreset').value;
            let w = 200, h = 230, maxKB = 50;
            if (preset === 'custom') {
                w = parseInt(document.getElementById('ppCustomW').value, 10) || 200;
                h = parseInt(document.getElementById('ppCustomH').value, 10) || 230;
                maxKB = parseInt(document.getElementById('ppCustomKB').value, 10) || 50;
            } else {
                const [dims, kb] = preset.split('|');
                [w, h] = dims.split('x').map(Number);
                maxKB = Number(kb);
            }

            const activeImg = batch.cutoutUrl || batch.croppedUrl;
            const res = await PrintUtils.exportForPortal({
                imageDataUrl: activeImg,
                widthPx: w,
                heightPx: h,
                targetMaxKB: maxKB,
                bgColor: this.bgColor
            });

            const a = document.createElement('a');
            a.href = res.dataUrl;
            a.download = `Portal_Photo_${w}x${h}_${res.sizeKB}KB.jpg`;
            a.click();
            document.getElementById('ppPortalStatus').textContent = `✓ Downloaded: ${w}×${h}px (${res.sizeKB} KB)`;
        });

        document.getElementById('ppClearBtn').addEventListener('click', () => {
            this.photoBatches = [];
            this.activeBatchIndex = -1;
            this.renderBatchList();
            this.renderAll();
        });
    },

    async downloadSheetImage() {
        if (this.photoBatches.length === 0) return alert('Pehle photo upload karein!');
        const is6x4 = this.paperType === '6x4';
        const W = is6x4 ? 1800 : 2480;
        const H = is6x4 ? 1200 : 3508;
        const mmToPx = W / (is6x4 ? 152.4 : 210);

        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);

        const cols = is6x4 ? (this.photoSize === '35x45' ? 4 : 3) : (this.photoSize === '35x45' ? 5 : 3);
        const cellWmm = is6x4 ? (this.photoSize === '35x45' ? 36 : 47) : (this.photoSize === '35x45' ? 36 : 53);
        const cellHmm = is6x4 ? (this.photoSize === '35x45' ? 46 : 47) : (this.photoSize === '35x45' ? 46 : 53);
        const cellW = cellWmm * mmToPx;
        const cellH = cellHmm * mmToPx;
        const pad = this.cutMarginMm * mmToPx;

        const items = [];
        for (const batch of this.photoBatches) {
            const src = batch.cutoutUrl || batch.croppedUrl;
            const img = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
            for (let k = 0; k < batch.copies; k++) items.push(img);
        }

        const totalGridW = cols * cellW;
        const startX = (W - totalGridW) / 2;
        const startY = (is6x4 ? 3 : 8) * mmToPx;

        const br = document.getElementById('ppBrSlider').value;
        const ct = document.getElementById('ppCtSlider').value;
        const bwCss = this.bwMode ? 'grayscale(100%)' : '';

        items.forEach((img, idx) => {
            const c = idx % cols;
            const r = Math.floor(idx / cols);
            const x = startX + c * cellW;
            const y = startY + r * cellH;

            const bx = x + pad, by = y + pad, bw = cellW - pad * 2, bh = cellH - pad * 2;
            ctx.fillStyle = this.bgColor;
            ctx.fillRect(bx, by, bw, bh);

            ctx.save();
            ctx.filter = `brightness(${br}%) contrast(${ct}%) ${bwCss}`.trim();
            const labelH = this.showNameLabel ? 14 * (mmToPx / 3.78) : 0;
            ctx.drawImage(img, bx, by, bw, bh - labelH);
            ctx.restore();

            if (this.showNameLabel) {
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(bx, by + bh - labelH, bw, labelH);
                ctx.fillStyle = '#0f172a';
                ctx.font = `bold ${Math.round(labelH * 0.45)}px Segoe UI, sans-serif`;
                ctx.textAlign = 'center';
                ctx.fillText((this.nameLabelText || 'CANDIDATE NAME').toUpperCase(), bx + bw / 2, by + bh - labelH * 0.52);
                if (this.nameDateText) {
                    ctx.font = `600 ${Math.round(labelH * 0.36)}px Segoe UI, sans-serif`;
                    ctx.fillText(this.nameDateText, bx + bw / 2, by + bh - labelH * 0.14);
                }
            }

            if (this.innerBorderWidth > 0) {
                ctx.strokeStyle = this.innerBorderColor;
                ctx.lineWidth = this.innerBorderWidth * (mmToPx / 3.78);
                ctx.strokeRect(bx, by, bw, bh);
            }

            if (this.showDottedCut) {
                ctx.save();
                ctx.setLineDash([8, 8]);
                ctx.strokeStyle = '#334155';
                ctx.lineWidth = 2;
                ctx.beginPath();
                if (r === 0) { ctx.moveTo(x, y); ctx.lineTo(x + cellW, y); }
                if (c === 0) { ctx.moveTo(x, y); ctx.lineTo(x, y + cellH); }
                ctx.moveTo(x + cellW, y); ctx.lineTo(x + cellW, y + cellH);
                ctx.moveTo(x, y + cellH); ctx.lineTo(x + cellW, y + cellH);
                ctx.stroke();
                ctx.restore();
            }
        });

        const a = document.createElement('a');
        a.href = canvas.toDataURL('image/jpeg', 0.96);
        a.download = `PrintStudio_${is6x4 ? '6x4' : 'A4'}_300DPI_${Date.now()}.jpg`;
        a.click();
    },

    openCropModalForBatch(rawUrl, appendMode) {
        const ratio = this.photoSize === '35x45' ? (35 / 45) : 1;
        PrintUtils.openCropper({
            imageSrc: rawUrl,
            title: appendMode ? '⛶ Crop Additional Photo (300+ DPI)' : '⛶ Crop Passport Photo (300+ DPI)',
            aspectRatio: ratio,
            buttonsHtml: `
                <div style="color:#94a3b8;font-size:0.85rem;">Pinch or drag frame to center face</div>
                <div class="fs-actions">
                    <button class="btn btn-dark" onclick="PrintUtils.cropper.zoom(0.15)">➕ Zoom</button>
                    <button class="btn btn-dark" onclick="PrintUtils.cropper.zoom(-0.15)">➖ Zoom</button>
                    <button class="btn btn-print" onclick="ActivePassportTab.onCropOkClicked(${appendMode})">✅ OK & Finalize</button>
                </div>`
        });
    },

    onCropOkClicked(appendMode) {
        const w = this.photoSize === '35x45' ? 600 : 750;
        const h = this.photoSize === '35x45' ? 771 : 750;
        const cropped = PrintUtils.getCroppedDataUrl(w, h);
        PrintUtils.closeCropper();
        if (!cropped) return;

        this.pendingCroppedUrl = cropped;
        this.pendingAppendMode = appendMode;
        document.getElementById('ppCustomCopiesInput').value = appendMode ? 4 : 8;
        document.getElementById('ppCopiesAskModal').classList.add('open');
        document.getElementById('ppCustomCopiesInput').focus();
    },

    finalizeWithCopies(copiesCount) {
        document.getElementById('ppCopiesAskModal').classList.remove('open');
        if (!this.pendingCroppedUrl) return;

        const count = Math.max(1, Math.min(40, copiesCount || 8));
        const newBatch = {
            id: Date.now(),
            croppedUrl: this.pendingCroppedUrl,
            cutoutUrl: null,
            copies: count
        };
        this.pendingCroppedUrl = null;

        if (this.pendingAppendMode && this.photoBatches.length > 0) {
            this.photoBatches.push(newBatch);
            this.activeBatchIndex = this.photoBatches.length - 1;
        } else {
            this.photoBatches = [newBatch];
            this.activeBatchIndex = 0;
        }

        document.getElementById('ppCountSlider').value = count;
        document.getElementById('ppCountVal').textContent = count;
        this.renderBatchList();
        this.renderAll();
    },

    autoSelectPaperByTotalCopies() {
        const totalCopies = this.photoBatches.reduce((sum, b) => sum + b.copies, 0);
        const sheet = document.getElementById('ppSheetContainer');
        const printStyle = document.getElementById('ppDynamicPrintStyle');
        const badge = document.getElementById('ppAutoPaperBadge');
        const totalBadge = document.getElementById('ppTotalCopiesBadge');

        totalBadge.textContent = `${totalCopies} Photo${totalCopies === 1 ? '' : 's'}`;

        if (totalCopies > 0 && totalCopies <= 8) {
            this.paperType = '6x4';
            sheet.className = 'sheet-6x4 printable-sheet';
            printStyle.textContent = '@media print { @page { size: 6in 4in; margin: 0; } }';
            badge.textContent = 'AUTO PAPER: 6×4 SHEET';
        } else {
            this.paperType = 'a4';
            sheet.className = 'a4-sheet printable-sheet';
            printStyle.textContent = '@media print { @page { size: A4 portrait; margin: 0; } }';
            badge.textContent = 'AUTO PAPER: A4 SHEET';
        }
    },

    renderBatchList() {
        const listEl = document.getElementById('ppBatchList');
        if (this.photoBatches.length === 0) {
            listEl.innerHTML = '';
            return;
        }
        listEl.innerHTML = this.photoBatches.map((b, idx) => `
            <div class="batch-chip ${idx === this.activeBatchIndex ? 'active' : ''}" onclick="ActivePassportTab.selectBatch(${idx})">
                <span>👤 Photo #${idx + 1} (${b.copies} copies)</span>
                <span style="color:#f87171;font-weight:700;" onclick="event.stopPropagation(); ActivePassportTab.removeBatch(${idx})">✕</span>
            </div>
        `).join('');
    },

    selectBatch(idx) {
        this.activeBatchIndex = idx;
        const b = this.photoBatches[idx];
        if (b) {
            document.getElementById('ppCountSlider').value = b.copies;
            document.getElementById('ppCountVal').textContent = b.copies;
            document.getElementById('ppRestoreBgBtn').style.display = b.cutoutUrl ? 'inline-flex' : 'none';
        }
        this.renderBatchList();
        this.renderHeroStage();
    },

    removeBatch(idx) {
        this.photoBatches.splice(idx, 1);
        this.activeBatchIndex = Math.max(0, this.photoBatches.length - 1);
        if (this.photoBatches.length === 0) this.activeBatchIndex = -1;
        this.renderBatchList();
        this.renderAll();
    },

    setCopies(n) {
        const b = this.photoBatches[this.activeBatchIndex];
        if (b) {
            b.copies = n;
            document.getElementById('ppCountSlider').value = n;
            document.getElementById('ppCountVal').textContent = n;
            this.renderBatchList();
            this.renderAll();
        }
    },

    setBgColor(color, el) {
        this.bgColor = color;
        document.querySelectorAll('.attached-studio-panel .swatch').forEach(s => s.classList.remove('active'));
        if (el) el.classList.add('active');
        this.renderAll();
    },

    renderHeroStage() {
        const heroEl = document.getElementById('ppHeroStage');
        const tagEl = document.getElementById('ppActiveTag');
        const activeBatch = this.photoBatches[this.activeBatchIndex];

        if (!activeBatch) {
            tagEl.textContent = 'No Photo';
            heroEl.innerHTML = `
                <div style="color:#94a3b8;text-align:center;padding:14px;font-size:0.8rem;">
                    <div style="font-size:1.8rem;margin-bottom:5px;">📸</div>
                    Upload & Crop photo to preview
                </div>`;
            return;
        }

        tagEl.textContent = `Photo #${this.activeBatchIndex + 1} (${activeBatch.copies})`;
        const imgSrc = activeBatch.cutoutUrl || activeBatch.croppedUrl;
        const squareClass = this.photoSize === '2x2' ? 'is-2x2' : '';
        const padPx = Math.round(this.cutMarginMm * 3.8);
        const dottedCss = this.showDottedCut ? '1.6px dotted #0f172a' : 'none';
        const solidCss = this.innerBorderWidth > 0 ? `${this.innerBorderWidth}px solid ${this.innerBorderColor}` : 'none';

        heroEl.innerHTML = `
            <div class="hero-cut-frame" style="padding:${padPx}px; border:${dottedCss};">
                <div class="hero-photo-inner ${squareClass}" style="background:${this.bgColor}; border:${solidCss};">
                    <div class="hero-img-box">
                        <img src="${imgSrc}" class="pp-photo-img">
                    </div>
                    ${this.showNameLabel ? `
                        <div class="hero-name-strip">
                            ${this.nameLabelText || 'CANDIDATE NAME'}
                            ${this.nameDateText ? `<span>${this.nameDateText}</span>` : ''}
                        </div>` : ''}
                </div>
            </div>`;
    },

    renderSheetGrid() {
        const stage = document.getElementById('ppGridStage');
        stage.className = 'pp-grid ' + (this.photoSize === '35x45' ? 'grid-35x45' : 'grid-2x2');

        if (this.photoBatches.length === 0) {
            stage.innerHTML = '<div class="pp-empty no-print">Final print sheet layout will appear here</div>';
            return;
        }

        const cols = this.paperType === '6x4'
            ? (this.photoSize === '35x45' ? 4 : 3)
            : (this.photoSize === '35x45' ? 5 : 3);

        const cellClass = this.photoSize === '35x45' ? 'cell-35x45' : 'cell-2x2';
        const solidCss = this.innerBorderWidth > 0 ? `${this.innerBorderWidth}px solid ${this.innerBorderColor}` : 'none';
        const dotStyle = '1.2px dotted #334155';

        const items = [];
        this.photoBatches.forEach(batch => {
            const imgSrc = batch.cutoutUrl || batch.croppedUrl;
            for (let i = 0; i < batch.copies; i++) {
                items.push(imgSrc);
            }
        });

        let html = '';
        items.forEach((imgSrc, idx) => {
            const colIdx = idx % cols;
            const rowIdx = Math.floor(idx / cols);

            const bTop = this.showDottedCut && rowIdx === 0 ? dotStyle : 'none';
            const bLeft = this.showDottedCut && colIdx === 0 ? dotStyle : 'none';
            const bRight = this.showDottedCut ? dotStyle : 'none';
            const bBottom = this.showDottedCut ? dotStyle : 'none';

            html += `
            <div class="pp-cut-cell ${cellClass}" style="padding:${this.cutMarginMm}mm; border-top:${bTop}; border-left:${bLeft}; border-right:${bRight}; border-bottom:${bBottom};">
                <div class="pp-photo-box" style="border:${solidCss}; background:${this.bgColor};">
                    <div class="pp-img-wrap">
                        <img src="${imgSrc}" class="pp-photo-img">
                    </div>
                    ${this.showNameLabel ? `
                        <div class="pp-name-strip">
                            ${this.nameLabelText || 'CANDIDATE NAME'}
                            ${this.nameDateText ? `<span>${this.nameDateText}</span>` : ''}
                        </div>` : ''}
                </div>
            </div>`;
        });

        stage.innerHTML = html;
    },

    renderAll() {
        this.autoSelectPaperByTotalCopies();
        this.renderHeroStage();
        this.renderSheetGrid();
        this.applyFilters();
    },

    applyFilters() {
        const br = document.getElementById('ppBrSlider').value;
        const ct = document.getElementById('ppCtSlider').value;
        document.getElementById('ppBrVal').textContent = br + '%';
        document.getElementById('ppCtVal').textContent = ct + '%';

        const bwCss = this.bwMode ? 'grayscale(100%)' : '';
        document.querySelectorAll('.pp-photo-img').forEach(img => {
            img.style.filter = `brightness(${br}%) contrast(${ct}%) ${bwCss}`.trim();
        });
    }
};

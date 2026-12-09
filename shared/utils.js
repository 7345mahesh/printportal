// Shared Utility Module for all Tabs (300+ DPI Print Engine + Android Touch Support)
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

export const PrintUtils = {
    cropper: null,
    currentBuffer: null,
    onPdfReadyCallback: null,
    segmenter: null,

    async loadFile(file, onImageReady) {
        if (!file) return;
        if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
            this.currentBuffer = await file.arrayBuffer();
            this.onPdfReadyCallback = onImageReady;
            const defaultPwd = file.name.replace(/\.pdf$/i, '').trim();
            await this._tryRenderPdf(this.currentBuffer, defaultPwd, true);
        } else {
            const reader = new FileReader();
            reader.onload = (ev) => onImageReady(ev.target.result);
            reader.readAsDataURL(file);
        }
    },

    async _tryRenderPdf(buffer, pwd, isDefaultTry) {
        const pwdModal = document.getElementById('globalPwdModal');
        const pwdInput = document.getElementById('globalPwdInput');
        const pwdErr = document.getElementById('globalPwdErr');

        try {
            const pdf = await pdfjsLib.getDocument({ data: buffer.slice(0), password: pwd || undefined }).promise;
            const page = await pdf.getPage(1);
            const viewport = page.getViewport({ scale: 4.2 });

            const canvas = document.createElement('canvas');
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;

            pwdModal.classList.remove('open');
            if (this.onPdfReadyCallback) this.onPdfReadyCallback(canvas.toDataURL('image/png'));
        } catch (err) {
            if (err.name === 'PasswordException') {
                pwdModal.classList.add('open');
                pwdInput.value = '';
                pwdInput.focus();
                pwdErr.style.display = isDefaultTry ? 'none' : 'block';
            } else {
                alert('PDF Error: ' + err.message);
            }
        }
    },

    submitPassword() {
        const val = document.getElementById('globalPwdInput').value.trim();
        if (val && this.currentBuffer) {
            this._tryRenderPdf(this.currentBuffer, val, false);
        }
    },

    openCropper({ imageSrc, title, aspectRatio, buttonsHtml }) {
        const modal = document.getElementById('globalCropModal');
        const img = document.getElementById('globalCropImg');
        document.getElementById('globalCropTitle').textContent = title || 'Select Crop Area';
        document.getElementById('globalCropFooter').innerHTML = buttonsHtml;

        modal.classList.add('open');
        img.src = imageSrc;

        if (this.cropper) this.cropper.destroy();
        this.cropper = new Cropper(img, {
            aspectRatio: aspectRatio || NaN,
            viewMode: 1,
            autoCropArea: 0.65,
            responsive: true,
            background: false,
            dragMode: 'move'
        });
    },

    getCroppedDataUrl(width = 1200, height = 1543) {
        if (!this.cropper) return null;
        return this.cropper.getCroppedCanvas({ width, height, imageSmoothingQuality: 'high' }).toDataURL('image/png');
    },

    closeCropper() {
        document.getElementById('globalCropModal').classList.remove('open');
        if (this.cropper) {
            this.cropper.destroy();
            this.cropper = null;
        }
    },

    async removeBackgroundAI(imageDataUrl) {
        const { ImageSegmenter, FilesetResolver } = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14');
        if (!this.segmenter) {
            const vision = await FilesetResolver.forVisionTasks(
                'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
            );
            this.segmenter = await ImageSegmenter.createFromOptions(vision, {
                baseOptions: {
                    modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite',
                    delegate: 'GPU'
                },
                runningMode: 'IMAGE',
                outputCategoryMask: false,
                outputConfidenceMasks: true
            });
        }

        const img = await new Promise((resolve) => {
            const i = new Image();
            i.crossOrigin = 'anonymous';
            i.onload = () => resolve(i);
            i.src = imageDataUrl;
        });

        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const result = this.segmenter.segment(img);
        const mask = result.confidenceMasks[0].getAsFloat32Array();
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imgData.data;

        for (let i = 0; i < mask.length; i++) {
            const conf = mask[i];
            let alpha = 0;
            if (conf > 0.65) alpha = 255;
            else if (conf > 0.25) alpha = Math.round(((conf - 0.25) / 0.40) * 255);
            pixels[i * 4 + 3] = alpha;
        }

        ctx.putImageData(imgData, 0, 0);
        return canvas.toDataURL('image/png');
    },

    async exportForPortal({ imageDataUrl, widthPx, heightPx, targetMaxKB, bgColor = '#ffffff' }) {
        const img = await new Promise((resolve) => {
            const i = new Image();
            i.onload = () => resolve(i);
            i.src = imageDataUrl;
        });

        const canvas = document.createElement('canvas');
        canvas.width = widthPx;
        canvas.height = heightPx;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, widthPx, heightPx);
        ctx.drawImage(img, 0, 0, widthPx, heightPx);

        let minQ = 0.1, maxQ = 0.98, bestDataUrl = canvas.toDataURL('image/jpeg', 0.85);
        for (let step = 0; step < 9; step++) {
            const midQ = (minQ + maxQ) / 2;
            const candidate = canvas.toDataURL('image/jpeg', midQ);
            const sizeKB = Math.round((candidate.length * 3) / 4 / 1024);
            if (sizeKB <= targetMaxKB) {
                bestDataUrl = candidate;
                minQ = midQ;
            } else {
                maxQ = midQ;
            }
        }
        const finalKB = Math.round((bestDataUrl.length * 3) / 4 / 1024);
        return { dataUrl: bestDataUrl, sizeKB: finalKB };
    }
};

window.PrintUtils = PrintUtils;

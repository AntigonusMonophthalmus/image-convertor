import init, { greet, process_image } from './pkg/image_converter.js';

async function run() {
    await init();
    const statusText = document.getElementById('status');
    statusText.innerText = greet("Developer") + " Ready to process!";
    
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const downloadBtn = document.getElementById('download-btn');
    const scaleSelect = document.getElementById('scale-select');
    const qualitySelect = document.getElementById('quality-select');
    const formatSelect = document.getElementById('format-select');
    const progressContainer = document.getElementById('progress-container');
    const progressBar = document.getElementById('progress-bar');
    
    let zipBlob = null;

    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('hover'); });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('hover'));
    
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('hover');
        if (e.dataTransfer.files.length > 0) handleFiles(e.dataTransfer.files);
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) handleFiles(e.target.files);
    });

    async function handleFiles(files) {
        downloadBtn.style.display = 'none';
        zipBlob = null;
        
        const scale = parseFloat(scaleSelect.value);
        const quality = parseInt(qualitySelect.value, 10);
        const format = formatSelect.value;
        const zip = new JSZip();
        const totalFiles = files.length;
        
        // Show progress bar
        progressContainer.style.display = 'block';
        progressBar.style.width = '0%';
        progressBar.textContent = '0%';

        statusText.innerText = `Processing 0 / ${totalFiles} images...`;

        for (let i = 0; i < totalFiles; i++) {
            const file = files[i];
            
            if (!file.type.startsWith('image/')) continue;

            const buffer = await file.arrayBuffer();
            const bytes = new Uint8Array(buffer);
            
            try {
                const processedBytes = process_image(bytes, scale, quality, format);
                
                const originalName = file.name.replace(/\.[^/.]+$/, "");
                const extension = format === 'webp' ? 'webp' : 'jpg';
                const newFileName = `${originalName}_resized.${extension}`;
                
                zip.file(newFileName, processedBytes);
                
                // Update progress bar
                const progress = Math.round(((i + 1) / totalFiles) * 100);
                progressBar.style.width = progress + '%';
                progressBar.textContent = progress + '%';
                
                statusText.innerText = `Processing ${i + 1} / ${totalFiles} images...`;
            } catch (err) {
                console.error(`Failed on ${file.name}:`, err);
            }
        }

        statusText.innerText = "Creating ZIP archive...";
        zipBlob = await zip.generateAsync({ type: "blob" });
        
        statusText.innerText = `✅ Success! ${totalFiles} images processed and zipped.`;
        downloadBtn.style.display = 'inline-block';
        
        // Hide progress bar after a moment
        setTimeout(() => {
            progressContainer.style.display = 'none';
        }, 2000);
    }

    downloadBtn.addEventListener('click', () => {
        const url = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'rust_processed_images.zip';
        a.click();
        URL.revokeObjectURL(url);
    });
}

run();
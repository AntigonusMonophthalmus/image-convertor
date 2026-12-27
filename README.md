Image Convertor

A fast, batch image compression and conversion tool built with Rust and Tauri. Compress, resize, and convert images in bulk with real-time preview and quality control. Perfect for optimizing web assets, reducing storage space, or preparing images for upload.

Features

- Batch Processing: Compress hundreds of images at once with multi-threaded performance.
- Multiple Formats: Convert between PNG, JPG, WebP, and BMP formats.
- Quality Control: Adjustable compression quality (1-100%) with live preview.
- Resize Options: Scale images by percentage or set custom dimensions while maintaining aspect ratio.
- Real-Time Preview: See before/after comparison with file size reduction percentage.
- Progress Tracking: Live progress bar shows compression status for large batches.
- Drag and Drop: Simply drag image files or folders onto the app window.
- Preserve Metadata: Option to keep or strip EXIF data and other metadata.
- Safe Processing: Original files are never modified. Compressed images are saved to a new location.

Tech Stack

- Backend: Rust, image (processing and encoding), rayon (parallel processing), walkdir (recursive directory scanning).
- Frontend: Tauri 2, Vanilla JavaScript, HTML5, CSS3.
- Build System: Cargo, npm.

Installation and Setup

Prerequisites:
- Rust (Latest stable): https://www.rust-lang.org/tools/install
- Node.js (v18+): https://nodejs.org/
- OS-specific Tauri dependencies: https://tauri.app/start/prerequisites/

Running Locally:

1. Clone the repository:
   git clone https://github.com/AntigonusMonophthalmus/image-compressor.git
   cd image-compressor

2. Install frontend dependencies:
   npm install

3. Start the development server:
   npm run tauri dev

Building for Production:

npm run tauri build

How It Works

1. File Selection: User selects individual images or entire folders to process.
2. Parameter Configuration: User sets target format, quality level, and resize dimensions.
3. Parallel Processing: Images are compressed concurrently across all CPU cores using rayon.
4. Format Conversion: The image crate handles decoding from source format and encoding to target format.
5. Safe Output: Compressed images are written to a user-specified output directory, preserving the original folder structure.

Usage

1. Drag and drop images or folders onto the app, or click "Select Files/Folders".
2. Choose output format (PNG, JPG, WebP, or BMP).
3. Adjust quality slider (lower = smaller file size, higher = better quality).
4. Optionally set resize dimensions or percentage.
5. Select output directory.
6. Click "Compress" and watch the progress bar.
7. View results showing original size, compressed size, and reduction percentage.

Performance

- Processes 100+ images per second on modern hardware.
- WebP compression typically achieves 25-35% smaller files than PNG with similar quality.
- JPG compression can reduce file sizes by 60-80% for photographs.

License

This project is licensed under the MIT License. See the LICENSE file for details.

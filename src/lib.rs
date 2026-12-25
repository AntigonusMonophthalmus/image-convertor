use wasm_bindgen::prelude::*;
use image::{io::Reader as ImageReader, ImageOutputFormat, GenericImageView};
use std::io::Cursor;

#[wasm_bindgen]
pub fn process_image(image_bytes: &[u8], scale: f32, quality: u8, format: &str) -> Result<Vec<u8>, String> {
    // 1. Decode the image
    let img = ImageReader::new(Cursor::new(image_bytes))
        .with_guessed_format()
        .map_err(|e| format!("Failed to guess format: {}", e))?
        .decode()
        .map_err(|e| format!("Failed to decode: {}", e))?;

    // 2. Resize the image
    let (width, height) = img.dimensions();
    let new_width = (width as f32 * scale) as u32;
    let new_height = (height as f32 * scale) as u32;
    
    if new_width == 0 || new_height == 0 {
        return Err("Scale is too small.".to_string());
    }

    let resized_img = img.resize(new_width, new_height, image::imageops::FilterType::Lanczos3);

    // 3. Encode based on format
    match format {
        "webp" => {
            let encoder = webp::Encoder::from_image(&resized_img)
                .map_err(|e| format!("WebP encoder failed: {}", e))?;
            let webp_bytes = encoder.encode(quality as f32);
            Ok(webp_bytes.to_vec())
        }
        _ => {
            // Default to JPEG
            let mut buffer = Cursor::new(Vec::new());
            resized_img
                .write_to(&mut buffer, ImageOutputFormat::Jpeg(quality))
                .map_err(|e| format!("JPEG encode failed: {}", e))?;
            Ok(buffer.into_inner())
        }
    }
}

#[wasm_bindgen]
pub fn greet(name: &str) -> String {
    format!("Hello, {}! Rust is ready.", name)
}
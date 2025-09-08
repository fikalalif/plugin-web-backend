// src/lib/cloudinary.ts
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});

export async function uploadToCloudinary(buffer: Buffer, filename: string) {
    // cloudinary upload from buffer (use upload_stream)
    return new Promise<{ url: string; public_id: string }>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { resource_type: 'auto', folder: 'lms/materials' },
            (error, result) => {
                if (error) return reject(error);
                resolve({ url: result!.secure_url, public_id: result!.public_id });
            }
        );
        stream.end(buffer);
    });
}

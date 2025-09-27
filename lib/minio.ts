import { Client } from 'minio';

const minioClient = new Client({
  endPoint: process.env.MINIO_ENDPOINT!,
  port: parseInt(process.env.MINIO_PORT || '9000'),
  useSSL: process.env.MINIO_USE_SSL === 'true',
  accessKey: process.env.MINIO_ACCESS_KEY!,
  secretKey: process.env.MINIO_SECRET_KEY!,
});

export async function uploadFile(bucket: string, key: string, file: Buffer, size: number) {
  try {
    await minioClient.putObject(bucket, key, file, size, {
      metadata: {
        'content-type': 'application/octet-stream',
      },
    });
  } catch (error) {
    console.error('Error uploading file to MinIO:', error);
    throw new Error('Failed to upload file');
  }
}

export async function getSignedUrl(bucket: string, key: string, expiry: number = 24 * 60 * 60 * 1000) {
  try {
    return await minioClient.presignedGetObject(bucket, key, expiry);
  } catch (error) {
    console.error('Error generating signed URL for MinIO object:', error);
    throw new Error('Failed to generate signed URL');
  }
}

export default minioClient;
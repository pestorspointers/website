import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { awsClientConfig } from '../lib/awsConfig.js';
import { signCloudFrontUrl } from './cloudfront.js';

let _s3;
function s3() {
  if (!_s3) _s3 = new S3Client(awsClientConfig());
  return _s3;
}

/**
 * A playable URL for an original upload.
 *
 * CloudFront whenever it is configured, so these bytes come from the CDN like
 * everything else and are cached near the viewer. The presigned S3 URL is a
 * development fallback for machines with no CloudFront key pair.
 *
 * This does no access check. Callers decide who may watch.
 */
export async function signSourceUrl(key, expiresIn) {
  const cloudFrontReady =
    process.env.CLOUDFRONT_DOMAIN &&
    process.env.CLOUDFRONT_KEY_PAIR_ID &&
    process.env.CLOUDFRONT_PRIVATE_KEY;

  if (cloudFrontReady) {
    try {
      return signCloudFrontUrl(key, expiresIn);
    } catch (err) {
      // A malformed key pair would otherwise take down playback entirely. S3
      // can serve the same object directly, so fall back and make the reason
      // loud rather than leaving customers with a broken player.
      console.error('CloudFront signing failed, serving from S3 instead:', err.message);
    }
  }

  const bucket = process.env.S3_BUCKET_NAME;
  if (!bucket) throw new Error('S3_BUCKET_NAME is not configured');
  return getSignedUrl(s3(), new GetObjectCommand({ Bucket: bucket, Key: key }), { expiresIn });
}

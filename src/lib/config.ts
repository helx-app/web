import "dotenv/config";

export const deployHubUri = process.env.DEPLOY_HUB_URI;
if (!deployHubUri) {
    throw new Error("DEPLOY_HUB_URI is not set");
}

export const deployHubToken = process.env.DEPLOY_HUB_TOKEN;
if (!deployHubToken) {
    throw new Error("DEPLOY_HUB_TOKEN is not set");
}

export const githubClientId = process.env.GITHUB_CLIENT_ID;
if (!githubClientId) {
    throw new Error("GITHUB_CLIENT_ID is not set");
}

export const githubClientSecret = process.env.GITHUB_CLIENT_SECRET;
if (!githubClientSecret) {
    throw new Error("GITHUB_CLIENT_SECRET is not set");
}

export const s3Bucket = process.env.S3_BUCKET;
if (!s3Bucket) {
    throw new Error("S3_BUCKET is not set");
}

export const s3Region = process.env.S3_REGION;
if (!s3Region) {
    throw new Error("S3_REGION is not set");
}

export const s3AccessKeyId = process.env.S3_ACCESS_KEY_ID;
if (!s3AccessKeyId) {
    throw new Error("S3_ACCESS_KEY_ID is not set");
}

export const s3SecretAccessKey = process.env.S3_SECRET_ACCESS_KEY;
if (!s3SecretAccessKey) {
    throw new Error("S3_SECRET_ACCESS_KEY is not set");
}

export const s3Endpoint = process.env.S3_ENDPOINT;
if (!s3Endpoint) {
    throw new Error("S3_ENDPOINT is not set");
}

export const apiUrl = process.env.API_URL;
if (!apiUrl) {
    throw new Error("API_URL is not set");
}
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
"use server"

import axios from "axios"
import { githubClientId, githubClientSecret } from "../config";

export interface RefreshTokenResponse {
    access_token: string;
    expires_in: number;
    refresh_token: string;
    refresh_token_expires_in: number;
    scope: string;
    token_type: string;
}

export async function refreshToken(token: string): Promise<RefreshTokenResponse> {
    const url = new URL("https://github.com/login/oauth/access_token")

    url.searchParams.append("client_id", githubClientId!)
    url.searchParams.append("client_secret", githubClientSecret!)
    url.searchParams.append("grant_type", "refresh_token")
    url.searchParams.append("refresh_token", token)

    const data = await axios.post(url.toString(), undefined, {
        headers: {
            "Accept": "application/json"
        }
    })

    return data.data
}

export async function getToken(code: string): Promise<RefreshTokenResponse> {
    const url = new URL('https://github.com/login/oauth/access_token')

    url.searchParams.append('client_id', githubClientId!)
    url.searchParams.append('client_secret', githubClientSecret!)
    url.searchParams.append('code', code)

    const data = await axios.post(url.toString(), undefined, {
        headers: {
            "Accept": "application/json"
        }
    })

    return data.data
}
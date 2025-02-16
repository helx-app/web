"use server";

import { deployHubToken, deployHubUri } from '@/lib/config';
import axios from 'axios';

export interface RequestBody {
    name: string;
    description: string;
}

export interface ResponseBody {
    uuid: string;
}

export async function createProject(requestBody: RequestBody): Promise<ResponseBody> {
    const response = await axios.post(`${deployHubUri}/projects`, requestBody, {
        headers: {
            'Authorization': `Bearer ${deployHubToken}`,
            'Content-Type': 'application/json'
        }
    });

    return response.data as ResponseBody;
}
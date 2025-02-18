"use server";

import { deployHubToken, deployHubUri } from '@/lib/config';
import axios from 'axios';

export interface RequestBody {
    type: string;
    name?: string;
    description?: string;
    project_uuid: string;
    environment_name: string;
    environment_uuid?: string;
    server_uuid: string;
    destination_uuid?: string;
    instant_deploy: boolean;
}

export interface ResponseBody {
    uuid: string;
    domains: string[];
}

export async function createService(requestBody: RequestBody): Promise<ResponseBody> {
    const response = await axios.post(`${deployHubUri}/services`, requestBody, {
        headers: {
            'Authorization': `Bearer ${deployHubToken}`,
            'Content-Type': 'application/json'
        }
    });

    return response.data as ResponseBody;
}
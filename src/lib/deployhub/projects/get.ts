"use server";

import { deployHubToken, deployHubUri } from '@/lib/config';
import axios from 'axios';

export interface ResponseBody {
    id: number;
    uuid: string;
    name: string;
    description: string;
    environments: Environment[];
}

export interface Environment {
    id: number;
    name: string;
    project_id: number;
    created_at: string;
    updated_at: string;
    description: string;
}

export async function getProject(uuid: string): Promise<ResponseBody> {
    const response = await axios.get(`${deployHubUri}/projects/${uuid}`, {
        headers: {
            'Authorization': `Bearer ${deployHubToken}`,
            'Content-Type': 'application/json'
        }
    });

    return response.data as ResponseBody;
}
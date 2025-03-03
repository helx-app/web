"use server"

import { deployHubToken, deployHubUri } from '@/lib/config';
import axios from 'axios';

export interface ResponseBody {
    uuid: string;
    is_build_time: boolean;
    is_literal: boolean;
    is_multiline: boolean;
    is_preview: boolean;
    is_really_required: boolean;
    is_required: boolean;
    is_shared: boolean;
    is_shown_once: boolean;
    key: string;
    order: null;
    real_value: string;
    value: string;
    version: string;
    created_at: Date;
    updated_at: Date;
}

export async function getServiceEnvs(serviceId: number): Promise<ResponseBody[]> {
    const response = await axios.get<ResponseBody[]>(`${deployHubUri}/services/${serviceId}/envs`, {
        headers: {
            Authorization: `Bearer ${deployHubToken}`
        }
    });

    return response.data;
}
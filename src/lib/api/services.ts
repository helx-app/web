"use server"

import axios from "axios";
import { apiUrl } from "../config";

export interface GetServiceResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: ServiceData;
}

export interface ServiceData {
    uuid: string;
    applications: Application[];
    databases: any[];
    server: Server;
    created_at: Date;
    updated_at: Date;
    service_type: string;
    status: string;
}

export interface Application {
    id: number;
    uuid: string;
    name: string;
    human_name: null;
    description: null;
    fqdn: string;
    ports: string;
    exposes: null;
    status: string;
    service_id: number;
    created_at: Date;
    updated_at: Date;
    exclude_from_status: boolean;
    required_fqdn: boolean;
    image: string;
    is_log_drain_enabled: boolean;
    is_include_timestamps: boolean;
    deleted_at: null;
    is_gzip_enabled: boolean;
    is_stripprefix_enabled: boolean;
    last_online_at: Date;
}

export interface Server {
    name: string;
}


export async function getService(jwt: string, serviceDeployId: string) {
    const { data } = await axios.get<GetServiceResponse>(`${apiUrl}/services/${serviceDeployId}`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data
}

export interface GetServiceEnvsResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: EnvsData[];
}

export interface EnvsData {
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

export async function getServiceEnvs(jwt: string, serviceId: string) {
    const { data } = await axios.get<GetServiceEnvsResponse>(`${apiUrl}/services/${serviceId}/envs`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    });

    return data;
}

export async function startService(jwt: string, serviceId: string) {
    const { data } = await axios.post(`${apiUrl}/services/${serviceId}/start`, {}, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    });

    return data;
}

export async function stopService(jwt: string, serviceId: string) {
    const { data } = await axios.post(`${apiUrl}/services/${serviceId}/stop`, {}, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    });

    return data;
}

export async function restartService(jwt: string, serviceId: string) {
    const { data } = await axios.post(`${apiUrl}/services/${serviceId}/restart`, {}, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    });

    return data;
}
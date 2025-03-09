"use server"

import axios from "axios"
import { apiUrl } from "../config";

export interface GetAllProjectsResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: GetAllProjectsData[];
}

export interface GetAllProjectsData {
    created_at: Date;
    user_id: string;
    project_id: string;
    name: string;
    plan_id: number;
    server_id: number;
    service_id: number;
    id: string;
    service_deploy_id: string;
    plan: Plan;
    server: Server;
}

export interface Plan {
    id: number;
    name: string;
    price: string;
    description: string;
    updated_at: Date;
    created_at: Date;
}

export interface Server {
    id: number;
    name: string;
    plan_id: number;
    location: string;
    updated_at: Date;
    created_at: Date;
    server_id: string;
    available: boolean;
}

export async function getAllProjects(jwt: string) {
    const { data } = await axios.get<GetAllProjectsResponse>(`${apiUrl}/projects`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data
}

export interface GetOneProjectsResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: GetOneProjectsData;
}

export interface GetOneProjectsData {
    created_at: Date;
    user_id: string;
    project_id: string;
    name: string;
    plan_id: number;
    server_id: number;
    service_id: number;
    id: string;
    service_deploy_id: string;
    plan: Plan;
    server: Server;
    service: Service;
}

export interface Service {
    id: number;
    available: boolean;
    name: string;
    description: string;
    docs_url: string;
    icon_id: number;
    updated_at: Date;
    created_at: Date;
    slug: string;
}

export async function getOneProjects(jwt: string, id: string) {
    const { data } = await axios.get<GetOneProjectsResponse>(`${apiUrl}/projects/${id}`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data
}

export interface UpdateProjectRequest {
    name: string;
}

export interface CommonProjectResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
}

export async function updateProject(jwt: string, id: string, data: UpdateProjectRequest): Promise<CommonProjectResponse> {
    const { data: response } = await axios.patch<CommonProjectResponse>(`${apiUrl}/projects/${id}`, data, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return response
}

export async function deleteProject(jwt: string, id: string): Promise<CommonProjectResponse> {
    const { data } = await axios.delete<CommonProjectResponse>(`${apiUrl}/projects/${id}`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data
}

export interface CreateProjectRequest {
    type: string;
    name: string;
    plan_id: number;
    server_id: number;
    service_id: number;
}

export async function createProject(jwt: string, data: CreateProjectRequest): Promise<CommonProjectResponse> {
    const { data: response } = await axios.post<CommonProjectResponse>(`${apiUrl}/projects`, data, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return response
}
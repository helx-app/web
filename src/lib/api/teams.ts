"use server"

import axios from "axios"
import { apiUrl } from "../config";

export interface GetAllTeamsResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: TeamsData[];
}

export interface TeamsData {
    plan: Plan;
    created_at: Date;
    id: string;
    plan_id: number;
    team_name: string;
    user_id: string;
}

export interface Plan {
    name: string;
    id: number;
    price: Price;
    description: string;
    updated_at: Date;
    created_at: Date;
}

export interface Price {
}


export async function getAllTeams(jwt: string) {
    const { data } = await axios.get<GetAllTeamsResponse>(`${apiUrl}/teams`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data
}

export interface PostTeamRequest {
    plan_id: number;
    team_name: string;
}

export interface PostTeamResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: PostTeamResponseData;
}

export interface PostTeamResponseData {
    customer: Customer;
    recurring_pre_tax_amount: number;
    subscription_id: string;
    client_secret: string;
    discount_id: string;
    payment_link: string;
}

export interface Customer {
    customer_id: string;
    email: string;
    name: string;
}

export async function postTeam(jwt: string, request: PostTeamRequest): Promise<PostTeamResponse> {
    const data = await axios.post<PostTeamResponse>(`${apiUrl}/teams`, request, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data.data
}

export interface GetAllTeamProjectsResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: ProjectsData[];
}

export interface ProjectsData {
    name: string;
    created_at: Date;
    user_id: string;
    project_id: string;
    server_id: number;
    service_id: number;
    id: string;
    service_deploy_id: string;
    team_id: string;
}


export async function getTeamProjects(jwt: string, teamId: string) {
    const { data } = await axios.get<GetAllTeamProjectsResponse>(`${apiUrl}/teams/${teamId}/projects`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data
}

export interface GetOneTeamResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: OneTeamData;
}

export interface OneTeamData {
    plan: Plan;
    created_at: Date;
    id: string;
    plan_id: number;
    team_name: string;
    user_id: string;
}

export interface Plan {
    name: string;
    id: number;
    price: Price;
    description: string;
    updated_at: Date;
    created_at: Date;
}

export async function getOneTeam(jwt: string, teamId: string) {
    const { data } = await axios.get<GetOneTeamResponse>(`${apiUrl}/teams/${teamId}`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data
}

export async function deleteTeam(jwt: string, teamId: string) {
    await axios.delete(`${apiUrl}/teams/${teamId}`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return true
}

export interface UpdateTeamRequest {
    team_name: string;
}

export async function updateTeam(jwt: string, teamId: string, request: UpdateTeamRequest) {
    await axios.patch(`${apiUrl}/teams/${teamId}`, request, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return true
}
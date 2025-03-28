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
    active: boolean;
    subscriptions: Subscriptions[];
}

export interface Subscriptions {
    id: string;
    created_at: Date;
    dodo_subscription_id: string;
    team_id: string;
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

export interface GetPortalResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: PortalData;
}

export interface PortalData {
    link: string;
}

export async function getPortalSession(jwt: string): Promise<GetPortalResponse> {
    const { data } = await axios.get<GetPortalResponse>(`${apiUrl}/subscriptions/portal`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data
}

export interface GetPaymentResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: PaymentsData[];
}

export interface PaymentsData {
    created_at: string;
    currency: string;
    customer: string;
    metadata: Record<string, string>;
    payment_id: string;
    total_amount: number;
    payment_method?: string | null | undefined;
    payment_method_type?: string | null | undefined;
    status?: string | null | undefined;
    subscription_id?: string | null | undefined;
}

export async function getPayments(jwt: string, subscriptionId: string): Promise<GetPaymentResponse> {
    const { data } = await axios.get<GetPaymentResponse>(`${apiUrl}/subscriptions/payments/${subscriptionId}`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data
}

export interface GetSubscriptionResponse {
    statusCode: number;
    success: boolean;
    message: string;
    error: null;
    timestamp: number;
    data: SubscriptionData;
}

export interface SubscriptionData {
    subscription_id: string;
    recurring_pre_tax_amount: number;
    tax_inclusive: boolean;
    currency: string;
    status: string;
    created_at: Date;
    product_id: string;
    quantity: number;
    trial_period_days: number;
    subscription_period_interval: string;
    payment_frequency_interval: string;
    subscription_period_count: number;
    payment_frequency_count: number;
    next_billing_date: string;
    customer: Customer;
    metadata: Metadata;
    discount_id: null;
    cancelled_at: null;
}

export interface Customer {
    customer_id: string;
    name: string;
    email: string;
}

export interface Metadata {
}


export async function getSubscription(jwt: string, subscriptionId: string): Promise<GetSubscriptionResponse> {
    const { data } = await axios.get<GetSubscriptionResponse>(`${apiUrl}/subscriptions/${subscriptionId}`, {
        headers: {
            Authorization: `Bearer ${jwt}`
        }
    })

    return data
}
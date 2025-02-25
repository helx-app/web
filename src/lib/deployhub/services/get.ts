"use server"

import { deployHubToken, deployHubUri } from '@/lib/config';
import axios from 'axios';

export interface ResponseBody {
    uuid: string;
    name: string;
    applications: Application[];
    compose_parsing_version: string;
    config_hash: string;
    connect_to_docker_network: boolean;
    databases: any[];
    deleted_at: null;
    description: null;
    destination_id: number;
    destination_type: string;
    docker_compose: string;
    docker_compose_raw: string;
    environment_id: number;
    is_container_label_escape_enabled: boolean;
    server: Server;
    server_id: number;
    server_status: boolean;
    service_type: string;
    status: string;
    created_at: Date;
    updated_at: Date;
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
    id: number;
    uuid: string;
    name: string;
    description: string;
    ip: string;
    port: number;
    user: string;
    team_id: number;
    private_key_id: number;
    proxy: Proxy;
    created_at: Date;
    updated_at: Date;
    unreachable_notification_sent: boolean;
    unreachable_count: number;
    high_disk_usage_notification_sent: boolean;
    log_drain_notification_sent: boolean;
    swarm_cluster: null;
    validation_logs: null;
    sentinel_updated_at: Date;
    deleted_at: null;
    is_coolify_host: boolean;
    settings: Settings;
}

export interface Proxy {
    type: string;
    status: string;
    redirect_enabled: boolean;
    last_saved_settings: string;
    last_applied_settings: string;
    force_stop: boolean;
}

export interface Settings {
    id: number;
    is_swarm_manager: boolean;
    is_jump_server: boolean;
    is_build_server: boolean;
    is_reachable: boolean;
    is_usable: boolean;
    server_id: number;
    created_at: Date;
    updated_at: Date;
    wildcard_domain: string;
    is_cloudflare_tunnel: boolean;
    is_logdrain_newrelic_enabled: boolean;
    logdrain_newrelic_license_key: null;
    logdrain_newrelic_base_uri: null;
    is_logdrain_highlight_enabled: boolean;
    logdrain_highlight_project_id: null;
    is_logdrain_axiom_enabled: boolean;
    logdrain_axiom_dataset_name: null;
    logdrain_axiom_api_key: null;
    is_swarm_worker: boolean;
    is_logdrain_custom_enabled: boolean;
    logdrain_custom_config: null;
    logdrain_custom_config_parser: null;
    concurrent_builds: number;
    dynamic_timeout: number;
    force_disabled: boolean;
    is_metrics_enabled: boolean;
    generate_exact_labels: boolean;
    force_docker_cleanup: boolean;
    docker_cleanup_frequency: string;
    docker_cleanup_threshold: number;
    server_timezone: string;
    delete_unused_volumes: boolean;
    delete_unused_networks: boolean;
    is_sentinel_enabled: boolean;
    sentinel_token: string;
    sentinel_metrics_refresh_rate_seconds: number;
    sentinel_metrics_history_days: number;
    sentinel_push_interval_seconds: number;
    sentinel_custom_url: string;
    server_disk_usage_notification_threshold: number;
    is_sentinel_debug_enabled: boolean;
    server_disk_usage_check_frequency: string;
}


export async function getServiceById(id: string): Promise<ResponseBody> {
    const response = await axios.get(`${deployHubUri}/services/${id}`, {
        headers: {
            'Authorization': `Bearer ${deployHubToken}`,
        }
    });

    return response.data as ResponseBody;
}
"use server"

import { deployHubToken, deployHubUri } from '@/lib/config';
import axios from 'axios';

export async function startServiceById(id: string): Promise<void> {
    await axios.get(`${deployHubUri}/services/${id}/start`, {
        headers: {
            'Authorization': `Bearer ${deployHubToken}`,
        }
    });
}
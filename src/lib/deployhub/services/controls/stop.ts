"use server"

import { deployHubToken, deployHubUri } from '@/lib/config';
import axios from 'axios';

export async function stopServiceById(id: string): Promise<void> {
    await axios.get(`${deployHubUri}/services/${id}/stop`, {
        headers: {
            'Authorization': `Bearer ${deployHubToken}`,
        }
    });
}
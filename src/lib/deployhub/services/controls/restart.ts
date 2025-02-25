"use server"

import { deployHubToken, deployHubUri } from '@/lib/config';
import axios from 'axios';

export async function restartServiceById(id: string): Promise<void> {
    await axios.get(`${deployHubUri}/services/${id}/restart`, {
        headers: {
            'Authorization': `Bearer ${deployHubToken}`,
        }
    });
}
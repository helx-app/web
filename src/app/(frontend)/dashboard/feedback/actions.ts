"use server"

import { User } from "@supabase/supabase-js";
import jwt from 'jsonwebtoken';

const PrivateKey = 'cdb3ca4d-3e9c-91df-687c-7e6e3ec45ff5';

export async function createCannyToken(user: User) {
    const userData = {
        email: user.email,
        id: user.id,
        name: `User ${user.id}`,
    }

    return jwt.sign(userData, PrivateKey, { algorithm: 'HS256' });
}
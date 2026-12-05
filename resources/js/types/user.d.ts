interface User {
    id: number;
    name: string;
    email: string;
    gravatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    banned_at: string;
    roles: [];
    [key: string]: unknown; // This allows for additional properties...
}

interface AuthUser extends Pick<
    User,
    'name' | 'email' | 'gravatar' | 'email_verified_at' | 'id'
> {
    is_admin: boolean;
}

interface Auth {
    user: AuthUser;
}

interface SessionInfo {
    id: string;
    ip_address: string | null;
    browser: string;
    device: string;
    platform: string;
    last_activity: string;
}

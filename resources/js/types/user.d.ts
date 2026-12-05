interface User {
    id: number;
    name: string;
    email: string;
    gravatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

interface AuthUser extends Pick<
    User,
    'name' | 'email' | 'gravatar' | 'email_verified_at' | 'id'
> {}

interface Auth {
    user: AuthUser;
}

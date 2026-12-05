interface FlashData {
    type: 'success' | 'error' | 'info';
    message: string;
    data?: Record<string, unknown>;
}

interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    impersonating: boolean;
    flash: FlashData;
    [key: string]: unknown;
}

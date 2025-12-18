"use client";

import { useAuth } from "../components/auth/AuthProvider";

export function useApi() {
    const { apiToken, refreshToken, setTokens, logout } = useAuth();

    const apiFetch = async (url: string, options: any = {}, retry = true) => {
        const fullUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}${url}`;

        const res = await fetch(fullUrl, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                Authorization: apiToken ? `Bearer ${apiToken}` : "",
                ...(options.headers || {}),
            },
        });

        // If unauthorized → try refresh
        if (res.status === 401 && retry && refreshToken) {
            // const refreshRes = await fetch(
            //     `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/refresh-token`,
            //     {
            //         method: "POST",
            //         headers: { "Content-Type": "application/json" },
            //         body: JSON.stringify({ refresh_token: refreshToken }),
            //     }
            // );

            // const refreshData = await refreshRes.json();

            // if (refreshData.access_token) {
            //     // Save new tokens
            //     setTokens(refreshData.access_token, refreshData.refresh_token);

            //     // Retry original request
            //     return apiFetch(url, options, false);
            // }

            // Refresh failed → logout
            logout();
            return { error: "Session expired, please login again." };
        }

        return res.json();
    };

    return { apiFetch };
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useAuth } from "./auth/AuthProvider";
import toast from "react-hot-toast";
import { oktaAuth } from "@/lib/okta";
import { useSearchParams, useRouter } from "next/navigation";
interface OktaClientProviderProps {
  children: ReactNode;
}

export default function OktaClientProvider({
  children,
}: OktaClientProviderProps) {
  const [checking, setChecking] = useState(false);
  const { setTokens, setUserInfo } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const backendCalled = useRef(false); // ✅ Only call backend once

  useEffect(() => {
    let mounted = true;

    const runAuth = async () => {
      try {
        const code = searchParams.get("code");
        const state = searchParams.get("state");
        const emailToken = searchParams.get("token");

        // 1️⃣ Handle redirect callback
        if (code && state) {
          await oktaAuth.handleRedirect();
        }

        if (!mounted) return;

        // 2️⃣ Get tokens from Okta
        const tokens = await oktaAuth.tokenManager.getTokens();

        // 3️⃣ Not logged in → redirect to Okta
        if (!tokens.accessToken || !tokens.idToken) {
          await oktaAuth.signInWithRedirect();
          return;
        }

        // 4️⃣ Get Okta user info
        const user = await oktaAuth.getUser();
        setUserInfo({
          name: user.name ?? '',
          email: user.email ?? '',
          azureId: user.sub ?? '',
        });

        // 5️⃣ Call backend only once
        if (!backendCalled.current) {
          backendCalled.current = true;

          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/register-or-login`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                azure_ad_id: user.sub,
                full_name: user.name,
                email: user.email,
              }),
            }
          );

          const data = await response.json();

          if (data?.data?.token) {
            setTokens(data.data.token, "");
            //toast.success("User authenticated successfully");

            // ✅ Optional: email verification
            if (emailToken) {
              const verifyRes = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/team/email-verification`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${data.data.token}`,
                  },
                  body: JSON.stringify({ token: emailToken }),
                }
              );

              const verifyData = await verifyRes.json().catch(() => ({}));
              if (verifyRes.ok) {
                //toast.success("Email verified successfully");
                const url = new URL(window.location.href);
                url.searchParams.delete("token");
                window.history.replaceState({}, "", url.toString());
              } else {
                //toast.error(verifyData?.message || "Verification failed");
              }
            }
          } else {
            //toast.error("Backend did not return token");
          }
        }

        // 6️⃣ Finished everything → redirect to dashboard/home
        router.replace("/");
      } catch (err) {
        console.error("Authentication error:", err);
        //toast.error("Authentication failed");
      } finally {
        if (mounted) setChecking(false);
      }
    };

    runAuth();

    return () => {
      mounted = false;
    };
    // 🔹 Only run once
  }, [router, setTokens, setUserInfo]);

  if (checking) {
    return <div>Checking authentication…</div>;
  }

  return <>{children}</>;
}

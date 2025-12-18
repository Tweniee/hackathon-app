import { OktaAuth } from "@okta/okta-auth-js";

export const oktaAuth = new OktaAuth({
  clientId: process.env.NEXT_PUBLIC_OKTA_CLIENT_ID!,
  issuer: process.env.NEXT_PUBLIC_OKTA_ISSUER!,
  redirectUri: process.env.NEXT_PUBLIC_OKTA_REDIRECT_URI!,
  scopes: ["openid", "profile", "email"],
  pkce: true,
});

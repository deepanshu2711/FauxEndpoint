// proxy.ts
import { withAuthMiddleware } from "@myauth/next";

//NOTE: need to remove this for app details docs in myauth
//import { NextResponse } from "next/server";

export default withAuthMiddleware(process.env.NEXT_PUBLIC_CLIENT_ID!);

// Protect selected routes
export const config = {
  matcher: ["/dashboard", "/projects"],
};

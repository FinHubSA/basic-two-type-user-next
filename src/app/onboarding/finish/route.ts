'use server'
// app/onboarding/finish/route.ts
import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

    try {
        const client = await clerkClient()

        // Fetch the fresh user to read their temporary choice
        const user = await client.users.getUser(userId);

        // default to "user"; allow only "business" as alternative
        const picked = (user.unsafeMetadata as any)?.role === "business" ? "business" : "user";

        // write canonical role to publicMetadata (readable by client + JWT claim)
        await client.users.updateUserMetadata(userId, {
            publicMetadata: { role: picked },
            unsafeMetadata: { role: null }
        });

        // redirect to a page that will force a token refresh (next section)
        return NextResponse.redirect(new URL("/onboarding/refresh-session/", req.url));
    } catch (err) {
        return { error: 'There was an error updating the user metadata.' }
    }
    
}

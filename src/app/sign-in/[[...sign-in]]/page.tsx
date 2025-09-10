// import { SignIn } from '@clerk/nextjs'

// export default function Page() {
//   return <SignIn />
// }

// "use client";

import { SignIn } from '@clerk/nextjs'
// import { useState } from "react";

export default function SignInPage() {

  return (
    <div className="max-w-md mx-auto p-6 rounded-4xl">
      <h1 className="text-2xl font-semibold mb-6 text-center">Sign In</h1>

      <SignIn 
        path="/sign-in"
        routing="path"
        signUpUrl="/sign-up"
        appearance={{
        // Make sure Tailwind utilities win (see Clerk docs note below)
        // cssLayerName: "clerk",
        elements: {
          // `cl-card` → key is `card` (drop the `cl-` prefix)
          rootBox: {
            border: "none",
            boxShadow: "none",
            background: "transparent",
        },
          cardBox: {
            border: "none",
            boxShadow: "none",
            background: "transparent",
        },
        card:{
            border: "none",
            boxShadow: "none",
            background: "transparent",
        },
            footer: {
                border: "none",
                boxShadow: "none",
                background: "transparent",
            }
        
        },
      }}
      />
    </div>
  );
}

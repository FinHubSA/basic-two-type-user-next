// import { SignUp } from '@clerk/nextjs'

// export default function Page() {
//   return <SignUp />
// }

"use client";

import { SignUp } from "@clerk/nextjs";
import { useState } from "react";

export default function SignUpWithRoleToggle() {
  const [role, setRole] = useState<"user" | "business">("user");

  return (
    <div className="max-w-md mx-auto p-6 rounded-4xl">
      <h1 className="text-2xl font-semibold mb-6 text-center">Sign Up</h1>
      <div className="flex mb-4 rounded-2xl">
        <button
          onClick={() => setRole("user")}
          className={`px-4 py-2 flex-grow rounded-l-2xl border-l border-t border-b ${
            role === "user" ? "bg-blue-600 text-white border-blue-600" : "bg-white border-gray-400"
          }`}
        >
          User
        </button>
        <button
          onClick={() => setRole("business")}
          className={`px-4 py-2 flex-grow rounded-r-2xl border-r border-t border-b ${
            role === "business" ? "bg-blue-600 text-white border-blue-600" : "bg-white border-gray-400 "
          }`}
        >
          Business
        </button>
      </div>

      <SignUp
        path="/sign-up"
        routing="path"
        signInUrl="/sign-in"
        unsafeMetadata={{ role }}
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

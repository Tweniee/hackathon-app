import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { Toaster } from 'react-hot-toast';
import { etihadAlits } from "./fonts";
import OktaClientProvider from "../components/OktaClientProvider";

export const metadata: Metadata = {
  title: "Hackathon 2026",
  description: "Hackathon 2026",
};

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//       >
//         {children}
//       </body>
//     </html>
    
//   );
// }
    
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={etihadAlits.variable}>
        <AuthProvider>
          <OktaClientProvider>
            {children}
             <Toaster position="top-right" />
          </OktaClientProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

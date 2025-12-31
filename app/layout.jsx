// import { Geist, Geist_Mono } from "next/font/google";
// // import { Analytics } from '@vercel/analytics/next'
// import "./globals.css";
// // <CHANGE> Added sidebar layout components
// import {
//   SidebarProvider,
//   Sidebar,
//   SidebarContent,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuItem,
//   SidebarMenuButton,
//   SidebarInset,
//   SidebarTrigger,
// } from "@/components/ui/sidebar";
// import { BarChart3, Home, Settings } from "lucide-react";

// const _geist = Geist({ subsets: ["latin"] });
// const _geistMono = Geist_Mono({ subsets: ["latin"] });

// export const metadata = {
//   // <CHANGE> Updated metadata for campaign dashboard
//   title: "Campaign Monitoring Dashboard",
//   description: "Monitor and analyze campaign performance",
//   generator: "v0.app",
//   icons: {
//     icon: [
//       {
//         url: "/icon-light-32x32.png",
//         media: "(prefers-color-scheme: light)",
//       },
//       {
//         url: "/icon-dark-32x32.png",
//         media: "(prefers-color-scheme: dark)",
//       },
//       {
//         url: "/icon.svg",
//         type: "image/svg+xml",
//       },
//     ],
//     apple: "/apple-icon.png",
//   },
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body className={`font-sans antialiased`}>
//         {/* <CHANGE> Added sidebar navigation layout */}
//         <SidebarProvider>
//           <Sidebar>
//             <SidebarHeader className="border-b">
//               <div className="flex items-center gap-2 px-2 py-1">
//                 <BarChart3 className="size-6" />
//                 <div className="flex flex-col">
//                   <span className="font-semibold text-sm">
//                     Campaign Monitor
//                   </span>
//                   <span className="text-xs text-muted-foreground">
//                     Analytics Dashboard
//                   </span>
//                 </div>
//               </div>
//             </SidebarHeader>
//             <SidebarContent>
//               <SidebarMenu>
//                 <SidebarMenuItem>
//                   <SidebarMenuButton isActive>
//                     <Home />
//                     <span>Dashboard</span>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//                 <SidebarMenuItem>
//                   <SidebarMenuButton>
//                     <BarChart3 />
//                     <span>Campaigns</span>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//                 <SidebarMenuItem>
//                   <SidebarMenuButton>
//                     <Settings />
//                     <span>Settings</span>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               </SidebarMenu>
//             </SidebarContent>
//           </Sidebar>
//           <SidebarInset>
//             <header className="flex h-14 items-center gap-4 border-b px-6">
//               <SidebarTrigger />
//               {/* <Separator orientation="vertical" className="h-6" /> */}
//               <h2 className="font-semibold">Overview</h2>
//             </header>
//             {children}
//           </SidebarInset>
//         </SidebarProvider>
//         {/* <Analytics /> */}
//       </body>
//     </html>
//   );
// }

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BarChart3, Home, Settings, Menu } from "lucide-react";
import DashboardLayout from "../components/dashboard-layout";
const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata = {
  title: "Campaign Monitoring Dashboard",
  description: "Monitor and analyze campaign performance",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <DashboardLayout>{children}</DashboardLayout>
      </body>
    </html>
  );
}

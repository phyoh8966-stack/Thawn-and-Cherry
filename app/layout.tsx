import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thawn-and-cherry.vercel.app"),
  title: "Thawn & Cherry - Wedding Invitation",
  description: "ဖိတ်ကြားလွှာ - မောင်ခုပ်လမ်းထွန်း & မချယ်ရီလွင် တို့၏ ထိမ်းမြားမင်္ဂလာအခမ်းအနား",
  openGraph: {
    title: "Thawn & Cherry - Wedding Invitation",
    description: "၂၀၂၇ ခုနှစ်၊ ဇန်နဝါရီလ ၁ ရက် (သောကြာနေ့)၊ နံနက် ၉:၀၀ - နေ့လယ် ၁၂:၀၀၊ သတ္တမနေ့အသင်းတော်၊ မန္တလေးမြို့။",
    url: "https://thawn-and-cherry.vercel.app",
    siteName: "Thawn & Cherry Wedding",
    images: [
      {
        url: "/wedding-share.jpg",
        width: 1200,
        height: 630,
        alt: "Thawn & Cherry Wedding Invitation",
      },
    ],
    locale: "my_MM",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thawn & Cherry - Wedding Invitation",
    description: "ဖိတ်ကြားလွှာ - မောင်ခုပ်လမ်းထွန်း & မချယ်ရီလွင် တို့၏ ထိမ်းမြားမင်္ဂလာအခမ်းအနား",
    images: ["/wedding-share.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-amber-100">{children}</body>
    </html>
  );
}
import "./globals.css";

export const metadata = {
  title: "ContractorPro",
  description: "Premium contractor solutions by Nitish Bhardwaj",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

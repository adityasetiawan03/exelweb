
export const metadata = {
  title: "Exel Group",
  description: "Welcome to Exel Group App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

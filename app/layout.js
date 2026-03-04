export const metadata = {
  title: "Estus Health — Digital Citizenship Rules Builder",
  description:
    "Build better communities. One rule at a time. Create neuroaffirming community rules with Estus Health.",
  openGraph: {
    title: "Estus Health — Digital Citizenship Rules Builder",
    description:
      "Build better communities. One rule at a time. Create neuroaffirming community rules.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}

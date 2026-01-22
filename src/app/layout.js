import "./globals.css"

export const metadata = {
  title: "Batik Banyuwangi",
  description: "Landing Page UMKM Batik Banyuwangi",
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}

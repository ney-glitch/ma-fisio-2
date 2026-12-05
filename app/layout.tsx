import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { site } from "@/site.config";
import { Rastreamento } from "@/components/Rastreamento";
import "./globals.css";

// Fontes servidas pelo próprio site (o container do Claude não alcança o Google Fonts).
// Troque os arquivos em app/fonts pelos da identidade do cliente (woff2 variável, via npm pack @fontsource-variable/<fonte>).
const titulo = localFont({ src: "./fonts/titulo.woff2", variable: "--fonte-titulo", display: "swap", weight: "200 700" }); // Oswald
const texto = localFont({ src: "./fonts/texto.woff2", variable: "--fonte-texto", display: "swap", weight: "200 800" }); // Manrope

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.titulo,
  description: site.seo.descricao,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.seo.titulo,
    description: site.seo.descricao,
    images: [{ url: site.seo.imagem, width: 1200, height: 630 }],
    locale: "pt_BR",
    type: "website",
    siteName: site.nomeCompleto,
  },
};

export const viewport: Viewport = { themeColor: "#0e0e0e" };

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "Physiotherapy",
  name: site.nomeCompleto,
  url: site.url,
  image: site.url + site.seo.imagem,
  telephone: "+" + site.contatos[0].whatsapp,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.endereco.linha1,
    addressLocality: site.cidade,
    addressRegion: site.uf,
    postalCode: site.endereco.cep,
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.endereco.latitude, longitude: site.endereco.longitude },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "06:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "12:00" },
  ],
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gtm = site.rastreamento.gtmId;
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body>
        {gtm && (
          <>
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
            </Script>
            <noscript>
              <iframe src={`https://www.googletagmanager.com/ns.html?id=${gtm}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
            </noscript>
          </>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
        <Rastreamento />
        {children}
      </body>
    </html>
  );
}

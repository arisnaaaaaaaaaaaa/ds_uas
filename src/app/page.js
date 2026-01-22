"use client";

import styled from "styled-components";
import { HeaderBase, Nav, ButtonOutline, CardDefault, FooterDetailed } from "ds_uts";

// ======================
// Gambar lokal
// ======================
const heroImage = "/images/batik-hero.jpeg";
const produkImages = [
  "/images/batik-gajah-oling.jpg",
  "/images/batik-kopi-pecah.jpeg",
  "/images/batik-sekar-jagad.jpeg",
];

export default function HomePage() {
  return (
    <AppWrapper>
      {/* Header */}
      <HeaderBase variant="withNav">
        <div>UMKM Batik Banyuwangi</div>
        <Nav>
          <a href="#home">Home</a>
          <a href="#tentang">Tentang</a>
          <a href="#produk">Produk</a>
          <a href="#kontak">Kontak</a>
        </Nav>
      </HeaderBase>

      {/* Hero Section */}
      <Hero id="home">
        <HeroContent>
          <h1>Batik Gajah Oling Banyuwangi</h1>
          <p>
            Batik khas Banyuwangi dengan motif tradisional yang mencerminkan nilai budaya
            dan kearifan lokal.
          </p>
          <ButtonOutline>Pesan Sekarang</ButtonOutline>
        </HeroContent>
        <HeroImage src={heroImage} alt="Batik Banyuwangi" />
      </Hero>

      {/* Tentang UMKM */}
      <Section id="tentang">
        <h2>Tentang UMKM</h2>
        <p>
          Batik Banyuwangi bukan sekadar kain, melainkan medium untuk merayakan warisan budaya, mengekspresikan kreativitas masyarakat lokal, dan menghadirkan motif-motif yang harmonis antara tradisi dan estetika modern, cocok untuk dikenakan dalam berbagai kesempatan.
        </p>
      </Section>

      {/* Produk Unggulan */}
      <Section id="produk">
        <h2>Produk Unggulan</h2>
        <CardWrapper>
          {produkImages.map((img, index) => (
            <CardDefault
              key={index}
              title={
                index === 0
                  ? "Batik Gajah Oling"
                  : index === 1
                  ? "Batik Kopi Pecah"
                  : "Batik Sekar Jagad"
              }
              text={
                index === 0
                  ? "Motif ikonik Banyuwangi yang sarat filosofi kehidupan."
                  : index === 1
                  ? "Terinspirasi dari budaya kopi masyarakat Osing."
                  : "Perpaduan motif modern dan tradisional."
              }
              image={img}
              buttonText="Pesan Sekarang"
            />
          ))}
        </CardWrapper>
      </Section>

      {/* Call to Action */}
      <CTA id="kontak">
        <h2>Dukung UMKM Lokal Banyuwangi</h2>
        <p>Pesan batik khas Banyuwangi sekarang juga dan dukung pelestarian budaya lokal.</p>
        <ButtonOutline>Hubungi Kami</ButtonOutline>
      </CTA>

      {/* Footer */}
      <FooterDetailed />
    </AppWrapper>
  );
}

// ======================
// Styled Components
// ======================

const AppWrapper = styled.div`
  font-family: 'Inter', sans-serif;
  background: #fdf6e3;
  color: #111;
`;

const Hero = styled.section`
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;
  gap: 40px;

  @media(min-width: 768px) {
    flex-direction: row;
    padding: 120px 60px;
  }
`;

const HeroContent = styled.div`
  max-width: 600px;
  text-align: center;

  h1 {
    font-size: 3rem;
    margin-bottom: 20px;
    color: #8b4513;
  }

  p {
    font-size: 1.2rem;
    margin-bottom: 24px;
    line-height: 1.5;
  }
`;

const HeroImage = styled.img`
  width: 100%;
  max-width: 500px;
  border-radius: 20px;
  object-fit: cover;
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
`;

const Section = styled.section`
  padding: 80px 20px;
  max-width: 1100px;
  margin: auto;

  h2 {
    font-size: 2.2rem;
    margin-bottom: 20px;
    text-align: center;
    color: #8b4513;
  }

  p {
    font-size: 1.1rem;
    text-align: center;
    max-width: 800px;
    margin: 0 auto;
    line-height: 1.6;
  }
`;

const CardWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 40px;
`;

const CTA = styled.section`
  padding: 80px 20px;
  background: #393E46;
  color: #fff;
  text-align: center;
  border-radius: 16px;
  margin: 60px 20px 0 20px;

  h2 {
    font-size: 2rem;
    margin-bottom: 16px;
  }

  p {
    font-size: 1.15rem;
    margin-bottom: 24px;
    line-height: 1.5;
  }
`;

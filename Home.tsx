import Hero from "../components/Hero";
import Card from "../components/Card";

export default function Home() {
  return (
    <>
      <Hero />

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        
        <Card
          title="Global Connectivity"
          description="Connects billions worldwide"
          details="The internet enables real-time communication through emails, messaging apps, and video conferencing platforms. It connects people across different countries and cultures instantly."
          extra="This connectivity supports global collaboration in business, education, healthcare, and research, making the world more interconnected than ever before."
          image="https://images.unsplash.com/photo-1526378722484-bd91ca387e72"
        />

        <Card
          title="Information Access"
          description="Unlimited knowledge access"
          details="The internet provides access to vast amounts of information including online courses, research articles, news, and tutorials from anywhere in the world."
          extra="Platforms like Google, YouTube, and educational websites have revolutionized learning by making knowledge accessible to anyone with an internet connection."
          image="https://images.unsplash.com/photo-1518770660439-4636190af475"
        />

        <Card
          title="Innovation"
          description="Drives business growth"
          details="The internet has enabled digital transformation across industries, allowing companies to create new business models such as e-commerce, online banking, and remote services."
          extra="Technologies like cloud computing, artificial intelligence, and big data are powered by the internet, driving innovation and economic growth globally."
          image="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
        />

      </div>
    </>
  );
}
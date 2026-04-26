type Props = {
  title: string;
  description: string;
  details: string;
  extra: string;
  image: string;
};

export default function Card({ title, description, details, extra, image }: Props) {
  return (
    <div
      style={{
        width: "320px",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
        background: "#fff",
      }}
    >
      <img
        src={image}
        alt={title}
        style={{ width: "100%", height: "180px", objectFit: "cover" }}
      />

      <div style={{ padding: "15px" }}>
        <h3 style={{ fontWeight: "bold" }}>{title}</h3>

        <p style={{ color: "#444", marginTop: "5px" }}>
          {description}
        </p>

        <p style={{ marginTop: "10px", fontSize: "14px", color: "#666" }}>
          {details}
        </p>

        {/* NEW EXTRA TEXT */}
        <p style={{ marginTop: "10px", fontSize: "13px", color: "#888" }}>
          {extra}
        </p>
      </div>
    </div>
  );
}
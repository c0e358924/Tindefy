import SpotifyButton from "../../components/SpotifyButton/SpotifyButton";

export default function Login() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0F172A",
      }}
    >
      <section
        style={{
          width: "420px",
          padding: "48px",
          background: "#1E293B",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          alignItems: "center",
          boxShadow: "0 20px 40px rgba(0,0,0,.35)",
        }}
      >
        <h1 style={{ fontSize: "3rem" }}>🎵 Tindefy</h1>

        <p
          style={{
            color: "#94A3B8",
            textAlign: "center",
            lineHeight: 1.6,
          }}
        >
          Descubra músicas novas deslizando como no Tinder.
        </p>

        <SpotifyButton />

        <small
          style={{
            color: "#64748B",
            textAlign: "center",
          }}
        >
          Em breve você poderá conectar sua conta do Spotify para criar playlists automaticamente.
        </small>
      </section>
    </main>
  );
}
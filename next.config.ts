import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // El admin de Tina es un SPA estático que se compila en public/admin.
  async rewrites() {
    return [
      { source: "/admin", destination: "/admin/index.html" },
      {
        source: "/videojuegos/marco-institucional",
        destination: "/assets/videojuegos,%20cultura,%20bienestar.pdf",
      },
      {
        source: "/videojuegos/guia-scratch",
        destination: "/assets/ludoteca/introducci%C3%B3n%20a%20scratch.pdf",
      },
      {
        source: "/videojuegos/tres-monitos",
        destination: "/assets/ludoteca/tres_monitos_y_compute_it.pdf",
      },
    ]
  },
}

export default nextConfig

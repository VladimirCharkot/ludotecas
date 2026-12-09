import type { Metadata } from "next"
import { Stack, Text, Title } from "@mantine/core"
import ProyectosIndex from "./proyectos-index"
import { proyectos } from "./proyectos"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Proyectos de Scratch de la capacitación",
  description:
    "Proyectos de Scratch para explorar y remixar durante la capacitación.",
}

export default function ProyectosCapacitacionPage() {
  return (
    <Stack p="xl" maw={900} mx="auto" gap="lg">
      <Title order={2}>Proyectos de Scratch para investigar</Title>
      <Text>
        Todos estos proyectos ejercitan los contenidos vistos en el primer
        módulo de la capacitación, y más. Fueron tomados de la capacitación
        sincrónica 2025 y las exposiciones que los acompañaron pueden
        encontrarse en{" "}
        <Link
          className="text-brand-azul font-bold"
          href="https://www.youtube.com/playlist?list=PLECSNW7Oj4-k"
        >
          esta lista de reproducción de youtube
        </Link>{" "}
        (podés buscar el proyecto que te interese en la descripción de los
        videos, están todos listados ahí). Esta lista de reproducción y otras se
        encuentran en{" "}
        <Link className="text-brand-azul font-bold" href="/videojuegos">
          nuestra página de videojuegos
        </Link>
        .
      </Text>
      <Text c="dimmed">
        Desplegá un proyecto para ver su miniatura, probarlo acá mismo o abrirlo
        en Scratch.
      </Text>
      <ProyectosIndex proyectos={proyectos} />
    </Stack>
  )
}

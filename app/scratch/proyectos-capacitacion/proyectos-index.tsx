"use client"

import {
  Accordion,
  Anchor,
  Group,
  Loader,
  Stack,
  Text,
  TextInput,
} from "@mantine/core"
import { remove as removeDiacritics } from "diacritics"
import { ExternalLink, Search } from "lucide-react"
import { useMemo, useState } from "react"
import type { ProyectoScratch } from "./proyectos"

const normalizar = (s: string) => removeDiacritics(s).toLowerCase()

function Miniatura({ id, titulo }: { id: string; titulo: string }) {
  // Miniatura servida por Scratch: se actualiza sola si el autor la cambia.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://uploads.scratch.mit.edu/get_image/project/${id}_480x360.png`}
      alt={`Miniatura de ${titulo}`}
      loading="lazy"
      style={{
        width: 64,
        height: 48,
        borderRadius: 6,
        objectFit: "cover",
        flexShrink: 0,
      }}
    />
  )
}

function Detalle({ proyecto }: { proyecto: ProyectoScratch }) {
  const url = `https://scratch.mit.edu/projects/${proyecto.id}/`
  const [cargado, setCargado] = useState(false)

  return (
    <Stack gap="sm" align="center">
      <div style={{ overflowX: "auto", maxWidth: "100%" }}>
        <div
          style={{
            position: "relative",
            width: 485,
            height: 402,
            margin: "0 auto",
          }}
        >
          <iframe
            src={`${url}embed`}
            title={proyecto.titulo}
            {...{ allowtransparency: "true" }}
            width={485}
            height={402}
            frameBorder={0}
            scrolling="no"
            allowFullScreen
            onLoad={() => setCargado(true)}
            style={{ display: "block" }}
          />
          {!cargado && (
            <Stack
              align="center"
              justify="center"
              gap="sm"
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                borderRadius: 4,
              }}
            >
              <Loader color="white" />
              <Text c="white" size="sm">
                Cargando Scratch…
              </Text>
            </Stack>
          )}
        </div>
      </div>
      <Anchor
        href={`${url}editor`}
        target="_blank"
        rel="noopener noreferrer"
        size="sm"
        c="white"
      >
        <Group gap={4}>
          Abrir en Scratch <ExternalLink size={14} />
        </Group>
      </Anchor>
    </Stack>
  )
}

export default function ProyectosIndex({
  proyectos,
}: {
  proyectos: ProyectoScratch[]
}) {
  const [query, setQuery] = useState("")
  const [abiertos, setAbiertos] = useState<string[]>([])

  const filtrados = useMemo(() => {
    const q = normalizar(query.trim())
    return q
      ? proyectos.filter((p) => normalizar(p.titulo).includes(q))
      : proyectos
  }, [proyectos, query])

  return (
    <Stack gap="lg">
      <TextInput
        placeholder="Buscar proyecto..."
        leftSection={<Search size={16} />}
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        size="md"
      />
      {filtrados.length === 0 ? (
        <Text c="dimmed" ta="center" py="xl">
          No se encontraron proyectos.
        </Text>
      ) : (
        <Accordion
          variant="separated"
          radius="md"
          multiple
          // Sin animación: Scratch mide el iframe al cargar y un panel a medio abrir lo achica.
          transitionDuration={0}
          styles={{
            chevron: { color: "white" },
            control: { backgroundColor: "transparent" },
          }}
          value={abiertos}
          onChange={setAbiertos}
        >
          {filtrados.map((p) => (
            <Accordion.Item
              key={p.titulo}
              value={p.titulo}
              style={{
                backgroundColor: "var(--color-brand-azul)",
                borderColor: "transparent",
                color: "white",
              }}
            >
              <Accordion.Control>
                <Group gap="md" wrap="nowrap">
                  <Miniatura id={p.id} titulo={p.titulo} />
                  <Text
                    fz="xl"
                    c="white"
                    style={{ fontFamily: "var(--font-barrio), cursive" }}
                  >
                    {p.titulo}
                  </Text>
                </Group>
              </Accordion.Control>
              <Accordion.Panel>
                <Detalle proyecto={p} />
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      )}
    </Stack>
  )
}

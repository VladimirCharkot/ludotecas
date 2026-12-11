import type { Metadata } from "next"
import { Stack, Text, Title } from "@mantine/core"
import ProyectosIndex from "./proyectos-index"
import { proyectos } from "./proyectos"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Capacitación Asincrónica Ludotecas",
  description:
    "Consignas y materiales de las actividades de la capacitación asincrónica de verano.",
}

const linkClass = "text-brand-azul font-bold"

export default function ActividadesCapacitacionPage() {
  return (
    <Stack p="xl" maw={900} mx="auto" gap="lg">
      <div className="relative w-full aspect-video rounded-xl overflow-hidden">
        <img
          src="/assets/ludoteca/scratch.webp"
          alt="Scratch"
          className="w-full h-full object-cover"
        />
      </div>

      <Title order={2}>
        Introducción a la Programación de Videojuegos con Scratch - Capacitación
        Autoasistida Ludotecas
      </Title>

      <Title order={3}>Módulo 1</Title>
      <ul className="list-disc pl-6 space-y-1">
        <li>
          Leé el{" "}
          <Link
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            href="/videojuegos/marco-institucional"
          >
            marco institucional
          </Link>
        </li>
        <li>
          Leé la{" "}
          <Link
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            href="/videojuegos/guia-scratch"
          >
            guía de Scratch
          </Link>
        </li>
        <li>
          Leé la{" "}
          <Link
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            href="/videojuegos/tres-monitos"
          >
            guía de actividad
          </Link>
        </li>
      </ul>
      <Title order={4}>Actividad módulo 1</Title>
      <Text>
        Jugá <em>tres monitos</em> (con amigos y amigas, estudiantes o quien
        quieras), terminá <em>compute-it</em> y tomate unas horas para dar tus{" "}
        <em>primeros pasos en Scratch</em>. Luego respondé, ¿qué actividades,
        partes, elementos, lógicas o accidentes <u>de la comunicación</u>{" "}
        aparecen en estos juegos y en la programación con Scratch?
      </Text>
      <Text>
        <span className="font-semibold">Escuela de verano:</span> No hace falta
        que envíes esta respuesta. En su lugar, completás los formularios
        multiple choice. Igual te invitamos a ponderar en torno a la pregunta.
      </Text>

      <Title order={3}>Módulo 2</Title>
      <Text>
        En este módulo vos desarrollás un proyecto de Scratch, y todo lo demás
        está para acompañarte. A continuación, luego de la consigna de la
        actividad, vas a encontrar la lista de proyectos de la capacitación
        virtual 2025. Podés &lsquo;Ver dentro&rsquo; para leer cómo están hechos
        y basarte en ellos para desarrollar el tuyo. Todos estos proyectos
        ilustran diversas técnicas de videojuegos.
      </Text>
      <Title order={4}>Actividad módulo 2</Title>
      <Text>
        <em>
          Desarrollá un proyecto situado de Scratch y un documento compañero.
        </em>
      </Text>
      <Text>
        Proyecto situado quiere decir decidido y proyectado intencionalmente, es
        decir: imaginar, decidir, llevar a cabo, en ese orden. Podés elegir{" "}
        <em>cualquier tema</em> que te sea relevante. Lo que se tiene que
        ejercitar es el movimiento del resultado imaginado al código fuente, por
        lo que se espera que no decidas el proyecto en función de lo que te
        resulte más fácil según lo que ya sabés hacer. La idea es empezar no
        sabiendo y abrirse paso, independientemente de que se llegue o no al
        &ldquo;final&rdquo; que se haya propuesto de entrada.
      </Text>
      <Text>
        La documentación tiene que o bien dar cuenta de este proceso, o bien
        documentar el principio de construcción del proyecto (como si se le
        explicara a alguien más cómo está elaborado). Valen narraciones del
        proceso de desarrollo (intenté tal cosa, no salió, pensé esto, intenté,
        borré, volví a empezar, capté tal cosa, intenté de nuevo, funcionó pero
        ahora no sabía cómo hacer tal cosa, etc.), historiales de versiones
        (entregar una lista de &ldquo;instantáneas&rdquo; del proyecto en
        diferentes puntos de su desarrollo) o registros del proceso, como
        grabaciones de pantalla, fotografías de croquis en papel o similares,
        grabarse explicando, etc.
      </Text>
      <Text>
        La condición de aprobación, cualquiera sea su formato, es que en el
        proyecto se vea trabajo y la documentación refleje tu entendimiento de
        lo que hiciste y tu reflexión sobre el proceso de aprendizaje.
      </Text>
      <Text>
        Para una explicación en video de esta consigna podés ver la grabación de
        la tercera clase de la instancia virtual a partir de 1:15:00:{" "}
        <Link
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
          href="https://youtu.be/ZbMKzxDadxk?list=PLJyLVWvhjRgU&t=4500"
        >
          ver en YouTube
        </Link>
        . Podés encontrar las listas de reproducción de las capacitaciones
        sincrónicas anteriores y un pequeño video mostrando los proyectos que
        los docentes entregaron en esas ocasiones en{" "}
        <Link
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
          href="/videojuegos"
        >
          nuestra página de videojuegos
        </Link>
        . También, te podés apoyar en los tutoriales y recursos de internet que
        precises. Los videos del{" "}
        <Link
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
          href="https://www.youtube.com/@ScratchTeam"
        >
          Scratch Team
        </Link>{" "}
        están muy buenos y el doblado automático de youtube les anda muy bien.
      </Text>

      <Text>
        <span className="font-semibold">Escuela de verano:</span> Entregá tu
        proyecto como link de Google Drive mediante la plataforma de la escuela
        de verano.
      </Text>

      <Title order={3}>Proyectos de Scratch para investigar</Title>
      <Text>
        Todos estos proyectos ejercitan los contenidos vistos en el primer
        módulo de la capacitación, y más. Fueron tomados de la capacitación
        sincrónica 2025 y las exposiciones que los acompañaron pueden
        encontrarse en{" "}
        <Link
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-azul font-bold"
          href="https://www.youtube.com/playlist?list=PLECSNW7Oj4-k"
        >
          esta lista de reproducción de youtube
        </Link>{" "}
        (podés buscar el proyecto que te interese en la descripción de los
        videos, están todos listados ahí). Esta lista de reproducción y otras se
        encuentran en{" "}
        <Link
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-azul font-bold"
          href="/videojuegos"
        >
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

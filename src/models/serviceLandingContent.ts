// ID de Wistia del VSL de cada servicio, por slug.
export const SERVICE_VSL_WISTIA_IDS = {
  "estrategia-comercial": "ybwv7lolai",
  "arquitectura-ti": "8qmzv1mwmv",
  "transformacion-digital": "33q4s0o0di",
  "direccion-ti": "4u7pcpzkmc",
  "optimizacion-costos-ti": "7xsikqvaqw",
  "presencia-digital": "a6yhedeeke",
  "desarrollo-software": "pi2y1i1ur9",
  "ciberseguridad": "s255spmi28",
  "vigilancia-innovacion": "lsj7rw51rm",
  "ia-corporativa": "m5kr2l22kx",
  "ecosistemas-de-trabajo": "d0fexk860j",
  "migracion-administracion-nube": "z3ihjyar8i",
  "integracion-plataformas": "wypszk2c5b",
  "automatizacion-procesos": "5dwxp3jxzb",
  "dashboards-kpi": "u1k71w3efb",
} as const;

export type VslSlug = keyof typeof SERVICE_VSL_WISTIA_IDS;

export const SERVICE_PAIN_REFRAME =
  "Si algo de esto te resulta familiar, no es porque hagas las cosas mal. Es porque falta un proceso claro para resolverlo, y postergarlo solo hace que cueste más caro después.";

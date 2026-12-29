// ID de Wistia del VSL de cada servicio, por slug.
export const SERVICE_VSL_WISTIA_IDS = {
  "estrategia-comercial": "yt1gfobkm9",
  "arquitectura-ti": "bflt30z2eo",
  "transformacion-digital": "s65vwncjt4",
  "direccion-ti": "q6am6icnou",
  "optimizacion-costos-ti": "h9km40xyt1",
  "presencia-digital": "h602f4py1v",
  "desarrollo-software": "gmc57yql6v",
  "ciberseguridad": "37d16gs8sn",
  "vigilancia-innovacion": "nke8rpblti",
  "ia-corporativa": "vb290o4duv",
  "ecosistemas-de-trabajo": "707fcfv9x6",
  "migracion-administracion-nube": "2lyq88f2tj",
  "integracion-plataformas": "yjwpuo3ob7",
  "automatizacion-procesos": "j0wc6ewkiw",
  "dashboards-kpi": "dj40nx86rp",
} as const;

export type VslSlug = keyof typeof SERVICE_VSL_WISTIA_IDS;

export const SERVICE_PAIN_REFRAME =
  "Si algo de esto te resulta familiar, no es porque hagas las cosas mal. Es porque falta un proceso claro para resolverlo, y postergarlo solo hace que cueste más caro después.";

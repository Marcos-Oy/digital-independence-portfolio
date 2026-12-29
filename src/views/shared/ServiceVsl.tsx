import WistiaEmbed from "@/views/shared/WistiaEmbed";
import { SERVICE_VSL_WISTIA_IDS, type VslSlug } from "@/models/serviceLandingContent";

/** VSL propio del servicio (Wistia). Lo usan su landing, bajo el titular, y su
 * página de servicio, junto al texto de la sección "Problema". */
const ServiceVsl = ({ slug }: { slug: VslSlug }) => <WistiaEmbed mediaId={SERVICE_VSL_WISTIA_IDS[slug]} />;

export default ServiceVsl;

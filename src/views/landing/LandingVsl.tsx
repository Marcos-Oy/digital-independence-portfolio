import WistiaEmbed from "@/views/shared/WistiaEmbed";
import { SERVICE_VSL_WISTIA_IDS, type VslSlug } from "@/models/serviceLandingContent";

/** VSL propio del servicio (Wistia), bajo el titular de su landing. */
const LandingVsl = ({ slug }: { slug: VslSlug }) => <WistiaEmbed mediaId={SERVICE_VSL_WISTIA_IDS[slug]} />;

export default LandingVsl;

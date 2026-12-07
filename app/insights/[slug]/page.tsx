import { infoRoute } from "@/lib/info-route";

const route = infoRoute("insight");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

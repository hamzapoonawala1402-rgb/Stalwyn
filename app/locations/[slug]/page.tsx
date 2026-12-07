import { infoRoute } from "@/lib/info-route";

const route = infoRoute("location");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

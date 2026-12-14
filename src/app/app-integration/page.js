import { permanentRedirect } from "next/navigation";

export default function AppIntegrationRedirect() {
  permanentRedirect("/mobile-app");
}

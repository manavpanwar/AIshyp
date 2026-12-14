import { permanentRedirect } from "next/navigation";

export default function RefundRedirect() {
  permanentRedirect("/terms-and-conditions");
}

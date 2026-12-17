export const GOOGLE_ADS_ID = "AW-18419601911";
export const GOOGLE_ADS_LEAD_CONVERSION = "AW-18419601911/kfmYCLPdoc4dEPejk89E";

export function trackGoogleAdsLeadConversion() {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: GOOGLE_ADS_LEAD_CONVERSION,
    });
  }
}


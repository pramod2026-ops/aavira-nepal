// Create one shared Supabase client when public project settings are available.
// A missing configuration leaves the existing storefront preview usable.
(() => {
  const config = window.AAVIRA_SUPABASE_CONFIG;
  const supabaseSdk = window.supabase;
  const publishableKeyPrefix = "sb_publishable_";

  const hasUsableConfig =
    config &&
    typeof config.url === "string" &&
    config.url.startsWith("https://") &&
    typeof config.publishableKey === "string" &&
    config.publishableKey.startsWith(publishableKeyPrefix) &&
    !config.publishableKey.includes("REPLACE_WITH");

  if (!hasUsableConfig || typeof supabaseSdk?.createClient !== "function") {
    window.aaviraSupabase = null;
    return;
  }

  window.aaviraSupabase = supabaseSdk.createClient(
    config.url,
    config.publishableKey,
  );
})();

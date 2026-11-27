// phatgopher worker - assetlinks serves Sealed + Nilrac Player (2026-11-02)
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // MUST come first: Android / Digital Asset Links
    if (url.pathname === "/.well-known/assetlinks.json") {
      return new Response(
        JSON.stringify(
          [
            {
              relation: ["delegate_permission/common.handle_all_urls"],
              target: {
                namespace: "android_app",
                package_name: "com.steve.sealed",
                sha256_cert_fingerprints: [
                  "0F:C6:EC:99:41:84:B3:32:AD:13:67:9D:84:18:06:28:44:C3:38:3F:D9:82:7C:10:19:B1:21:9D:F7:62:01:D5",
                ],
              },
            },
            {
              relation: ["delegate_permission/common.handle_all_urls"],
              target: {
                namespace: "android_app",
                package_name: "com.steve.nilracplayer",
                sha256_cert_fingerprints: [
                  "C8:B7:7D:9F:53:8C:D9:46:F3:5E:8E:27:6F:E7:A0:A3:9F:06:5D:6B:DA:7F:DA:CA:FE:77:7E:1A:1B:5F:F5:97",
                ],
              },
            },
          ],
          null,
          2
        ),
        {
          status: 200,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "no-store",
          },
        }
      );
    }
// Exception for /s route
    if (url.pathname === "/s") {
      // Drop your specific logic for the /s endpoint here.
      // Returning a basic 200 OK for now so it bypasses the 404.
      return new Response("Endpoint /s reached.", { 
        status: 200,
        headers: { "content-type": "text/plain" }
      });
    }
    // GetSongBPM backlink page (SplitEar Mashup API key verification, 2026-11-26)
    if (url.pathname === "/backlink") {
      return new Response(
        '<!doctype html><html><head><title>phatgopher</title></head><body><p>BPM data by <a href="https://getsongbpm.com">GetSongBPM</a></p></body></html>',
        {
          status: 200,
          headers: { "content-type": "text/html; charset=utf-8" },
        }
      );
    }
    // Root is the default AI image endpoint
    if (url.pathname === "/") {
      try {
        const inputs = {
          prompt:
            "Photorealistic landscape image of an adorable, always clothed, anthropomorphic pocket gopher holding a Canon camera while standing upright like a wildlife photographer, shot at 85mm, cinematic lighting, ultra detailed",
        };

        const response = await env.AI.run(
          "@cf/stabilityai/stable-diffusion-xl-base-1.0",
          inputs
        );

        return new Response(response, {
          headers: {
            "content-type": "image/png",
          },
        });
      } catch (err) {
        console.error("AI generation failed:", err);
        return new Response("AI generation failed", {
          status: 500,
          headers: {
            "content-type": "text/plain; charset=utf-8",
          },
        });
      }
    }
  },
} satisfies ExportedHandler<Env>;

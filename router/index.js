// Router jcvprinting.com: apex sirve Cloudflare Pages (jcv-printing), www → 301 apex.
const PAGES = "https://jcv-printing.pages.dev";
const PRIMARY = "jcvprinting.com";
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname !== PRIMARY) {
      url.hostname = PRIMARY;
      return Response.redirect(url.toString(), 301);
    }
    const upstream = new Request(PAGES + url.pathname + url.search, request);
    const res = await fetch(upstream, { redirect: "manual" });
    const loc = res.headers.get("location");
    if (loc && loc.startsWith(PAGES)) {
      const h = new Headers(res.headers); h.set("location", loc.replace(PAGES, "https://" + PRIMARY));
      return new Response(res.body, { status: res.status, headers: h });
    }
    return new Response(res.body, res);
  },
};

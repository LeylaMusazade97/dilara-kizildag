import assert from "node:assert/strict";
import test from "node:test";
const target = process.env.SEO_TEST_ORIGIN ?? "http://127.0.0.1:4178";
const canonical = "https://www.dilarakizildag.com";
const routes = ["/", "/?lang=en", "/about", "/about?lang=en", "/gallery", "/gallery?lang=en",
  ...["defter","cam-alti","meyhane"].flatMap(series => [`/gallery?series=${series}`, `/gallery?series=${series}&lang=en`])];
const decode = s => s.replaceAll("&amp;", "&");
const attrs = s => Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map(([,key,value])=>[key.toLowerCase(),decode(value)]));
const fetchPage = async path => {
  const res=await fetch(target+path, {redirect:"manual"});
  assert.equal(res.status, 200, path);
  return res;
};
for (const path of routes) test("public canonical and metadata: "+path, async()=>{
  const html=await (await fetchPage(path)).text();
  const head=html.match(/<head[^>]*>([\s\S]*?)<\/head>/)?.[1];
  assert.ok(head);
  const links=[...head.matchAll(/<link\b[^>]*>/g)].map(([s])=>attrs(s));
  const metas=[...head.matchAll(/<meta\b[^>]*>/g)].map(([s])=>attrs(s));
  assert.equal(links.filter(x=>x.rel==="canonical").length,1);
  const canon=links.find(x=>x.rel==="canonical").href;
  assert.equal(new URL(canon).href,canonical+path);
  const langs=links.filter(x=>x.hreflang);
  assert.equal(langs.length,3);
  assert.ok(langs.every(x=>new URL(x.href).origin===canonical));
  assert.equal(metas.find(m=>m.property==="og:site_name")?.content,"Dilara Kızıldağ");
  assert.equal(new URL(metas.find(m=>m.property==="og:url").content).href,canonical+path);
  assert.ok(links.some(x=>x.rel==="icon" && x.href==="/favicon.png" && x.sizes==="120x120"));
  assert.match(html, /<html[^>]*lang="(?:en|tr)"/);
  const website=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"].find(x=>x["@type"]==="WebSite");
  assert.equal(website.name,"Dilara Kızıldağ");
  assert.equal(website.url,canonical+"/");
});
test("sitemap and robots point to the canonical domain", async()=>{
  const xml=await (await fetchPage("/sitemap.xml")).text();
  const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([,v])=>decode(v)).sort();
  assert.deepEqual(urls,routes.map(x=>canonical+x).sort());
  const robots=await (await fetchPage("/robots.txt")).text();
  assert.ok(robots.includes("Sitemap: "+canonical+"/sitemap.xml"));
});
test("favicon formats are crawlable", async()=>{
  for(const path of ["/favicon.png","/favicon.ico","/apple-touch-icon.png","/favicon.svg?v=portrait-1"]){
    const r=await fetchPage(path);
    assert.match(r.headers.get("content-type"),/^image\//);
    assert.ok((await r.arrayBuffer()).byteLength>0);
  }
});

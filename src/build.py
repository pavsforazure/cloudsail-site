import json, html, os, shutil, re
posts=json.load(open('posts.json'))
SITE='https://pawantripathi.com'
OUT='dist'; shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT)
e=html.escape
src=open('index.html').read()

# ---------- home page ----------
home=src.replace('href="#${p.id}"','href="/blog/${p.id}/"')
home=home.replace('<a href="#ai-pilots-stall">Read the full post</a>','<a href="/blog/ai-pilots-stall/">Read the full post</a>')
home=home.replace(" if(p){\n  const body=", " if(p){location.replace('/blog/'+p.id+'/');return;}\n if(false){\n  const body=")
person={"@context":"https://schema.org","@type":"Person","name":"Pawan Tripathi","url":SITE,"image":SITE+"/pawan.jpg","jobTitle":"Presales Solution Architect","knowsAbout":["Microsoft Azure","Generative AI","Retrieval augmented generation","Cloud architecture","Presales","Bid management"],"sameAs":["https://www.linkedin.com/in/pawanthegodfather"]}
home=home.replace('<link rel="canonical"','<script type="application/ld+json">'+json.dumps(person)+'</script>\n<link rel="canonical"',1)
assert "location.replace('/blog/'" in home and '/blog/${p.id}/' in home
open(f'{OUT}/index.html','w').write(home)

# ---------- post pages ----------
fav=re.search(r'<link rel="icon"[^>]*>',src).group(0)
analytics=re.search(r'<!-- Cloudflare Web Analytics -->.*?<!-- End Cloudflare Web Analytics -->',src,re.S).group(0)
crest='<svg class="crest" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="#c9a24a" stroke-width="1.5"/><circle cx="32" cy="32" r="26" fill="none" stroke="#c9a24a" stroke-width=".8"/><text x="32" y="40" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="24" font-weight="600" fill="#c9a24a">PT</text></svg>'
css='''
:root{color-scheme:dark;--bg:#0b1430;--bg2:#111d42;--card:#0f1a3c;--ink:#f3ead8;--mute:#bdb5a2;--gold:#c9a24a;--gold2:#e9d7a0;--line:rgba(201,162,74,.38)}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 Jost,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;line-height:1.08;margin:0 0 .35em}
a{color:var(--gold)}a:focus-visible,button:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.wrap{max-width:1180px;margin:0 auto;padding:0 20px}
header{position:sticky;top:0;z-index:10;background:color-mix(in srgb,var(--bg) 94%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
header .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:80px;flex-wrap:wrap;padding-block:8px}
.mast{display:flex;align-items:center;gap:14px;text-decoration:none}.crest{width:50px;height:50px;flex:none}
.name{font:600 clamp(26px,3.4vw,34px)/1 "Cormorant Garamond",Georgia,serif;color:var(--ink)}
nav{display:flex;gap:2px;flex-wrap:wrap}nav a{color:var(--ink);text-decoration:none;padding:10px 12px;opacity:.82;border-bottom:1px solid transparent}@media(max-width:420px){nav a{padding:10px clamp(6px,2.2vw,10px);font-size:15px}}
nav a:hover,nav a.on{opacity:1;border-color:var(--gold);color:var(--gold)}
#bar{position:fixed;top:0;left:0;height:3px;width:0;background:var(--gold);z-index:20}
.post{padding:48px 0 40px}.art{max-width:720px;margin:0 auto}
.back{display:inline-block;margin-bottom:24px}
.tag{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:20px;color:var(--gold)}
.post h1{font-size:clamp(38px,5.4vw,58px)}
.meta{font-size:15px;color:var(--mute);margin:10px 0 30px}
.art p{font-size:18.5px;margin:0 0 1.15em}.art h2{font-size:32px;margin:1.5em 0 .4em;color:var(--gold2)}
.first::first-letter{float:left;font:600 82px/.8 "Cormorant Garamond",serif;color:var(--gold);padding:8px 10px 0 0}
.sig{display:flex;align-items:center;gap:12px;margin:30px 0 10px;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:24px;color:var(--gold)}.sig svg{width:40px;height:40px}
.share{display:flex;gap:12px;flex-wrap:wrap;margin:24px 0;padding:20px 0;border-block:1px solid var(--line)}
.btn{display:inline-flex;align-items:center;min-height:46px;padding:0 20px;font:500 15px Jost,sans-serif;text-decoration:none;background:var(--gold);color:var(--bg);border:1px solid var(--gold);cursor:pointer}
.btn.alt{background:transparent;color:var(--ink);border-color:var(--line)}
.next{padding:40px 0 56px;background:var(--bg2);border-top:1px solid var(--line)}
.next h2{text-align:center;font-size:36px}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:24px;margin-top:20px}
.card{position:relative;display:flex;flex-direction:column;gap:10px;padding:28px;background:var(--card);border:1px solid var(--line);text-decoration:none;color:inherit}
.card::after{content:"";position:absolute;inset:6px;border:1px solid var(--line);opacity:.6;pointer-events:none}.card:hover{border-color:var(--gold)}
.card h3{font-size:26px;margin:0}.card p{margin:0;color:var(--mute);font-size:16px}
footer{padding:44px 0;border-top:1px solid var(--line);text-align:center}footer .crest{width:56px;height:56px;margin:0 auto 10px;display:block}
footer p{color:var(--mute);font-size:14px;margin:8px 0 0}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
'''
iso={'December 2026':'2026-12-23','November 2026':'2026-11-30'}
def card(p): return f'<a class="card" href="/blog/{p["id"]}/"><span class="tag">{e(p["k"])}</span><h3>{e(p["t"])}</h3><p>{e(p["x"])}</p></a>'
for i,p in enumerate(posts):
    url=f'{SITE}/blog/{p["id"]}/'
    body=''.join(f'<h2>{e(x[3:])}</h2>' if x.startswith('## ') else f'<p{"" if j else " class=\"first\""}>{e(x)}</p>' for j,x in enumerate(p['b']))
    others=[q for q in posts if q['id']!=p['id']][:2]
    ld={"@context":"https://schema.org","@type":"BlogPosting","headline":p['t'],"description":p['x'],"datePublished":iso.get(p['d'],'2026-12-23'),"author":{"@type":"Person","name":"Pawan Tripathi","url":SITE},"image":SITE+"/og.jpg","mainEntityOfPage":url}
    share='https://www.linkedin.com/sharing/share-offsite/?url='+url
    page=f'''<!DOCTYPE html>
<html lang="en">
<head><script src="/theme.js"></script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(p["t"])} | Pawan Tripathi</title>
<meta name="description" content="{e(p["x"])}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(p["t"])}">
<meta property="og:description" content="{e(p["x"])}">
<meta property="og:image" content="{SITE}/og.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{SITE}/og.jpg">
<script type="application/ld+json">{json.dumps(ld)}</script>
{fav}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@400;500&display=swap" rel="stylesheet">
<style>{css}</style>
</head>
<body>
<div id="bar"></div>
<header><div class="wrap"><a class="mast" href="/">{crest}<span class="name">Pawan Tripathi</span></a>
<nav><a href="/">Home</a><a class="on" href="/#blog">Insights</a><a href="/#lab">Lab</a><a href="/#about">About</a><a href="/#contact">Contact</a></nav></div></header>
<main class="post"><div class="wrap"><article class="art">
<a class="back" href="/#blog">Back to Insights</a>
<p class="tag">{e(p["k"])}</p>
<h1>{e(p["t"])}</h1>
<div class="meta">By Pawan Tripathi · {e(p["d"])} · {p["r"]} min read</div>
{body}
<div class="sig">{crest.replace('class="crest"','')}Pawan</div>
<div class="share"><a class="btn" href="{share}" target="_blank" rel="noopener">Share on LinkedIn</a><button class="btn alt" type="button" id="copy">Copy link</button></div>
</article></div></main>
<section class="next"><div class="wrap"><h2>Read next</h2><div class="cards">{''.join(card(q) for q in others)}</div></div></section>
<footer><div class="wrap">{crest}<div class="name" style="font-size:26px">Pawan Tripathi</div>
<p>Clear thinking on cloud and AI · <a href="https://www.linkedin.com/in/pawanthegodfather" target="_blank" rel="noopener">LinkedIn</a> · pavsforazure@gmail.com</p></div></footer>
<script>
{{
const bar=document.getElementById('bar');
addEventListener('scroll',()=>{{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';}},{{passive:true}});
const c=document.getElementById('copy');
c.addEventListener('click',async()=>{{try{{await navigator.clipboard.writeText('{url}');c.textContent='Link copied';}}catch(err){{c.textContent='{url}';}}}});
}}
</script>
{analytics}
<script src="/season.js" defer></script>
</body>
</html>'''
    os.makedirs(f'{OUT}/blog/{p["id"]}',exist_ok=True)
    open(f'{OUT}/blog/{p["id"]}/index.html','w').write(page)

# ---------- sitemap, robots ----------
urls=[SITE+'/',SITE+'/honours/',SITE+'/garage/ai-token-cost-simulator/',SITE+'/garage/inside-an-ai-answer/']+[f'{SITE}/blog/{p["id"]}/' for p in posts]
open(f'{OUT}/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{u}</loc><lastmod>2026-12-29</lastmod></url>\n' for u in urls)+'</urlset>\n')
open(f'{OUT}/robots.txt','w').write(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
for f in ['pawan.jpg','og.jpg','signals.json','season.js','theme.js']: shutil.copy(f,OUT)
shutil.copy('cv/Pawan_Tripathi_CV.pdf',OUT)
shutil.copytree('honours',f'{OUT}/honours')
shutil.copytree('certs',f'{OUT}/certs')
shutil.copytree('garage',f'{OUT}/garage')
print('built')

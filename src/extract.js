const fs=require('fs');const s=fs.readFileSync('index.html','utf8');
const m=s.match(/const posts=(\[[\s\S]*?\n\]);/);const posts=eval(m[1]);
fs.writeFileSync('posts.json',JSON.stringify(posts,null,1));console.log(posts.map(p=>p.id).join(', '));

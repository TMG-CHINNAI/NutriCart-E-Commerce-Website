import fs from 'node:fs';
import path from 'node:path';
const html = fs.readFileSync('dist/index.html','utf8');
const jsPath = html.match(/<script[^>]+src="([^"]+)"[^>]*><\/script>/)[1];
const cssPath = html.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/)[1];
let js = fs.readFileSync('dist'+jsPath,'utf8');
for (const folder of ['images','images/products']) {
  for (const name of fs.readdirSync(path.join('dist',folder))) {
    const file = path.join('dist',folder,name);
    if (!fs.statSync(file).isFile()) continue;
    const type = name.endsWith('.svg')?'image/svg+xml':'image/jpeg';
    js=js.replaceAll('/'+folder+'/'+name,'data:'+type+';base64,'+fs.readFileSync(file).toString('base64'));
  }
}
const css=fs.readFileSync('dist'+cssPath,'utf8');
const result=html.replace(/<script[^>]+src="[^"]+"[^>]*><\/script>/,'').replace(/<link[^>]+href="[^"]+\.css"[^>]*>/,()=>'<style>'+css+'</style>').replace('</body>',()=>'<script type="module">'+js.replaceAll('</script','<\\/script')+'</script>\n</body>');
fs.writeFileSync('NutriCart-Demo.html',result);

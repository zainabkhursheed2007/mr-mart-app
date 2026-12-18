import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { scanPhotos } from './scripts/photo-index.js';
const virtualId='virtual:product-photos';
export default defineConfig({ plugins: [react(), {
 name:'product-photo-index',
 resolveId(id){if(id===virtualId)return '\0'+virtualId;},
 load(id){if(id==='\0'+virtualId)return `export default ${JSON.stringify(scanPhotos().photos)};`;},
 configureServer(server){
  const refresh=path=>{if(path.replace(/\\/g,'/').includes('/public/images/products/')){const mod=server.moduleGraph.getModuleById('\0'+virtualId);if(mod)server.moduleGraph.invalidateModule(mod);server.ws.send({type:'full-reload'});}};
  server.watcher.on('add',refresh).on('unlink',refresh);
 }
}] });

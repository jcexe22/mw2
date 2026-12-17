import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
export default defineConfig(({mode})=>({
  base:'./',
  plugins:mode==='portable'?[viteSingleFile()]:[],
  build:{ target:'es2022',chunkSizeWarningLimit:900, outDir:mode==='portable'?'../portable':'dist',emptyOutDir:true },
  publicDir:false
}))

// Reuse the same frame ring. Only sort when the diagnostics are requested.
export class Telemetry {
  private history=new Float32Array(480)
  private cursor=0
  private count=0
  private start=0
  private cpu=0
  private gpu:number|null=null
  private active:WebGLQuery|null=null
  private pending:WebGLQuery[]=[]
  private ext:{TIME_ELAPSED_EXT:number,GPU_DISJOINT_EXT:number}|null
  constructor(private gl:WebGL2RenderingContext){
    this.ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
  }
  reset(){
    this.cursor=this.count=this.cpu=0;this.gpu=null
    for(const q of this.pending)this.gl.deleteQuery(q)
    this.pending.length=0
  }
  begin(delta:number,timing:boolean){
    this.start=performance.now()
    if(delta>0&&Number.isFinite(delta)){
      this.history[this.cursor++]=delta*1000
      this.cursor%=this.history.length
      this.count=Math.min(this.count+1,this.history.length)
    }
    if(!timing||!this.ext)return
    const gl=this.gl,ext=this.ext
    if(gl.getParameter(ext.GPU_DISJOINT_EXT)){
      for(const q of this.pending)gl.deleteQuery(q)
      this.pending.length=0;this.gpu=null
    }
    while(this.pending.length && gl.getQueryParameter(this.pending[0],gl.QUERY_RESULT_AVAILABLE)){
      const q=this.pending.shift()!
      this.gpu=gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6;gl.deleteQuery(q)
    }
    if(this.pending.length<4&&this.cursor%6===0){
      this.active=gl.createQuery()
      if(this.active)gl.beginQuery(ext.TIME_ELAPSED_EXT,this.active)
    }
  }
  end(){
    if(this.active&&this.ext){
      this.gl.endQuery(this.ext.TIME_ELAPSED_EXT)
      this.pending.push(this.active);this.active=null
    }
    const dt=performance.now()-this.start
    this.cpu=this.cpu===0?dt:this.cpu*.92+dt*.08
  }
  summary(){
    const a=this.history.slice(0,this.count).sort(),n=a.length
    const sum=a.reduce((s,x)=>s+x,0)
    const tail=Math.max(1,Math.ceil(n*.01))
    const heap=(performance as Performance & {memory?:{usedJSHeapSize:number}}).memory?.usedJSHeapSize
    return {
      frames:n,avgFPS:sum?1000*n/sum:0,
      lowFPS:n<100?null:1000*tail/a.slice(-tail).reduce((s,x)=>s+x,0),
      meanMs:n?sum/n:0,p95Ms:a[Math.ceil(.95*n)-1]??0,
      cpuMs:this.cpu,gpuMs:this.gpu,jsHeapBytes:heap??null,
    }
  }
}

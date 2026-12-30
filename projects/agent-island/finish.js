import * as T from 'three'

// In an orthographic view depth is linear. Compare opposite samples in world
// units so slopes stay bright while contacts and creases receive soft shade.
export function finish(renderer,scene,camera){
 const rt=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),samples:0})
 rt.texture.colorSpace=T.SRGBColorSpace
 const quad=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const uniforms={frame:{value:rt.texture},z:{value:rt.depthTexture},units:{value:new T.Vector2()},range:{value:camera.far-camera.near}}
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms,depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 v;
 uniform sampler2D frame,z;
 uniform vec2 units;
 uniform float range;
 float side(float h,vec2 d,float r){
 float diff=h-texture2D(z,v+d).r*range;
 return clamp(diff/r,-1.,1.)*(1.-smoothstep(.32,1.5,abs(diff)));
 }
 void main(){
 float h=texture2D(z,v).r*range;
 float a=0.;
 vec2 dir=vec2(.707,.707);
 for(int i=0;i<8;i++){
 float r=.032+.58*pow(float(i)/7.,1.65);
 vec2 d=units*dir*r;
 if(all(greaterThan(min(v,1.-v),abs(d))))a+=max(0.,side(h,d,r)+side(h,-d,r)-.06);
 dir=mat2(.362,.932,-.932,.362)*dir;
 }
 vec3 c=texture2D(frame,v).rgb;
 vec2 px=.54/vec2(textureSize(frame,0));
 vec3 around=.25*(texture2D(frame,v+px).rgb+texture2D(frame,v-px).rgb+
 texture2D(frame,v+vec2(px.x,-px.y)).rgb+texture2D(frame,v+vec2(-px.x,px.y)).rgb);
 c=mix(c,around,.38);
 c*=exp(-a*vec3(.122,.144,.16));
 c=mix(vec3(dot(c,vec3(.21,.72,.07))),c,1.075);
 gl_FragColor=vec4(max(c,0.),1.);
 #include <colorspace_fragment>
 }`
 })))
 const size=new T.Vector2()
 return ()=>{
 renderer.getDrawingBufferSize(size)
 rt.setSize(size.x,size.y)
 uniforms.units.value.set(1/(camera.right-camera.left),1/(camera.top-camera.bottom))
 renderer.setRenderTarget(rt);renderer.render(scene,camera)
 renderer.setRenderTarget(null);renderer.render(quad,lens)
 }
}

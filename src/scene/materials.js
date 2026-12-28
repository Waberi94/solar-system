import * as T from 'three'

const vertexShader = `
varying vec2 vUv;
varying vec3 n,p;
void main(){
  vUv=uv;
  n=normalMatrix*normal;
  p=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const common = `
varying vec2 vUv;
varying vec3 n,p;
uniform sampler2D surface,night,ringMap;
uniform vec3 lightDir,localSun,tint;
uniform float time,ambient;
float hash(vec2 p){return fract(sin(dot(mod(p,256.),vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
void main(){
 vec3 N=normalize(n);
 float d=dot(N,lightDir);
 float rim=1.-max(N.z,0.);
`
const end = `
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`
export function material(uniforms, code, transparent = false) {
  return new T.ShaderMaterial({
    vertexShader,
    uniforms,
    fragmentShader: common + code + end,
    transparent,
    depthWrite: !transparent,
  })
}
export function surface(b, u) {
  if (b.id === 'sun')
    return material(
      u,
      `
    vec2 q=vUv*vec2(256.,128.);
    vec2 warp=vec2(noise(q+time*.14),noise(q*2.-time*.16));
    float w=noise(q+warp*2.);
    vec3 base=texture2D(surface,vUv+(warp-.5)*.004).rgb;
    float heat=(base.r*.8+base.g*.55)*(.76+w*.44);
    // A low-pass sample of bright regions adds bloom on the Sun alone.
    float bloom=max(0.,textureLod(surface,vUv,4.).r-.52);
    gl_FragColor=vec4(vec3(1.65,.47,.052)*heat*heat*(1.3-.6*rim)+vec3(.21,.085,.014)*bloom,1.);
  `,
    )
  return material(
    u,
    `
    vec3 c=texture2D(surface,vUv).rgb;

    c*=tint;
    #ifdef TITAN
      c=mix(c,vec3(.78,.33,.052),.72+.23*rim);
    #endif
    float shadow=1.;
    #ifdef SATURN
      float t=-p.y/localSun.y;
      float r=length(p+t*localSun);
      if(t>0. && r>1.15 && r<2.32)shadow=1.-.79*texture2D(ringMap,vec2((r-1.15)/1.17,.5)).a;
    #endif
    float lit=max(0.,d);
    #ifndef EARTH
      lit=mix(0.,max(0.,.5*(d+.12)),smoothstep(-.12,.12,d))+max(0.,d-.12)*.5;
    #endif
    vec3 col=c*(ambient+1.42*pow(lit,.68)*shadow);
    #ifdef EARTH
      col+=texture2D(night,vUv).rgb*1.45*(1.-smoothstep(-.22,.08,d));
    #endif
    gl_FragColor=vec4(col,1.);
  `.replace(
      'vec3 c=',
      '\n' +
        (b.id === 'titan'
          ? '#define TITAN\n'
          : b.id === 'earth'
            ? '#define EARTH\n'
            : b.id === 'saturn'
              ? '#define SATURN\n'
              : '') +
        'vec3 c=',
    ),
  )
}
export const clouds = `
 float cloud=texture2D(surface,vUv).r;
 gl_FragColor=vec4(vec3(.025+1.32*max(d,0.)),pow(cloud,.66)*.96);`
export const air = `
 float edge=pow(rim,2.4)*(.14+.86*smoothstep(-.35,.55,d));
 gl_FragColor=vec4(tint,edge*.96);`
export const rings = `
 float radial=(length(p)-1.15)/1.17;
 float width=max(.004,fwidth(radial)*1.4);
 vec4 band=textureLod(ringMap,vec2(radial,.5),max(0.,log2(width*1300.)));
 band.a*=smoothstep(0.,width,min(radial,1.-radial));
 float eclipse=dot(p,localSun)<0.?smoothstep(.975,1.02,length(cross(p,localSun))):1.;
 gl_FragColor=vec4(band.rgb*vec3(2.5,2.34,2.15)*(.075+.925*eclipse),band.a);`

// Analytic, Sun-only additive halo. The disc occludes the inner glow.
export function corona() {
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `varying vec2 v; void main(){v=uv;vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
 center.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*center;}`,
    fragmentShader: `varying vec2 v;void main(){
 float r=length(v-.5)*5.;
 float a=exp(-max(r-1.,0.)*5.)*.52+exp(-max(r-1.,0.)*15.)*.36;
 gl_FragColor=vec4(1.,.44,.11,a*smoothstep(.97,1.,r)*(1.-smoothstep(2.,2.5,r)));}`,
  })
  return new T.Mesh(new T.PlaneGeometry(5, 5), mat)
}

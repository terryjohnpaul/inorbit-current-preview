var S=Object.defineProperty;var y=(a,o,i)=>o in a?S(a,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):a[o]=i;var r=(a,o,i)=>y(a,typeof o!="symbol"?o+"":o,i);import{g as d}from"./index-5B9hMlRm.js";import{i as $}from"./component-manager.modern-D6dkbpDa.js";import{$ as x}from"./scroll-B-NtrwPX.js";import{$ as M}from"./screen-DnVIF3Jm.js";import"./dom-D-2hUXOQ.js";import"./index-B_r9C59b.js";function f(a,o,i){return(1-i)*a+i*o}const c={speed:.15,ease:.1,scaleEase:.25,scrollMultiplier:.05,scaleMin:.5,scaleMax:1.4};
const H = [
  { x: 8, y: 43, speed: 0.8, z: 0, opacity: 0.8 },
  { x: 26, y: 29, speed: 0.9, z: -50, opacity: 0.75 },
  { x: 53, y: 32, speed: 1, z: -100, opacity: 0.65 },
  { x: 72, y: 62, speed: 1.1, z: 50, opacity: 0.9 },
  { x: 87, y: 48, speed: 1.2, z: 100, opacity: 1 },
];class z extends HTMLElement{constructor(){super();r(this,"$container");r(this,"$particles");r(this,"$overlays");r(this,"particlesScroll",{current:0,target:0});r(this,"directionSign",1);r(this,"containerHeight",0);r(this,"unbindScroll");r(this,"unbindResize");r(this,"onResize",()=>{const i=this.$container.getBoundingClientRect(),s=window.innerWidth<700;this.$particles.forEach((t,n)=>{const e=H[n];if(!e){t.style.display="none";return}const l=this.$overlays[n];l&&(l.style.opacity=`${1-e.opacity}`);const p=s?n%4*25+e.x%20:e.x;t.style.left=`${p}%`,t.style.top=`${e.y}%`,t.speed=e.speed,t.z=e.z,t.style.transform="translate3d(0, 0px, 0)";const h=t.getBoundingClientRect();t.height=h.height,t.top=h.top-i.top,t.position=0,t.currentScale=1}),this.containerHeight=this.$container.clientHeight,this.particlesScroll={current:0,target:0}});r(this,"onUpdate",(i,s)=>{this.particlesScroll.target+=c.speed*s*this.directionSign,this.particlesScroll.current=f(this.particlesScroll.current,this.particlesScroll.target,c.ease),this.$particles.forEach(t=>{
  const height = this.containerHeight;
  if (!height) return;
  // Keep each tile drifting within the visible part of the hero.
  const center = height * 0.46;
  const travel = height * 0.18;
  const initialCenter = t.top + t.height / 2;
  const startPhase = Math.asin(Math.max(-1, Math.min(1, (initialCenter - center) / travel)));
  const phase = startPhase - (this.particlesScroll.current * t.speed) / travel;
  const e = center + Math.sin(phase) * travel - t.height / 2;
  t.position = e - t.top;
  const l = Math.max(0, Math.min(1, e / height)),
p=c.scaleMin+l*(c.scaleMax-c.scaleMin);t.currentScale=f(t.currentScale,p,c.scaleEase);const h=t.currentScale;t.style.transform=`translate3d(0, ${t.position}px, ${t.z}px) scale(${h})`})});this.$container=this.querySelector('[data-particles="container"]'),this.$particles=Array.from(this.querySelectorAll('[data-particles="image"]')),this.$overlays=Array.from(this.querySelectorAll('[data-particles="overlay"]'))}connectedCallback(){this.bindEvents()}disconnectedCallback(){this.unbindEvents()}bindEvents(){this.unbindScroll=x.listen(({velocity:i,direction:s})=>{this.particlesScroll.target+=i*c.scrollMultiplier,s!==0&&(this.directionSign=Math.sign(s))}),this.unbindResize=M.listen(this.onResize),d.ticker.add(this.onUpdate),this.onResize()}unbindEvents(){var i,s;(i=this.unbindScroll)==null||i.call(this),(s=this.unbindResize)==null||s.call(this),d.ticker.remove(this.onUpdate)}}customElements.define("c-particles",$(z,"Particles"));

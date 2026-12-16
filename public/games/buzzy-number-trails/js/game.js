/* Buzzy Number Trails, Little Kidz Academy. Original game. Third-party licenses: THIRD-PARTY-LICENSES.txt */
(()=>{var Ar=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51],Hu=["Samantha","Karen","Moira","Tessa","Ava","Allison","Susan","Zira","Aria","Jenny","Serena"],Ca=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null,Se=null,Mn=null,tn=!0;function gs(){if(!Ca)return null;if(!Se){try{Se=new Ca}catch{return Ca=null,null}let i=Se.createDynamicsCompressor();i.threshold.value=-20,i.ratio.value=8,Mn=Se.createGain(),Mn.gain.value=tn?.5:0,Mn.connect(i),i.connect(Se.destination)}return Se.state==="suspended"&&Se.resume().catch(()=>{}),Se}function De(i,t=0,e=.2,n="sine",s=.2,r=0){let o=gs();if(!o||!tn)return;let a=o.currentTime+t,l=o.createOscillator(),c=o.createGain();l.type=n,l.frequency.setValueAtTime(i,a),r&&l.frequency.exponentialRampToValueAtTime(r,a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(s,a+.015),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(Mn),l.start(a),l.stop(a+e+.05)}function xr(i=.2,t=.12,e=1400,n=.8,s=0,r="bandpass"){let o=gs();if(!o||!tn)return;let a=Math.max(1,Math.floor(o.sampleRate*t)),l=o.createBuffer(1,a,o.sampleRate),c=l.getChannelData(0);for(let p=0;p<a;p++)c[p]=(Math.random()*2-1)*Math.pow(1-p/a,3);let u=o.createBufferSource(),h=o.createBiquadFilter(),d=o.createGain();u.buffer=l,h.type=r,h.frequency.value=e,h.Q.value=n,d.gain.value=i,u.connect(h),h.connect(d),d.connect(Mn),u.start(o.currentTime+s)}var Pe=typeof window<"u"&&window.speechSynthesis||null,fs=null;function vr(){if(!Pe)return;let i=Pe.getVoices().filter(t=>t.localService&&/^en([-_]|$)/i.test(t.lang));fs=i.find(t=>Hu.some(e=>t.name.includes(e)))||i.find(t=>/en[-_]US/i.test(t.lang))||i[0]||null}Pe&&(vr(),typeof Pe.addEventListener=="function"?Pe.addEventListener("voiceschanged",vr):Pe.onvoiceschanged=vr);var ps=new Map,Ra=new Map,ms=[],Ia=0;function Wu(i){let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer}function hc(i){if(Ra.has(i))return Ra.get(i);let t=gs(),e=ps.get(i);if(!t||!e)return Promise.resolve(null);let n=new Promise(s=>{try{let r=t.decodeAudioData(Wu(e),s,()=>s(null));r&&typeof r.catch=="function"&&r.catch(()=>s(null))}catch{s(null)}});return Ra.set(i,n),n}function yr(){Ia++,ms.forEach(i=>{try{i.stop()}catch{}}),ms=[]}var Xt={unlock(){gs(),fs||vr(),ps.forEach((i,t)=>hc(t))},addClips(i){Object.entries(i).forEach(([t,e])=>ps.set(t,e))},hasClip:i=>ps.has(i),voice(i,{gap:t=.12,interrupt:e=!0,volume:n=1.3}={}){let s=(Array.isArray(i)?i:[i]).filter(a=>ps.has(a));if(!tn||!s.length)return;let r=gs();if(!r)return;e&&yr(),Pe&&Pe.cancel();let o=Ia;Promise.all(s.map(hc)).then(a=>{if(o!==Ia||!tn||!Mn)return;let l=r.currentTime+.02;a.forEach(c=>{if(!c)return;let u=r.createBufferSource(),h=r.createGain();h.gain.value=n,u.buffer=c,u.connect(h),h.connect(Mn),u.start(l),u.onended=()=>ms=ms.filter(d=>d!==u),ms.push(u),l+=c.duration+t})})},stopVoice:yr,isEnabled:()=>tn,setEnabled(i){tn=!!i,Mn&&Se&&Mn.gain.setTargetAtTime(tn?.5:0,Se.currentTime,.03),!tn&&Pe&&Pe.cancel(),tn||yr()},suspend(){Pe&&Pe.cancel(),yr(),Se&&Se.state==="running"&&Se.suspend().catch(()=>{})},resume(){Se&&Se.state==="suspended"&&Se.resume().catch(()=>{})},say(i){if(!(!tn||!Pe||!fs))try{Pe.cancel();let t=new SpeechSynthesisUtterance(i);t.voice=fs,t.lang=fs.lang,t.rate=.9,t.pitch=1.15,t.volume=.9,Pe.speak(t)}catch{}},tone:De,noise:xr,note:i=>Ar[Math.max(0,Math.min(i,Ar.length-1))],tap(){De(880,0,.07,"sine",.07,990)},pop(i=660){xr(.22),De(i,0,.16,"sine",.16,i*.55)},crack(i=1){xr(.12+.08*i,.07,2600,1.4),De(1500+300*i,0,.05,"square",.035,900)},boing(){De(220,0,.32,"sine",.13,520),De(330,.05,.26,"triangle",.05,660)},whoosh(){xr(.1,.35,700,.6,0,"lowpass")},sparkle(){[1318.51,1567.98,2093].forEach((i,t)=>De(i,t*.06,.22,"sine",.05))},correct(i=0){let t=Ar[Math.min(i,Ar.length-1)];De(t,.05,.28,"triangle",.14),De(t*1.5,.13,.32,"sine",.09)},gentleNo(){De(392,0,.18,"triangle",.1),De(330,.16,.26,"triangle",.09)},celebrate(){[523.25,659.25,783.99,1046.5].forEach((i,t)=>De(i,t*.12,.4,"triangle",.12))},finale(){[523.25,587.33,659.25,783.99,880,1046.5].forEach((i,t)=>{De(i,t*.14,.5,"triangle",.11),De(i*2,t*.14+.04,.35,"sine",.04)})}};var _r=typeof window<"u"?window.location.search:"",Pa=!0;try{Pa=window.self!==window.top}catch{Pa=!0}var Dt={embedded:Pa,reduceMotion:!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),debug:/[?&]debug(&|$)/.test(_r),thumbnail:window.LKA_MODE==="thumbnail",force2d:/[?&]renderer=2d(&|$)/.test(_r),speed:/[?&]debug(&|$)/.test(_r)?Math.max(1,Math.min(4,parseInt((_r.match(/[?&]speed=(\d)/)||[])[1]||"1",10))):1},As=i=>document.getElementById(i);function Mr(i){let t=As("status");t&&(t.textContent=i)}function dc({start3D:i,start2D:t}){let e=document.documentElement;Dt.embedded&&e.classList.add("embedded"),Dt.reduceMotion&&e.classList.add("reduce-motion");let n=!1;if(!Dt.force2d&&i)try{n=i()!==!1}catch(s){Dt.debug&&console.error(s),document.querySelectorAll("canvas#scene").forEach(r=>r.remove()),n=!1}return n?(window.LKA_RENDERER="3d","3d"):(window.LKA_RENDERER="2d",t(),"2d")}function uc(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function fc({onRestart:i,onSoundChange:t}={}){let e=As("controls"),n=As("btn-sound"),s=As("btn-restart"),r=As("btn-fullscreen");function o(){if(!n)return;let l=Xt.isEnabled();n.setAttribute("aria-pressed",String(l)),n.setAttribute("aria-label",l?"Sound on":"Sound off"),n.title=l?"Sound on":"Sound off"}function a(l){Xt.setEnabled(l),o(),t&&t(l)}if(window.addEventListener("message",l=>{if(l.source!==window.parent||l.source===window)return;let c=l.data;c&&c.source==="lka-player"&&c.type==="sound"&&typeof c.soundOn=="boolean"&&a(c.soundOn)}),e&&!Dt.embedded&&!Dt.thumbnail){e.hidden=!1,n?.addEventListener("click",()=>{Xt.unlock(),a(!Xt.isEnabled())}),s?.addEventListener("click",()=>{Xt.unlock(),i&&i()});let l=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);if(r){r.hidden=!l;let c=()=>{let u=uc();r.setAttribute("aria-label",u?"Exit full screen":"Full screen"),r.title=u?"Exit full screen":"Full screen",r.classList.toggle("on",u)};r.addEventListener("click",()=>{let u=document.documentElement;if(uc())(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{let h=u.requestFullscreen||u.webkitRequestFullscreen,d=h&&h.call(u);d&&d.catch&&d.catch(()=>{})}}),document.addEventListener("fullscreenchange",c),document.addEventListener("webkitfullscreenchange",c),c()}}return o(),{syncSound:o,setSound:a}}function pc(i,t){document.addEventListener("visibilitychange",()=>{document.hidden?(Xt.suspend(),i()):(Xt.resume(),t())})}function mc(i){Dt.debug&&(window.LKA_TEST=()=>{let t=i();return Object.assign({renderer:window.LKA_RENDERER,embedded:Dt.embedded,reduceMotion:Dt.reduceMotion,soundOn:Xt.isEnabled()},t)})}var Sn=(i,t,e)=>Math.max(t,Math.min(e,i));var gc=i=>i[Math.floor(Math.random()*i.length)];var Ac=i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2);var en=[{name:"red",fill:"#EF4444",dark:"#B91C1C",light:"#FECACA",text:"#C81E1E",emblem:"heart",mark:"#FFFFFF",note:523.25},{name:"orange",fill:"#F97316",dark:"#C2410C",light:"#FED7AA",text:"#C2410C",emblem:"triangle",mark:"#FFFFFF",note:587.33},{name:"yellow",fill:"#FACC15",dark:"#CA8A04",light:"#FEF9C3",text:"#A16207",emblem:"star",mark:"#92400E",note:659.25},{name:"green",fill:"#22C55E",dark:"#15803D",light:"#BBF7D0",text:"#15803D",emblem:"square",mark:"#FFFFFF",note:783.99},{name:"blue",fill:"#3B82F6",dark:"#1D4ED8",light:"#BFDBFE",text:"#1D4ED8",emblem:"circle",mark:"#FFFFFF",note:880},{name:"purple",fill:"#A855F7",dark:"#7E22CE",light:"#E9D5FF",text:"#7E22CE",emblem:"diamond",mark:"#FFFFFF",note:1046.5}];var xc=["Great job!","Hooray!","Wonderful!","Super!","Amazing!","Yay!","You did it!","Fantastic!"];var Ua=i=>i*Math.PI/180;function En(i,t,e){for(let n=0;n<=24;n++)i.push([t[0]+(e[0]-t[0])*n/24,t[1]+(e[1]-t[1])*n/24])}function xs(i,t,e,n,s,r){let o=Math.max(12,Math.ceil(Math.abs(r-s)/4));for(let a=0;a<=o;a++){let l=Ua(s+(r-s)*a/o);i.push([t+Math.cos(l)*n,e+Math.sin(l)*n])}}function Yu(i,t,e,n){for(let s=0;s<=30;s++){let r=s/30,o=1-r;i.push([o*o*t[0]+2*o*r*e[0]+r*r*n[0],o*o*t[1]+2*o*r*e[1]+r*r*n[1]])}}var Bn=(...i)=>{let t=[];return i.forEach(e=>e(t)),t},Xu={1:()=>[Bn(i=>En(i,[.12,.2],[.36,0]),i=>En(i,[.36,0],[.36,1]))],2:()=>[Bn(i=>xs(i,.35,.29,.27,-165,28),i=>En(i,[.35+Math.cos(Ua(28))*.27,.29+Math.sin(Ua(28))*.27],[.04,1]),i=>En(i,[.04,1],[.7,1]))],3:()=>[Bn(i=>xs(i,.33,.245,.235,-160,90),i=>xs(i,.33,.74,.26,-90,158))],4:()=>[Bn(i=>En(i,[.5,0],[.02,.66]),i=>En(i,[.02,.66],[.72,.66])),Bn(i=>En(i,[.5,0],[.5,1]))],5:()=>[Bn(i=>En(i,[.1,0],[.1,.46]),i=>xs(i,.35,.69,.3,-140,152)),Bn(i=>En(i,[.1,0],[.64,0]))],6:()=>[Bn(i=>Yu(i,[.6,.02],[.1,.22],[.06,.7]),i=>xs(i,.35,.71,.29,180,-175))]};function Ku(i){let t=[i[0]],e=0;for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[l,c]=i[r],u=Math.hypot(l-o,c-a);for(;e+u>=.012;){let h=(.012-e)/u;o+=(l-o)*h,a+=(c-a)*h,t.push([o,a]),u=Math.hypot(l-o,c-a),e=0}e+=u}let n=i[i.length-1],s=t[t.length-1];return Math.hypot(n[0]-s[0],n[1]-s[1])>.012*.3&&t.push(n),t}function Sr(i){let t=Xu[i]().map(Ku),e=1/0,n=-1/0;t.flat().forEach(([a])=>{e=Math.min(e,a),n=Math.max(n,a)});let s=(e+n)/2,r=[],o=[];return t.forEach((a,l)=>{a.forEach(([c,u])=>r.push({u:c-s,v:u-.5,stroke:l})),o.push(r.length-1)}),{samples:r,strokeEnds:o,width:n-e}}var qn=["zero","one","two","three","four","five","six"];var yc={one:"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",two:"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",three:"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",four:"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f///++oYKCF+Vu3yyX1Up4c4fE7qUbZKvnZGfyoHhUsbKEnXOJCMi0LlYEH4IYq1F14GYg/9SpD8HUtqggOH2IZuuuxg85hXIl4u1p//+1LEXoARoVEsbQk7CaIrJx2EFpP0dwmMm1WLujsHRiFbOq00azshzkmMrG3/1FHQPCahRP////+lTMUxBYqJQaqiAdAJBZFmWO02lVVABkC3ZIiJS4xJK8ShSXK0mygoBgXE0GxVYfLJ1jRyPCcSB/AwBMD46P0IVHLECyGZnCCXEmt51RiHKgZTvTenmoxhKCKvv/dXUxGAwETZP///9k+nVKXaqEYEcOEE9KDV4JS2RISmkM3EHmJNPglrMAMNazVgyRZwh/a9mdjsf3f1Hf/7UsRBgAvlRz1MsEeRf6inqYMKm52ZeS/kNNU7ZnZvd8JWhuznx9VCoRKZ5QfRWaZ2DsizOURel12XsdDGdnb////1b/o5WZnMrmUMPu5rHADZZUADtqwRTtGPHwW4edOyG2WqcRKO0S8JFGX0fKm3VlPKKQPw+w4K/jLmaSl5rXa5yIyCgdBHe7w34HLBUXOS26v9Wr3hvGC1hF3///pCsGoTyPEoK0gAWNhgS5ZJgEODolrS2bFahs0MjjUigKH3ewz1M8iTooyMiBrjCBto//tSxEAACrStMayYVMFaj6UpvCUoZa8DaKVulWdqyxYlFaqFr7GG/w1yrpgQ1+tUqRclVVv//2fUtSyqy76rzuMVCgHSIe/ZnLoKWvJBc7cdKM1s5TUqwzYq/lKo/DkP0SGJoWpgYzLslTlblud7Q1CdAUixAa53/20vbEh54+sj/WLV6uS///q+eFy4amVHj5IEmiza0IFsFhN+9qZp7nzMO01rO9a12U2byplSBCYUFFkSVpA2UJpTSJyX2KXPQmKj/TVAZ33/cjdlvX9nlVL/+1LER4AKAHkezWDHwSGPIomEioi/18JlgkJSVMNKAAZiLqplWLamo6q5o0UAgo0jM+TQV6boaklAAUbhrj0qmuN1tCjbgvXr2KQ9R4Rft/2fkeo9/6nkf/yVblARAADaEKFnHoLGeCXaA6RsOcbBIJh1+nFZcCgTJKMqEA4EiZAeMFCMUv4W/REVjZY1t95RXAR2AhYWFm/FfgsLCoZMhIXFf////+sUTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7UsRZAge0WQJnmeVBMYnT4PNk2Kqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",five:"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Gj0nCeOe0Q7/SmbVu//7UsSQgAwlSUPnmE8Jg6/oPPCauGzkkcSIAhLkdNCFXLewJBNFDZ0G+TUck6trarES5yNK6uiEInPcyOlmR/22lSh9r19XRd4R+5BiSWp//+tbddFbkVealZu9nRovsXqblv1Vm223skkjJAL03hD15jpFgZk3Bg0yqO3KocK0OBu2EfIuKM45ORQ7SlRGsz32/Xkv//11m65JDoq3W6f/1+uqaeyH/Tu+yw5kmDEBtcQEPxdp7bf+uyStkAZwI1eD6xeg1BQhE5o4hcmRN5W2//tSxI2AC51pTeYMsslFLCo08wi7ohc67JYzhu0tYqQlIggdhBS2Emfv86mcWgYuKIA4iAa1MUKAo8GEnP/XtRFCIjTdWjWtoUUDKEJoqom9qH33rIAQ9lFlQV7TgrPCgmJGlhRRxnGXt5BCQ0g0yJHNRCdhsyl79aIVxL0r9atvZ8+1UYzMif//33TalE7IlDGevy62VHWYKyVEiXSSs7xMS8e7RhAk4AG3K33ErytOsWi6SysYrcnHJMOVHo97laFIZhSOxuej/8spWlov+jP/+1LElAAKGWNVp4xPWUuUqrT0iLos1ky6sZFr/6erWlKUrXpX5asaY3pNeVqid0DGK7RtAACAbh3AATn+iBjGMBAxihkRW6lvDCjOUuVuVlLUtWVy/9HKygJJqGf0lKhlEhQESxjGNKyo8z///9S/QzlblVFKWjrM5WytoYzhVfiokrEAAIFEsZZQ8+kea0mvSZahr8RovD5QxfoR//8QVlX8JM0wYGgoKhqGgoKhl3/Pua2OR2f/8Nf/pMs+WWGuTXyO0mpGTBQaJSsvzExBTf/7UsSgAAolaU3kBFTBRi0ofBMJMEUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tSxKyCCf1lJ4CASkkoLZ8gMI6pqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",six:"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",letscount:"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qY0SRRIsFBv/0kd36IbDTXyS//666QACbyJFhkDU+DUnGuzeWAkMmSqepQbUMm5YfXPNW/C33pvxLgLCWPzxLAKqNtsxHjQGiWSa23z/+1LEaoAJmVVh54xPAT8aK/zzCajF7xR7GCISmf+5s3cGptTiQweVc5BZ4UDIGQIEAM+QUxILIVa7LyTtNGpyWMJXbFbEGQIB7FhFOi8g2S66w6wIl7el3XS2leu9fI///94haJKaFBBMnC5P+zLw/tW+tZdpz4Pn/+yCqAACELP0O1fnn+qX8C9rV2MaPTgMUHoc60bl1qsrDQGIUNvV37/y2mZk7sLCORZA3Kfp5nf8jz36IMiiU9OYhZ6h498s0K7sIhnMyF568yksY4Isr//7UsR6AAo4d1ensGXhMRhpIYMNgBkSSMAAC1AsEFzlV6uWYiM/129ulemn/dlt/btRb36PxD2MnBIqhLvPPn7fDL779P1iFUHEQKOg4WVT9QoIE2xfr6mgHmSy3Oeuid6DBJ3jCBqMv8q5iH82hQDr47IXYTJAG5f2TkgXGdPP44sQm4qvn5huJ+q/FR789SOhQVPTyp15R7KIUkXHQaMNdvrq/Qs8Sh1p0jOoRNtcjESF1nSYswANCoTb3UwrtX60QH9FBsJl2qQ5CEWcYwlO//tSxIkACsldUSeEb8lHKGrsUZvRFVu24tel2+F/2lYQ9JWdpvhBcn85TCvxYjoIdCOS//////uIQnmR5SCFKTZi39t/c1WDHZIGgoc/VQ3AJZY5I0yRxOIXylJYAwBhScJpoWVia7QsrGpVTUo1ARLQ142oCfVVf4cb1Vf1WNV//1kOl/RJqq/syrnr7L/9///Kftr5x1VV8Mqkwpht/BQCkQIAjL//kf5/mRmR2v//LZf7LZkf2SysoYKCBB0cjL5SP///7LZ/8thkayyWfyz/+1LEkwAKZHdd57BowUEuanyAi2n/MmWRyNWChgYMIHRyP/zJlDAwYQclCaIiykxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7UsSfAAo5P0OgpGsZJq2aWBAPAaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",yay:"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"};Xt.addClips(yc);var vc=6,Qu=8,ii={enter:.6,bloomGap:.75,settle:1.5,leave:.45},Ju=1.6,Zu=.7,ju=1.15,$u=6,td=["Beautiful tracing!","What a great trail!","Buzzing good!","You did it!"],qr=[en[0],en[1],en[4],en[5],en[3],en[2]];function _c(i){let t={W:800,H:600,top:90,landscape:!0,state:"title",round:0,number:1,glyph:Sr(1),pts:[],dotEvery:$u,h:300,cx:400,cy:300,tol:44,p:0,drawing:null,strayMoved:!1,auto:!1,autoAcc:0,trailAlpha:0,lastNote:0,flowers:[],flowerR:40,garden:{x:600,y:300,w:300,h:300},bee:{x:0,y:0,dir:1,visit:-1},done:[],clock:0,stateTime:0,sinceProgress:0,wrongTaps:0,focus:-1,usingKeyboard:!1,started:!1,spoken:0},e={burst(){},rain(){},clear(){}},n=()=>`number ${t.number} trail`;function s(U,k,D){t.W=U,t.H=k,t.top=D,t.landscape=U>=k*1.05;let j=Math.max(16,k*.04),Z=k-D-j;if(t.landscape){let et=Math.min(Z*.8,U*.5/.75),dt=Sn(et*.09,34,58);et=Math.min(et,Z-dt*3.2),t.h=et,t.tol=dt,t.cx=U*.32,t.cy=D+dt*1.9+(Z-dt*1.9)/2,t.garden={x:U*.6,y:D+10,w:U*.36,h:Z-10}}else{let et=Math.min(Z*.56,U*.78/.75),dt=Sn(et*.09,34,58);et=Math.min(et,Z*.62-dt*2),t.h=et,t.tol=dt,t.cx=U/2,t.cy=D+dt*2+et/2;let zt=t.cy+et/2+dt*.9;t.garden={x:U*.06,y:zt,w:U*.88,h:Math.max(80,k-j-zt)}}r(),o()}function r(){t.pts=t.glyph.samples.map(U=>({x:t.cx+U.u*t.h,y:t.cy+U.v*t.h,stroke:U.stroke})),t.dotEvery=Math.max(4,Math.round(t.h*.075/(.012*t.h)))}function o(){let U=t.flowers.length;if(!U)return;if(t.state==="finale")return a();let k=t.garden,D=t.landscape?U<=2?1:2:Math.min(U,3),j=Math.ceil(U/D),Z=k.w/D,et=k.h/j;t.flowerR=Sn(Math.min(Z,et)*.3,18,70),t.flowers.forEach((dt,zt)=>{let Zt=Math.floor(zt/D),Yt=Math.min(D,U-Zt*D),X=zt%D;dt.x=k.x+k.w/2+(X-(Yt-1)/2)*Z,dt.y=k.y+(Zt+.5)*et+t.flowerR*.4})}function a(){let U=t.flowers.length;t.flowerR=Sn(Math.min(t.W/(U*2.6),t.H*.07),20,56),t.flowers.forEach((k,D)=>{k.x=t.W/2+(D-(U-1)/2)*Math.min(t.flowerR*2.6,(t.W-t.flowerR*2)/U),k.y=t.H-t.flowerR*2.1})}function l(){t.round=0,t.done=[],e.clear(),c()}function c(){t.number=t.round+1,t.glyph=Sr(t.number),t.p=0,t.drawing=null,t.auto=!1,t.autoAcc=0,t.trailAlpha=0,t.lastNote=0,t.flowers=[],s(t.W,t.H,t.top),t.bee.x=t.pts[0].x,t.bee.y=t.pts[0].y,t.bee.visit=-1,t.state="playing",t.stateTime=0,t.sinceProgress=0,t.wrongTaps=0,t.focus=t.usingKeyboard?0:-1,i.prompt(t.number,t.round);let U=u();i.announce(`${U} Drag your finger along the dots, or press Enter to watch the bee.`),Xt.voice(qn[t.number])}let u=()=>t.round===0?`Trace the number ${qn[t.number]}! Start at the bee and follow the dots.`:`Trace the number ${qn[t.number]}!`;function h(){t.state==="title"&&(t.started=!0,Xt.unlock(),Xt.tap(),i.hideTitle(),l())}function d(){if(i.hideFinale(),i.hideCheer(),!t.started)return h();l()}let p=U=>t.glyph.strokeEnds[t.pts[U].stroke],g=()=>Math.ceil(t.tol*2.2/(.012*t.h)),x=()=>t.state==="playing"&&t.stateTime>ii.enter*.5&&!t.auto;function m(U,k,D=1){let j=Math.min(p(t.p),t.p+g()),Z=-1,et=t.tol*D;for(let dt=t.p;dt<=j;dt++)Math.hypot(t.pts[dt].x-U,t.pts[dt].y-k)<et&&(Z=dt);return Z}function f(U){if(U<=t.p)return;t.p=U,t.sinceProgress=0;let k=t.pts.length-1,D=Math.floor(t.p/k*8);if(D>t.lastNote&&(t.lastNote=D,Xt.tone(Xt.note(Math.min(D,9)),0,.16,"sine",.07)),t.p===p(t.p)){let j=t.pts[t.p].stroke;if(j===t.glyph.strokeEnds.length-1)return E();t.p=t.glyph.strokeEnds[j]+1,Xt.sparkle(),e.burst(t.pts[t.p-1].x,t.pts[t.p-1].y,["#FDE68A","#FFFFFF","#F59E0B"],!1),i.announce("Now trace the next line, starting at the bee.")}}function E(){t.drawing=null,t.auto=!1,t.state="between",t.stateTime=0,t.done.push(t.number);let U=t.pts[t.pts.length-1];e.burst(U.x,U.y,["#FDE68A","#FFFFFF","#F59E0B","#F472B6"],!0),Xt.correct(t.round),setTimeout(()=>Xt.sparkle(),180),t.flowers=Array.from({length:t.number},(et,dt)=>({x:0,y:0,color:qr[dt%qr.length],delay:Ju+dt*ii.bloomGap,bloom:0,counted:!1})),t.yayed=!1,o();let k=gc(Math.random()<.5?xc:td),D=t.flowers.map((et,dt)=>qn[dt+1]).join(", "),j=qn[t.number],Z=t.number===1?"flower":"flowers";i.cheer(String(t.number),k,"#B45309"),i.announce(`${k} You traced ${t.number}. Let's count: ${D}. ${t.number} ${Z}!`),Xt.voice([j,"letscount"],{gap:.1}),i.progress(t.round+1)}function S(U,k){if(t.usingKeyboard=!1,t.focus=-1,t.state==="title")return h();if(!x())return;let D=m(U,k,1.3);D>=0?(t.drawing="trace",f(D)):(t.drawing="stray",t.strayMoved=!1)}function y(U,k){if(!x()||!t.drawing)return;let D=m(U,k);D>=0?(t.drawing="trace",f(D)):t.drawing==="stray"&&(t.strayMoved=!0)}function T(){t.drawing==="stray"&&x()&&b(),t.drawing=null}function b(){t.wrongTaps++,Xt.gentleNo(),i.nudge(),i.announce("Start at the bee and follow the dots!")}function I(){t.state==="playing"&&(t.usingKeyboard=!0,t.focus=0,i.announce(`The number ${t.number} trail. Press Enter and the bee will trace it.`))}function F(){if(t.usingKeyboard=!0,t.state==="title")return h();if(t.state==="finale")return d();x()&&(t.focus=0,t.auto=!0,t.autoAcc=0,i.announce(`Watch the bee trace the number ${t.number}.`),Xt.whoosh())}function q(){if(t.state!=="playing")return;let U=`Trace the number ${qn[t.number]}! Start at the bee and follow the dots.`;i.announce(U),Xt.voice(qn[t.number]),i.nudge()}function M(U){if(t.clock+=U,t.stateTime+=U,t.state==="playing"){if(t.trailAlpha=Sn(t.stateTime/ii.enter,0,1),!t.drawing&&!t.auto&&(t.sinceProgress+=U),t.auto)for(t.autoAcc+=ju*U/.012;t.autoAcc>=1&&t.state==="playing";){t.autoAcc-=1;let Z=p(t.p);f(Math.min(Z,t.p+1))}let k=t.pts[t.p],D=t.pts[Math.min(p(t.p),t.p+4)];Math.abs(D.x-k.x)>1&&(t.bee.dir=D.x>k.x?1:-1);let j=1-Math.exp(-U*18);t.bee.x+=(k.x-t.bee.x)*j,t.bee.y+=(k.y-t.bee.y)*j}else if(t.state==="between"){let k=-1;t.flowers.forEach((Z,et)=>{let dt=Sn((t.stateTime-Z.delay)/.5,0,1);Z.bloom=Dt.reduceMotion?Math.min(1,dt*1.5):Ac(dt),t.stateTime>=Z.delay-.3&&(k=et),!Z.counted&&t.stateTime>=Z.delay&&(Z.counted=!0,Xt.pop(Xt.note(et+2)),e.burst(Z.x,Z.y-t.flowerR*.6,[Z.color.fill,Z.color.light,"#FFFFFF"],!1),i.counted(et+1),Xt.voice(qn[et+1],{interrupt:!1}))});let D=t.flowers.length?t.flowers[t.flowers.length-1].delay:0;if(!t.yayed&&t.stateTime>=D+Zu&&(t.yayed=!0,Xt.voice("yay")),t.bee.visit=k,k>=0){let Z=t.flowers[k],et=Z.x-t.flowerR*.2,dt=Z.y-t.flowerR*1.7;Math.abs(et-t.bee.x)>2&&(t.bee.dir=et>t.bee.x?1:-1);let zt=1-Math.exp(-U*9);t.bee.x+=(et-t.bee.x)*zt,t.bee.y+=(dt-t.bee.y)*zt}let j=(t.flowers.length?t.flowers[t.flowers.length-1].delay:0)+ii.settle;t.stateTime>j&&(t.trailAlpha=Sn(1-(t.stateTime-j)/ii.leave,0,1)),t.stateTime>j+ii.leave&&(i.hideCheer(),t.round+1>=vc?C():(t.round++,c()))}else if(t.state==="finale"){t.flowers.forEach((Z,et)=>Z.bloom=Sn((t.stateTime-et*.12)/.5,0,1));let k=t.clock*(Dt.reduceMotion?.4:1.3),D=t.W/2+Math.cos(k)*Math.min(t.W*.25,220),j=t.top+(t.H-t.top)*.42+Math.sin(k*2)*Math.min(t.H*.08,60);t.bee.dir=-Math.sin(k)>=0?1:-1,t.bee.x+=(D-t.bee.x)*Math.min(1,U*4),t.bee.y+=(j-t.bee.y)*Math.min(1,U*4),!Dt.reduceMotion&&Math.random()<U*6&&e.rain()}}function C(){t.state="finale",t.stateTime=0,t.trailAlpha=0,t.flowers=qr.map((U,k)=>({x:0,y:0,color:U,delay:0,bloom:0,counted:!0})),a(),i.finale(),Xt.finale(),i.announce("Hooray! You traced every number from one to six! Press Enter or tap Play again."),setTimeout(()=>t.state==="finale"&&Xt.voice(["one","two","three","four","five","six","yay"],{gap:.15}),1e3)}function O(){return t.state!=="playing"||t.auto||t.sinceProgress<Qu&&t.wrongTaps<2?null:t.pts[Math.min(p(t.p),t.p+Math.ceil(g()*.6))]}function G(){let U=t.garden,k=U.y+U.h*.5,D=U.x+U.w*.3,j=U.x+U.w*.7;return[{x:D,y:k},{x:(D+j)/2,y:k-Math.min(30,U.h*.15)},{x:j,y:k}]}function Y(U,k,D,j,Z,et){t.round=j-1,t.number=j,t.glyph=Sr(j),t.flowers=qr.slice(0,et).map(dt=>({x:0,y:0,color:dt,delay:0,bloom:1,counted:!0})),s(U,k,D),t.p=Math.round((t.pts.length-1)*Z),t.bee.x=t.pts[t.p].x,t.bee.y=t.pts[t.p].y,t.bee.dir=1,t.state="thumbnail",t.trailAlpha=1,t.clock=1.2}function K(){let U=t.state==="playing"&&t.stateTime>ii.enter&&!t.auto,k=[];if(U){let D=[],j=Math.max(1,Math.round(28/(.012*t.h)));for(let et=t.p;et<t.pts.length;et++){let dt=t.glyph.strokeEnds.includes(et);((et-t.p)%j===0||dt||t.glyph.strokeEnds.includes(et-1))&&D.push({x:Math.round(t.pts[et].x),y:Math.round(t.pts[et].y)})}k.push({x:t.pts[t.p].x,y:t.pts[t.p].y,label:n(),correct:!0,action:"drag",path:D});let Z=G();k.push({x:Z[0].x,y:Z[0].y,label:"scribble away from the trail",correct:!1,action:"drag",path:Z})}return{state:t.state,round:t.round,rounds:vc,target:t.state==="playing"?t.number:null,shelf:t.done.slice(),focused:t.usingKeyboard&&t.state==="playing"&&t.focus===0?n():null,targetSize:Math.round(t.tol*2),progress:t.pts.length?t.p/(t.pts.length-1):0,targets:k}}return{s:t,fx:e,layout:s,update:M,begin:h,restart:d,pressAt:S,dragTo:y,release:T,moveFocus:I,activate:F,repeatPrompt:q,hint:O,pose:Y,testInfo:K}}var Qc=0,gl=1,Jc=2;var Al=1,qo=2,xn=3,Pn=0,Me=1,Ne=2,Ln=0,ci=1,xl=2,yl=3,vl=4,Zc=5,Yn=100,jc=101,$c=102,th=103,eh=104,nh=200,ih=201,sh=202,rh=203,Qr=204,Jr=205,oh=206,ah=207,lh=208,ch=209,hh=210,uh=211,dh=212,fh=213,ph=214,bo=0,To=1,wo=2,hi=3,Co=4,Ro=5,Io=6,Po=7,Uo=0,mh=1,gh=2,cn=0,Ah=1,xh=2,yh=3,vh=4,_h=5,Mh=6,Sh=7;var _l=300,Ai=301,xi=302,Lo=303,Fo=304,or=306,Zr=1e3,Wn=1001,jr=1002,ve=1003,Eh=1004;var ar=1005;var an=1006,Do=1007;var $n=1008;var hn=1009,Ml=1010,Sl=1011,es=1012,Bo=1013,ti=1014,un=1015,ns=1016,No=1017,Oo=1018,is=1020,El=35902,ql=35899,bl=1021,Tl=1022,$e=1023,zi=1026,ss=1027,rs=1028,Vo=1029,wl=1030,ko=1031;var zo=1033,lr=33776,cr=33777,hr=33778,ur=33779,Go=35840,Ho=35841,Wo=35842,Yo=35843,Xo=36196,Ko=37492,Qo=37496,Jo=37808,Zo=37809,jo=37810,$o=37811,ta=37812,ea=37813,na=37814,ia=37815,sa=37816,ra=37817,oa=37818,aa=37819,la=37820,ca=37821,ha=36492,ua=36494,da=36495,fa=36283,pa=36284,ma=36285,ga=36286;var Rs=2300,$r=2301,Kr=2302,rl=2400,ol=2401,al=2402;var qh=3200,bh=3201;var Cl=0,Th=1,Fn="",ye="srgb",ui="srgb-linear",Is="linear",jt="srgb";var li=7680;var ll=519,wh=512,Ch=513,Rh=514,Rl=515,Ih=516,Ph=517,Uh=518,Lh=519,cl=35044,os=35048;var Il="300 es",on=2e3,Ps=2001;var Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mc=1234567,bs=Math.PI/180,Gi=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function kt(i,t,e){return Math.max(t,Math.min(e,i))}function Pl(i,t){return(i%t+t)%t}function ed(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function nd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ts(i,t,e){return(1-e)*i+e*t}function id(i,t,e,n){return Ts(i,t,1-Math.exp(-e*n))}function sd(i,t=1){return t-Math.abs(Pl(i,t*2)-t)}function rd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function od(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ad(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ld(i,t){return i+Math.random()*(t-i)}function cd(i){return i*(.5-Math.random())}function hd(i){i!==void 0&&(Mc=i);let t=Mc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ud(i){return i*bs}function dd(i){return i*Gi}function fd(i){return(i&i-1)===0&&i!==0}function pd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function md(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ul={DEG2RAD:bs,RAD2DEG:Gi,generateUUID:yi,clamp:kt,euclideanModulo:Pl,mapLinear:ed,inverseLerp:nd,lerp:Ts,damp:id,pingpong:sd,smoothstep:rd,smootherstep:od,randInt:ad,randFloat:ld,randFloatSpread:cd,seededRandom:hd,degToRad:ud,radToDeg:dd,isPowerOfTwo:fd,ceilPowerOfTwo:pd,floorPowerOfTwo:md,setQuaternionFromProperEuler:gd,normalize:Ue,denormalize:Oi},St=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==d||c!==p||u!==g){let m=1-a,f=l*d+c*p+u*g+h*x,E=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let T=Math.sqrt(S),b=Math.atan2(T,f*E);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}let y=a*E;if(l=l*m+d*y,c=c*m+p*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*p-c*d,t[e+1]=l*g+u*d+c*h-a*p,t[e+2]=c*g+u*p+a*d-l*h,t[e+3]=u*g-a*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},La=new L,Sc=new Ge,Ot=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],E=s[1],S=s[4],y=s[7],T=s[2],b=s[5],I=s[8];return r[0]=o*x+a*E+l*T,r[3]=o*m+a*S+l*b,r[6]=o*f+a*y+l*I,r[1]=c*x+u*E+h*T,r[4]=c*m+u*S+h*b,r[7]=c*f+u*y+h*I,r[2]=d*x+p*E+g*T,r[5]=d*m+p*S+g*b,r[8]=d*f+p*y+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,g=e*h+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new Ot;function Ll(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fh(){let i=Us("canvas");return i.style.display="block",i}var Ec={};function Hi(i){i in Ec||(Ec[i]=!0,console.warn(i))}function Dh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qc=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let i={enabled:!0,workingColorSpace:ui,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===jt&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?Is:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ui]:{primaries:t,whitePoint:n,transfer:Is,toXYZ:qc,fromXYZ:bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:qc,fromXYZ:bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),i}var Kt=Ad();function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bi,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bi===void 0&&(bi=Us("canvas")),bi.width=t.width,bi.height=t.height;let s=bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Us("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=In(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xd=0,Wi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Da(s[o].image)):r.push(Da(s[o]))}else r=Da(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yd=0,Ba=new L,Le=class i extends Un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=an,o=$n,a=$e,l=hn,c=i.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=yi(),this.name="",this.source=new Wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zr:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zr:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=_l;Le.DEFAULT_ANISOTROPY=1;var ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(p+1)/2,T=(f+1)/2,b=(u+d)/4,I=(h+x)/4,F=(g+m)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=I/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=F/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=I/r,s=F/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-x)/E,this.z=(d-u)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this.w=kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this.w=kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends Un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Le(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ls=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,nn):nn.fromBufferAttribute(r,o),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),Tr.subVectors(this.max,ys),Ti.subVectors(t.a,ys),wi.subVectors(t.b,ys),Ci.subVectors(t.c,ys),Nn.subVectors(wi,Ti),On.subVectors(Ci,wi),si.subVectors(Ti,Ci);let e=[0,-Nn.z,Nn.y,0,-On.z,On.y,0,-si.z,si.y,Nn.z,0,-Nn.x,On.z,0,-On.x,si.z,0,-si.x,-Nn.y,Nn.x,0,-On.y,On.x,0,-si.y,si.x,0];return!Na(e,Ti,wi,Ci,Tr)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,Ti,wi,Ci,Tr))?!1:(wr.crossVectors(Nn,On),e=[wr.x,wr.y,wr.z],Na(e,Ti,wi,Ci,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bn=[new L,new L,new L,new L,new L,new L,new L,new L],nn=new L,br=new gn,Ti=new L,wi=new L,Ci=new L,Nn=new L,On=new L,si=new L,ys=new L,Tr=new L,wr=new L,ri=new L;function Na(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ri.fromArray(i,r);let a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),u=n.dot(ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var vd=new gn,vs=new L,Oa=new L,Xn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(Oa)),this.expandByPoint(vs.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tn=new L,Va=new L,Cr=new L,Vn=new L,ka=new L,Rr=new L,za=new L,io=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Va.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(Va);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=Vn.dot(this.direction),l=-Vn.dot(Cr),c=Vn.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Va).addScaledVector(Cr,d),p}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){ka.subVectors(e,t),Rr.subVectors(n,t),za.crossVectors(ka,Rr);let o=this.direction.dot(za),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);let l=a*this.direction.dot(Rr.crossVectors(Vn,Rr));if(l<0)return null;let c=a*this.direction.dot(ka.cross(Vn));if(c<0||l+c>o)return null;let u=-a*Vn.dot(za);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,u,h,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),o=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,p=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,g=c*u,x=c*h;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,g=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,p=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=g*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+g,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_d,t,Md)}lookAt(t,e,n){let s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),kn.crossVectors(n,ke),kn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),kn.crossVectors(n,ke)),kn.normalize(),Ir.crossVectors(ke,kn),s[0]=kn.x,s[4]=Ir.x,s[8]=ke.x,s[1]=kn.y,s[5]=Ir.y,s[9]=ke.y,s[2]=kn.z,s[6]=Ir.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],E=n[3],S=n[7],y=n[11],T=n[15],b=s[0],I=s[4],F=s[8],q=s[12],M=s[1],C=s[5],O=s[9],G=s[13],Y=s[2],K=s[6],U=s[10],k=s[14],D=s[3],j=s[7],Z=s[11],et=s[15];return r[0]=o*b+a*M+l*Y+c*D,r[4]=o*I+a*C+l*K+c*j,r[8]=o*F+a*O+l*U+c*Z,r[12]=o*q+a*G+l*k+c*et,r[1]=u*b+h*M+d*Y+p*D,r[5]=u*I+h*C+d*K+p*j,r[9]=u*F+h*O+d*U+p*Z,r[13]=u*q+h*G+d*k+p*et,r[2]=g*b+x*M+m*Y+f*D,r[6]=g*I+x*C+m*K+f*j,r[10]=g*F+x*O+m*U+f*Z,r[14]=g*q+x*G+m*k+f*et,r[3]=E*b+S*M+y*Y+T*D,r[7]=E*I+S*C+y*K+T*j,r[11]=E*F+S*O+y*U+T*Z,r[15]=E*q+S*G+y*k+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*u-r*l*u)+m*(+e*c*h-e*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+f*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],E=h*m*c-x*d*c+x*l*p-a*m*p-h*l*f+a*d*f,S=g*d*c-u*m*c-g*l*p+o*m*p+u*l*f-o*d*f,y=u*x*c-g*h*c+g*a*p-o*x*p-u*a*f+o*h*f,T=g*h*l-u*x*l-g*a*d+o*x*d+u*a*m-o*h*m,b=e*E+n*S+s*y+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/b;return t[0]=E*I,t[1]=(x*d*r-h*m*r-x*s*p+n*m*p+h*s*f-n*d*f)*I,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*f+n*l*f)*I,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*p-n*l*p)*I,t[4]=S*I,t[5]=(u*m*r-g*d*r+g*s*p-e*m*p-u*s*f+e*d*f)*I,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*I,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*p+e*l*p)*I,t[8]=y*I,t[9]=(g*h*r-u*x*r-g*n*p+e*x*p+u*n*f-e*h*f)*I,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*f+e*a*f)*I,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*p-e*a*p)*I,t[12]=T*I,t[13]=(u*x*s-g*h*s+g*n*d-e*x*d-u*n*m+e*h*m)*I,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*I,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,g=r*h,x=o*u,m=o*h,f=a*h,E=l*c,S=l*u,y=l*h,T=n.x,b=n.y,I=n.z;return s[0]=(1-(x+f))*T,s[1]=(p+y)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(d+f))*b,s[6]=(m+E)*b,s[7]=0,s[8]=(g+S)*I,s[9]=(m-E)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ri.set(s[0],s[1],s[2]).length(),o=Ri.set(s[4],s[5],s[6]).length(),a=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],sn.copy(this);let c=1/r,u=1/o,h=1/a;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=u,sn.elements[5]*=u,sn.elements[6]*=u,sn.elements[8]*=h,sn.elements[9]*=h,sn.elements[10]*=h,e.setFromRotationMatrix(sn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=on,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===on)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ps)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=on,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===on)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ps)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ri=new L,sn=new $t,_d=new L(0,0,0),Md=new L(1,1,1),kn=new L,Ir=new L,ke=new L,Tc=new $t,wc=new Ge,He=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wc.setFromEuler(this),this.setFromQuaternion(wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sd=0,Cc=new L,Ii=new Ge,wn=new $t,Pr=new L,_s=new L,Ed=new L,qd=new Ge,Rc=new L(1,0,0),Ic=new L(0,1,0),Pc=new L(0,0,1),Uc={type:"added"},bd={type:"removed"},Pi={type:"childadded",child:null},Ga={type:"childremoved",child:null},we=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new He,n=new Ge,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Ot}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(Rc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Pc,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(_s,Pr,this.up):wn.lookAt(Pr,_s,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(wn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),Ga.child=t,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,Ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};we.DEFAULT_UP=new L(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new L,Cn=new L,Ha=new L,Rn=new L,Ui=new L,Li=new L,Lc=new L,Wa=new L,Ya=new L,Xa=new L,Ka=new ue,Qa=new ue,Ja=new ue,Hn=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rn.subVectors(t,e),s.cross(rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rn.subVectors(s,e),Cn.subVectors(n,e),Ha.subVectors(t,e);let o=rn.dot(rn),a=rn.dot(Cn),l=rn.dot(Ha),c=Cn.dot(Cn),u=Cn.dot(Ha),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(o,Rn.y),l.addScaledVector(a,Rn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ka.setScalar(0),Qa.setScalar(0),Ja.setScalar(0),Ka.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,n),Ja.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector(Qa,r.y),o.addScaledVector(Ja,r.z),o}static isFrontFacing(t,e,n,s){return rn.subVectors(n,e),Cn.subVectors(t,e),rn.cross(Cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),rn.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ui.subVectors(s,n),Li.subVectors(r,n),Wa.subVectors(t,n);let l=Ui.dot(Wa),c=Li.dot(Wa);if(l<=0&&c<=0)return e.copy(n);Ya.subVectors(t,s);let u=Ui.dot(Ya),h=Li.dot(Ya);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ui,o);Xa.subVectors(t,r);let p=Ui.dot(Xa),g=Li.dot(Xa);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Li,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Lc.subVectors(r,s),a=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(Lc,a);let f=1/(m+x+d);return o=x*f,a=d*f,e.copy(n).addScaledVector(Ui,o).addScaledVector(Li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Pl(t,1),e=kt(e,0,1),n=kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Za(o,r,t+1/3),this.g=Za(o,r,t),this.b=Za(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let n=Bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return Kt.workingToColorSpace(qe.copy(this),t),Math.round(kt(qe.r*255,0,255))*65536+Math.round(kt(qe.g*255,0,255))*256+Math.round(kt(qe.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=ye){Kt.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(Ur);let n=Ts(zn.h,Ur.h,e),s=Ts(zn.s,Ur.s,e),r=Ts(zn.l,Ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Lt;Lt.NAMES=Bh;var Td=0,Kn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=ci,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qr,this.blendDst=Jr,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=li,this.stencilZFail=li,this.stencilZPass=li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qr&&(n.blendSrc=this.blendSrc),this.blendDst!==Jr&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_e=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var pe=new L,Lr=new St,wd=0,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cl,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Oi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cl&&(t.usage=this.usage),t}};var Ds=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bs=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cd=0,je=new $t,ja=new we,Fi=new L,ze=new gn,Ms=new gn,xe=new L,We=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ll(t)?Bs:Ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(xe.addVectors(ze.min,Ms.min),ze.expandByPoint(xe),xe.addVectors(ze.max,Ms.max),ze.expandByPoint(xe)):(ze.expandByPoint(Ms.min),ze.expandByPoint(Ms.max))}ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xe.fromBufferAttribute(a,c),l&&(Fi.fromBufferAttribute(t,c),xe.add(Fi)),s=Math.max(s,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new L,l[F]=new L;let c=new L,u=new L,h=new L,d=new St,p=new St,g=new St,x=new L,m=new L;function f(F,q,M){c.fromBufferAttribute(n,F),u.fromBufferAttribute(n,q),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,q),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),a[F].add(x),a[q].add(x),a[M].add(x),l[F].add(m),l[q].add(m),l[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,q=E.length;F<q;++F){let M=E[F],C=M.start,O=M.count;for(let G=C,Y=C+O;G<Y;G+=3)f(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new L,y=new L,T=new L,b=new L;function I(F){T.fromBufferAttribute(s,F),b.copy(T);let q=a[F];S.copy(q),S.sub(T.multiplyScalar(T.dot(q))).normalize(),y.crossVectors(b,q);let C=y.dot(l[F])<0?-1:1;o.setXYZW(F,S.x,S.y,S.z,C)}for(let F=0,q=E.length;F<q;++F){let M=E[F],C=M.start,O=M.count;for(let G=C,Y=C+O;G<Y;G+=3)I(t.getX(G+0)),I(t.getX(G+1)),I(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new Be(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fc=new $t,oi=new io,Fr=new Xn,Dc=new L,Dr=new L,Br=new L,Nr=new L,$a=new L,Or=new L,Bc=new L,Vr=new L,Ht=class extends we{constructor(t=new We,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&($a.fromBufferAttribute(h,t),o?Or.addScaledVector($a,u):Or.addScaledVector($a.sub(e),u))}e.add(Or)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(Fr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Fr,Dc)===null||oi.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Fc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,T=S;y<T;y+=3){let b=a.getX(y),I=a.getX(y+1),F=a.getX(y+2);s=kr(this,f,t,n,c,u,h,b,I,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let E=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=kr(this,o,t,n,c,u,h,E,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,T=S;y<T;y+=3){let b=y,I=y+1,F=y+2;s=kr(this,f,t,n,c,u,h,b,I,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let E=m,S=m+1,y=m+2;s=kr(this,o,t,n,c,u,h,E,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rd(i,t,e,n,s,r,o,a){let l;if(t.side===Me?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Pn,a),l===null)return null;Vr.copy(a),Vr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vr);return c<e.near||c>e.far?null:{distance:c,point:Vr.clone(),object:i}}function kr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Dr),i.getVertexPosition(l,Br),i.getVertexPosition(c,Nr);let u=Rd(i,t,e,n,Dr,Br,Nr,Bc);if(u){let h=new L;Hn.getBarycoord(Bc,Dr,Br,Nr,h),s&&(u.uv=Hn.getInterpolatedAttribute(s,a,l,c,h,new St)),r&&(u.uv1=Hn.getInterpolatedAttribute(r,a,l,c,h,new St)),o&&(u.normal=Hn.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Hn.getNormal(Dr,Br,Nr,d.normal),u.face=d,u.barycoord=h}return u}var Yi=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(h,2));function g(x,m,f,E,S,y,T,b,I,F,q){let M=y/I,C=T/F,O=y/2,G=T/2,Y=b/2,K=I+1,U=F+1,k=0,D=0,j=new L;for(let Z=0;Z<U;Z++){let et=Z*C-G;for(let dt=0;dt<K;dt++){let zt=dt*M-O;j[x]=zt*E,j[m]=et*S,j[f]=Y,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[f]=b>0?1:-1,u.push(j.x,j.y,j.z),h.push(dt/I),h.push(1-Z/F),k+=1}}for(let Z=0;Z<F;Z++)for(let et=0;et<I;et++){let dt=d+et+K*Z,zt=d+et+K*(Z+1),Zt=d+(et+1)+K*(Z+1),Yt=d+(et+1)+K*Z;l.push(dt,zt,Yt),l.push(zt,Zt,Yt),D+=6}a.addGroup(p,D,q),p+=D,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=vi(i[e]);for(let s in n)t[s]=n[s]}return t}function Id(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Nh={clone:vi,merge:Ce},Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vi(t.uniforms),this.uniformsGroups=Id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ns=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new L,Nc=new St,Oc=new St,be=class extends Ns{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,Nc,Oc),e.subVectors(Oc,Nc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Di=-90,Bi=1,so=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new be(Di,Bi,t,e);s.layers=this.layers,this.add(s);let r=new be(Di,Bi,t,e);r.layers=this.layers,this.add(r);let o=new be(Di,Bi,t,e);o.layers=this.layers,this.add(o);let a=new be(Di,Bi,t,e);a.layers=this.layers,this.add(a);let l=new be(Di,Bi,t,e);l.layers=this.layers,this.add(l);let c=new be(Di,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Os=class extends Le{constructor(t=[],e=Ai,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ro=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Os(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Yi(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Me,blending:Ln});r.uniforms.tEquirect.value=e;let o=new Ht(s,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=an),new so(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Te=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ld={type:"move"},Xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ld)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Vs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},di=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ki=class extends Le{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ve,u=ve,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ni=new $t,Vc=new $t,zr=[],kc=new gn,Fd=new $t,Ss=new Ht,Es=new Xn,Qn=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),kc.copy(t.boundingBox).applyMatrix4(Ni),this.boundingBox.union(kc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),Es.copy(t.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ni),Vc.multiplyMatrices(n,Ni),Ss.matrixWorld=Vc,Ss.raycast(t,zr);for(let o=0,a=zr.length;o<a;o++){let l=zr[o];l.instanceId=r,l.object=this,e.push(l)}zr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,rs,un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tl=new L,Dd=new L,Bd=new Ot,pn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tl.subVectors(n,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bd.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ai=new Xn,Nd=new St(.5,.5),Gr=new L,Qi=class{constructor(t=new pn,e=new pn,n=new pn,s=new pn,r=new pn,o=new pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=on,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],E=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,p-u,f-g,T-E).normalize(),s[1].setComponents(c+o,p+u,f+g,T+E).normalize(),s[2].setComponents(c+a,p+h,f+x,T+S).normalize(),s[3].setComponents(c-a,p-h,f-x,T-S).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,p-d,f-m,T-y).normalize();else if(s[4].setComponents(c-l,p-d,f-m,T-y).normalize(),e===on)s[5].setComponents(c+l,p+d,f+m,T+y).normalize();else if(e===Ps)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){ai.center.set(0,0,0);let e=Nd.distanceTo(t.center);return ai.radius=.7071067811865476+e,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fi=class extends Le{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zs=class extends Le{constructor(t,e,n=ti,s,r,o,a=ve,l=ve,c,u=zi,h=1){if(u!==zi&&u!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gs=class extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Hs=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,u=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pi=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],g=0,x=[],m=n/2,f=0;E(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(p,2));function E(){let y=new L,T=new L,b=0,I=(e-t)/n;for(let F=0;F<=r;F++){let q=[],M=F/r,C=M*(e-t)+t;for(let O=0;O<=s;O++){let G=O/s,Y=G*l+a,K=Math.sin(Y),U=Math.cos(Y);T.x=C*K,T.y=-M*n+m,T.z=C*U,h.push(T.x,T.y,T.z),y.set(K,I,U).normalize(),d.push(y.x,y.y,y.z),p.push(G,1-M),q.push(g++)}x.push(q)}for(let F=0;F<s;F++)for(let q=0;q<r;q++){let M=x[q][F],C=x[q+1][F],O=x[q+1][F+1],G=x[q][F+1];(t>0||q!==0)&&(u.push(M,C,G),b+=3),(e>0||q!==r-1)&&(u.push(C,O,G),b+=3)}c.addGroup(f,b,0),f+=b}function S(y){let T=g,b=new St,I=new L,F=0,q=y===!0?t:e,M=y===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let C=g;for(let O=0;O<=s;O++){let Y=O/s*l+a,K=Math.cos(Y),U=Math.sin(Y);I.x=q*U,I.y=m*M,I.z=q*K,h.push(I.x,I.y,I.z),d.push(0,M,0),b.x=K*.5+.5,b.y=U*.5*M+.5,p.push(b.x,b.y),g++}for(let O=0;O<s;O++){let G=T+O,Y=C+O;y===!0?u.push(Y,Y+1,G):u.push(Y+1,Y,G),F+=3}c.addGroup(f,F,y===!0?1:2),f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ws=class i extends pi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ye=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new $t;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(kt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(kt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ji=class extends Ye{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oo=class extends Ji{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Hr=new L,el=new Dl,nl=new Dl,il=new Dl,ao=class extends Ye{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Hr.subVectors(s[0],s[1]).add(s[0]),c=Hr);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),el.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,m),nl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,m),il.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(el.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),nl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),il.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(el.calc(l),nl.calc(l),il.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Od(i,t){let e=1-i;return e*e*t}function Vd(i,t){return 2*(1-i)*i*t}function kd(i,t){return i*i*t}function ws(i,t,e,n){return Od(i,t)+Vd(i,e)+kd(i,n)}function zd(i,t){let e=1-i;return e*e*e*t}function Gd(i,t){let e=1-i;return 3*e*e*i*t}function Hd(i,t){return 3*(1-i)*i*i*t}function Wd(i,t){return i*i*i*t}function Cs(i,t,e,n,s){return zd(i,t)+Gd(i,e)+Hd(i,n)+Wd(i,s)}var Ys=class extends Ye{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cs(t,s.x,r.x,o.x,a.x),Cs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends Ye{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cs(t,s.x,r.x,o.x,a.x),Cs(t,s.y,r.y,o.y,a.y),Cs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xs=class extends Ye{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Ye{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ks=class extends Ye{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ws(t,s.x,r.x,o.x),ws(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Ye{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ws(t,s.x,r.x,o.x),ws(t,s.y,r.y,o.y),ws(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qs=class extends Ye{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(zc(a,l.x,c.x,u.x,h.x),zc(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Gc=Object.freeze({__proto__:null,ArcCurve:oo,CatmullRomCurve3:ao,CubicBezierCurve:Ys,CubicBezierCurve3:lo,EllipseCurve:Ji,LineCurve:Xs,LineCurve3:co,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:ho,SplineCurve:Qs}),uo=class extends Ye{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Gc[s.type]().fromJSON(s))}return this}},Js=class extends uo{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xs(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ks(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ys(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ji(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zi=class extends Js{constructor(t){super(t),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Js().fromJSON(s))}return this}};function Yd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Oh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Zd(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){let p=i[d],g=i[d+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Zs(r,o,e,a,l,c,0),o}function Oh(i,t,e,n,s){let r;if(s===cf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Hc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Hc(o/n|0,i[o],i[o+1],r);return r&&ji(r,r.next)&&($s(r),r=r.next),r}function mi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ji(e,e.next)||he(e.prev,e,e.next)===0)){if($s(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&nf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kd(i,n,s,r):Xd(i)){t.push(l.i,i.i,c.i),$s(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Qd(mi(i),t),Zs(i,t,e,n,s,r,2)):o===2&&Jd(i,t,e,n,s,r):Zs(mi(i),t,e,n,s,r,1);break}}}function Xd(i){let t=i.prev,e=i,n=i.next;if(he(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&qs(s,a,r,l,o,c,g.x,g.y)&&he(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(he(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(u,h,d),x=Math.max(a,l,c),m=Math.max(u,h,d),f=hl(p,g,t,e,n),E=hl(x,m,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=f&&y&&y.z<=E;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&qs(a,u,l,h,c,d,S.x,S.y)&&he(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&qs(a,u,l,h,c,d,y.x,y.y)&&he(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&qs(a,u,l,h,c,d,S.x,S.y)&&he(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=E;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&qs(a,u,l,h,c,d,y.x,y.y)&&he(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Qd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ji(n,s)&&kh(n,e,e.next,s)&&js(n,s)&&js(s,n)&&(t.push(n.i,e.i,s.i),$s(e),$s(e.next),e=i=s),e=e.next}while(e!==i);return mi(e)}function Jd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&of(o,a)){let l=zh(o,a);o=mi(o,o.next),l=mi(l,l.next),Zs(o,t,e,n,s,r,0),Zs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Oh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(rf(c))}s.sort(jd);for(let r=0;r<s.length;r++)e=$d(s[r],e);return e}function jd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function $d(i,t){let e=tf(i,t);if(!e)return t;let n=zh(e,i);return mi(n,n.next),mi(e,e.next)}function tf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ji(i,e))return e;do{if(ji(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);js(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&ef(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function ef(i,t){return he(i.prev,i,t.prev)<0&&he(t.next,i,i.next)<0}function nf(i,t,e,n){let s=i;do s.z===0&&(s.z=hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sf(s)}function sf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Vh(i,t,e,n,s,r,o,a)}function of(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!af(i,t)&&(js(i,t)&&js(t,i)&&lf(i,t)&&(he(i.prev,i,t.prev)||he(i,t.prev,t))||ji(i,t)&&he(i.prev,i,i.next)>0&&he(t.prev,t,t.next)>0)}function he(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ji(i,t){return i.x===t.x&&i.y===t.y}function kh(i,t,e,n){let s=Yr(he(i,t,e)),r=Yr(he(i,t,n)),o=Yr(he(e,n,i)),a=Yr(he(e,n,t));return!!(s!==r&&o!==a||s===0&&Wr(i,e,t)||r===0&&Wr(i,n,t)||o===0&&Wr(e,i,n)||a===0&&Wr(e,t,n))}function Wr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yr(i){return i>0?1:i<0?-1:0}function af(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function js(i,t){return he(i.prev,i,i.next)<0?he(i,t,i.next)>=0&&he(i,i.prev,t)>=0:he(i,t,i.prev)<0||he(i,i.next,t)<0}function lf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zh(i,t){let e=ul(i.i,i.x,i.y),n=ul(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hc(i,t,e,n){let s=ul(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ul(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var dl=class{static triangulate(t,e,n=2){return Yd(t,e,n)}},ki=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wc(t),Yc(n,t);let o=t.length;e.forEach(Wc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Yc(n,e[l]);let a=dl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var An=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let E=f*d-o;for(let S=0;S<c;S++){let y=S*h-r;g.push(y,-E,0),x.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<a;E++){let S=E+c*f,y=E+c*(f+1),T=E+1+c*(f+1),b=E+1+c*f;p.push(S,y,b),p.push(y,T,b)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var tr=class i extends We{constructor(t=new Zi([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function c(u){let h=s.length/3,d=u.extractPoints(e),p=d.shape,g=d.holes;ki.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let E=g[m];ki.isClockWise(E)===!0&&(g[m]=E.reverse())}let x=ki.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let E=g[m];p=p.concat(E)}for(let m=0,f=p.length;m<f;m++){let E=p[m];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,f=x.length;m<f;m++){let E=x[m],S=E[0]+h,y=E[1]+h,T=E[2]+h;n.push(S,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return hf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function hf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Jn=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let E=[],S=f/n,y=0;f===0&&o===0?y=.5/e:f===n&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let b=T/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+S*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(b+y,1-S),E.push(c++)}u.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){let S=u[f][E+1],y=u[f][E],T=u[f+1][E],b=u[f+1][E+1];(f!==0||o>0)&&p.push(S,y,b),(f!==n-1||l<Math.PI)&&p.push(y,T,b)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $i=class i extends We{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,d=new L;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,E=(s+1)*p+g;o.push(x,m,E),o.push(m,f,E)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ts=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fo=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mo=class extends gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ol:r=t,a=2*e-n;break;case al:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:o=t,l=2*n-e;break;case al:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,E=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let T=0;T!==a;++T)r[T]=f*o[u+T]+E*o[c+T]+S*o[l+T]+y*o[h+T];return r}},go=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ao=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Rs:e=this.InterpolantFactoryMethodDiscrete;break;case $r:e=this.InterpolantFactoryMethodLinear;break;case Kr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return Kr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&uf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[d+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=$r;var Zn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Rs;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="color";var yo=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="number";var vo=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Ge.slerpFlat(r,0,o,c-a,o,c,l);return r}},er=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Xe{constructor(t,e,n){super(t,e,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Rs;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="vector";var Mo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gh=new Mo,So=class{constructor(t){this.manager=t!==void 0?t:Gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ir=class extends nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sl=new $t,Xc=new L,Kc=new L,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xc),Kc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kc),e.updateMatrixWorld(),sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var sr=class extends Ns{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pl=class extends fl{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new pl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Eo=class extends be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Bl="\\[\\]\\.:\\/",df=new RegExp("["+Bl+"]","g"),Nl="[^"+Bl+"]",ff="[^"+Bl.replace("\\.","")+"]",pf=/((?:WC+[\/:])*)/.source.replace("WC",Nl),mf=/(WCOD+)?/.source.replace("WCOD",ff),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),xf=new RegExp("^"+pf+mf+gf+Af+"$"),yf=["material","materials","bones","map"],ml=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(df,"")}static parseTrackName(t){let e=xf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=ml;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pA=new Float32Array(1);function Ol(i,t,e,n){let s=vf(n);switch(e){case bl:return i*t;case rs:return i*t/s.components*s.byteLength;case Vo:return i*t/s.components*s.byteLength;case wl:return i*t*2/s.components*s.byteLength;case ko:return i*t*2/s.components*s.byteLength;case Tl:return i*t*3/s.components*s.byteLength;case $e:return i*t*4/s.components*s.byteLength;case zo:return i*t*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Yo:return Math.max(i,16)*Math.max(t,8)/4;case Go:case Wo:return Math.max(i,8)*Math.max(t,8)/2;case Xo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ca:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ha:case ua:case da:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fa:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ma:case ga:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vf(i){switch(i){case hn:case Ml:return{byteLength:1,components:1};case es:case Sl:case ns:return{byteLength:2,components:1};case No:case Oo:return{byteLength:2,components:4};case ti:case Bo:case un:return{byteLength:4,components:1};case El:case ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function fu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sf(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Nf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,up=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,gp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Mp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Up=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,lm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Im=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Pm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Nm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Hm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ym=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Km=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$m=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,eg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ng=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vt={alphahash_fragment:Ef,alphahash_pars_fragment:qf,alphamap_fragment:bf,alphamap_pars_fragment:Tf,alphatest_fragment:wf,alphatest_pars_fragment:Cf,aomap_fragment:Rf,aomap_pars_fragment:If,batching_pars_vertex:Pf,batching_vertex:Uf,begin_vertex:Lf,beginnormal_vertex:Ff,bsdfs:Df,iridescence_fragment:Bf,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Of,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:kf,clipping_planes_vertex:zf,color_fragment:Gf,color_pars_fragment:Hf,color_pars_vertex:Wf,color_vertex:Yf,common:Xf,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:Qf,displacementmap_pars_vertex:Jf,displacementmap_vertex:Zf,emissivemap_fragment:jf,emissivemap_pars_fragment:$f,colorspace_fragment:tp,colorspace_pars_fragment:ep,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:op,fog_vertex:ap,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:up,lightmap_pars_fragment:dp,lights_lambert_fragment:fp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:Ap,lights_toon_pars_fragment:xp,lights_phong_fragment:yp,lights_phong_pars_fragment:vp,lights_physical_fragment:_p,lights_physical_pars_fragment:Mp,lights_fragment_begin:Sp,lights_fragment_maps:Ep,lights_fragment_end:qp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Cp,map_fragment:Rp,map_pars_fragment:Ip,map_particle_fragment:Pp,map_particle_pars_fragment:Up,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Fp,morphinstance_vertex:Dp,morphcolor_vertex:Bp,morphnormal_vertex:Np,morphtarget_pars_vertex:Op,morphtarget_vertex:Vp,normal_fragment_begin:kp,normal_fragment_maps:zp,normal_pars_fragment:Gp,normal_pars_vertex:Hp,normal_vertex:Wp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:Jp,opaque_fragment:Zp,packing:jp,premultiplied_alpha_fragment:$p,project_vertex:tm,dithering_fragment:em,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:om,shadowmap_vertex:am,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:Am,transmission_pars_fragment:xm,uv_pars_fragment:ym,uv_pars_vertex:vm,uv_vertex:_m,worldpos_vertex:Mm,background_vert:Sm,background_frag:Em,backgroundCube_vert:qm,backgroundCube_frag:bm,cube_vert:Tm,cube_frag:wm,depth_vert:Cm,depth_frag:Rm,distanceRGBA_vert:Im,distanceRGBA_frag:Pm,equirect_vert:Um,equirect_frag:Lm,linedashed_vert:Fm,linedashed_frag:Dm,meshbasic_vert:Bm,meshbasic_frag:Nm,meshlambert_vert:Om,meshlambert_frag:Vm,meshmatcap_vert:km,meshmatcap_frag:zm,meshnormal_vert:Gm,meshnormal_frag:Hm,meshphong_vert:Wm,meshphong_frag:Ym,meshphysical_vert:Xm,meshphysical_frag:Km,meshtoon_vert:Qm,meshtoon_frag:Jm,points_vert:Zm,points_frag:jm,shadow_vert:$m,shadow_frag:tg,sprite_vert:eg,sprite_frag:ng},ht={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},yn={basic:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ce([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ce([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ce([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ce([ht.points,ht.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ce([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ce([ht.common,ht.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ce([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ce([ht.sprite,ht.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ce([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ce([ht.lights,ht.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};yn.physical={uniforms:Ce([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Aa={r:0,b:0,g:0},_i=new He,ig=new $t;function sg(i,t,e,n,s,r,o){let a=new Lt(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function x(S){let y=!1,T=g(S);T===null?f(a,l):T&&T.isColor&&(f(T,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===or)?(u===void 0&&(u=new Ht(new Yi(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:vi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,I,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),_i.copy(y.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(_i)),u.material.toneMapped=Kt.getTransfer(T.colorSpace)!==jt,(h!==T||d!==T.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,p=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ht(new An(2,2),new ln({name:"BackgroundMaterial",uniforms:vi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(T.colorSpace)!==jt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,y){S.getRGB(Aa,Fl(i)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,y,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:x,addToRenderList:m,dispose:E}}function rg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,C,O,G,Y){let K=!1,U=h(G,O,C);r!==U&&(r=U,c(r.object)),K=p(M,G,O,Y),K&&g(M,G,O,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(M,C,O,G),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,C,O){let G=O.wireframe===!0,Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let K=Y[C.id];K===void 0&&(K={},Y[C.id]=K);let U=K[G];return U===void 0&&(U=d(l()),K[G]=U),U}function d(M){let C=[],O=[],G=[];for(let Y=0;Y<e;Y++)C[Y]=0,O[Y]=0,G[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:G,object:M,attributes:{},index:null}}function p(M,C,O,G){let Y=r.attributes,K=C.attributes,U=0,k=O.getAttributes();for(let D in k)if(k[D].location>=0){let Z=Y[D],et=K[D];if(et===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),Z===void 0||Z.attribute!==et||et&&Z.data!==et.data)return!0;U++}return r.attributesNum!==U||r.index!==G}function g(M,C,O,G){let Y={},K=C.attributes,U=0,k=O.getAttributes();for(let D in k)if(k[D].location>=0){let Z=K[D];Z===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));let et={};et.attribute=Z,Z&&Z.data&&(et.data=Z.data),Y[D]=et,U++}r.attributes=Y,r.attributesNum=U,r.index=G}function x(){let M=r.newAttributes;for(let C=0,O=M.length;C<O;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){let O=r.newAttributes,G=r.enabledAttributes,Y=r.attributeDivisors;O[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),Y[M]!==C&&(i.vertexAttribDivisor(M,C),Y[M]=C)}function E(){let M=r.newAttributes,C=r.enabledAttributes;for(let O=0,G=C.length;O<G;O++)C[O]!==M[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function S(M,C,O,G,Y,K,U){U===!0?i.vertexAttribIPointer(M,C,O,Y,K):i.vertexAttribPointer(M,C,O,G,Y,K)}function y(M,C,O,G){x();let Y=G.attributes,K=O.getAttributes(),U=C.defaultAttributeValues;for(let k in K){let D=K[k];if(D.location>=0){let j=Y[k];if(j===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let Z=j.normalized,et=j.itemSize,dt=t.get(j);if(dt===void 0)continue;let zt=dt.buffer,Zt=dt.type,Yt=dt.bytesPerElement,X=Zt===i.INT||Zt===i.UNSIGNED_INT||j.gpuType===Bo;if(j.isInterleavedBufferAttribute){let tt=j.data,mt=tt.stride,It=j.offset;if(tt.isInstancedInterleavedBuffer){for(let qt=0;qt<D.locationSize;qt++)f(D.location+qt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let qt=0;qt<D.locationSize;qt++)m(D.location+qt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let qt=0;qt<D.locationSize;qt++)S(D.location+qt,et/D.locationSize,Zt,Z,mt*Yt,(It+et/D.locationSize*qt)*Yt,X)}else{if(j.isInstancedBufferAttribute){for(let tt=0;tt<D.locationSize;tt++)f(D.location+tt,j.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let tt=0;tt<D.locationSize;tt++)m(D.location+tt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let tt=0;tt<D.locationSize;tt++)S(D.location+tt,et/D.locationSize,Zt,Z,et*Yt,et/D.locationSize*tt*Yt,X)}}else if(U!==void 0){let Z=U[k];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(D.location,Z);break;case 3:i.vertexAttrib3fv(D.location,Z);break;case 4:i.vertexAttrib4fv(D.location,Z);break;default:i.vertexAttrib1fv(D.location,Z)}}}}E()}function T(){F();for(let M in n){let C=n[M];for(let O in C){let G=C[O];for(let Y in G)u(G[Y].object),delete G[Y];delete C[O]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let O in C){let G=C[O];for(let Y in G)u(G[Y].object),delete G[Y];delete C[O]}delete n[M.id]}function I(M){for(let C in n){let O=n[C];if(O[M.id]===void 0)continue;let G=O[M.id];for(let Y in G)u(G[Y].object),delete G[Y];delete O[M.id]}}function F(){q(),o=!0,r!==s&&(r=s,c(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:q,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function og(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,n,1)}function l(c,u,h,d){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ag(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==$e&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let F=I===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==hn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==un&&!F)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:T,maxSamples:b}}function lg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pn,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let E=r?0:n,S=E*4,y=f.clippingState||null;l.value=y,y=u(g,d,S,p);for(let T=0;T!==S;++T)y[T]=e[T];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,y=p;S!==x;++S,y+=4)o.copy(h[S]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function cg(i){let t=new WeakMap;function e(o,a){return a===Lo?o.mapping=Ai:a===Fo&&(o.mapping=xi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lo||a===Fo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ro(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ls=4,Hh=[.125,.215,.35,.446,.526,.582],Ei=20,Vl=new sr,Wh=new Lt,kl=null,zl=0,Gl=0,Hl=!1,Si=(1+Math.sqrt(5))/2,as=1/Si,Yh=[new L(-Si,as,0),new L(Si,as,0),new L(-as,0,Si),new L(as,0,Si),new L(0,Si,-as),new L(0,Si,as),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],hg=new L,hs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=hg}=r;kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kl,zl,Gl),this._renderer.xr.enabled=Hl,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:ns,format:$e,colorSpace:ui,depthBuffer:!1},s=Xh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(r)),this._blurMaterial=dg(r,t,e)}return s}_compileMaterial(t){let e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,Vl)}_sceneToCubeUV(t,e,n,s,r){let l=new be(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Wh),h.toneMapping=cn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new _e({name:"PMREM.Background",side:Me,depthWrite:!1,depthTest:!1}),m=new Ht(new Yi,x),f=!1,E=t.background;E?E.isColor&&(x.color.copy(E),t.background=null,f=!0):(x.color.copy(Wh),f=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let T=this._cubeSize;xa(s,y*T,S>2?T:0,T,T),h.setRenderTarget(s),f&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ai||t.mapping===xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;xa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Vl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yh[(s-r-1)%Yh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ht(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);let f=[],E=0;for(let I=0;I<Ei;++I){let F=I/x,q=Math.exp(-F*F/2);f.push(q),I===0?E+=q:I<m&&(E+=2*q)}for(let I=0;I<f.length;I++)f[I]=f[I]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let y=this._sizeLods[s],T=3*y*(s>S-ls?s-S+ls:0),b=4*(this._cubeSize-y);xa(e,T,b,3*y,2*y),l.setRenderTarget(e),l.render(h,Vl)}};function ug(i){let t=[],e=[],n=[],s=i,r=i-ls+1+Hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ls?l=Hh[o-i+ls-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,f=1,E=new Float32Array(x*g*p),S=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let b=0;b<p;b++){let I=b%3*2/3-1,F=b>2?0:-1,q=[I,F,0,I+2/3,F,0,I+2/3,F+1,0,I,F,0,I+2/3,F+1,0,I,F+1,0];E.set(q,x*g*b),S.set(d,m*g*b);let M=[b,b,b,b,b,b];y.set(M,f*g*b)}let T=new We;T.setAttribute("position",new Be(E,x)),T.setAttribute("uv",new Be(S,m)),T.setAttribute("faceIndex",new Be(y,f)),t.push(T),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xh(i,t,e){let n=new mn(i,t,e);return n.texture.mapping=or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function dg(i,t,e){let n=new Float32Array(Ei),s=new L(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Kh(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Qh(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function tc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function fg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Lo||l===Fo,u=l===Ai||l===xi;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new hs(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new hs(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mg(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let E=p.array;x=p.version;for(let S=0,y=E.length;S<y;S+=3){let T=E[S+0],b=E[S+1],I=E[S+2];d.push(T,b,b,I,I,T)}}else if(g!==void 0){let E=g.array;x=g.version;for(let S=0,y=E.length/3-1;S<y;S+=3){let T=S+0,b=S+1,I=S+2;d.push(T,b,b,I,I,T)}}else return;let m=new(Ll(d)?Bs:Ds)(d,1);m.version=x;let f=r.get(h);f&&t.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function gg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function u(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function h(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*x[E];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ag(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xg(i,t,e){let n=new WeakMap,s=new ue;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let q=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",q)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*T*4*h),I=new Ls(b,y,T,h);I.type=un,I.needsUpdate=!0;let F=S*4;for(let M=0;M<h;M++){let C=m[M],O=f[M],G=E[M],Y=y*T*4*M;for(let K=0;K<C.count;K++){let U=K*F;p===!0&&(s.fromBufferAttribute(C,K),b[Y+U+0]=s.x,b[Y+U+1]=s.y,b[Y+U+2]=s.z,b[Y+U+3]=0),g===!0&&(s.fromBufferAttribute(O,K),b[Y+U+4]=s.x,b[Y+U+5]=s.y,b[Y+U+6]=s.z,b[Y+U+7]=0),x===!0&&(s.fromBufferAttribute(G,K),b[Y+U+8]=s.x,b[Y+U+9]=s.y,b[Y+U+10]=s.z,b[Y+U+11]=G.itemSize===4?s.w:1)}}d={count:h,texture:I,size:new St(y,T)},n.set(a,d),a.addEventListener("dispose",q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function yg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var pu=new Le,Jh=new zs(1,1),mu=new Ls,gu=new no,Au=new Os,Zh=[],jh=[],$h=new Float32Array(16),tu=new Float32Array(9),eu=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zh[s];if(r===void 0&&(r=new Float32Array(s),Zh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _a(i,t){let e=jh[t];e===void 0&&(e=new Int32Array(t),jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;eu.set(n),i.uniformMatrix2fv(this.addr,!1,eu),ge(e,n)}}function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;tu.set(n),i.uniformMatrix3fv(this.addr,!1,tu),ge(e,n)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),ge(e,n)}}function Tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function Ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jh.compareFunction=Rl,r=Jh):r=pu,e.setTexture2D(t||r,s)}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gu,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Au,s)}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mu,s)}function Og(i){switch(i){case 5126:return vg;case 35664:return _g;case 35665:return Mg;case 35666:return Sg;case 35674:return Eg;case 35675:return qg;case 35676:return bg;case 5124:case 35670:return Tg;case 35667:case 35671:return wg;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Ig;case 36294:return Pg;case 36295:return Ug;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Vg(i,t){i.uniform1fv(this.addr,t)}function kg(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function zg(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function Gg(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function Hg(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wg(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yg(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xg(i,t){i.uniform1iv(this.addr,t)}function Kg(i,t){i.uniform2iv(this.addr,t)}function Qg(i,t){i.uniform3iv(this.addr,t)}function Jg(i,t){i.uniform4iv(this.addr,t)}function Zg(i,t){i.uniform1uiv(this.addr,t)}function jg(i,t){i.uniform2uiv(this.addr,t)}function $g(i,t){i.uniform3uiv(this.addr,t)}function t0(i,t){i.uniform4uiv(this.addr,t)}function e0(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pu,r[o])}function n0(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gu,r[o])}function i0(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Au,r[o])}function s0(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mu,r[o])}function r0(i){switch(i){case 5126:return Vg;case 35664:return kg;case 35665:return zg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return Yg;case 5124:case 35670:return Xg;case 35667:case 35671:return Kg;case 35668:case 35672:return Qg;case 35669:case 35673:return Jg;case 5125:return Zg;case 36294:return jg;case 36295:return $g;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}var Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}},Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r0(e.type)}},Kl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function nu(i,t){i.seq.push(t),i.map[t.id]=t}function o0(i,t,e){let n=i.name,s=n.length;for(Wl.lastIndex=0;;){let r=Wl.exec(n),o=Wl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nu(e,c===void 0?new Yl(a,i,t):new Xl(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Kl(a),nu(e,h)),e=h}}}var cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);o0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function iu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var a0=37297,l0=0;function c0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var su=new Ot;function h0(i){Kt._getMatrix(su,Kt.workingColorSpace,i);let t=`mat3( ${su.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Is:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ru(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+c0(i.getShaderSource(t),a)}else return r}function u0(i,t){let e=h0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function d0(i,t){let e;switch(t){case Ah:e="Linear";break;case xh:e="Reinhard";break;case yh:e="Cineon";break;case vh:e="ACESFilmic";break;case Mh:e="AgX";break;case Sh:e="Neutral";break;case _h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ya=new L;function f0(){Kt.getLuminanceCoefficients(ya);let i=ya.x.toFixed(4),t=ya.y.toFixed(4),e=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function m0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function dr(i){return i!==""}function ou(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(A0,y0)}var x0=new Map;function y0(i,t){let e=Vt[t];if(e===void 0){let n=x0.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}var v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(i){return i.replace(v0,_0)}function _0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function M0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Al?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function S0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ai:case xi:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xi:t="ENVMAP_MODE_REFRACTION";break}return t}function q0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uo:t="ENVMAP_BLENDING_MULTIPLY";break;case mh:t="ENVMAP_BLENDING_MIX";break;case gh:t="ENVMAP_BLENDING_ADD";break}return t}function b0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function T0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=M0(e),c=S0(e),u=E0(e),h=q0(e),d=b0(e),p=p0(e),g=m0(r),x=s.createProgram(),m,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),f.length>0&&(f+=`
`)):(m=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),f=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cn?"#define TONE_MAPPING":"",e.toneMapping!==cn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==cn?d0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,u0("linearToOutputTexel",e.outputColorSpace),f0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=Ql(o),o=ou(o,e),o=au(o,e),a=Ql(a),a=ou(a,e),a=au(a,e),o=lu(o),a=lu(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=E+m+o,y=E+f+a,T=iu(s,s.VERTEX_SHADER,S),b=iu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(T)||"",Y=s.getShaderInfoLog(b)||"",K=O.trim(),U=G.trim(),k=Y.trim(),D=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,b);else{let Z=ru(s,T,"vertex"),et=ru(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+K+`
`+Z+`
`+et)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(U===""||k==="")&&(j=!1);j&&(C.diagnostics={runnable:D,programLog:K,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(T),s.deleteShader(b),F=new cs(s,x),q=g0(s,x)}let F;this.getUniforms=function(){return F===void 0&&I(this),F};let q;this.getAttributes=function(){return q===void 0&&I(this),q};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,a0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var w0=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zl(t),e.set(t,n)),n}},Zl=class{constructor(t){this.id=w0++,this.code=t,this.usedTimes=0}};function C0(i,t,e,n,s,r,o){let a=new Fs,l=new Jl,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(q){return c.add(q),q===0?"uv":`uv${q}`}function m(q,M,C,O,G){let Y=O.fog,K=G.geometry,U=q.isMeshStandardMaterial?O.environment:null,k=(q.isMeshStandardMaterial?e:t).get(q.envMap||U),D=k&&k.mapping===or?k.image.height:null,j=g[q.type];q.precision!==null&&(p=s.getMaxPrecision(q.precision),p!==q.precision&&console.warn("THREE.WebGLProgram.getParameters:",q.precision,"not supported, using",p,"instead."));let Z=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,et=Z!==void 0?Z.length:0,dt=0;K.morphAttributes.position!==void 0&&(dt=1),K.morphAttributes.normal!==void 0&&(dt=2),K.morphAttributes.color!==void 0&&(dt=3);let zt,Zt,Yt,X;if(j){let Jt=yn[j];zt=Jt.vertexShader,Zt=Jt.fragmentShader}else zt=q.vertexShader,Zt=q.fragmentShader,l.update(q),Yt=l.getVertexShaderID(q),X=l.getFragmentShaderID(q);let tt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),It=G.isInstancedMesh===!0,qt=G.isBatchedMesh===!0,Gt=!!q.map,Ae=!!q.matcap,w=!!k,ee=!!q.aoMap,Pt=!!q.lightMap,Ct=!!q.bumpMap,vt=!!q.normalMap,ne=!!q.displacementMap,_t=!!q.emissiveMap,Nt=!!q.metalnessMap,fe=!!q.roughnessMap,ut=q.anisotropy>0,_=q.clearcoat>0,A=q.dispersion>0,R=q.iridescence>0,H=q.sheen>0,Q=q.transmission>0,W=ut&&!!q.anisotropyMap,pt=_&&!!q.clearcoatMap,it=_&&!!q.clearcoatNormalMap,xt=_&&!!q.clearcoatRoughnessMap,ct=R&&!!q.iridescenceMap,$=R&&!!q.iridescenceThicknessMap,ot=H&&!!q.sheenColorMap,bt=H&&!!q.sheenRoughnessMap,At=!!q.specularMap,at=!!q.specularColorMap,Ft=!!q.specularIntensityMap,P=Q&&!!q.transmissionMap,rt=Q&&!!q.thicknessMap,lt=!!q.gradientMap,yt=!!q.alphaMap,nt=q.alphaTest>0,J=!!q.alphaHash,Et=!!q.extensions,Bt=cn;q.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let re={shaderID:j,shaderType:q.type,shaderName:q.name,vertexShader:zt,fragmentShader:Zt,defines:q.defines,customVertexShaderID:Yt,customFragmentShaderID:X,isRawShaderMaterial:q.isRawShaderMaterial===!0,glslVersion:q.glslVersion,precision:p,batching:qt,batchingColor:qt&&G._colorsTexture!==null,instancing:It,instancingColor:It&&G.instanceColor!==null,instancingMorph:It&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ui,alphaToCoverage:!!q.alphaToCoverage,map:Gt,matcap:Ae,envMap:w,envMapMode:w&&k.mapping,envMapCubeUVHeight:D,aoMap:ee,lightMap:Pt,bumpMap:Ct,normalMap:vt,displacementMap:d&&ne,emissiveMap:_t,normalMapObjectSpace:vt&&q.normalMapType===Th,normalMapTangentSpace:vt&&q.normalMapType===Cl,metalnessMap:Nt,roughnessMap:fe,anisotropy:ut,anisotropyMap:W,clearcoat:_,clearcoatMap:pt,clearcoatNormalMap:it,clearcoatRoughnessMap:xt,dispersion:A,iridescence:R,iridescenceMap:ct,iridescenceThicknessMap:$,sheen:H,sheenColorMap:ot,sheenRoughnessMap:bt,specularMap:At,specularColorMap:at,specularIntensityMap:Ft,transmission:Q,transmissionMap:P,thicknessMap:rt,gradientMap:lt,opaque:q.transparent===!1&&q.blending===ci&&q.alphaToCoverage===!1,alphaMap:yt,alphaTest:nt,alphaHash:J,combine:q.combine,mapUv:Gt&&x(q.map.channel),aoMapUv:ee&&x(q.aoMap.channel),lightMapUv:Pt&&x(q.lightMap.channel),bumpMapUv:Ct&&x(q.bumpMap.channel),normalMapUv:vt&&x(q.normalMap.channel),displacementMapUv:ne&&x(q.displacementMap.channel),emissiveMapUv:_t&&x(q.emissiveMap.channel),metalnessMapUv:Nt&&x(q.metalnessMap.channel),roughnessMapUv:fe&&x(q.roughnessMap.channel),anisotropyMapUv:W&&x(q.anisotropyMap.channel),clearcoatMapUv:pt&&x(q.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(q.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&x(q.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&x(q.iridescenceMap.channel),iridescenceThicknessMapUv:$&&x(q.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&x(q.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(q.sheenRoughnessMap.channel),specularMapUv:At&&x(q.specularMap.channel),specularColorMapUv:at&&x(q.specularColorMap.channel),specularIntensityMapUv:Ft&&x(q.specularIntensityMap.channel),transmissionMapUv:P&&x(q.transmissionMap.channel),thicknessMapUv:rt&&x(q.thicknessMap.channel),alphaMapUv:yt&&x(q.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(vt||ut),vertexColors:q.vertexColors,vertexAlphas:q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!K.attributes.uv&&(Gt||yt),fog:!!Y,useFog:q.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:q.flatShading===!0&&q.wireframe===!1,sizeAttenuation:q.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:mt,skinning:G.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:q.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Gt&&q.map.isVideoTexture===!0&&Kt.getTransfer(q.map.colorSpace)===jt,decodeVideoTextureEmissive:_t&&q.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(q.emissiveMap.colorSpace)===jt,premultipliedAlpha:q.premultipliedAlpha,doubleSided:q.side===Ne,flipSided:q.side===Me,useDepthPacking:q.depthPacking>=0,depthPacking:q.depthPacking||0,index0AttributeName:q.index0AttributeName,extensionClipCullDistance:Et&&q.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&q.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:q.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function f(q){let M=[];if(q.shaderID?M.push(q.shaderID):(M.push(q.customVertexShaderID),M.push(q.customFragmentShaderID)),q.defines!==void 0)for(let C in q.defines)M.push(C),M.push(q.defines[C]);return q.isRawShaderMaterial===!1&&(E(M,q),S(M,q),M.push(i.outputColorSpace)),M.push(q.customProgramCacheKey),M.join()}function E(q,M){q.push(M.precision),q.push(M.outputColorSpace),q.push(M.envMapMode),q.push(M.envMapCubeUVHeight),q.push(M.mapUv),q.push(M.alphaMapUv),q.push(M.lightMapUv),q.push(M.aoMapUv),q.push(M.bumpMapUv),q.push(M.normalMapUv),q.push(M.displacementMapUv),q.push(M.emissiveMapUv),q.push(M.metalnessMapUv),q.push(M.roughnessMapUv),q.push(M.anisotropyMapUv),q.push(M.clearcoatMapUv),q.push(M.clearcoatNormalMapUv),q.push(M.clearcoatRoughnessMapUv),q.push(M.iridescenceMapUv),q.push(M.iridescenceThicknessMapUv),q.push(M.sheenColorMapUv),q.push(M.sheenRoughnessMapUv),q.push(M.specularMapUv),q.push(M.specularColorMapUv),q.push(M.specularIntensityMapUv),q.push(M.transmissionMapUv),q.push(M.thicknessMapUv),q.push(M.combine),q.push(M.fogExp2),q.push(M.sizeAttenuation),q.push(M.morphTargetsCount),q.push(M.morphAttributeCount),q.push(M.numDirLights),q.push(M.numPointLights),q.push(M.numSpotLights),q.push(M.numSpotLightMaps),q.push(M.numHemiLights),q.push(M.numRectAreaLights),q.push(M.numDirLightShadows),q.push(M.numPointLightShadows),q.push(M.numSpotLightShadows),q.push(M.numSpotLightShadowsWithMaps),q.push(M.numLightProbes),q.push(M.shadowMapType),q.push(M.toneMapping),q.push(M.numClippingPlanes),q.push(M.numClipIntersection),q.push(M.depthPacking)}function S(q,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),q.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),q.push(a.mask)}function y(q){let M=g[q.type],C;if(M){let O=yn[M];C=Nh.clone(O.uniforms)}else C=q.uniforms;return C}function T(q,M){let C;for(let O=0,G=u.length;O<G;O++){let Y=u[O];if(Y.cacheKey===M){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new T0(i,M,q,r),u.push(C)),C}function b(q){if(--q.usedTimes===0){let M=u.indexOf(q);u[M]=u[u.length-1],u.pop(),q.destroy()}}function I(q){l.remove(q)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:I,programs:u,dispose:F}}function R0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,p,g,x,m){let f=i[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=x,f.group=m),t++,f}function a(h,d,p,g,x,m){let f=o(h,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(h,d,p,g,x,m){let f=o(h,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,d){e.length>1&&e.sort(h||I0),n.length>1&&n.sort(d||hu),s.length>1&&s.sort(d||hu)}function u(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function P0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new uu,i.set(n,[o])):s>=r.length?(o=new uu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function U0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Lt};break;case"SpotLight":e={position:new L,direction:new L,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function L0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F0=0;function D0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B0(i){let t=new U0,e=L0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new $t,o=new $t;function a(c){let u=0,h=0,d=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,E=0,S=0,y=0,T=0,b=0,I=0;c.sort(D0);for(let q=0,M=c.length;q<M;q++){let C=c[q],O=C.color,G=C.intensity,Y=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=O.r*G,h+=O.g*G,d+=O.b*G;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],G);I++}else if(C.isDirectionalLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,D=e.get(C);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=C.shadow.matrix,E++}n.directional[p]=U,p++}else if(C.isSpotLight){let U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(O).multiplyScalar(G),U.distance=Y,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[x]=U;let k=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,k.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[x]=k.matrix,C.castShadow){let D=e.get(C);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=K,y++}x++}else if(C.isRectAreaLight){let U=t.get(C);U.color.copy(O).multiplyScalar(G),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let k=C.shadow,D=e.get(C);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=U,g++}else if(C.isHemisphereLight){let U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(G),U.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[f]=U,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==f||F.numDirectionalShadows!==E||F.numPointShadows!==S||F.numSpotShadows!==y||F.numSpotMaps!==T||F.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=I,F.directionalLength=p,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=f,F.numDirectionalShadows=E,F.numPointShadows=S,F.numSpotShadows=y,F.numSpotMaps=T,F.numLightProbes=I,n.version=F0++)}function l(c,u){let h=0,d=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){let S=c[f];if(S.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(S.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function du(i){let t=new B0(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function N0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new du(i),t.set(s,[a])):r>=o.length?(a=new du(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var O0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function k0(i,t,e){let n=new Qi,s=new St,r=new St,o=new ue,a=new fo({depthPacking:bh}),l=new po,c={},u=e.maxTextureSize,h={[Pn]:Me,[Me]:Pn,[Ne]:Ne},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:O0,fragmentShader:V0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new We;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let f=this.type;this.render=function(b,I,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let q=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ln),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=f!==xn&&this.type===xn,Y=f===xn&&this.type!==xn;for(let K=0,U=b.length;K<U;K++){let k=b[K],D=k.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let j=D.getFrameExtents();if(s.multiply(j),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,D.mapSize.y=r.y)),D.map===null||G===!0||Y===!0){let et=this.type!==xn?{minFilter:ve,magFilter:ve}:{};D.map!==null&&D.map.dispose(),D.map=new mn(s.x,s.y,et),D.map.texture.name=k.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let Z=D.getViewportCount();for(let et=0;et<Z;et++){let dt=D.getViewport(et);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),O.viewport(o),D.updateMatrices(k,et),n=D.getFrustum(),y(I,F,D.camera,k,this.type)}D.isPointLightShadow!==!0&&this.type===xn&&E(D,F),D.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(q,M,C)};function E(b,I){let F=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new mn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(I,null,F,d,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(I,null,F,p,x,null)}function S(b,I,F,q){let M=null,C=F.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)M=C;else if(M=F.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=M.uuid,G=I.uuid,Y=c[O];Y===void 0&&(Y={},c[O]=Y);let K=Y[G];K===void 0&&(K=M.clone(),Y[G]=K,I.addEventListener("dispose",T)),M=K}if(M.visible=I.visible,M.wireframe=I.wireframe,q===xn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:h[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=F}return M}function y(b,I,F,q,M){if(b.visible===!1)return;if(b.layers.test(I.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===xn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld);let G=t.update(b),Y=b.material;if(Array.isArray(Y)){let K=G.groups;for(let U=0,k=K.length;U<k;U++){let D=K[U],j=Y[D.materialIndex];if(j&&j.visible){let Z=S(b,j,q,M);b.onBeforeShadow(i,b,I,F,G,Z,D),i.renderBufferDirect(F,null,G,Z,b,D),b.onAfterShadow(i,b,I,F,G,Z,D)}}}else if(Y.visible){let K=S(b,Y,q,M);b.onBeforeShadow(i,b,I,F,G,K,null),i.renderBufferDirect(F,null,G,K,b,null),b.onAfterShadow(i,b,I,F,G,K,null)}}let O=b.children;for(let G=0,Y=O.length;G<Y;G++)y(O[G],I,F,q,M)}function T(b){b.target.removeEventListener("dispose",T);for(let F in c){let q=c[F],M=b.target.uuid;M in q&&(q[M].dispose(),delete q[M])}}}var z0={[bo]:To,[wo]:Io,[Co]:Po,[hi]:Ro,[To]:bo,[Io]:wo,[Po]:Co,[Ro]:hi};function G0(i,t){function e(){let P=!1,rt=new ue,lt=null,yt=new ue(0,0,0,0);return{setMask:function(nt){lt!==nt&&!P&&(i.colorMask(nt,nt,nt,nt),lt=nt)},setLocked:function(nt){P=nt},setClear:function(nt,J,Et,Bt,re){re===!0&&(nt*=Bt,J*=Bt,Et*=Bt),rt.set(nt,J,Et,Bt),yt.equals(rt)===!1&&(i.clearColor(nt,J,Et,Bt),yt.copy(rt))},reset:function(){P=!1,lt=null,yt.set(-1,0,0,0)}}}function n(){let P=!1,rt=!1,lt=null,yt=null,nt=null;return{setReversed:function(J){if(rt!==J){let Et=t.get("EXT_clip_control");J?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),rt=J;let Bt=nt;nt=null,this.setClear(Bt)}},getReversed:function(){return rt},setTest:function(J){J?tt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(J){lt!==J&&!P&&(i.depthMask(J),lt=J)},setFunc:function(J){if(rt&&(J=z0[J]),yt!==J){switch(J){case bo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case hi:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=J}},setLocked:function(J){P=J},setClear:function(J){nt!==J&&(rt&&(J=1-J),i.clearDepth(J),nt=J)},reset:function(){P=!1,lt=null,yt=null,nt=null,rt=!1}}}function s(){let P=!1,rt=null,lt=null,yt=null,nt=null,J=null,Et=null,Bt=null,re=null;return{setTest:function(Jt){P||(Jt?tt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Jt){rt!==Jt&&!P&&(i.stencilMask(Jt),rt=Jt)},setFunc:function(Jt,_n,fn){(lt!==Jt||yt!==_n||nt!==fn)&&(i.stencilFunc(Jt,_n,fn),lt=Jt,yt=_n,nt=fn)},setOp:function(Jt,_n,fn){(J!==Jt||Et!==_n||Bt!==fn)&&(i.stencilOp(Jt,_n,fn),J=Jt,Et=_n,Bt=fn)},setLocked:function(Jt){P=Jt},setClear:function(Jt){re!==Jt&&(i.clearStencil(Jt),re=Jt)},reset:function(){P=!1,rt=null,lt=null,yt=null,nt=null,J=null,Et=null,Bt=null,re=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,E=null,S=null,y=null,T=null,b=null,I=new Lt(0,0,0),F=0,q=!1,M=null,C=null,O=null,G=null,Y=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(D)[1]),U=k>=1):D.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),U=k>=2);let j=null,Z={},et=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),zt=new ue().fromArray(et),Zt=new ue().fromArray(dt);function Yt(P,rt,lt,yt){let nt=new Uint8Array(4),J=i.createTexture();i.bindTexture(P,J),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<lt;Et++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(rt+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return J}let X={};X[i.TEXTURE_2D]=Yt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(hi),Ct(!1),vt(gl),tt(i.CULL_FACE),ee(Ln);function tt(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function mt(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function It(P,rt){return h[P]!==rt?(i.bindFramebuffer(P,rt),h[P]=rt,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=rt),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function qt(P,rt){let lt=p,yt=!1;if(P){lt=d.get(rt),lt===void 0&&(lt=[],d.set(rt,lt));let nt=P.textures;if(lt.length!==nt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Et=nt.length;J<Et;J++)lt[J]=i.COLOR_ATTACHMENT0+J;lt.length=nt.length,yt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(lt)}function Gt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let Ae={[Yn]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[$c]:i.FUNC_REVERSE_SUBTRACT};Ae[th]=i.MIN,Ae[eh]=i.MAX;let w={[nh]:i.ZERO,[ih]:i.ONE,[sh]:i.SRC_COLOR,[Qr]:i.SRC_ALPHA,[hh]:i.SRC_ALPHA_SATURATE,[lh]:i.DST_COLOR,[oh]:i.DST_ALPHA,[rh]:i.ONE_MINUS_SRC_COLOR,[Jr]:i.ONE_MINUS_SRC_ALPHA,[ch]:i.ONE_MINUS_DST_COLOR,[ah]:i.ONE_MINUS_DST_ALPHA,[uh]:i.CONSTANT_COLOR,[dh]:i.ONE_MINUS_CONSTANT_COLOR,[fh]:i.CONSTANT_ALPHA,[ph]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(P,rt,lt,yt,nt,J,Et,Bt,re,Jt){if(P===Ln){x===!0&&(mt(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),P!==Zc){if(P!==m||Jt!==q){if((f!==Yn||y!==Yn)&&(i.blendEquation(i.FUNC_ADD),f=Yn,y=Yn),Jt)switch(P){case ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}E=null,S=null,T=null,b=null,I.set(0,0,0),F=0,m=P,q=Jt}return}nt=nt||rt,J=J||lt,Et=Et||yt,(rt!==f||nt!==y)&&(i.blendEquationSeparate(Ae[rt],Ae[nt]),f=rt,y=nt),(lt!==E||yt!==S||J!==T||Et!==b)&&(i.blendFuncSeparate(w[lt],w[yt],w[J],w[Et]),E=lt,S=yt,T=J,b=Et),(Bt.equals(I)===!1||re!==F)&&(i.blendColor(Bt.r,Bt.g,Bt.b,re),I.copy(Bt),F=re),m=P,q=!1}function Pt(P,rt){P.side===Ne?mt(i.CULL_FACE):tt(i.CULL_FACE);let lt=P.side===Me;rt&&(lt=!lt),Ct(lt),P.blending===ci&&P.transparent===!1?ee(Ln):ee(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let yt=P.stencilWrite;a.setTest(yt),yt&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function vt(P){P!==Qc?(tt(i.CULL_FACE),P!==C&&(P===gl?i.cullFace(i.BACK):P===Jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),C=P}function ne(P){P!==O&&(U&&i.lineWidth(P),O=P)}function _t(P,rt,lt){P?(tt(i.POLYGON_OFFSET_FILL),(G!==rt||Y!==lt)&&(i.polygonOffset(rt,lt),G=rt,Y=lt)):mt(i.POLYGON_OFFSET_FILL)}function Nt(P){P?tt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function fe(P){P===void 0&&(P=i.TEXTURE0+K-1),j!==P&&(i.activeTexture(P),j=P)}function ut(P,rt,lt){lt===void 0&&(j===null?lt=i.TEXTURE0+K-1:lt=j);let yt=Z[lt];yt===void 0&&(yt={type:void 0,texture:void 0},Z[lt]=yt),(yt.type!==P||yt.texture!==rt)&&(j!==lt&&(i.activeTexture(lt),j=lt),i.bindTexture(P,rt||X[P]),yt.type=P,yt.texture=rt)}function _(){let P=Z[j];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function H(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function it(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xt(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ct(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(P){zt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),zt.copy(P))}function bt(P){Zt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Zt.copy(P))}function At(P,rt){let lt=c.get(rt);lt===void 0&&(lt=new WeakMap,c.set(rt,lt));let yt=lt.get(P);yt===void 0&&(yt=i.getUniformBlockIndex(rt,P.name),lt.set(P,yt))}function at(P,rt){let yt=c.get(rt).get(P);l.get(rt)!==yt&&(i.uniformBlockBinding(rt,yt,P.__bindingPointIndex),l.set(rt,yt))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,Z={},h={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,E=null,S=null,y=null,T=null,b=null,I=new Lt(0,0,0),F=0,q=!1,M=null,C=null,O=null,G=null,Y=null,zt.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:mt,bindFramebuffer:It,drawBuffers:qt,useProgram:Gt,setBlending:ee,setMaterial:Pt,setFlipSided:Ct,setCullFace:vt,setLineWidth:ne,setPolygonOffset:_t,setScissorTest:Nt,activeTexture:fe,bindTexture:ut,unbindTexture:_,compressedTexImage2D:A,compressedTexImage3D:R,texImage2D:ct,texImage3D:$,updateUBOMapping:At,uniformBlockBinding:at,texStorage2D:it,texStorage3D:xt,texSubImage2D:H,texSubImage3D:Q,compressedTexSubImage2D:W,compressedTexSubImage3D:pt,scissor:ot,viewport:bt,reset:Ft}}function H0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,A){return p?new OffscreenCanvas(_,A):Us("canvas")}function x(_,A,R){let H=1,Q=ut(_);if((Q.width>R||Q.height>R)&&(H=R/Math.max(Q.width,Q.height)),H<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let W=Math.floor(H*Q.width),pt=Math.floor(H*Q.height);h===void 0&&(h=g(W,pt));let it=A?g(W,pt):h;return it.width=W,it.height=pt,it.getContext("2d").drawImage(_,0,0,W,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+W+"x"+pt+")."),it}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),_;return _}function m(_){return _.generateMipmaps}function f(_){i.generateMipmap(_)}function E(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(_,A,R,H,Q=!1){if(_!==null){if(i[_]!==void 0)return i[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let W=A;if(A===i.RED&&(R===i.FLOAT&&(W=i.R32F),R===i.HALF_FLOAT&&(W=i.R16F),R===i.UNSIGNED_BYTE&&(W=i.R8)),A===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(W=i.R8UI),R===i.UNSIGNED_SHORT&&(W=i.R16UI),R===i.UNSIGNED_INT&&(W=i.R32UI),R===i.BYTE&&(W=i.R8I),R===i.SHORT&&(W=i.R16I),R===i.INT&&(W=i.R32I)),A===i.RG&&(R===i.FLOAT&&(W=i.RG32F),R===i.HALF_FLOAT&&(W=i.RG16F),R===i.UNSIGNED_BYTE&&(W=i.RG8)),A===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(W=i.RG8UI),R===i.UNSIGNED_SHORT&&(W=i.RG16UI),R===i.UNSIGNED_INT&&(W=i.RG32UI),R===i.BYTE&&(W=i.RG8I),R===i.SHORT&&(W=i.RG16I),R===i.INT&&(W=i.RG32I)),A===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(W=i.RGB8UI),R===i.UNSIGNED_SHORT&&(W=i.RGB16UI),R===i.UNSIGNED_INT&&(W=i.RGB32UI),R===i.BYTE&&(W=i.RGB8I),R===i.SHORT&&(W=i.RGB16I),R===i.INT&&(W=i.RGB32I)),A===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),R===i.UNSIGNED_INT&&(W=i.RGBA32UI),R===i.BYTE&&(W=i.RGBA8I),R===i.SHORT&&(W=i.RGBA16I),R===i.INT&&(W=i.RGBA32I)),A===i.RGB&&(R===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),A===i.RGBA){let pt=Q?Is:Kt.getTransfer(H);R===i.FLOAT&&(W=i.RGBA32F),R===i.HALF_FLOAT&&(W=i.RGBA16F),R===i.UNSIGNED_BYTE&&(W=pt===jt?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function y(_,A){let R;return _?A===null||A===ti||A===is?R=i.DEPTH24_STENCIL8:A===un?R=i.DEPTH32F_STENCIL8:A===es&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ti||A===is?R=i.DEPTH_COMPONENT24:A===un?R=i.DEPTH_COMPONENT32F:A===es&&(R=i.DEPTH_COMPONENT16),R}function T(_,A){return m(_)===!0||_.isFramebufferTexture&&_.minFilter!==ve&&_.minFilter!==an?Math.log2(Math.max(A.width,A.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?A.mipmaps.length:1}function b(_){let A=_.target;A.removeEventListener("dispose",b),F(A),A.isVideoTexture&&u.delete(A)}function I(_){let A=_.target;A.removeEventListener("dispose",I),M(A)}function F(_){let A=n.get(_);if(A.__webglInit===void 0)return;let R=_.source,H=d.get(R);if(H){let Q=H[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&q(_),Object.keys(H).length===0&&d.delete(R)}n.remove(_)}function q(_){let A=n.get(_);i.deleteTexture(A.__webglTexture);let R=_.source,H=d.get(R);delete H[A.__cacheKey],o.memory.textures--}function M(_){let A=n.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),n.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(A.__webglFramebuffer[H]))for(let Q=0;Q<A.__webglFramebuffer[H].length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[H][Q]);else i.deleteFramebuffer(A.__webglFramebuffer[H]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[H])}else{if(Array.isArray(A.__webglFramebuffer))for(let H=0;H<A.__webglFramebuffer.length;H++)i.deleteFramebuffer(A.__webglFramebuffer[H]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let H=0;H<A.__webglColorRenderbuffer.length;H++)A.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[H]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let R=_.textures;for(let H=0,Q=R.length;H<Q;H++){let W=n.get(R[H]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(R[H])}n.remove(_)}let C=0;function O(){C=0}function G(){let _=C;return _>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+s.maxTextures),C+=1,_}function Y(_){let A=[];return A.push(_.wrapS),A.push(_.wrapT),A.push(_.wrapR||0),A.push(_.magFilter),A.push(_.minFilter),A.push(_.anisotropy),A.push(_.internalFormat),A.push(_.format),A.push(_.type),A.push(_.generateMipmaps),A.push(_.premultiplyAlpha),A.push(_.flipY),A.push(_.unpackAlignment),A.push(_.colorSpace),A.join()}function K(_,A){let R=n.get(_);if(_.isVideoTexture&&Nt(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&R.__version!==_.version){let H=_.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(R,_,A);return}}else _.isExternalTexture&&(R.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+A)}function U(_,A){let R=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&R.__version!==_.version){X(R,_,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+A)}function k(_,A){let R=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&R.__version!==_.version){X(R,_,A);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+A)}function D(_,A){let R=n.get(_);if(_.version>0&&R.__version!==_.version){tt(R,_,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+A)}let j={[Zr]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},Z={[ve]:i.NEAREST,[Eh]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},et={[wh]:i.NEVER,[Lh]:i.ALWAYS,[Ch]:i.LESS,[Rl]:i.LEQUAL,[Rh]:i.EQUAL,[Uh]:i.GEQUAL,[Ih]:i.GREATER,[Ph]:i.NOTEQUAL};function dt(_,A){if(A.type===un&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===an||A.magFilter===Do||A.magFilter===ar||A.magFilter===$n||A.minFilter===an||A.minFilter===Do||A.minFilter===ar||A.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(_,i.TEXTURE_WRAP_S,j[A.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,j[A.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,j[A.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,Z[A.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,Z[A.minFilter]),A.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,et[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ve||A.minFilter!==ar&&A.minFilter!==$n||A.type===un&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");i.texParameterf(_,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function zt(_,A){let R=!1;_.__webglInit===void 0&&(_.__webglInit=!0,A.addEventListener("dispose",b));let H=A.source,Q=d.get(H);Q===void 0&&(Q={},d.set(H,Q));let W=Y(A);if(W!==_.__cacheKey){Q[W]===void 0&&(Q[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),Q[W].usedTimes++;let pt=Q[_.__cacheKey];pt!==void 0&&(Q[_.__cacheKey].usedTimes--,pt.usedTimes===0&&q(A)),_.__cacheKey=W,_.__webglTexture=Q[W].texture}return R}function Zt(_,A,R){return Math.floor(Math.floor(_/R)/A)}function Yt(_,A,R,H){let W=_.updateRanges;if(W.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,R,H,A.data);else{W.sort(($,ot)=>$.start-ot.start);let pt=0;for(let $=1;$<W.length;$++){let ot=W[pt],bt=W[$],At=ot.start+ot.count,at=Zt(bt.start,A.width,4),Ft=Zt(ot.start,A.width,4);bt.start<=At+1&&at===Ft&&Zt(bt.start+bt.count-1,A.width,4)===at?ot.count=Math.max(ot.count,bt.start+bt.count-ot.start):(++pt,W[pt]=bt)}W.length=pt+1;let it=i.getParameter(i.UNPACK_ROW_LENGTH),xt=i.getParameter(i.UNPACK_SKIP_PIXELS),ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let $=0,ot=W.length;$<ot;$++){let bt=W[$],At=Math.floor(bt.start/4),at=Math.ceil(bt.count/4),Ft=At%A.width,P=Math.floor(At/A.width),rt=at,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),e.texSubImage2D(i.TEXTURE_2D,0,Ft,P,rt,lt,R,H,A.data)}_.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function X(_,A,R){let H=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(H=i.TEXTURE_3D);let Q=zt(_,A),W=A.source;e.bindTexture(H,_.__webglTexture,i.TEXTURE0+R);let pt=n.get(W);if(W.version!==pt.__version||Q===!0){e.activeTexture(i.TEXTURE0+R);let it=Kt.getPrimaries(Kt.workingColorSpace),xt=A.colorSpace===Fn?null:Kt.getPrimaries(A.colorSpace),ct=A.colorSpace===Fn||it===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let $=x(A.image,!1,s.maxTextureSize);$=fe(A,$);let ot=r.convert(A.format,A.colorSpace),bt=r.convert(A.type),At=S(A.internalFormat,ot,bt,A.colorSpace,A.isVideoTexture);dt(H,A);let at,Ft=A.mipmaps,P=A.isVideoTexture!==!0,rt=pt.__version===void 0||Q===!0,lt=W.dataReady,yt=T(A,$);if(A.isDepthTexture)At=y(A.format===ss,A.type),rt&&(P?e.texStorage2D(i.TEXTURE_2D,1,At,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,At,$.width,$.height,0,ot,bt,null));else if(A.isDataTexture)if(Ft.length>0){P&&rt&&e.texStorage2D(i.TEXTURE_2D,yt,At,Ft[0].width,Ft[0].height);for(let nt=0,J=Ft.length;nt<J;nt++)at=Ft[nt],P?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at.width,at.height,ot,bt,at.data):e.texImage2D(i.TEXTURE_2D,nt,At,at.width,at.height,0,ot,bt,at.data);A.generateMipmaps=!1}else P?(rt&&e.texStorage2D(i.TEXTURE_2D,yt,At,$.width,$.height),lt&&Yt(A,$,ot,bt)):e.texImage2D(i.TEXTURE_2D,0,At,$.width,$.height,0,ot,bt,$.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){P&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,At,Ft[0].width,Ft[0].height,$.depth);for(let nt=0,J=Ft.length;nt<J;nt++)if(at=Ft[nt],A.format!==$e)if(ot!==null)if(P){if(lt)if(A.layerUpdates.size>0){let Et=Ol(at.width,at.height,A.format,A.type);for(let Bt of A.layerUpdates){let re=at.data.subarray(Bt*Et/at.data.BYTES_PER_ELEMENT,(Bt+1)*Et/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Bt,at.width,at.height,1,ot,re)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,at.width,at.height,$.depth,ot,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,At,at.width,at.height,$.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,at.width,at.height,$.depth,ot,bt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,At,at.width,at.height,$.depth,0,ot,bt,at.data)}else{P&&rt&&e.texStorage2D(i.TEXTURE_2D,yt,At,Ft[0].width,Ft[0].height);for(let nt=0,J=Ft.length;nt<J;nt++)at=Ft[nt],A.format!==$e?ot!==null?P?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,at.width,at.height,ot,at.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,At,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at.width,at.height,ot,bt,at.data):e.texImage2D(i.TEXTURE_2D,nt,At,at.width,at.height,0,ot,bt,at.data)}else if(A.isDataArrayTexture)if(P){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,At,$.width,$.height,$.depth),lt)if(A.layerUpdates.size>0){let nt=Ol($.width,$.height,A.format,A.type);for(let J of A.layerUpdates){let Et=$.data.subarray(J*nt/$.data.BYTES_PER_ELEMENT,(J+1)*nt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,$.width,$.height,1,ot,bt,Et)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ot,bt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,$.width,$.height,$.depth,0,ot,bt,$.data);else if(A.isData3DTexture)P?(rt&&e.texStorage3D(i.TEXTURE_3D,yt,At,$.width,$.height,$.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ot,bt,$.data)):e.texImage3D(i.TEXTURE_3D,0,At,$.width,$.height,$.depth,0,ot,bt,$.data);else if(A.isFramebufferTexture){if(rt)if(P)e.texStorage2D(i.TEXTURE_2D,yt,At,$.width,$.height);else{let nt=$.width,J=$.height;for(let Et=0;Et<yt;Et++)e.texImage2D(i.TEXTURE_2D,Et,At,nt,J,0,ot,bt,null),nt>>=1,J>>=1}}else if(Ft.length>0){if(P&&rt){let nt=ut(Ft[0]);e.texStorage2D(i.TEXTURE_2D,yt,At,nt.width,nt.height)}for(let nt=0,J=Ft.length;nt<J;nt++)at=Ft[nt],P?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ot,bt,at):e.texImage2D(i.TEXTURE_2D,nt,At,ot,bt,at);A.generateMipmaps=!1}else if(P){if(rt){let nt=ut($);e.texStorage2D(i.TEXTURE_2D,yt,At,nt.width,nt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,bt,$)}else e.texImage2D(i.TEXTURE_2D,0,At,ot,bt,$);m(A)&&f(H),pt.__version=W.version,A.onUpdate&&A.onUpdate(A)}_.__version=A.version}function tt(_,A,R){if(A.image.length!==6)return;let H=zt(_,A),Q=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+R);let W=n.get(Q);if(Q.version!==W.__version||H===!0){e.activeTexture(i.TEXTURE0+R);let pt=Kt.getPrimaries(Kt.workingColorSpace),it=A.colorSpace===Fn?null:Kt.getPrimaries(A.colorSpace),xt=A.colorSpace===Fn||pt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let ct=A.isCompressedTexture||A.image[0].isCompressedTexture,$=A.image[0]&&A.image[0].isDataTexture,ot=[];for(let J=0;J<6;J++)!ct&&!$?ot[J]=x(A.image[J],!0,s.maxCubemapSize):ot[J]=$?A.image[J].image:A.image[J],ot[J]=fe(A,ot[J]);let bt=ot[0],At=r.convert(A.format,A.colorSpace),at=r.convert(A.type),Ft=S(A.internalFormat,At,at,A.colorSpace),P=A.isVideoTexture!==!0,rt=W.__version===void 0||H===!0,lt=Q.dataReady,yt=T(A,bt);dt(i.TEXTURE_CUBE_MAP,A);let nt;if(ct){P&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Ft,bt.width,bt.height);for(let J=0;J<6;J++){nt=ot[J].mipmaps;for(let Et=0;Et<nt.length;Et++){let Bt=nt[Et];A.format!==$e?At!==null?P?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,0,0,Bt.width,Bt.height,At,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,Ft,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,0,0,Bt.width,Bt.height,At,at,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et,Ft,Bt.width,Bt.height,0,At,at,Bt.data)}}}else{if(nt=A.mipmaps,P&&rt){nt.length>0&&yt++;let J=ut(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Ft,J.width,J.height)}for(let J=0;J<6;J++)if($){P?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ot[J].width,ot[J].height,At,at,ot[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ft,ot[J].width,ot[J].height,0,At,at,ot[J].data);for(let Et=0;Et<nt.length;Et++){let re=nt[Et].image[J].image;P?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,0,0,re.width,re.height,At,at,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,Ft,re.width,re.height,0,At,at,re.data)}}else{P?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,At,at,ot[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ft,At,at,ot[J]);for(let Et=0;Et<nt.length;Et++){let Bt=nt[Et];P?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,0,0,At,at,Bt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Et+1,Ft,At,at,Bt.image[J])}}}m(A)&&f(i.TEXTURE_CUBE_MAP),W.__version=Q.version,A.onUpdate&&A.onUpdate(A)}_.__version=A.version}function mt(_,A,R,H,Q,W){let pt=r.convert(R.format,R.colorSpace),it=r.convert(R.type),xt=S(R.internalFormat,pt,it,R.colorSpace),ct=n.get(A),$=n.get(R);if($.__renderTarget=A,!ct.__hasExternalTextures){let ot=Math.max(1,A.width>>W),bt=Math.max(1,A.height>>W);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,W,xt,ot,bt,A.depth,0,pt,it,null):e.texImage2D(Q,W,xt,ot,bt,0,pt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,_),_t(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,Q,$.__webglTexture,0,ne(A)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,Q,$.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(_,A,R){if(i.bindRenderbuffer(i.RENDERBUFFER,_),A.depthBuffer){let H=A.depthTexture,Q=H&&H.isDepthTexture?H.type:null,W=y(A.stencilBuffer,Q),pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=ne(A);_t(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,W,A.width,A.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,W,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,W,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,_)}else{let H=A.textures;for(let Q=0;Q<H.length;Q++){let W=H[Q],pt=r.convert(W.format,W.colorSpace),it=r.convert(W.type),xt=S(W.internalFormat,pt,it,W.colorSpace),ct=ne(A);R&&_t(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,xt,A.width,A.height):_t(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,xt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(_,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,_),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(A.depthTexture);H.__renderTarget=A,(!H.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),K(A.depthTexture,0);let Q=H.__webglTexture,W=ne(A);if(A.depthTexture.format===zi)_t(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(A.depthTexture.format===ss)_t(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Gt(_){let A=n.get(_),R=_.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==_.depthTexture){let H=_.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),H){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,H.removeEventListener("dispose",Q)};H.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=H}if(_.depthTexture&&!A.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");let H=_.texture.mipmaps;H&&H.length>0?qt(A.__webglFramebuffer[0],_):qt(A.__webglFramebuffer,_)}else if(R){A.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[H]),A.__webglDepthbuffer[H]===void 0)A.__webglDepthbuffer[H]=i.createRenderbuffer(),It(A.__webglDepthbuffer[H],_,!1);else{let Q=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=A.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,W)}}else{let H=_.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),It(A.__webglDepthbuffer,_,!1);else{let Q=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,W)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(_,A,R){let H=n.get(_);A!==void 0&&mt(H.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&Gt(_)}function w(_){let A=_.texture,R=n.get(_),H=n.get(A);_.addEventListener("dispose",I);let Q=_.textures,W=_.isWebGLCubeRenderTarget===!0,pt=Q.length>1;if(pt||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=A.version,o.memory.textures++),W){R.__webglFramebuffer=[];for(let it=0;it<6;it++)if(A.mipmaps&&A.mipmaps.length>0){R.__webglFramebuffer[it]=[];for(let xt=0;xt<A.mipmaps.length;xt++)R.__webglFramebuffer[it][xt]=i.createFramebuffer()}else R.__webglFramebuffer[it]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){R.__webglFramebuffer=[];for(let it=0;it<A.mipmaps.length;it++)R.__webglFramebuffer[it]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(pt)for(let it=0,xt=Q.length;it<xt;it++){let ct=n.get(Q[it]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(_.samples>0&&_t(_)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let it=0;it<Q.length;it++){let xt=Q[it];R.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[it]);let ct=r.convert(xt.format,xt.colorSpace),$=r.convert(xt.type),ot=S(xt.internalFormat,ct,$,xt.colorSpace,_.isXRRenderTarget===!0),bt=ne(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,ot,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,R.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),It(R.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),dt(i.TEXTURE_CUBE_MAP,A);for(let it=0;it<6;it++)if(A.mipmaps&&A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)mt(R.__webglFramebuffer[it][xt],_,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt);else mt(R.__webglFramebuffer[it],_,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(A)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let it=0,xt=Q.length;it<xt;it++){let ct=Q[it],$=n.get(ct),ot=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(ot=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),dt(ot,ct),mt(R.__webglFramebuffer,_,ct,i.COLOR_ATTACHMENT0+it,ot,0),m(ct)&&f(ot)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(it=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,H.__webglTexture),dt(it,A),A.mipmaps&&A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)mt(R.__webglFramebuffer[xt],_,A,i.COLOR_ATTACHMENT0,it,xt);else mt(R.__webglFramebuffer,_,A,i.COLOR_ATTACHMENT0,it,0);m(A)&&f(it),e.unbindTexture()}_.depthBuffer&&Gt(_)}function ee(_){let A=_.textures;for(let R=0,H=A.length;R<H;R++){let Q=A[R];if(m(Q)){let W=E(_),pt=n.get(Q).__webglTexture;e.bindTexture(W,pt),f(W),e.unbindTexture()}}}let Pt=[],Ct=[];function vt(_){if(_.samples>0){if(_t(_)===!1){let A=_.textures,R=_.width,H=_.height,Q=i.COLOR_BUFFER_BIT,W=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(_),it=A.length>1;if(it)for(let ct=0;ct<A.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer);let xt=_.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ct=0;ct<A.length;ct++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ct]);let $=n.get(A[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,R,H,0,0,R,H,Q,i.NEAREST),l===!0&&(Pt.length=0,Ct.length=0,Pt.push(i.COLOR_ATTACHMENT0+ct),_.depthBuffer&&_.resolveDepthBuffer===!1&&(Pt.push(W),Ct.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let ct=0;ct<A.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ct]);let $=n.get(A[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&l){let A=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ne(_){return Math.min(s.maxSamples,_.samples)}function _t(_){let A=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Nt(_){let A=o.render.frame;u.get(_)!==A&&(u.set(_,A),_.update())}function fe(_,A){let R=_.colorSpace,H=_.format,Q=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||R!==ui&&R!==Fn&&(Kt.getTransfer(R)===jt?(H!==$e||Q!==hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),A}function ut(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=D,this.rebindTextures=Ae,this.setupRenderTarget=w,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=_t}function W0(i,t){function e(n,s=Fn){let r,o=Kt.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===El)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ml)return i.BYTE;if(n===Sl)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===bl)return i.ALPHA;if(n===Tl)return i.RGB;if(n===$e)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===rs)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===wl)return i.RG;if(n===ko)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(o===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Ho||n===Wo||n===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===Ko||n===Qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===Ko)return o===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===Zo||n===jo||n===$o||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ea)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===na)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ia)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ra)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oa)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ca)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===ua||n===da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return o===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Gs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:Y0,fragmentShader:X0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends Un{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new jl,f={},E=e.getContextAttributes(),S=null,y=null,T=[],b=[],I=new St,F=null,q=new be;q.viewport=new ue;let M=new be;M.viewport=new ue;let C=[q,M],O=new Eo,G=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=T[X];return tt===void 0&&(tt=new Xi,T[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=T[X];return tt===void 0&&(tt=new Xi,T[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=T[X];return tt===void 0&&(tt=new Xi,T[X]=tt),tt.getHandSpace()};function K(X){let tt=b.indexOf(X.inputSource);if(tt===-1)return;let mt=T[tt];mt!==void 0&&(mt.update(X.inputSource,X.frame,c||o),mt.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let X=0;X<T.length;X++){let tt=b[X];tt!==null&&(b[X]=null,T[X].disconnect(tt))}G=null,Y=null,m.reset();for(let X in f)delete f[X];t.setRenderTarget(S),p=null,d=null,h=null,s=null,y=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),E.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,It=null,qt=null;E.depth&&(qt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=E.stencil?ss:zi,It=E.stencil?is:ti);let Gt={colorFormat:e.RGBA8,depthFormat:qt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new mn(d.textureWidth,d.textureHeight,{format:$e,type:hn,depthTexture:new zs(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new mn(p.framebufferWidth,p.framebufferHeight,{format:$e,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(X){for(let tt=0;tt<X.removed.length;tt++){let mt=X.removed[tt],It=b.indexOf(mt);It>=0&&(b[It]=null,T[It].disconnect(mt))}for(let tt=0;tt<X.added.length;tt++){let mt=X.added[tt],It=b.indexOf(mt);if(It===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=b.length){b.push(mt),It=Gt;break}else if(b[Gt]===null){b[Gt]=mt,It=Gt;break}if(It===-1)break}let qt=T[It];qt&&qt.connect(mt)}}let D=new L,j=new L;function Z(X,tt,mt){D.setFromMatrixPosition(tt.matrixWorld),j.setFromMatrixPosition(mt.matrixWorld);let It=D.distanceTo(j),qt=tt.projectionMatrix.elements,Gt=mt.projectionMatrix.elements,Ae=qt[14]/(qt[10]-1),w=qt[14]/(qt[10]+1),ee=(qt[9]+1)/qt[5],Pt=(qt[9]-1)/qt[5],Ct=(qt[8]-1)/qt[0],vt=(Gt[8]+1)/Gt[0],ne=Ae*Ct,_t=Ae*vt,Nt=It/(-Ct+vt),fe=Nt*-Ct;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(fe),X.translateZ(Nt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),qt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let ut=Ae+Nt,_=w+Nt,A=ne-fe,R=_t+(It-fe),H=ee*w/_*ut,Q=Pt*w/_*ut;X.projectionMatrix.makePerspective(A,R,H,Q,ut,_),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function et(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,mt=X.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),O.near=M.near=q.near=tt,O.far=M.far=q.far=mt,(G!==O.near||Y!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,Y=O.far),O.layers.mask=X.layers.mask|6,q.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let It=X.parent,qt=O.cameras;et(O,It);for(let Gt=0;Gt<qt.length;Gt++)et(qt[Gt],It);qt.length===2?Z(O,q,M):O.projectionMatrix.copy(q.projectionMatrix),dt(X,O,It)};function dt(X,tt,mt){mt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Gi*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(X){return f[X]};let zt=null;function Zt(X,tt){if(u=tt.getViewerPose(c||o),g=tt,u!==null){let mt=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let It=!1;mt.length!==O.cameras.length&&(O.cameras.length=0,It=!0);for(let w=0;w<mt.length;w++){let ee=mt[w],Pt=null;if(p!==null)Pt=p.getViewport(ee);else{let vt=h.getViewSubImage(d,ee);Pt=vt.viewport,w===0&&(t.setRenderTargetTextures(y,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(y))}let Ct=C[w];Ct===void 0&&(Ct=new be,Ct.layers.enable(w),Ct.viewport=new ue,C[w]=Ct),Ct.matrix.fromArray(ee.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(ee.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),w===0&&(O.matrix.copy(Ct.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),It===!0&&O.cameras.push(Ct)}let qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let w=h.getDepthInformation(mt[0]);w&&w.isValid&&w.texture&&m.init(w,s.renderState)}if(qt&&qt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let w=0;w<mt.length;w++){let ee=mt[w].camera;if(ee){let Pt=f[ee];Pt||(Pt=new Gs,f[ee]=Pt);let Ct=h.getCameraImage(ee);Pt.sourceTexture=Ct}}}}for(let mt=0;mt<T.length;mt++){let It=b[mt],qt=T[mt];It!==null&&qt!==void 0&&qt.update(It,tt,c||o)}zt&&zt(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Yt=new fu;Yt.setAnimationLoop(Zt),this.setAnimationLoop=function(X){zt=X},this.dispose=function(){}}},Mi=new He,K0=new $t;function Q0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Fl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,S,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,E,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Me&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Me&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=t.get(f),S=E.envMap,y=E.envMapRotation;S&&(m.envMap.value=S,Mi.copy(y),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(K0.makeRotationFromEuler(Mi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Me&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let E=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let y=S.program;n.uniformBlockBinding(E,y)}function c(E,S){let y=s[E.id];y===void 0&&(g(E),y=u(E),s[E.id]=y,E.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(E,T);let b=t.render.frame;r[E.id]!==b&&(d(E),r[E.id]=b)}function u(E){let S=h();E.__bindingPointIndex=S;let y=i.createBuffer(),T=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let S=s[E.id],y=E.uniforms,T=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,I=y.length;b<I;b++){let F=Array.isArray(y[b])?y[b]:[y[b]];for(let q=0,M=F.length;q<M;q++){let C=F[q];if(p(C,b,q,T)===!0){let O=C.__offset,G=Array.isArray(C.value)?C.value:[C.value],Y=0;for(let K=0;K<G.length;K++){let U=G[K],k=x(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,O+Y,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,Y),Y+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,S,y,T){let b=E.value,I=S+"_"+y;if(T[I]===void 0)return typeof b=="number"||typeof b=="boolean"?T[I]=b:T[I]=b.clone(),!0;{let F=T[I];if(typeof b=="number"||typeof b=="boolean"){if(F!==b)return T[I]=b,!0}else if(F.equals(b)===!1)return F.copy(b),!0}return!1}function g(E){let S=E.uniforms,y=0,T=16;for(let I=0,F=S.length;I<F;I++){let q=Array.isArray(S[I])?S[I]:[S[I]];for(let M=0,C=q.length;M<C;M++){let O=q[M],G=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,K=G.length;Y<K;Y++){let U=G[Y],k=x(U),D=y%T,j=D%k.boundary,Z=D+j;y+=j,Z!==0&&T-Z<k.storage&&(y+=T-Z),O.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=k.storage}}}let b=y%T;return b>0&&(y+=T-b),E.__size=y,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var va=class{constructor(t={}){let{canvas:e=Fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=ye;let b=0,I=0,F=null,q=-1,M=null,C=new ue,O=new ue,G=null,Y=new Lt(0),K=0,U=e.width,k=e.height,D=1,j=null,Z=null,et=new ue(0,0,U,k),dt=new ue(0,0,U,k),zt=!1,Zt=new Qi,Yt=!1,X=!1,tt=new $t,mt=new L,It=new ue,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Ae(){return F===null?D:1}let w=n;function ee(v,B){return e.getContext(v,B)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),w===null){let B="webgl2";if(w=ee(B,v),w===null)throw ee(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Pt,Ct,vt,ne,_t,Nt,fe,ut,_,A,R,H,Q,W,pt,it,xt,ct,$,ot,bt,At,at,Ft;function P(){Pt=new pg(w),Pt.init(),At=new W0(w,Pt),Ct=new ag(w,Pt,t,At),vt=new G0(w,Pt),Ct.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),ne=new Ag(w),_t=new R0,Nt=new H0(w,Pt,vt,_t,Ct,At,ne),fe=new cg(y),ut=new fg(y),_=new Sf(w),at=new rg(w,_),A=new mg(w,_,ne,at),R=new yg(w,A,_,ne),$=new xg(w,Ct,Nt),it=new lg(_t),H=new C0(y,fe,ut,Pt,Ct,at,it),Q=new Q0(y,_t),W=new P0,pt=new N0(Pt),ct=new sg(y,fe,ut,vt,R,p,l),xt=new k0(y,R,Ct),Ft=new J0(w,ne,Ct,vt),ot=new og(w,Pt,ne),bt=new gg(w,Pt,ne),ne.programs=H.programs,y.capabilities=Ct,y.extensions=Pt,y.properties=_t,y.renderLists=W,y.shadowMap=xt,y.state=vt,y.info=ne}P();let rt=new $l(y,w);this.xr=rt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let v=Pt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Pt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(v){v!==void 0&&(D=v,this.setSize(U,k,!1))},this.getSize=function(v){return v.set(U,k)},this.setSize=function(v,B,V=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=v,k=B,e.width=Math.floor(v*D),e.height=Math.floor(B*D),V===!0&&(e.style.width=v+"px",e.style.height=B+"px"),this.setViewport(0,0,v,B)},this.getDrawingBufferSize=function(v){return v.set(U*D,k*D).floor()},this.setDrawingBufferSize=function(v,B,V){U=v,k=B,D=V,e.width=Math.floor(v*V),e.height=Math.floor(B*V),this.setViewport(0,0,v,B)},this.getCurrentViewport=function(v){return v.copy(C)},this.getViewport=function(v){return v.copy(et)},this.setViewport=function(v,B,V,z){v.isVector4?et.set(v.x,v.y,v.z,v.w):et.set(v,B,V,z),vt.viewport(C.copy(et).multiplyScalar(D).round())},this.getScissor=function(v){return v.copy(dt)},this.setScissor=function(v,B,V,z){v.isVector4?dt.set(v.x,v.y,v.z,v.w):dt.set(v,B,V,z),vt.scissor(O.copy(dt).multiplyScalar(D).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(v){vt.setScissorTest(zt=v)},this.setOpaqueSort=function(v){j=v},this.setTransparentSort=function(v){Z=v},this.getClearColor=function(v){return v.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(v=!0,B=!0,V=!0){let z=0;if(v){let N=!1;if(F!==null){let st=F.texture.format;N=st===zo||st===ko||st===Vo}if(N){let st=F.texture.type,ft=st===hn||st===ti||st===es||st===is||st===No||st===Oo,Mt=ct.getClearColor(),gt=ct.getClearAlpha(),Rt=Mt.r,Ut=Mt.g,Tt=Mt.b;ft?(g[0]=Rt,g[1]=Ut,g[2]=Tt,g[3]=gt,w.clearBufferuiv(w.COLOR,0,g)):(x[0]=Rt,x[1]=Ut,x[2]=Tt,x[3]=gt,w.clearBufferiv(w.COLOR,0,x))}else z|=w.COLOR_BUFFER_BIT}B&&(z|=w.DEPTH_BUFFER_BIT),V&&(z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),ct.dispose(),W.dispose(),pt.dispose(),_t.dispose(),fe.dispose(),ut.dispose(),R.dispose(),at.dispose(),Ft.dispose(),H.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",fn),rt.removeEventListener("sessionend",sc),ei.stop()};function lt(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=ne.autoReset,B=xt.enabled,V=xt.autoUpdate,z=xt.needsUpdate,N=xt.type;P(),ne.autoReset=v,xt.enabled=B,xt.autoUpdate=V,xt.needsUpdate=z,xt.type=N}function nt(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function J(v){let B=v.target;B.removeEventListener("dispose",J),Et(B)}function Et(v){Bt(v),_t.remove(v)}function Bt(v){let B=_t.get(v).programs;B!==void 0&&(B.forEach(function(V){H.releaseProgram(V)}),v.isShaderMaterial&&H.releaseShaderCache(v))}this.renderBufferDirect=function(v,B,V,z,N,st){B===null&&(B=qt);let ft=N.isMesh&&N.matrixWorld.determinant()<0,Mt=Nu(v,B,V,z,N);vt.setMaterial(z,ft);let gt=V.index,Rt=1;if(z.wireframe===!0){if(gt=A.getWireframeAttribute(V),gt===void 0)return;Rt=2}let Ut=V.drawRange,Tt=V.attributes.position,Wt=Ut.start*Rt,te=(Ut.start+Ut.count)*Rt;st!==null&&(Wt=Math.max(Wt,st.start*Rt),te=Math.min(te,(st.start+st.count)*Rt)),gt!==null?(Wt=Math.max(Wt,0),te=Math.min(te,gt.count)):Tt!=null&&(Wt=Math.max(Wt,0),te=Math.min(te,Tt.count));let de=te-Wt;if(de<0||de===1/0)return;at.setup(N,z,Mt,V,gt);let oe,ie=ot;if(gt!==null&&(oe=_.get(gt),ie=bt,ie.setIndex(oe)),N.isMesh)z.wireframe===!0?(vt.setLineWidth(z.wireframeLinewidth*Ae()),ie.setMode(w.LINES)):ie.setMode(w.TRIANGLES);else if(N.isLine){let wt=z.linewidth;wt===void 0&&(wt=1),vt.setLineWidth(wt*Ae()),N.isLineSegments?ie.setMode(w.LINES):N.isLineLoop?ie.setMode(w.LINE_LOOP):ie.setMode(w.LINE_STRIP)}else N.isPoints?ie.setMode(w.POINTS):N.isSprite&&ie.setMode(w.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Hi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))ie.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let wt=N._multiDrawStarts,le=N._multiDrawCounts,Qt=N._multiDrawCount,Oe=gt?_.get(gt).bytesPerElement:1,qi=_t.get(z).currentProgram.getUniforms();for(let Ve=0;Ve<Qt;Ve++)qi.setValue(w,"_gl_DrawID",Ve),ie.render(wt[Ve]/Oe,le[Ve])}else if(N.isInstancedMesh)ie.renderInstances(Wt,de,N.count);else if(V.isInstancedBufferGeometry){let wt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,le=Math.min(V.instanceCount,wt);ie.renderInstances(Wt,de,le)}else ie.render(Wt,de)};function re(v,B,V){v.transparent===!0&&v.side===Ne&&v.forceSinglePass===!1?(v.side=Me,v.needsUpdate=!0,gr(v,B,V),v.side=Pn,v.needsUpdate=!0,gr(v,B,V),v.side=Ne):gr(v,B,V)}this.compile=function(v,B,V=null){V===null&&(V=v),f=pt.get(V),f.init(B),S.push(f),V.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),v!==V&&v.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let z=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let st=N.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){let Mt=st[ft];re(Mt,V,N),z.add(Mt)}else re(st,V,N),z.add(st)}),f=S.pop(),z},this.compileAsync=function(v,B,V=null){let z=this.compile(v,B,V);return new Promise(N=>{function st(){if(z.forEach(function(ft){_t.get(ft).currentProgram.isReady()&&z.delete(ft)}),z.size===0){N(v);return}setTimeout(st,10)}Pt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Jt=null;function _n(v){Jt&&Jt(v)}function fn(){ei.stop()}function sc(){ei.start()}let ei=new fu;ei.setAnimationLoop(_n),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(v){Jt=v,rt.setAnimationLoop(v),v===null?ei.stop():ei.start()},rt.addEventListener("sessionstart",fn),rt.addEventListener("sessionend",sc),this.render=function(v,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,B,F),f=pt.get(v,S.length),f.init(B),S.push(f),tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Zt.setFromProjectionMatrix(tt,on,B.reversedDepth),X=this.localClippingEnabled,Yt=it.init(this.clippingPlanes,X),m=W.get(v,E.length),m.init(),E.push(m),rt.enabled===!0&&rt.isPresenting===!0){let st=y.xr.getDepthSensingMesh();st!==null&&Ta(st,B,-1/0,y.sortObjects)}Ta(v,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,Z),Gt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Gt&&ct.addToRenderList(m,v),this.info.render.frame++,Yt===!0&&it.beginShadows();let V=f.state.shadowsArray;xt.render(V,v,B),Yt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(f.setupLights(),B.isArrayCamera){let st=B.cameras;if(N.length>0)for(let ft=0,Mt=st.length;ft<Mt;ft++){let gt=st[ft];oc(z,N,v,gt)}Gt&&ct.render(v);for(let ft=0,Mt=st.length;ft<Mt;ft++){let gt=st[ft];rc(m,v,gt,gt.viewport)}}else N.length>0&&oc(z,N,v,B),Gt&&ct.render(v),rc(m,v,B);F!==null&&I===0&&(Nt.updateMultisampleRenderTarget(F),Nt.updateRenderTargetMipmap(F)),v.isScene===!0&&v.onAfterRender(y,v,B),at.resetDefaultState(),q=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],Yt===!0&&it.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Ta(v,B,V,z){if(v.visible===!1)return;if(v.layers.test(B.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(B);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Zt.intersectsSprite(v)){z&&It.setFromMatrixPosition(v.matrixWorld).applyMatrix4(tt);let ft=R.update(v),Mt=v.material;Mt.visible&&m.push(v,ft,Mt,V,It.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Zt.intersectsObject(v))){let ft=R.update(v),Mt=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),It.copy(v.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),It.copy(ft.boundingSphere.center)),It.applyMatrix4(v.matrixWorld).applyMatrix4(tt)),Array.isArray(Mt)){let gt=ft.groups;for(let Rt=0,Ut=gt.length;Rt<Ut;Rt++){let Tt=gt[Rt],Wt=Mt[Tt.materialIndex];Wt&&Wt.visible&&m.push(v,ft,Wt,V,It.z,Tt)}}else Mt.visible&&m.push(v,ft,Mt,V,It.z,null)}}let st=v.children;for(let ft=0,Mt=st.length;ft<Mt;ft++)Ta(st[ft],B,V,z)}function rc(v,B,V,z){let N=v.opaque,st=v.transmissive,ft=v.transparent;f.setupLightsView(V),Yt===!0&&it.setGlobalState(y.clippingPlanes,V),z&&vt.viewport(C.copy(z)),N.length>0&&mr(N,B,V),st.length>0&&mr(st,B,V),ft.length>0&&mr(ft,B,V),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function oc(v,B,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new mn(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?ns:hn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let st=f.state.transmissionRenderTarget[z.id],ft=z.viewport||C;st.setSize(ft.z*y.transmissionResolutionScale,ft.w*y.transmissionResolutionScale);let Mt=y.getRenderTarget(),gt=y.getActiveCubeFace(),Rt=y.getActiveMipmapLevel();y.setRenderTarget(st),y.getClearColor(Y),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),Gt&&ct.render(V);let Ut=y.toneMapping;y.toneMapping=cn;let Tt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),Yt===!0&&it.setGlobalState(y.clippingPlanes,z),mr(v,V,z),Nt.updateMultisampleRenderTarget(st),Nt.updateRenderTargetMipmap(st),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let te=0,de=B.length;te<de;te++){let oe=B[te],ie=oe.object,wt=oe.geometry,le=oe.material,Qt=oe.group;if(le.side===Ne&&ie.layers.test(z.layers)){let Oe=le.side;le.side=Me,le.needsUpdate=!0,ac(ie,V,z,wt,le,Qt),le.side=Oe,le.needsUpdate=!0,Wt=!0}}Wt===!0&&(Nt.updateMultisampleRenderTarget(st),Nt.updateRenderTargetMipmap(st))}y.setRenderTarget(Mt,gt,Rt),y.setClearColor(Y,K),Tt!==void 0&&(z.viewport=Tt),y.toneMapping=Ut}function mr(v,B,V){let z=B.isScene===!0?B.overrideMaterial:null;for(let N=0,st=v.length;N<st;N++){let ft=v[N],Mt=ft.object,gt=ft.geometry,Rt=ft.group,Ut=ft.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),Mt.layers.test(V.layers)&&ac(Mt,B,V,gt,Ut,Rt)}}function ac(v,B,V,z,N,st){v.onBeforeRender(y,B,V,z,N,st),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(y,B,V,z,v,st),N.transparent===!0&&N.side===Ne&&N.forceSinglePass===!1?(N.side=Me,N.needsUpdate=!0,y.renderBufferDirect(V,B,z,N,v,st),N.side=Pn,N.needsUpdate=!0,y.renderBufferDirect(V,B,z,N,v,st),N.side=Ne):y.renderBufferDirect(V,B,z,N,v,st),v.onAfterRender(y,B,V,z,N,st)}function gr(v,B,V){B.isScene!==!0&&(B=qt);let z=_t.get(v),N=f.state.lights,st=f.state.shadowsArray,ft=N.state.version,Mt=H.getParameters(v,N.state,st,B,V),gt=H.getProgramCacheKey(Mt),Rt=z.programs;z.environment=v.isMeshStandardMaterial?B.environment:null,z.fog=B.fog,z.envMap=(v.isMeshStandardMaterial?ut:fe).get(v.envMap||z.environment),z.envMapRotation=z.environment!==null&&v.envMap===null?B.environmentRotation:v.envMapRotation,Rt===void 0&&(v.addEventListener("dispose",J),Rt=new Map,z.programs=Rt);let Ut=Rt.get(gt);if(Ut!==void 0){if(z.currentProgram===Ut&&z.lightsStateVersion===ft)return cc(v,Mt),Ut}else Mt.uniforms=H.getUniforms(v),v.onBeforeCompile(Mt,y),Ut=H.acquireProgram(Mt,gt),Rt.set(gt,Ut),z.uniforms=Mt.uniforms;let Tt=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Tt.clippingPlanes=it.uniform),cc(v,Mt),z.needsLights=Vu(v),z.lightsStateVersion=ft,z.needsLights&&(Tt.ambientLightColor.value=N.state.ambient,Tt.lightProbe.value=N.state.probe,Tt.directionalLights.value=N.state.directional,Tt.directionalLightShadows.value=N.state.directionalShadow,Tt.spotLights.value=N.state.spot,Tt.spotLightShadows.value=N.state.spotShadow,Tt.rectAreaLights.value=N.state.rectArea,Tt.ltc_1.value=N.state.rectAreaLTC1,Tt.ltc_2.value=N.state.rectAreaLTC2,Tt.pointLights.value=N.state.point,Tt.pointLightShadows.value=N.state.pointShadow,Tt.hemisphereLights.value=N.state.hemi,Tt.directionalShadowMap.value=N.state.directionalShadowMap,Tt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Tt.spotShadowMap.value=N.state.spotShadowMap,Tt.spotLightMatrix.value=N.state.spotLightMatrix,Tt.spotLightMap.value=N.state.spotLightMap,Tt.pointShadowMap.value=N.state.pointShadowMap,Tt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Ut,z.uniformsList=null,Ut}function lc(v){if(v.uniformsList===null){let B=v.currentProgram.getUniforms();v.uniformsList=cs.seqWithValue(B.seq,v.uniforms)}return v.uniformsList}function cc(v,B){let V=_t.get(v);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function Nu(v,B,V,z,N){B.isScene!==!0&&(B=qt),Nt.resetTextureUnits();let st=B.fog,ft=z.isMeshStandardMaterial?B.environment:null,Mt=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ui,gt=(z.isMeshStandardMaterial?ut:fe).get(z.envMap||ft),Rt=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Tt=!!V.morphAttributes.position,Wt=!!V.morphAttributes.normal,te=!!V.morphAttributes.color,de=cn;z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(de=y.toneMapping);let oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ie=oe!==void 0?oe.length:0,wt=_t.get(z),le=f.state.lights;if(Yt===!0&&(X===!0||v!==M)){let Ie=v===M&&z.id===q;it.setState(z,v,Ie)}let Qt=!1;z.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==le.state.version||wt.outputColorSpace!==Mt||N.isBatchedMesh&&wt.batching===!1||!N.isBatchedMesh&&wt.batching===!0||N.isBatchedMesh&&wt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&wt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&wt.instancing===!1||!N.isInstancedMesh&&wt.instancing===!0||N.isSkinnedMesh&&wt.skinning===!1||!N.isSkinnedMesh&&wt.skinning===!0||N.isInstancedMesh&&wt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&wt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&wt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&wt.instancingMorph===!1&&N.morphTexture!==null||wt.envMap!==gt||z.fog===!0&&wt.fog!==st||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==it.numPlanes||wt.numIntersection!==it.numIntersection)||wt.vertexAlphas!==Rt||wt.vertexTangents!==Ut||wt.morphTargets!==Tt||wt.morphNormals!==Wt||wt.morphColors!==te||wt.toneMapping!==de||wt.morphTargetsCount!==ie)&&(Qt=!0):(Qt=!0,wt.__version=z.version);let Oe=wt.currentProgram;Qt===!0&&(Oe=gr(z,B,N));let qi=!1,Ve=!1,ds=!1,ce=Oe.getUniforms(),Je=wt.uniforms;if(vt.useProgram(Oe.program)&&(qi=!0,Ve=!0,ds=!0),z.id!==q&&(q=z.id,Ve=!0),qi||M!==v){vt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ce.setValue(w,"projectionMatrix",v.projectionMatrix),ce.setValue(w,"viewMatrix",v.matrixWorldInverse);let Fe=ce.map.cameraPosition;Fe!==void 0&&Fe.setValue(w,mt.setFromMatrixPosition(v.matrixWorld)),Ct.logarithmicDepthBuffer&&ce.setValue(w,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ce.setValue(w,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,Ve=!0,ds=!0)}if(N.isSkinnedMesh){ce.setOptional(w,N,"bindMatrix"),ce.setOptional(w,N,"bindMatrixInverse");let Ie=N.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ce.setValue(w,"boneTexture",Ie.boneTexture,Nt))}N.isBatchedMesh&&(ce.setOptional(w,N,"batchingTexture"),ce.setValue(w,"batchingTexture",N._matricesTexture,Nt),ce.setOptional(w,N,"batchingIdTexture"),ce.setValue(w,"batchingIdTexture",N._indirectTexture,Nt),ce.setOptional(w,N,"batchingColorTexture"),N._colorsTexture!==null&&ce.setValue(w,"batchingColorTexture",N._colorsTexture,Nt));let Ze=V.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&$.update(N,V,Oe),(Ve||wt.receiveShadow!==N.receiveShadow)&&(wt.receiveShadow=N.receiveShadow,ce.setValue(w,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Je.envMap.value=gt,Je.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&B.environment!==null&&(Je.envMapIntensity.value=B.environmentIntensity),Ve&&(ce.setValue(w,"toneMappingExposure",y.toneMappingExposure),wt.needsLights&&Ou(Je,ds),st&&z.fog===!0&&Q.refreshFogUniforms(Je,st),Q.refreshMaterialUniforms(Je,z,D,k,f.state.transmissionRenderTarget[v.id]),cs.upload(w,lc(wt),Je,Nt)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(cs.upload(w,lc(wt),Je,Nt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ce.setValue(w,"center",N.center),ce.setValue(w,"modelViewMatrix",N.modelViewMatrix),ce.setValue(w,"normalMatrix",N.normalMatrix),ce.setValue(w,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ie=z.uniformsGroups;for(let Fe=0,wa=Ie.length;Fe<wa;Fe++){let ni=Ie[Fe];Ft.update(ni,Oe),Ft.bind(ni,Oe)}}return Oe}function Ou(v,B){v.ambientLightColor.needsUpdate=B,v.lightProbe.needsUpdate=B,v.directionalLights.needsUpdate=B,v.directionalLightShadows.needsUpdate=B,v.pointLights.needsUpdate=B,v.pointLightShadows.needsUpdate=B,v.spotLights.needsUpdate=B,v.spotLightShadows.needsUpdate=B,v.rectAreaLights.needsUpdate=B,v.hemisphereLights.needsUpdate=B}function Vu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,B,V){let z=_t.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),_t.get(v.texture).__webglTexture=B,_t.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,B){let V=_t.get(v);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0};let ku=w.createFramebuffer();this.setRenderTarget=function(v,B=0,V=0){F=v,b=B,I=V;let z=!0,N=null,st=!1,ft=!1;if(v){let gt=_t.get(v);if(gt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(w.FRAMEBUFFER,null),z=!1;else if(gt.__webglFramebuffer===void 0)Nt.setupRenderTarget(v);else if(gt.__hasExternalTextures)Nt.rebindTextures(v,_t.get(v.texture).__webglTexture,_t.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Tt=v.depthTexture;if(gt.__boundDepthTexture!==Tt){if(Tt!==null&&_t.has(Tt)&&(v.width!==Tt.image.width||v.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(v)}}let Rt=v.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ft=!0);let Ut=_t.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ut[B])?N=Ut[B][V]:N=Ut[B],st=!0):v.samples>0&&Nt.useMultisampledRTT(v)===!1?N=_t.get(v).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[V]:N=Ut,C.copy(v.viewport),O.copy(v.scissor),G=v.scissorTest}else C.copy(et).multiplyScalar(D).floor(),O.copy(dt).multiplyScalar(D).floor(),G=zt;if(V!==0&&(N=ku),vt.bindFramebuffer(w.FRAMEBUFFER,N)&&z&&vt.drawBuffers(v,N),vt.viewport(C),vt.scissor(O),vt.setScissorTest(G),st){let gt=_t.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+B,gt.__webglTexture,V)}else if(ft){let gt=B;for(let Rt=0;Rt<v.textures.length;Rt++){let Ut=_t.get(v.textures[Rt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Rt,Ut.__webglTexture,V,gt)}}else if(v!==null&&V!==0){let gt=_t.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,gt.__webglTexture,V)}q=-1},this.readRenderTargetPixels=function(v,B,V,z,N,st,ft,Mt=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=_t.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt){vt.bindFramebuffer(w.FRAMEBUFFER,gt);try{let Rt=v.textures[Mt],Ut=Rt.format,Tt=Rt.type;if(!Ct.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=v.width-z&&V>=0&&V<=v.height-N&&(v.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Mt),w.readPixels(B,V,z,N,At.convert(Ut),At.convert(Tt),st))}finally{let Rt=F!==null?_t.get(F).__webglFramebuffer:null;vt.bindFramebuffer(w.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(v,B,V,z,N,st,ft,Mt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=_t.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt)if(B>=0&&B<=v.width-z&&V>=0&&V<=v.height-N){vt.bindFramebuffer(w.FRAMEBUFFER,gt);let Rt=v.textures[Mt],Ut=Rt.format,Tt=Rt.type;if(!Ct.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Wt),w.bufferData(w.PIXEL_PACK_BUFFER,st.byteLength,w.STREAM_READ),v.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Mt),w.readPixels(B,V,z,N,At.convert(Ut),At.convert(Tt),0);let te=F!==null?_t.get(F).__webglFramebuffer:null;vt.bindFramebuffer(w.FRAMEBUFFER,te);let de=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Dh(w,de,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Wt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,st),w.deleteBuffer(Wt),w.deleteSync(de),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,B=null,V=0){let z=Math.pow(2,-V),N=Math.floor(v.image.width*z),st=Math.floor(v.image.height*z),ft=B!==null?B.x:0,Mt=B!==null?B.y:0;Nt.setTexture2D(v,0),w.copyTexSubImage2D(w.TEXTURE_2D,V,0,0,ft,Mt,N,st),vt.unbindTexture()};let zu=w.createFramebuffer(),Gu=w.createFramebuffer();this.copyTextureToTexture=function(v,B,V=null,z=null,N=0,st=null){st===null&&(N!==0?(Hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=N,N=0):st=0);let ft,Mt,gt,Rt,Ut,Tt,Wt,te,de,oe=v.isCompressedTexture?v.mipmaps[st]:v.image;if(V!==null)ft=V.max.x-V.min.x,Mt=V.max.y-V.min.y,gt=V.isBox3?V.max.z-V.min.z:1,Rt=V.min.x,Ut=V.min.y,Tt=V.isBox3?V.min.z:0;else{let Ze=Math.pow(2,-N);ft=Math.floor(oe.width*Ze),Mt=Math.floor(oe.height*Ze),v.isDataArrayTexture?gt=oe.depth:v.isData3DTexture?gt=Math.floor(oe.depth*Ze):gt=1,Rt=0,Ut=0,Tt=0}z!==null?(Wt=z.x,te=z.y,de=z.z):(Wt=0,te=0,de=0);let ie=At.convert(B.format),wt=At.convert(B.type),le;B.isData3DTexture?(Nt.setTexture3D(B,0),le=w.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Nt.setTexture2DArray(B,0),le=w.TEXTURE_2D_ARRAY):(Nt.setTexture2D(B,0),le=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,B.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,B.unpackAlignment);let Qt=w.getParameter(w.UNPACK_ROW_LENGTH),Oe=w.getParameter(w.UNPACK_IMAGE_HEIGHT),qi=w.getParameter(w.UNPACK_SKIP_PIXELS),Ve=w.getParameter(w.UNPACK_SKIP_ROWS),ds=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,oe.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,oe.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Rt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ut),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Tt);let ce=v.isDataArrayTexture||v.isData3DTexture,Je=B.isDataArrayTexture||B.isData3DTexture;if(v.isDepthTexture){let Ze=_t.get(v),Ie=_t.get(B),Fe=_t.get(Ze.__renderTarget),wa=_t.get(Ie.__renderTarget);vt.bindFramebuffer(w.READ_FRAMEBUFFER,Fe.__webglFramebuffer),vt.bindFramebuffer(w.DRAW_FRAMEBUFFER,wa.__webglFramebuffer);for(let ni=0;ni<gt;ni++)ce&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_t.get(v).__webglTexture,N,Tt+ni),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_t.get(B).__webglTexture,st,de+ni)),w.blitFramebuffer(Rt,Ut,ft,Mt,Wt,te,ft,Mt,w.DEPTH_BUFFER_BIT,w.NEAREST);vt.bindFramebuffer(w.READ_FRAMEBUFFER,null),vt.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(N!==0||v.isRenderTargetTexture||_t.has(v)){let Ze=_t.get(v),Ie=_t.get(B);vt.bindFramebuffer(w.READ_FRAMEBUFFER,zu),vt.bindFramebuffer(w.DRAW_FRAMEBUFFER,Gu);for(let Fe=0;Fe<gt;Fe++)ce?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ze.__webglTexture,N,Tt+Fe):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ze.__webglTexture,N),Je?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ie.__webglTexture,st,de+Fe):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ie.__webglTexture,st),N!==0?w.blitFramebuffer(Rt,Ut,ft,Mt,Wt,te,ft,Mt,w.COLOR_BUFFER_BIT,w.NEAREST):Je?w.copyTexSubImage3D(le,st,Wt,te,de+Fe,Rt,Ut,ft,Mt):w.copyTexSubImage2D(le,st,Wt,te,Rt,Ut,ft,Mt);vt.bindFramebuffer(w.READ_FRAMEBUFFER,null),vt.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Je?v.isDataTexture||v.isData3DTexture?w.texSubImage3D(le,st,Wt,te,de,ft,Mt,gt,ie,wt,oe.data):B.isCompressedArrayTexture?w.compressedTexSubImage3D(le,st,Wt,te,de,ft,Mt,gt,ie,oe.data):w.texSubImage3D(le,st,Wt,te,de,ft,Mt,gt,ie,wt,oe):v.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,st,Wt,te,ft,Mt,ie,wt,oe.data):v.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,st,Wt,te,oe.width,oe.height,ie,oe.data):w.texSubImage2D(w.TEXTURE_2D,st,Wt,te,ft,Mt,ie,wt,oe);w.pixelStorei(w.UNPACK_ROW_LENGTH,Qt),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Oe),w.pixelStorei(w.UNPACK_SKIP_PIXELS,qi),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ve),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ds),st===0&&B.generateMipmaps&&w.generateMipmap(le),vt.unbindTexture()},this.initRenderTarget=function(v){_t.get(v).__webglFramebuffer===void 0&&Nt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Nt.setTextureCube(v,0):v.isData3DTexture?Nt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Nt.setTexture2DArray(v,0):Nt.setTexture2D(v,0),vt.unbindTexture()},this.resetState=function(){b=0,I=0,F=null,vt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};function yu(){if(!window.WebGL2RenderingContext)return null;let i=document.createElement("canvas");i.id="scene";let t={alpha:!1,antialias:Dt.thumbnail||(window.devicePixelRatio||1)<2,depth:!0,stencil:!1,powerPreference:"default",preserveDrawingBuffer:Dt.thumbnail,failIfMajorPerformanceCaveat:!(Dt.thumbnail||Dt.debug)},e=null;try{e=i.getContext("webgl2",t)}catch{e=null}if(!e)return null;try{return new va({canvas:i,context:e,antialias:t.antialias,preserveDrawingBuffer:Dt.thumbnail})}catch{return null}}function vu(i,{shadows:t=!0}={}){i.outputColorSpace=ye,i.toneMapping=cn,i.shadowMap.enabled=t,i.shadowMap.type=qo;let e=i.domElement;return document.body.insertBefore(e,document.body.firstChild),e}function _u(i,t=256){let e=document.createElement("canvas");e.width=4,e.height=t;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);i.forEach(o=>s.addColorStop(o[0],o[1])),n.fillStyle=s,n.fillRect(0,0,4,t);let r=new fi(e);return r.colorSpace=ye,r}function Mu(i,{sky:t="#6EC1FF",horizon:e="#FFFFFF",ground:n="#5CB85C"}={}){let s=new di,r=new Jn(10,32,16),o=r.attributes.position,a=[],l=new Lt(t),c=new Lt(e),u=new Lt(n),h=new Lt;for(let x=0;x<o.count;x++){let m=o.getY(x)/10;m>=0?h.copy(c).lerp(l,Math.min(1,m*1.6)):h.copy(c).lerp(u,Math.min(1,-m*3)),a.push(h.r,h.g,h.b)}r.setAttribute("color",new se(a,3)),s.add(new Ht(r,new _e({vertexColors:!0,side:Me})));let d=(x,m,f,E,S,y)=>{let T=new Ht(new An(x,m),new _e({color:new Lt(y,y,y),side:Ne}));T.position.set(f,E,S),T.lookAt(0,0,0),s.add(T)};d(5,3.5,-5,6,6,5),d(2.5,2.5,7,2,4,2.2);let p=new hs(i),g=p.fromScene(s,.02).texture;return p.dispose(),g}var xv=(()=>{let i=new Ki(new Uint8Array([110,165,215,255]),4,1,rs);return i.minFilter=ve,i.magFilter=ve,i.generateMipmaps=!1,i.needsUpdate=!0,i})();function Su(i,{sunPosition:t=[-9,15,14],target:e=[0,-3,-10],shadowIntensity:n=.42}={}){let s=new ir("#EAF6FF","#7CCB68",1.5);i.add(s);let r=new rr("#FFF5DD",2.4);r.position.set(...t),r.target.position.set(...e),r.castShadow=!0;let o=Math.min(window.innerWidth,window.innerHeight)<700?1024:2048;return r.shadow.mapSize.set(o,o),r.shadow.bias=-4e-4,r.shadow.normalBias=.03,r.shadow.radius=3,r.shadow.intensity=n,i.add(r,r.target),{hemi:s,sun:r}}var Ma=class{constructor({fov:t=40,camZ:e=20}={}){this.fov=t,this.camZ=e,this.tan=Math.tan(Ul.degToRad(t/2)),this.camera=new be(t,1,1,400),this.camera.position.set(0,0,e),this.W=1,this.H=1,this.upp=.02}resize(t,e){this.W=t,this.H=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.upp=2*this.camZ*this.tan/e}get unitsPerPixel(){return this.upp}x(t){return(t-this.W/2)*this.upp}y(t){return(this.H/2-t)*this.upp}halfH(t=0){return(this.camZ-t)*this.tan}halfW(t=0){return this.halfH(t)*this.camera.aspect}toScreen(t){let e=t.clone().project(this.camera);return{x:(e.x*.5+.5)*this.W,y:(-e.y*.5+.5)*this.H}}};function Eu(i,{maxConfetti:t=420,maxStars:e=120}={}){let n=new Qn(new An(1,.62),new _e({side:Ne,fog:!1}),t);n.instanceMatrix.setUsage(os),n.frustumCulled=!1,n.count=0;let s=new Zi;for(let x=0;x<10;x++){let m=Math.PI/2+x*Math.PI/5,f=x%2?.45:1;x?s.lineTo(Math.cos(m)*f,Math.sin(m)*f):s.moveTo(Math.cos(m)*f,Math.sin(m)*f)}let r=new Qn(new tr(s),new _e({side:Ne,fog:!1}),e);r.instanceMatrix.setUsage(os),r.frustumCulled=!1,r.count=0;let o=new Lt("#FFFFFF");n.setColorAt(0,o),r.setColorAt(0,o),i.add(n,r);let a=[],l=new $t,c=new Ge,u=new He,h=new L,d=new L,p=9;function g(x,m,f,E,S,y,T,b,I,F,q=0){let M=x==="star"?e:t;a.filter(C=>C.kind===x).length>=M||a.push({kind:x,x:m,y:f,z:E,vx:S,vy:y,vz:T,size:b,color:new Lt(I),life:0,max:F,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,sx:(Math.random()-.5)*10,sy:(Math.random()-.5)*10,sz:(Math.random()-.5)*8,flutter:q,phase:Math.random()*6})}return{add:g,burst(x,m,f,E,{count:S=26,speed:y=6,size:T=.22,stars:b=8,reduce:I=Dt.reduceMotion}={}){let F=I?Math.ceil(S/3):S;for(let M=0;M<F;M++){let C=Math.random()*Math.PI*2,O=y*(.4+Math.random()*.8);g("confetti",x,m,f+.3,Math.cos(C)*O,Math.sin(C)*O+y*.35,(Math.random()-.3)*O*.5,T*(.7+Math.random()*.6),E[M%E.length],1.2+Math.random()*.6,1)}let q=I?Math.ceil(b/2):b;for(let M=0;M<q;M++){let C=Math.random()*Math.PI*2,O=y*.5*(.5+Math.random());g("star",x,m,f+.5,Math.cos(C)*O,Math.sin(C)*O,0,T*1.4*(.6+Math.random()*.6),"#FFF7AE",.8+Math.random()*.4)}},rain(x,m,f,E=6){for(let S=0;S<E;S++)g("confetti",(Math.random()*2-1)*x,m,(Math.random()-.5)*2,(Math.random()-.5)*1.5,-1.5-Math.random()*2,0,.18+Math.random()*.14,f[Math.floor(Math.random()*f.length)],6,1)},clear(){a=[],n.count=0,r.count=0},get count(){return a.length},update(x){a=a.filter(E=>(E.life+=x,E.life>=E.max?!1:(E.flutter?(E.vx*=1-1.6*x,E.vy=Math.max(E.vy-p*.35*x,-2.2),E.x+=Math.sin(E.life*5+E.phase)*.6*x):(E.vx*=1-2.5*x,E.vy*=1-2.5*x),E.x+=E.vx*x,E.y+=E.vy*x,E.z+=E.vz*x,E.rx+=E.sx*x,E.ry+=E.sy*x,E.rz+=E.sz*x,!0)));let m=0,f=0;a.forEach(E=>{let S=E.kind==="star"?1-E.life/E.max:Math.min(1,(E.max-E.life)*2);E.kind==="star"?u.set(0,0,E.rz):u.set(E.rx,E.ry,E.rz),c.setFromEuler(u),h.setScalar(E.size*Math.max(.05,S)),d.set(E.x,E.y,E.z),l.compose(d,c,h),E.kind==="star"?(r.setMatrixAt(f,l),r.setColorAt(f++,E.color)):(n.setMatrixAt(m,l),n.setColorAt(m++,E.color))}),n.count=m,r.count=f,n.instanceMatrix.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}}function qu({renderer:i,sun:t,getPixelRatio:e,setPixelRatio:n}){let s=0,r=0,o=0;return function(l){if(o>=3||Dt.thumbnail||(s++,r+=l,s<90))return;let c=r/s;s=0,r=0,c>1/42&&(o++,e()>1?n(Math.max(1,e()*.75)):t&&t.castShadow&&(t.castShadow=!1,i.shadowMap.enabled=!1))}}function bu(i,t,e,{width:n=1200,height:s=750,quality:r=.86,overlay:o}={}){i.setPixelRatio(1),i.setSize(n,s),e.aspect=n/s,e.updateProjectionMatrix(),i.render(t,e);let a=document.createElement("canvas");a.width=n,a.height=s;let l=a.getContext("2d");return l.drawImage(i.domElement,0,0,n,s),o&&o(l,n,s),a.toDataURL("image/webp",r)}var Sa=360,Ke=(i,t)=>new ts(Object.assign({color:i},t||{})),Ea=["#F59E0B","#F97316","#EF4444","#EC4899","#A855F7","#3B82F6","#22C55E"];function Z0(){let i=document.createElement("canvas");i.width=32,i.height=128;let t=i.getContext("2d");t.fillStyle="#FACC15",t.fillRect(0,0,32,128),t.fillStyle="#3F2A1E",[.16,.36,.56].forEach(n=>t.fillRect(0,n*128-8,32,16));let e=new fi(i);return e.colorSpace=ye,e}function Tu(i){let t=yu();if(!t)return null;let e=vu(t);e.setAttribute("role","img"),e.setAttribute("aria-label",document.getElementById("game").getAttribute("aria-label"));let n=i.s,s=new Ma({fov:40,camZ:20}),r=s.camera,o=new di;o.background=_u([[0,"#62B9F3"],[.45,"#AADDFF"],[.78,"#E2F6FF"],[1,"#FFF3D9"]]),o.fog=new Vs("#E6F5FF",50,160),o.environment=Mu(t,{ground:"#7CCB68"});let{sun:a}=Su(o,{sunPosition:[-8,16,16],target:[0,-4,-6]}),l=Dt.thumbnail?1:Math.min(window.devicePixelRatio||1,2),c=new Jn(1,32,20),u=new Jn(1,16,12),h=[-1,-.1,.8].map((ut,_)=>{let A=new Ht(c,Ke(_%2?"#7FCB69":"#A6DD8E"));return A.userData.u=ut,o.add(A),A}),d=new Ht(new An(1,1),Ke("#74C862"));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,o.add(d);let p=[-.6,.15,.75].map((ut,_)=>{let A=new Te;return[[0,0,1],[.9,-.15,.75],[-.9,-.2,.7]].forEach(([R,H,Q])=>{let W=new Ht(u,Ke("#FFFFFF"));W.position.set(R,H,0),W.scale.setScalar(Q),A.add(W)}),A.userData={x:ut,y:.55+_%2*.15,speed:.012+_*.004},o.add(A),A}),g=new Hs(1,24),x=(ut,_,A)=>{let R=new Qn(ut,_,A);return R.instanceMatrix.setUsage(os),R.frustumCulled=!1,R.count=0,o.add(R),R},m=x(g,new _e({color:"#E7B65A",transparent:!0,depthWrite:!1,fog:!1}),Sa),f=x(g,new _e({color:"#FFF8E6",transparent:!0,depthWrite:!1,fog:!1}),Sa),E=x(g,new _e({color:"#ffffff",transparent:!0,depthWrite:!1,fog:!1}),Sa),S=x(u,Ke("#ffffff",{transparent:!0}),80);m.renderOrder=1,f.renderOrder=2,E.renderOrder=3,S.renderOrder=4;let y=new Lt;function T(ut,_){let A=ut/Math.max(1,_-1)*(Ea.length-1),R=Math.floor(A),H=Math.min(Ea.length-1,R+1);return y.set(Ea[R]).lerp(new Lt(Ea[H]),A-R)}let b=new Ht(new Ws(1,1.6,3),Ke("#F97316"));o.add(b);let I=new $i(1,.08,10,48),F=new Ht(I,new _e({color:"#FFF59D",transparent:!0,opacity:.8,fog:!1,depthWrite:!1})),q=new Ht(I,new _e({color:"#FFFFFF",transparent:!0,opacity:.7,fog:!1,depthWrite:!1})),M=new Ht(I,new _e({color:"#1D4ED8",fog:!1}));o.add(F,q,M);let C=new Te,O=new Te,G=new Ht(c,Ke("#ffffff",{map:Z0()}));G.rotation.z=Math.PI/2,G.scale.set(.82,1.08,.82),G.castShadow=!0;let Y=Ke("#3F2A1E"),K=Ke("#FFFFFF"),U=[-.22,.22].map(ut=>{let _=new Te,A=new Ht(u,K);A.scale.setScalar(.2);let R=new Ht(u,Y);return R.scale.setScalar(.11),R.position.set(.08,.02,.1),_.add(A,R),_.position.set(.72,.18,.42+ut*.4),_}),k=new Ht(u,Ke("#F9A8D4"));k.scale.set(.1,.07,.05),k.position.set(.72,-.12,.62);let D=new Ht(new $i(.12,.03,6,16,Math.PI),Y);D.position.set(.86,-.08,.5),D.rotation.set(0,Math.PI/2.6,Math.PI);let j=[-.15,.15].map(ut=>{let _=new Te,A=new Ht(new pi(.03,.03,.5,6),Y);A.position.y=.25;let R=new Ht(u,Y);return R.scale.setScalar(.08),R.position.y=.52,_.add(A,R),_.position.set(.55,.62,ut),_.rotation.z=-.5,_}),Z=new ts({color:"#E0F2FE",transparent:!0,opacity:.75,depthWrite:!1}),et=[-.25,.25].map(ut=>{let _=new Ht(u,Z);_.scale.set(.38,.6,.08);let A=new Te;return _.position.y=.55,A.add(_),A.position.set(-.12,.7,ut*1.6),A});O.add(G,...U,k,D,...j,...et),C.add(O),o.add(C);let dt=new pi(.07,.09,1,8),zt=Ke("#16A34A"),Zt=Ke("#FBBF24"),Yt=Array.from({length:6},()=>{let ut=new Te,_=new Ht(dt,zt);_.scale.y=1.6,_.position.y=-.8;let A=new Ht(u,Ke("#22C55E"));A.scale.set(.32,.12,.08),A.position.set(.28,-1,0),A.rotation.z=.5;let R=new Te,H=Ke("#ffffff");for(let W=0;W<6;W++){let pt=W/6*Math.PI*2,it=new Ht(u,H);it.scale.set(.42,.3,.14),it.position.set(Math.cos(pt)*.5,Math.sin(pt)*.5,0),it.rotation.z=pt,R.add(it)}let Q=new Ht(u,Zt);return Q.scale.set(.34,.34,.2),Q.position.z=.1,R.add(Q),ut.add(_,A,R),ut.visible=!1,o.add(ut),{group:ut,head:R,petalMat:H}}),X=Eu(o);i.fx.burst=(ut,_,A,R)=>X.burst(s.x(ut),s.y(_),1.5,A,{count:R?34:14,speed:n.tol*s.upp*(R?4.5:3),size:n.tol*s.upp*.14,stars:R?10:4}),i.fx.rain=()=>X.rain(s.halfW(),s.halfH()+1,en.map(ut=>ut.fill),2),i.fx.clear=()=>X.clear();let tt="";function mt(ut,_){t.setPixelRatio(l),t.setSize(ut,_),s.resize(ut,_),tt=""}function It(){let ut=[n.W,n.H,n.top,s.H].map(Math.round).join(",");if(ut===tt)return;tt=ut;let _=-40;h.forEach((A,R)=>{A.position.set(A.userData.u*s.halfW(_),-s.halfH(_)*(.55+R*.05),_),A.scale.set(s.halfW(_)*.7,s.halfH(_)*.5,6)}),d.position.set(0,s.y(n.H)-.6,-16),d.scale.set(s.halfW(-40)*2.4,48,1),p.forEach(A=>A.scale.setScalar(s.halfH(-45)*.13))}let qt=qu({renderer:t,sun:a,getPixelRatio:()=>l,setPixelRatio:ut=>{l=ut,mt(n.W,n.H)}}),Gt=new $t,Ae=new Ge,w=new L,ee=new L;function Pt(ut,_,A,R,H,Q){w.set(s.x(A),s.y(R),H),ee.set(Q,Q,Q),Gt.compose(w,Ae,ee),ut.setMatrixAt(_,Gt)}function Ct(){let ut=s.upp,_=n.trailAlpha>.01&&n.pts.length&&(n.state==="playing"||n.state==="between"||n.state==="thumbnail"),A=_?Math.min(Sa,n.pts.length):0,R=.6+.4*n.trailAlpha,H=0;for(let ct=0;ct<A;ct+=2){let $=n.pts[ct];Pt(m,H,$.x,$.y,-.6,n.tol*.78*ut*R),Pt(f,H,$.x,$.y,-.55,n.tol*.66*ut*R),H++}m.count=f.count=H,m.material.opacity=f.material.opacity=n.trailAlpha;let Q=0,W=_?Math.min(n.p,A-1):-1;for(let ct=0;ct<=W;ct++){let $=n.pts[ct];Pt(E,Q,$.x,$.y,-.5,n.tol*.46*ut),E.setColorAt(Q,T(ct,n.pts.length)),Q++}E.count=Q,E.material.opacity=n.trailAlpha;let pt=0;if(_){let ct=n.dotEvery,$=n.glyph.strokeEnds;for(let ot=0;ot<A&&pt<80;ot++){let bt=$.includes(ot);if(ot%ct!==0&&!bt||!bt&&$.some(P=>P>ot&&P-ot<ct*.5))continue;let At=n.pts[ot],at=ot<=n.p,Ft=at&&!Dt.reduceMotion?1+.15*Math.max(0,Math.sin(n.clock*6-ot*.2))*(n.state==="between"?1:0):1;Pt(S,pt,At.x,At.y,0,n.tol*(at?.24:.17)*ut*Ft),S.setColorAt(pt,y.set(at?"#FFFBEB":"#D6B27A")),pt++}}S.count=pt,S.material.opacity=n.trailAlpha,[m,f,E,S].forEach(ct=>{ct.instanceMatrix.needsUpdate=!0,ct.instanceColor&&(ct.instanceColor.needsUpdate=!0)});let it=n.state==="playing"&&n.pts.length;if(b.visible=q.visible=!!it,it){let ct=n.glyph.strokeEnds[n.pts[n.p].stroke],$=n.pts[Math.min(ct,n.p+Math.ceil(n.tol*1.3/(.012*n.h)))],ot=n.pts[Math.min(ct,n.p+Math.ceil(n.tol*1.9/(.012*n.h)))],bt=Math.atan2(-(ot.y-$.y),ot.x-$.x);b.position.set(s.x($.x),s.y($.y),.6),b.rotation.set(0,0,bt-Math.PI/2);let At=n.tol*.26*ut;b.scale.set(At,At,At*.4),b.visible=$!==ot&&n.trailAlpha>.5;let at=n.pts[n.p];q.position.set(s.x(at.x),s.y(at.y),-.3);let Ft=Dt.reduceMotion?1:1+.08*Math.sin(n.clock*3);q.scale.setScalar(n.tol*.95*ut*Ft),q.material.opacity=.75*n.trailAlpha}let xt=i.hint();F.visible=!!xt,xt&&(F.position.set(s.x(xt.x),s.y(xt.y),.2),F.scale.setScalar(n.tol*.7*ut),F.material.opacity=Dt.reduceMotion?.8:.55+.35*Math.sin(n.clock*2.2)),M.visible=!!(n.usingKeyboard&&n.state==="playing"&&n.focus===0),M.visible&&(M.position.set(s.x(n.bee.x),s.y(n.bee.y),.8),M.scale.setScalar(n.tol*1.1*ut))}function vt(){let ut=s.upp,_=n.state!=="title";if(C.visible=_,!_)return;let A=n.tol*.8*ut,R=Dt.reduceMotion?0:Math.sin(n.clock*5)*A*.12;C.position.set(s.x(n.bee.x),s.y(n.bee.y)+R+A*.35,1.4),C.scale.set(A*n.bee.dir,A,A),O.rotation.y=.35*n.bee.dir;let H=Dt.reduceMotion?.3:.3+Math.sin(n.clock*(n.state==="between"||n.drawing?38:22))*.45;et[0].rotation.x=-H,et[1].rotation.x=H}function ne(){let ut=s.upp;Yt.forEach((_,A)=>{let R=n.flowers[A];if(_.group.visible=!!R&&R.bloom>.01&&(n.state==="between"||n.state==="finale"||n.state==="thumbnail"),!_.group.visible)return;let H=n.flowerR*ut;_.group.position.set(s.x(R.x),s.y(R.y),.2),_.group.scale.setScalar(H*Math.max(.01,R.bloom)),_.petalMat.color.set(R.color.fill),_.head.rotation.z=Dt.reduceMotion?0:Math.sin(n.clock*1.5+A)*.12})}function _t(ut){p.forEach(_=>{let A=_.userData;Dt.reduceMotion||(A.x+=A.speed*ut),A.x>1.3&&(A.x=-1.3),_.position.set(A.x*s.halfW(-45),A.y*s.halfH(-45),-45)})}function Nt(ut,_){It(),_t(ut),Ct(),ne(),vt(),X.update(ut),t.render(o,r),_!==void 0&&qt(_)}function fe(){mt(1200,750),i.pose(1200,750,40,3,.68,3),It(),_t(0),Ct(),ne(),vt();let A=n.flowers[1];X.burst(s.x(A.x),s.y(A.y-n.flowerR*1.2),1.5,[A.color.fill,"#FFFFFF","#FDE68A"],{count:30,speed:.01,size:n.tol*s.upp*.14,stars:12,reduce:!1});for(let R=0;R<30;R++)X.update(.02);return bu(t,o,r,{width:1200,height:750,quality:window.LKA_THUMBNAIL_QUALITY||.86})}return t.compile(o,r),{surface:e,resize:mt,render:Nt,thumbnail:fe,particleCount:()=>X.count}}function wu(i=document.getElementById("game")){i.hidden=!1;let t=i.getContext("2d"),e={canvas:i,ctx:t,W:0,H:0,dpr:1};return e.resize=()=>{e.dpr=Math.min(window.devicePixelRatio||1,2),e.W=window.innerWidth,e.H=window.innerHeight,i.width=Math.round(e.W*e.dpr),i.height=Math.round(e.H*e.dpr),t.setTransform(e.dpr,0,0,e.dpr,0,0)},e.resize(),e}function Cu(i,t,e,n=[[0,"#4FB3F6"],[.45,"#9ED8FF"],[.75,"#D9F2FF"],[1,"#FFF4D2"]]){let s=i.createLinearGradient(0,0,0,e);n.forEach(r=>s.addColorStop(r[0],r[1])),i.fillStyle=s,i.fillRect(0,0,t,e)}function Ru(){let i=[];return{burst(t,e,n,s=24){let r=Dt.reduceMotion?Math.ceil(s/3):s;for(let o=0;o<r;o++){let a=Math.random()*Math.PI*2,l=160+Math.random()*260;i.push({x:t,y:e,vx:Math.cos(a)*l,vy:Math.sin(a)*l-120,r:Math.random()*6,vr:(Math.random()-.5)*12,s:6+Math.random()*6,c:n[o%n.length],life:0,max:1.3+Math.random()*.6})}},rain(t,e,n=3){for(let s=0;s<n;s++)i.push({x:Math.random()*t,y:-10,vx:(Math.random()-.5)*40,vy:60+Math.random()*80,r:Math.random()*6,vr:(Math.random()-.5)*6,s:6+Math.random()*5,c:e[Math.floor(Math.random()*e.length)],life:0,max:8})},clear(){i=[]},update(t,e){i=i.filter(n=>(n.life+=t,n.vy+=380*t,n.vx*=1-1.5*t,n.vy=Math.min(n.vy,220),n.x+=n.vx*t,n.y+=n.vy*t,n.r+=n.vr*t,n.life<n.max&&n.y<e+20))},draw(t){i.forEach(e=>{t.save(),t.globalAlpha=Math.min(1,(e.max-e.life)*2),t.translate(e.x,e.y),t.rotate(e.r),t.fillStyle=e.c,t.fillRect(-e.s/2,-e.s*.31,e.s,e.s*.62),t.restore()})}}}var ec=["#F59E0B","#F97316","#EF4444","#EC4899","#A855F7","#3B82F6","#22C55E"];function Iu(i,t){let e=i/Math.max(1,t-1)*(ec.length-1);return ec[Math.min(ec.length-1,Math.round(e))]}function Pu(i){let t=wu(),e=t.ctx,n=i.s,s=Ru();i.fx.burst=(h,d,p,g)=>s.burst(h,d,p,g?30:12),i.fx.rain=()=>s.rain(n.W,en.map(h=>h.fill),1),i.fx.clear=()=>s.clear();function r(){let{W:h,H:d}=n;Cu(e,h,d,[[0,"#62B9F3"],[.45,"#AADDFF"],[.78,"#E2F6FF"],[1,"#FFF3D9"]]);let p=n.top+(d-n.top)*.3;e.fillStyle="#A6DD8E",e.beginPath(),e.ellipse(h*.2,p,h*.45,d*.14,0,Math.PI,0),e.ellipse(h*.8,p,h*.45,d*.12,0,Math.PI,0),e.fill(),e.fillStyle="#7FCB69",e.fillRect(0,p,h,d-p)}function o(h,d,p){e.beginPath();for(let g=h;g<=d;g++){let x=n.pts[g];g===h||p.includes(g-1)?e.moveTo(x.x,x.y):e.lineTo(x.x,x.y)}e.stroke()}function a(){if(!n.pts.length||n.trailAlpha<=.01||!(n.state==="playing"||n.state==="between"||n.state==="thumbnail"))return;let h=n.glyph.strokeEnds,d=n.pts.length-1;e.save(),e.globalAlpha=n.trailAlpha,e.lineCap="round",e.lineJoin="round",e.strokeStyle="#E7B65A",e.lineWidth=n.tol*1.56,o(0,d,h),e.strokeStyle="#FFF8E6",e.lineWidth=n.tol*1.32,o(0,d,h),e.lineWidth=n.tol*.92;let p=6;for(let S=0;S<Math.min(n.p,d);S+=p){let y=Math.min(n.p,S+p);e.strokeStyle=Iu(S,n.pts.length),o(S,y,h)}for(let S=0;S<=d;S++){let y=h.includes(S);if(S%n.dotEvery!==0&&!y||!y&&h.some(I=>I>S&&I-S<n.dotEvery*.5))continue;let T=n.pts[S],b=S<=n.p;e.fillStyle=b?"#FFFFFF":"#D6B27A",e.beginPath(),e.arc(T.x,T.y,n.tol*(b?.22:.16),0,Math.PI*2),e.fill(),b&&(e.fillStyle=Iu(S,n.pts.length),e.beginPath(),e.arc(T.x,T.y,n.tol*.13,0,Math.PI*2),e.fill())}if(e.restore(),n.state!=="playing")return;let g=n.pts[n.p];e.strokeStyle=`rgba(255,255,255,${.8*n.trailAlpha})`,e.lineWidth=5,e.beginPath(),e.arc(g.x,g.y,n.tol*(Dt.reduceMotion?.95:.95+.08*Math.sin(n.clock*3)),0,Math.PI*2),e.stroke();let x=h[n.pts[n.p].stroke],m=n.pts[Math.min(x,n.p+Math.ceil(n.tol*1.3/(.012*n.h)))],f=n.pts[Math.min(x,n.p+Math.ceil(n.tol*1.9/(.012*n.h)))];if(m!==f&&n.trailAlpha>.5){let S=Math.atan2(f.y-m.y,f.x-m.x),y=n.tol*.3;e.save(),e.translate(m.x,m.y),e.rotate(S),e.fillStyle="#F97316",e.beginPath(),e.moveTo(y,0),e.lineTo(-y*.7,y*.75),e.lineTo(-y*.7,-y*.75),e.closePath(),e.fill(),e.restore()}let E=i.hint();E&&(e.strokeStyle=`rgba(253,224,71,${Dt.reduceMotion?.85:.6+.3*Math.sin(n.clock*2.2)})`,e.lineWidth=7,e.beginPath(),e.arc(E.x,E.y,n.tol*.7,0,Math.PI*2),e.stroke())}function l(h,d){if(h.bloom<=.01)return;let p=n.flowerR*h.bloom;e.save(),e.translate(h.x,h.y),e.strokeStyle="#16A34A",e.lineWidth=Math.max(3,p*.16),e.beginPath(),e.moveTo(0,0),e.lineTo(0,p*1.6),e.stroke(),e.fillStyle="#22C55E",e.beginPath(),e.ellipse(p*.3,p*1.05,p*.32,p*.13,.5,0,Math.PI*2),e.fill(),e.rotate(Dt.reduceMotion?0:Math.sin(n.clock*1.5+d)*.12),e.fillStyle=h.color.fill;for(let g=0;g<6;g++){let x=g/6*Math.PI*2;e.beginPath(),e.ellipse(Math.cos(x)*p*.5,Math.sin(x)*p*.5,p*.42,p*.3,x,0,Math.PI*2),e.fill()}e.fillStyle="#FBBF24",e.beginPath(),e.arc(0,0,p*.34,0,Math.PI*2),e.fill(),e.restore()}function c(){if(n.state==="title")return;let h=n.tol*.8,d=Dt.reduceMotion?0:Math.sin(n.clock*5)*h*.12;e.save(),e.translate(n.bee.x,n.bee.y-h*.35-d),n.usingKeyboard&&n.state==="playing"&&n.focus===0&&(e.strokeStyle="#1D4ED8",e.lineWidth=5,e.beginPath(),e.arc(0,h*.35,n.tol*1.1,0,Math.PI*2),e.stroke()),e.scale(n.bee.dir,1);let p=Dt.reduceMotion?.3:.3+Math.sin(n.clock*30)*.4;e.fillStyle="rgba(224,242,254,0.85)",[-.2,.15].forEach((g,x)=>{e.save(),e.translate(g*h,-h*.7),e.rotate((x?1:-1)*p*.6-.2),e.beginPath(),e.ellipse(0,-h*.35,h*.32,h*.52,0,0,Math.PI*2),e.fill(),e.restore()}),e.fillStyle="#FACC15",e.beginPath(),e.ellipse(0,0,h*1.08,h*.82,0,0,Math.PI*2),e.fill(),e.save(),e.clip(),e.fillStyle="#3F2A1E",[-.62,-.2,.22].forEach(g=>e.fillRect(g*h-h*.13,-h,h*.26,h*2)),e.restore(),e.strokeStyle="#3F2A1E",e.lineWidth=Math.max(2,h*.07),e.beginPath(),e.moveTo(h*.55,-h*.6),e.quadraticCurveTo(h*.75,-h*1.1,h*.95,-h*1.05),e.stroke(),e.fillStyle="#FFFFFF",e.beginPath(),e.arc(h*.68,-h*.18,h*.2,0,Math.PI*2),e.fill(),e.fillStyle="#3F2A1E",e.beginPath(),e.arc(h*.74,-h*.16,h*.11,0,Math.PI*2),e.fill(),e.fillStyle="#F9A8D4",e.beginPath(),e.ellipse(h*.7,h*.16,h*.11,h*.07,0,0,Math.PI*2),e.fill(),e.strokeStyle="#3F2A1E",e.beginPath(),e.arc(h*.84,h*.08,h*.12,.2,Math.PI*.8),e.stroke(),e.restore()}function u(h){r(),a(),n.flowers.forEach((d,p)=>(n.state==="between"||n.state==="finale"||n.state==="thumbnail")&&l(d,p)),c(),s.update(h,n.H),s.draw(e)}return{surface:t.canvas,resize:()=>t.resize(),render:u,thumbnail:()=>""}}var vn=i=>document.getElementById(i),j0=vn("ui"),Fu=vn("title-screen"),Qe=vn("prompt"),Uu=vn("prompt-word"),fr=vn("prompt-text"),$0=vn("prompt-num"),tA=Array.from(document.querySelectorAll("#prompt-dots i")),Dn=vn("cheer"),Lu=vn("finale-screen"),eA=i=>i[0].toUpperCase()+i.slice(1),Du={announce:Mr,hideTitle(){Fu.hidden=!0,Qe.hidden=!1,nc()},prompt(i,t){Uu.textContent=String(i),Uu.style.color="#B45309",$0.textContent=String(i),Qe.setAttribute("aria-label",`Trace the number ${i}. Tap here to hear it again.`),Du.progress(t),nc()},counted(i){Dn.querySelector(".cheer-big").textContent=String(i),Mr(String(i))},progress(i){tA.forEach((t,e)=>t.classList.toggle("on",e<i))},nudge(){Qe.classList.remove("nudge"),Qe.offsetWidth,Qe.classList.add("nudge")},cheer(i,t,e){Dn.querySelector(".cheer-big").textContent=eA(i),Dn.querySelector(".cheer-small").textContent=t,Dn.style.setProperty("--cheer",e),Dn.hidden=!1,Dn.classList.remove("show"),Dn.offsetWidth,Dn.classList.add("show")},hideCheer(){Dn.hidden=!0},finale(){Qe.hidden=!0,Lu.hidden=!1},hideFinale(){Lu.hidden=!0,Qe.hidden=!1}};function nc(){if(Qe.hidden)return;let i=Qe.clientHeight-30,t=Math.min(34,Math.max(16,i*.62));for(fr.style.fontSize=t+"px";t>14&&(fr.scrollHeight>i+2||fr.scrollWidth>fr.clientWidth+1);)t-=1,fr.style.fontSize=t+"px"}var Re=_c(Du);function Bu(){let i=window.innerHeight,t=Math.max(58,Math.min(i*.2,120));document.documentElement.style.setProperty("--bar",t+"px");let e=t;return Qe.hidden?!Dt.embedded&&window.innerWidth<=760&&(e=t+64):e=Math.max(t,Qe.getBoundingClientRect().bottom+6),e}var dn=null,qa=!0,ba=0;function pr(){let i=window.innerWidth,t=window.innerHeight;dn.resize(i,t),Re.layout(i,t,Bu()),nc()}function ic(i){if(!qa)return;let t=(i-ba)/1e3||0;ba=i;let e=Math.min(.05,t);for(let n=0;n<Dt.speed;n++)Re.update(e);dn.render(e*Dt.speed,t),requestAnimationFrame(ic)}dc({start3D:()=>(dn=Tu(Re),!!dn),start2D:()=>{dn=Pu(Re)}});if(Dt.thumbnail)j0.hidden=!0,window.LKA_THUMBNAIL=()=>dn.thumbnail(),window.LKA_THUMBNAIL_READY=!0;else{let i=n=>{let s=dn.surface.getBoundingClientRect();return[n.clientX-s.left,n.clientY-s.top]},t=null;dn.surface.addEventListener("pointerdown",n=>{n.preventDefault(),Xt.unlock(),t===null&&(t=n.pointerId,Re.pressAt(...i(n)))}),window.addEventListener("pointermove",n=>{n.pointerId===t&&Re.dragTo(...i(n))});let e=n=>{n.pointerId===t&&(t=null,Re.release())};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e),Fu.addEventListener("pointerdown",n=>{n.target.closest("button")||(n.preventDefault(),Re.begin())}),vn("btn-play").addEventListener("click",()=>Re.begin()),Qe.addEventListener("click",()=>{Xt.unlock(),Re.repeatPrompt()}),vn("btn-again").addEventListener("click",()=>{Xt.unlock(),Re.restart(),pr()}),window.addEventListener("keydown",n=>{let s=n.key,r=s==="Enter"||s===" "||s==="Spacebar",o=s==="ArrowRight"||s==="ArrowDown"?1:s==="ArrowLeft"||s==="ArrowUp"?-1:0;if(!r&&!o)return;let a=n.target&&n.target.closest&&n.target.closest("button");r&&a||(n.preventDefault(),Xt.unlock(),a&&a.blur(),o?Re.moveFocus(o):Re.activate())}),fc({onRestart:()=>{Re.restart(),pr()}}),pc(()=>qa=!1,()=>{qa||(qa=!0,ba=performance.now(),requestAnimationFrame(ic))}),window.addEventListener("resize",pr),window.addEventListener("orientationchange",()=>setTimeout(pr,200)),mc(()=>({...Re.testInfo(),particles:dn.particleCount?dn.particleCount():0})),pr(),Mr("Buzzy Number Trails. Trace numbers with the bee. Tap Play or press Enter to start."),ba=performance.now(),requestAnimationFrame(ic)}new ResizeObserver(()=>!Dt.thumbnail&&dn&&Re.layout(window.innerWidth,window.innerHeight,Bu())).observe(Qe);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

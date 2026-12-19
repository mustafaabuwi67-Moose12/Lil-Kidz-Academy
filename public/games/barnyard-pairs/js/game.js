/* Barnyard Pairs, Little Kidz Academy. Original game. Third-party licenses: THIRD-PARTY-LICENSES.txt */
(()=>{var br=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51],rd=["Samantha","Karen","Moira","Tessa","Ava","Allison","Susan","Zira","Aria","Jenny","Serena"],Ua=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null,Rt=null,Rn=null,rn=!0;function Ms(){if(!Ua)return null;if(!Rt){try{Rt=new Ua}catch{return Ua=null,null}let i=Rt.createDynamicsCompressor();i.threshold.value=-20,i.ratio.value=8,Rn=Rt.createGain(),Rn.gain.value=rn?.5:0,Rn.connect(i),i.connect(Rt.destination)}return Rt.state==="suspended"&&Rt.resume().catch(()=>{}),Rt}function ft(i,e=0,t=.2,n="sine",s=.2,r=0){let o=Ms();if(!o||!rn)return;let a=o.currentTime+e,l=o.createOscillator(),c=o.createGain();l.type=n,l.frequency.setValueAtTime(i,a),r&&l.frequency.exponentialRampToValueAtTime(r,a+t),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(s,a+.015),c.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(Rn),l.start(a),l.stop(a+t+.05)}function Ri(i=.2,e=.12,t=1400,n=.8,s=0,r="bandpass"){let o=Ms();if(!o||!rn)return;let a=Math.max(1,Math.floor(o.sampleRate*e)),l=o.createBuffer(1,a,o.sampleRate),c=l.getChannelData(0);for(let d=0;d<a;d++)c[d]=(Math.random()*2-1)*Math.pow(1-d/a,3);let h=o.createBufferSource(),u=o.createBiquadFilter(),p=o.createGain();h.buffer=l,u.type=r,u.frequency.value=t,u.Q.value=n,p.gain.value=i,h.connect(u),u.connect(p),p.connect(Rn),h.start(o.currentTime+s)}var Lt=typeof window<"u"&&window.speechSynthesis||null,ys=null;function _r(){if(!Lt)return;let i=Lt.getVoices().filter(e=>e.localService&&/^en([-_]|$)/i.test(e.lang));ys=i.find(e=>rd.some(t=>e.name.includes(t)))||i.find(e=>/en[-_]US/i.test(e.lang))||i[0]||null}Lt&&(_r(),typeof Lt.addEventListener=="function"?Lt.addEventListener("voiceschanged",_r):Lt.onvoiceschanged=_r);var Hn=new Map,Na=i=>String(i).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""),Fa=new Map,vs=[],La=0;function od(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}function Tc(i){if(Fa.has(i))return Fa.get(i);let e=Ms(),t=Hn.get(i);if(!e||!t)return Promise.resolve(null);let n=new Promise(s=>{try{let r=e.decodeAudioData(od(t),s,()=>s(null));r&&typeof r.catch=="function"&&r.catch(()=>s(null))}catch{s(null)}});return Fa.set(i,n),n}function Tr(){La++,vs.forEach(i=>{try{i.stop()}catch{}}),vs=[]}var et={unlock(){Ms(),ys||_r(),Hn.forEach((i,e)=>Tc(e))},addClips(i){Object.entries(i).forEach(([e,t])=>Hn.set(e,t))},hasClip:i=>Hn.has(i),voice(i,{gap:e=.12,interrupt:t=!0,volume:n=1.3}={}){let s=(Array.isArray(i)?i:[i]).filter(a=>Hn.has(a));if(!rn||!s.length)return;let r=Ms();if(!r)return;t&&Tr(),Lt&&Lt.cancel();let o=La;Promise.all(s.map(Tc)).then(a=>{if(o!==La||!rn||!Rn)return;let l=r.currentTime+.02;a.forEach(c=>{if(!c)return;let h=r.createBufferSource(),u=r.createGain();u.gain.value=n,h.buffer=c,h.connect(u),u.connect(Rn),h.start(l),h.onended=()=>vs=vs.filter(p=>p!==h),vs.push(h),l+=c.duration+e})})},stopVoice:Tr,isEnabled:()=>rn,setEnabled(i){rn=!!i,Rn&&Rt&&Rn.gain.setTargetAtTime(rn?.5:0,Rt.currentTime,.03),!rn&&Lt&&Lt.cancel(),rn||Tr()},suspend(){Lt&&Lt.cancel(),Tr(),Rt&&Rt.state==="running"&&Rt.suspend().catch(()=>{})},resume(){Rt&&Rt.state==="suspended"&&Rt.resume().catch(()=>{})},say(i){if(Hn.size){let e=String(i).split(new RegExp("(?<=[.!?])\\s+")).map(Na).filter(Boolean),t=e.filter(n=>!Hn.has(n));t.length&&console.warn("No voice clip for: "+t.join(", ")),e.length>t.length&&et.voice(e.filter(n=>Hn.has(n)),{gap:.15});return}if(!(!rn||!Lt||!ys))try{Lt.cancel();let e=new SpeechSynthesisUtterance(i);e.voice=ys,e.lang=ys.lang,e.rate=.9,e.pitch=1.15,e.volume=.9,Lt.speak(e)}catch{}},tone:ft,noise:Ri,note:i=>br[Math.max(0,Math.min(i,br.length-1))],tap(){ft(880,0,.07,"sine",.07,990)},pop(i=660){Ri(.22),ft(i,0,.16,"sine",.16,i*.55)},crack(i=1){Ri(.12+.08*i,.07,2600,1.4),ft(1500+300*i,0,.05,"square",.035,900)},boing(){ft(220,0,.32,"sine",.13,520),ft(330,.05,.26,"triangle",.05,660)},whoosh(){Ri(.1,.35,700,.6,0,"lowpass")},sparkle(){[1318.51,1567.98,2093].forEach((i,e)=>ft(i,e*.06,.22,"sine",.05))},correct(i=0){let e=br[Math.min(i,br.length-1)];ft(e,.05,.28,"triangle",.14),ft(e*1.5,.13,.32,"sine",.09)},gentleNo(){ft(392,0,.18,"triangle",.1),ft(330,.16,.26,"triangle",.09)},celebrate(){[523.25,659.25,783.99,1046.5].forEach((i,e)=>ft(i,e*.12,.4,"triangle",.12))},finale(){[523.25,587.33,659.25,783.99,880,1046.5].forEach((i,e)=>{ft(i,e*.14,.5,"triangle",.11),ft(i*2,e*.14+.04,.35,"sine",.04)})}};var wr=typeof window<"u"?window.location.search:"",Ba=!0;try{Ba=window.self!==window.top}catch{Ba=!0}var qe={embedded:Ba,reduceMotion:!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),debug:/[?&]debug(&|$)/.test(wr),thumbnail:window.LKA_MODE==="thumbnail",force2d:/[?&]renderer=2d(&|$)/.test(wr),speed:/[?&]debug(&|$)/.test(wr)?Math.max(1,Math.min(4,parseInt((wr.match(/[?&]speed=(\d)/)||[])[1]||"1",10))):1},Es=i=>document.getElementById(i);function qa(i){let e=Es("status");e&&(e.textContent=i)}function wc({start3D:i,start2D:e}){let t=document.documentElement;qe.embedded&&t.classList.add("embedded"),qe.reduceMotion&&t.classList.add("reduce-motion");let n=!1;if(!qe.force2d&&i)try{n=i()!==!1}catch(s){qe.debug&&console.error(s),document.querySelectorAll("canvas#scene").forEach(r=>r.remove()),n=!1}return n?(window.LKA_RENDERER="3d","3d"):(window.LKA_RENDERER="2d",e(),"2d")}function _c(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function Cc({onRestart:i,onSoundChange:e}={}){let t=Es("controls"),n=Es("btn-sound"),s=Es("btn-restart"),r=Es("btn-fullscreen");function o(){if(!n)return;let l=et.isEnabled();n.setAttribute("aria-pressed",String(l)),n.setAttribute("aria-label",l?"Sound on":"Sound off"),n.title=l?"Sound on":"Sound off"}function a(l){et.setEnabled(l),o(),e&&e(l)}if(window.addEventListener("message",l=>{if(l.source!==window.parent||l.source===window)return;let c=l.data;c&&c.source==="lka-player"&&c.type==="sound"&&typeof c.soundOn=="boolean"&&a(c.soundOn)}),t&&!qe.embedded&&!qe.thumbnail){t.hidden=!1,n?.addEventListener("click",()=>{et.unlock(),a(!et.isEnabled())}),s?.addEventListener("click",()=>{et.unlock(),i&&i()});let l=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);if(r){r.hidden=!l;let c=()=>{let h=_c();r.setAttribute("aria-label",h?"Exit full screen":"Full screen"),r.title=h?"Exit full screen":"Full screen",r.classList.toggle("on",h)};r.addEventListener("click",()=>{let h=document.documentElement;if(_c())(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{let u=h.requestFullscreen||h.webkitRequestFullscreen,p=u&&u.call(h);p&&p.catch&&p.catch(()=>{})}}),document.addEventListener("fullscreenchange",c),document.addEventListener("webkitfullscreenchange",c),c()}}return o(),{syncSound:o,setSound:a}}function Rc(i,e){document.addEventListener("visibilitychange",()=>{document.hidden?(et.suspend(),i()):(et.resume(),e())})}function Ic(i){qe.debug&&(window.LKA_TEST=()=>{let e=i();return Object.assign({renderer:window.LKA_RENDERER,embedded:qe.embedded,reduceMotion:qe.reduceMotion,soundOn:et.isEnabled()},e)})}var yn=(i,e,t)=>Math.max(e,Math.min(t,i));var Ii=i=>i[Math.floor(Math.random()*i.length)];function Oa(i){let e=i.slice();for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}var Vi=i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2);var Di=[{name:"bunny",body:"#F8F4EE",dark:"#E4DCD2",inner:"#F9A8D4",nose:"#F472B6",belly:"#FFFFFF",text:"#BE185D"},{name:"chick",body:"#FCD34D",dark:"#F5B91E",inner:"#FDE68A",nose:"#F97316",belly:"#FEF3C7",text:"#B45309"},{name:"kitty",body:"#F6A55B",dark:"#E07B2E",inner:"#FBCFE8",nose:"#F472B6",belly:"#FFF1E0",text:"#C2410C"},{name:"puppy",body:"#E2BE92",dark:"#8C5A36",inner:"#8C5A36",nose:"#2F2420",belly:"#FFF4E6",text:"#7C4A2D"},{name:"mouse",body:"#C9CED6",dark:"#9CA3AF",inner:"#F9A8D4",nose:"#F472B6",belly:"#EEF0F3",text:"#475569"}],Vc=i=>Di.find(e=>e.name===i);function Cr(i,e=0){let t=e;i.name==="bunny"?(ft(420,t,.14,"sine",.08,760),ft(520,t+.16,.14,"sine",.07,900)):i.name==="chick"?[0,.14,.28].forEach((n,s)=>ft(1900+s*120,t+n,.09,"sine",.05,2500+s*120)):i.name==="kitty"?(ft(620,t,.42,"triangle",.06,880),ft(880,t+.2,.3,"sine",.03,560)):i.name==="puppy"?[0,.2].forEach(n=>{Ri(.05,.08,700,1,t+n),ft(330,t+n,.13,"triangle",.08,210)}):(ft(2200,t,.07,"sine",.04,2600),ft(2400,t+.11,.07,"sine",.04,2900))}var ad=Math.PI*2;function At(i,e,t,n,s,r=0){i.beginPath(),i.ellipse(e,t,Math.max(.1,n),Math.max(.1,s),r,0,ad)}function Pi(i,e,t,n,s,r={}){let o=r.wave||0;i.save(),i.translate(t,n),i.lineCap="round",i.lineJoin="round";let a="rgba(60,35,20,0.28)",l=e.body;i.fillStyle="rgba(40,30,10,0.16)",At(i,0,s*.49,s*.3,s*.05),i.fill(),e.name==="kitty"&&(i.strokeStyle=e.dark,i.lineWidth=s*.07,i.beginPath(),i.moveTo(s*.2,s*.36),i.quadraticCurveTo(s*.52,s*.3,s*.42,s*.02),i.stroke()),e.name==="mouse"&&(i.strokeStyle=e.inner,i.lineWidth=s*.025,i.beginPath(),i.moveTo(s*.2,s*.4),i.bezierCurveTo(s*.55,s*.45,s*.5,s*.1,s*.38,s*.12),i.stroke());let c=0,h=e.name==="chick"?0:-s*.14,u=s*.25;if(e.name==="bunny"?[-1,1].forEach(m=>{i.fillStyle=l,At(i,c+m*s*.1,h-s*.3,s*.065,s*.19,m*.15),i.fill(),i.strokeStyle=a,i.lineWidth=s*.012,i.stroke(),i.fillStyle=e.inner,At(i,c+m*s*.1,h-s*.29,s*.032,s*.14,m*.15),i.fill()}):e.name==="kitty"?[-1,1].forEach(m=>{i.fillStyle=l,i.beginPath(),i.moveTo(c+m*s*.05,h-u*.85),i.lineTo(c+m*s*.22,h-u*1.35),i.lineTo(c+m*s*.24,h-u*.45),i.closePath(),i.fill(),i.fillStyle=e.inner,i.beginPath(),i.moveTo(c+m*s*.1,h-u*.8),i.lineTo(c+m*s*.2,h-u*1.17),i.lineTo(c+m*s*.21,h-u*.6),i.closePath(),i.fill()}):e.name==="mouse"&&[-1,1].forEach(m=>{i.fillStyle=l,At(i,c+m*s*.2,h-s*.2,s*.14,s*.14),i.fill(),i.fillStyle=e.inner,At(i,c+m*s*.2,h-s*.2,s*.09,s*.09),i.fill()}),i.fillStyle=e.name==="chick"?e.nose:e.dark==="#8C5A36"?"#C9A27A":e.dark,[-1,1].forEach(m=>{At(i,m*s*.12,s*.45,s*.09,s*.05),i.fill()}),e.name==="chick"){let m=i.createRadialGradient(-s*.1,-s*.1,s*.05,0,s*.08,s*.4);m.addColorStop(0,"#FFF3B0"),m.addColorStop(1,l),i.fillStyle=m,At(i,0,s*.1,s*.34,s*.36),i.fill(),i.strokeStyle=a,i.lineWidth=s*.012,i.stroke(),i.fillStyle=e.dark,[-1,0,1].forEach(A=>{At(i,A*s*.05,-s*.27-(A?0:s*.02),s*.03,s*.07,A*.5),i.fill()})}else{let m=i.createRadialGradient(-s*.08,s*.1,s*.03,0,s*.2,s*.3);m.addColorStop(0,e.belly),m.addColorStop(1,l),i.fillStyle=l,At(i,0,s*.22,s*.25,s*.24),i.fill(),i.strokeStyle=a,i.lineWidth=s*.012,i.stroke(),i.fillStyle=e.belly,At(i,0,s*.26,s*.15,s*.16),i.fill()}[-1,1].forEach(m=>{let A=m===1?o:0;i.save(),e.name==="chick"?(i.translate(m*s*.3,s*.12),i.rotate(m*(.5+A*.9)),i.fillStyle=e.dark,At(i,0,0,s*.06,s*.12)):(i.translate(m*s*.22,s*.16),i.rotate(m*(.35+A*1.9)),i.fillStyle=(e.name==="puppy",l),At(i,0,s*.07,s*.055,s*.1)),i.fill(),i.strokeStyle=a,i.lineWidth=s*.01,i.stroke(),i.restore()}),e.name!=="chick"&&(i.fillStyle=l,At(i,c,h,u,u*.92),i.fill(),i.strokeStyle=a,i.lineWidth=s*.012,i.stroke()),e.name==="kitty"&&(i.strokeStyle=e.dark,i.lineWidth=s*.022,[-1,0,1].forEach(m=>{i.beginPath(),i.moveTo(c+m*s*.05,h-u*.88),i.lineTo(c+m*s*.04,h-u*.6),i.stroke()})),e.name==="puppy"&&(i.fillStyle="#C9A27A",At(i,c+s*.1,h-s*.04,s*.08,s*.07),i.fill(),[-1,1].forEach(m=>{i.fillStyle=e.dark,At(i,c+m*s*.24,h+s*.02,s*.07,s*.15,-m*.35),i.fill()})),e.name!=="chick"&&(i.fillStyle=e.belly,At(i,c,h+u*.42,u*.42,u*.3),i.fill());let p=e.name==="chick"?-s*.1:h-u*.08;[-1,1].forEach(m=>{let A=c+m*s*.095;r.blink?(i.strokeStyle="#2B1D14",i.lineWidth=s*.018,i.beginPath(),i.arc(A,p,s*.03,Math.PI*1.1,Math.PI*1.9),i.stroke()):(i.fillStyle="#2B1D14",At(i,A,p,s*.036,s*.044),i.fill(),i.fillStyle="#FFFFFF",At(i,A-s*.012,p-s*.016,s*.013,s*.013),i.fill()),i.fillStyle="rgba(251,113,133,0.45)",At(i,c+m*s*.17,p+s*.07,s*.04,s*.025),i.fill()});let d=e.name==="chick"?-s*.03:h+u*.3;e.name==="chick"?(i.fillStyle=e.nose,i.beginPath(),i.moveTo(-s*.05,d-s*.01),i.lineTo(s*.05,d-s*.01),i.lineTo(0,d+s*.06),i.closePath(),i.fill()):(i.fillStyle=e.nose,At(i,c,d,s*(e.name==="puppy"?.04:.028),s*(e.name==="puppy"?.03:.022)),i.fill(),i.strokeStyle="#5B3A29",i.lineWidth=s*.012,i.beginPath(),i.moveTo(c-s*.05,d+s*.035),i.quadraticCurveTo(c-s*.025,d+s*(r.happy?.08:.06),c,d+s*.03),i.quadraticCurveTo(c+s*.025,d+s*(r.happy?.08:.06),c+s*.05,d+s*.035),i.stroke(),e.name==="puppy"&&(i.fillStyle="#FB7185",At(i,c,d+s*.075,s*.022,s*.03),i.fill()),e.name==="bunny"&&(i.fillStyle="#FFFFFF",i.fillRect(c-s*.018,d+s*.04,s*.036,s*.03)),(e.name==="kitty"||e.name==="mouse")&&(i.strokeStyle="rgba(80,60,50,0.55)",i.lineWidth=s*.008,[-1,1].forEach(m=>{[-.02,.015].forEach(A=>{i.beginPath(),i.moveTo(c+m*s*.07,d+s*A*.5),i.lineTo(c+m*s*.2,d+s*A*2),i.stroke()})}))),i.restore()}var Dc={amazing:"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",fantastic:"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",great_job:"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",great_remembering:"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",hello_bunny:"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",hello_chick:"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",hello_kitty:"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",hello_mouse:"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",hello_puppy:"SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMQAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAAMgAAFR4ADRISFxccHCEhJiYrKzAwNTU6Oj8/RERISE1NUlJXV1xcYWFmZmtrcHB1dXp6f3+EhImJjo6Tk5iYnZ2ioqamq6uwsLW1urq/v8TEycnOztPT2Njd3eLi5+fs7PHx9vb7+///AAAAAExhdmM2Mi4yOAAAAAAAAAAAAAAAACQDdAAAAAAAABUeKWDIngAAAAAAAAAAAAAAAAD/80DEABGBdlHlQRgAjCITAAFnxvjwDG5jGwAYGBueiF//XcQhV3d3AEoGBgb+7+iIWhbu7mgGLNAgAhOAAAgaD58H3iAMFDgnD6gf5c/////+H9sNhtrbFAazCKjohHqD5eow2JBYBv/zQsQVGdF+zl+KQACOpgSLtLcVAgQKmXqahh4o8UffR9jEQUobduNMyBUWGXH0iVHDvKju4aFMqekHpyTDEh40Hc+feUSNekckuoXnNDLf5Yg7P2nwNre5JP/xRaf6FYbsIgATHvP/Uf/zQMQJFiFCxkPZaAAl1DkZtIrihHbHMsZStgOElj+c1Gpe0FEEkFoS5t2ROkum9Ni6eTJF6K61t/r/1OtNjY4SEoBMo+qCLxGLBIxH//+pVv8eQkFFIwwVD9/e1ZYANcN/sVjgAav6//NCxAsW8V7e3kPGkHIA4AwbuJYYAhgKQCOBxdzelZ6byqbeiGHQhieRqeZhB2DH4IggLomn+pZ69k8vKI0NYUgJzf63SZBBkSlCO/+RAb2Lcp3d62MmHo1qNtuWXYQDUd7Vq6Lnf/96//NAxAsVufLensJErI7ZrWu11ZjYCD1ytdnk0aTZCSszXJ4S+W2EEZQ0AlZveRnZWuk1q2t39jWMqAy1+1/++iaGZGeooeOirf/ozTv98dS+uHQMXQbip5zRI0XCjTDjt7rgrvmt2oD/80LEDxcJ5s2cG8o+kBVGUxOe6sZSsusyl0LevOT39jOdNY3X5jfF2TIQ5Wc5zjStz/9pCECxI0jWf6v9Zi3ZjFKqnQRBIuByOv9Wek+n9+SpB59QuVYH0vVVWAABEK9MEOCx+UrlyuX/80DEDhbJWsLew8SQDtA3fqyoECFrOtfVn5PywuOPZhOKC9xdFkLH6yxfm9BRtSmc2RW8WyG0VkN/qkq3FCTyupXyooYOgUYbd///2aqz9w0iKg3Yec4yD0wq5BSClqZvC2f8HYHTr//zQsQNFBDm0bx7EKbXARwC0zb9HgCC272cHAVf5AStIrSljlqEGkXvcD677Q48XTmneESzw3vrEP4pEwoRDj1Crv+N3k1X/fWKDiwdPGyKKkxAAL8qCoBrv/Mp7rMgCU2EvxcuTk6caf/zQMQYFACmtb7TxHBIyvrbw2Z1bqQsAmy1K9GUvgQFcBSwgFjzBLp2cRvCR4KsP5BbfrlwOsEzEz/60G7GeVt11ucW74ikgpYiBgw7+tL0WBfKxTiGUWKZrWqigLyy18ILDr1S4wP5//NCxCMTuVK5vMsKjuu9NAMbVHecwibU3OQxqEUtVq3/8QKJAcd/+s0HRwLCX/tEFQIvcfadd//RROIcciAhr9bgxldKqWmgw6NFawWrt0DIVVfihJdfwipJurYkVDnT70O9xz8byPvN//NAxDATeeqtusvEdtC+y9f9TmMzgi////2dMorYwz7FKsILDVKEBx17kgi4ZLKmFM+VpZWkIlrN2Nt4akta6nlCf5UXkhb/7rJ9KYwNgsAVkipvJ4eG1l9F2ue305x4A9aYZJLBr2//80LEPROYwrG8BhoepxlO7oahd5cBtGsHN////m3VRHaVthZCz/3p8Xe6zSdbCacQ7Pc9S2V3/urTk3/+1P752PInq7Fn34DQluGuu+gE7Gc2X4vkF/J1/630d+V+voT/+gU5tH/o3Xv/80DEShQZ0rW8wYUii7/0///iqgoHZbt9Y27h6ggxcW5O2I8eQSPF0BiWU5/q+NW0s9NeEpT+GMXBlMElwDoPxcj1nMhD94hiovWAAA98mD7/9fe0IP+6bQ5MDXbnk3//uKAB5w5//v/zQsRUGAlS8l47zF6f8c58D3BjOQPv1chVYgSWYniYCzstKQRdCUlVk1JTIKa0sgBjlYZibGRLJmXw49cChCTDna7jV//JscpjOFVN8iZMVxut0as1QggLEymZuFAjyYt1zAsfWcTuTP/zQMRPHgnqvlxmmlwGgrSYwJQ/zr9SfmnrfnDz6iA9U31///v3LJuGmjohB2SHqc0JBCUIxqpjdINIVC1tlso1vX6kcDPh240+zD1Kw5sj34fQvCEGDYix6q2AAyWTyNo67qjoI5P///NCxDEaGesHHsrE9i+b+Xm9wHofCevSJzriKrhWPaSUjp8oBUPBMegkORtPS+ar0eh4V9gaHuUcQOb/9qSibf/3+r1V08j75tRySilMe5bCUFhgyiyhgIy+EUCmFIN3HEY+q6ThykPO//NAxCQZccr6PnsGsp4+LDkeCcKye+tPV0dOCo6JClMzycpFhW9fEjDiAt8jIlnfLukz/PhpOANUNQC6f+nZvr9WmEWSTrmqnS6hcoI0IYaFVWkJEe1wx3zelggCWF4eCfoIlaiSoSz/80LEGRphzt7ew8pc4R4ORY2njSR5CGTczaoXJ5NudFJkuaFuSmfsj+JNVjMqq5XIxK3S10RJxQRC3H35XdL/W9nT9hlCjaEg2ksFPv+u13M6chpctJuLCixQB1Dl/tlUZMjswuFtYvT/80DECxVpOw5eeYbiTxAnOnzhiOZGMj5PQaoacZlzvYtyQRESaqafBSuZ/opimaOSJKRvlrLy0CdhnY4UUx9Brpsa4JgY2LN2///9WbO73QLEbw6REJF6/vkWeR20XA7JhhEqRjdXf//zQsQQE5nLDj4Lxi4J4c5e4/6oL/4zpPZQEMIWGpKTmzM1dC/sttqxyyJjEnDP/Lk//t/P9JSQWGQSIkXBUatf///+n8xiy1MPJdUYYCSMWvTWBiO5ad3HyARCwGBjU5DROosb08yEIv/zQMQdFEG6yewDIAgMYDgRNzEnRjhORdP+tE4gh9aH6k/yZIwiivs/9v7t60T5fL7YSKOBoCgR////31L60fsuHWZaKlZaQcHNlGtQvgrRfayaBLBSDEJybVE4K5vWcAbQFROpU4Vg//NCxCcTScLuXmqFJg431QLoPUc/VQv8oJvoD/sn9P9fWUMB9D+3///qAONIa0ccZppPqrlQGQJGYlJR87IY8SnB8v2ICstSM6f6hrX8MNCs7/6J5Gv8giF5tf2YfgGFf1+/t/SdymFA//NAxDUTgcLuXlhFTkDblEAs5X//6fCIneKBUzFUNHQgbjg6KBMQoAkCSJlVsdIUJBnMkwXBMGmUW+KTmlXIGF0aBdmjfirKzXorra5KWcvIZlyrFsT9fX+3+zPUhWRdXUo5wLP//Wr/80LEQhOx8uJeAkQeRn27gbUoBBywk23drgrCCRLa6kHB//+bhs1WEguHBUZtEmrDWbQojMsxMwWAWzK/TSifMqlrltpW2pStb5dvS44kk+Dag01zFr5U2CtbmETR13///Wi02dP4z/3/80DETxPZOuJewYSWlTwCG7q6kHB/8hazkhsqHogW1CVWeFT8oYAq09JHWTaZKs1bOW9Mpdlsle+rfmwzmd+mtd81X9mUsrS6VYoY6Cg5///0RwSKgY8kVyX9qyIFzfOt2UcMpucCgv/zQsRaE7ny1b55hHLWHoEp8gpGdROWRgxMi+c5J3x+jhEm4BA6dUeEQlcMDussDR47UOH2SPLDksiJZERFgkR///nskFQWoKywmj3Uq1laC4m1oquCIjgqJs2mQSJBXQqARqFlLuQLBf/zQMRnE2CqvH4CTAIlpsU5XA/meCN0YvJlS38XB4q7T3eq5OuFQF6W2c8AlB1dDDox93//Z/Sp+z3dFRJEwdLsmynUg9Ouq/d5nDGFirVdR/pVA923vdnWO89TOHf5CBOwdbyjtT/s//NCxHQR2HpUPMPYhHIOf1Jh7TgWOZvz6ejd0+a52r8h2u5gZdHrehAwKAwaBAKQY4A6hjzLTzyxiY3hWs08bhqkwilOymBF3HgiskzMeGo0MCUJ5kFaXED0FoMRlwcYLEN4cL+X3L7y//NAxIgRqKIsE1gwAFiSNDch9DppuX3pniXLxkZH0v1+m9+Wl8e4zDIEYNC+hu3d9v0GobzyBw1TL5mpbJPvv/9N1Mh/9ImGRYtaSa0rOyDfb//7P//9jjnE1QKpecw/rH//r/nUjVf/80LEnCOL0lw/mmgArAhKk9mEviuSEVJucZSLo4JCTAtECchoEDP5PpWGTAligNBUNr6ed5Bi21Z473RXt7Ere1CuNRbFCchbEoz5VD/cGPWHHhW96Sau3So89WYxQ50POt5AT7kyenz/80DEaSPSaoABz3gA/4zvONb39e+Pum/86x/949/84xuk5A2BRZYXNhZalzQ8+71aWeSVEYZUkCDTot8/5trYHeoJL5+kdt7GpGGFKlHz6rkJ5DUJwi1aBpxKgaeIzYULMk8yEdqNuv/zQsQ0Hpnmos7CVn03bTyHJsmeNVA+UHDcLDuOobTu65/7/9vR9BqirzpuSJzZlcc/qMTxD718/P7b/aqs9m+TjDRHWUinhz+c3g//+/znd9zcyjaqswl5esV5IYQLGkDgvZrCCEJMuP/zQMQVGFk2rozbBqh4xQ8N8WiAPQBGPFTKExH1JlSuFaYdHGYzuNffulcPQ9TosGLLBa55+n5/2QEqmdoUT/1iIJCYGi5yq7//62NeZ5izCBBYcGgM+LZddWRa1WwAn4b030qprkgW//NCxA4XOS6+MsPG7CpgqACUGJPM4ao2myVWcuWoI8yh8KUjQJlaWFc2LLmysZqKuKW8CXJwwsg2CmWXNyTVnkzuR4yM9d5u6RBAM3gRgx/9E5Dyf/////Q421TWSGM5xKU++3JSPdTJ//NAxA0TkSa9RHlTRFphSwsxCChbtr0OE8XlFK4RNtz+PlSs8OGiUgyQB2lLuZhDLiQviR7FJlTMV5jRhIV/+SSehh563/6v//Um2m77qqUGEmOBQM/YxEYjVTHzV2DK9E4HXARrGaj/80LEGROBssF+YMS6CtDUsGTUGvVCiVJVIozdZvVS2UozHQFpv///6zKUoUSYFQ1LLd9YaJ1u//9R4Kg0/+6+JpKu8QZlAy0lxgA6/aeHbmD/Q9JYOl6PKtivojSspZao0rCyrBMrQyL/80DEJxLZIlgUwkbMXRCCSMzJaZKRPurE6w6cb11ksPNQESp4Vd/2hV0t/p2+3//9VT+sGqbKCofCLooIpqrCYhYa9oWVrrdw77eIjaDLtX1MZJbqu+mxd1Xs/r/m/X/Qn9ICYII1Y//zQsQ2DDheMBJqQhRgaxxCMFTMpW+YYkmWQZpK3DdenyrmBA5tyawQdRyB0MLqTVb6GYSsOOb6//72/bkUVHKvidr/tV/ZbMJmztElk/Wg2olCgAgBpiNpujs6B3sWaihoLJACY3k4c//zQMRhD7hKLBNYEADJtI2Dvk1kMgZ9xhGxzpummaKQZjd3da0DiayfEoCUB2E+Q0YgBPJ9igURqE8T5Nm5fTdATmQwZgR4XTdRBxP4s8UALAXDdr7b01rWgm6ZgThnQL6ZgTf//7u///NCxH0lmxaSX5mIAMvldSSnNdTJ////9P7rMz5oggT5TSOm5+ZqAG/MD/8pGReDC6Kj4IMKKmsmRkFLYzPvof7f7df/18qkdEUSlPHRATLjYbCTMOEflShl2MrddtTD+zK48QDAJhDT//NAxEIVWcapldE4ALP8/ZDiE+kSBwSLLFj4tpqjoJ11VBNYeHd4k5bKPfEMek8/24BUVGdKaCj7HaW5k1qE1x59EMbEwKL6mJr/n/zCI302c+QTv//+qocELA3GnBdv/y9508bAJS7/80LERxPJzuseeET6bqIA+Zcd28uqYlNorLysAp6wOJgqBs3sTCvA1YRo8dAb9+5cSvv+tL1e2GAFxKGl1Chk51N9AQOmxYPseOGWf8DnQGDofB8DChmpDUUL6wKPMkafFmTj1LpisIj/80DEUxPgfsseW9hAiK2uQZpQP/f9gAu+m4pdp0nXCER+jmWkwY/efcfsR5UnEaAi2D2nWQjOV/e8pv66pOgOViItLnazf///KwdxMGAGL32O1f9HvaWc0C9Sqg2TJbtpcbg9Q7gG8P/zQsReFFHOzx7BhMhfF+oKSEHPRJDuf80iVU0eiPNNTvbtN/1Vf/VUuk0ZGdWRRlI1v//+qs4e4sMzOUyiBAZJhEuUM6bdV+qfA4DPMEOXR8PrpOUWb54d3rUtso9R0kQrSmIlLLWWQv/zQMRoFOoC4lZqBF5Rfec2tlxMWUy3ssaf3KLrlQ/9GX+6rWrjnV1RVdYqZTs////2jBXYOQjCAxgGURSxNk3/+lLl//ZQEdi91sQLuz5fHURTwCZba21pZoHQi1zetHEedeuLmngB//NCxG8Tef8CfmsEVoKhUMYkDyj3KlmixgBA4HnljX/+bB4CgUi0GybfTpo6PtFqDFO7oKWIMIoFAaVZiprJlr4//zj0Yg2WaJAY2G+rMMTHvn+ygXszmR1Zu4kb+hjL+b+hh5dFlFSs//NAxH0S4I7eXA5YJv///+3y1YOuQJh5h5YiSYeRSwylh7/xQGn3KfyRWUBUrQMoYxYBRwgBlfh1/tdCxw8QtjIBFY4tdnkI2Wc65LWllCmHH+q4L6nFH/8VvlmYWqT//GvBw7cWHEv/80LEjBRp5sMfTygA//8PkypRuxhNvJHYms6a///8cSHtlY98WWoUra6nfQYD3////xVguydTqSeMztuiOmPL2rc5vst2o1YOv/////+zZt64pJhvpFjVq8lPCgECUyRd/KnEf5ZaVRP/80DEliUSnnT1mngAINVeZnGNBSOEgEk5pIkS00iixILtBU6DTwWBpYaLesFVB0r8isNKBU6InnfLPEuhR4r6gaWGiwa8ko9ETxL+uWVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVf/zQMRcEGBxgA3GCABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV",hooray:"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",look:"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",look_who_s_inside:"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",super:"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",wonderful:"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",yay:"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",you_did_it:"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",you_found_every_friend:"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IBi06f/zQsRgE0HSaZ7IxLycAHYAAP0oAl1Aanq05aznT0OmqNkxr//fz/1UKLWeyk2zk3DriWMiqDxt////dRUg0OB8SAIUAX1/////2wxVLURBMWLjR7Q9l/M31zrjYxMsDD4wkeNJJjGk8P/zQMRvFInWXDTQythzqYGCIpNjXTjnXsxKXbx/7I5qto9f+pjOY5UStvmdWARJnQCMbR////8hjGCiSDf////9agCEAEJFFFgUTnCcQECRZOYGYoFmEnojFUQCQEdpmD20c9Yci2qK//NCxHcUGdJICVsQADWOPEBVrmcjgcPihmiBLuVz1SuiUal6kV/dCqKZ1Zpna8x9X3VCCgoex3O6Sa+qUZCyufbuhByMKHLHlmtUNsaxCVLIocxGmktd/Ayjf+PXjEsslgtttttttlis//NAxIIdek5EVZsoAEGDdc6z4XHcGMuNKmL4l/t/af7uZqD91f18S7tUln+SYhMklI91bIZnGwieqzP/cq5UnrJn0z7M0NnWwjLDeH10w5270DiBx5CDeTzhIHwdFKFK8klMhQC5B0D/80LEZyWzdtpfi1gDijpIT//n3fjoWe83s/3Ru8n3kGdIpHGgoguzQpJZOPj+TJhztv/////////+nfQ9XRGIQphCzCuYcIeITU/0NqUrqXqIh11KVv//QzqIh1ylLyldSlahjZv//qX/80DELBiariBJwSgAKxg8HimM+YBgCYSDws+YzGEg8ZxEBQBFlDodDpRgDAEOEg8LOswkdEQNPb/WdEoaLA0MDssDKkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==",you_found_it:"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",you_re_doing_great:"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"};et.addClips(Dc);function Ss(i){let e=String(i).split(new RegExp("(?<=[.!?])\\s+")).map(Na).filter(t=>t&&et.hasClip(t));e.length&&et.voice(e,{gap:.15})}var za=[2,4],bs=za.reduce((i,e)=>i+e,0),ld=8,Rr=qe.reduceMotion?.75:1,tn={enter:.5*Rr,open:.42*Rr,peek:1.6,match:1.35,fly:.85*Rr,leave:.45*Rr,show:.5},cd=["Great job!","Hooray!","Wonderful!","Super!","Amazing!","Yay!","Fantastic!","You found it!","You're doing great!"];function Pc(i){let e={W:800,H:600,top:90,shelfH:90,doorW:100,doorH:120,state:"title",phase:"idle",round:0,board:0,doors:[],lead:null,twin:null,shelf:[],flyers:[],clock:0,stateTime:0,phaseTime:0,sinceProgress:0,wrongTaps:0,focus:-1,usingKeyboard:!1,started:!1},t={burst(){},rain(){},clear(){}},n=()=>e.lead?e.lead.animal:null;function s(_,C,B){e.W=_,e.H=C,e.top=B,e.shelfH=yn(C*.15,64,120);let H=Math.min(_*.94,bs*e.shelfH*1.6)/bs;e.meadowSize=Math.min(e.shelfH*.74,H*.6),e.meadowSide=Math.min(e.shelfH*.27,H*.24),r(),e.shelf.forEach((k,ee)=>o(k,ee))}function r(){let _=e.doors.length||za[e.board]*2,C=Math.max(12,Math.min(e.W,e.H)*.03),B=C,H=e.W-C,k=e.top+C*.6,ee=e.H-e.shelfH-C*.6,X=H-B,le=Math.max(80,ee-k),pe=.78,me=null;for(let j=1;j<=_;j++){let ne=Math.ceil(_/j);if(j*ne-_>=j)continue;let ve=X/j,Te=le/ne,Se=Math.min(Te*.86,ve*.84/pe);(!me||Se>me.h)&&(me={cols:j,rows:ne,h:Se,cw:ve,ch:Te})}e.doorH=Math.min(me.h,260),e.doorW=e.doorH*pe;let{cols:Pe,rows:Ne}=me,Xe=Math.min(me.cw,e.doorW*1.35),Qe=Math.min(me.ch,e.doorH*1.22);e.doors.forEach(j=>{let ne=Math.floor(j.slot/Pe),ve=ne===Ne-1?_-Pe*(Ne-1):Pe,Te=j.slot%Pe;j.x=e.W/2+(Te-(ve-1)/2)*Xe,j.y=(k+ee)/2+(ne-(Ne-1)/2)*Qe}),e.gridKey=[Pe,Ne,Math.round(e.doorW)].join("x")}function o(_,C){let B=bs,H=Math.min(e.W*.94,B*e.shelfH*1.6);_.x=e.W/2+(C-(B-1)/2)*(H/B),_.y=e.H-e.shelfH*.5}function a(){e.round=0,e.board=0,e.shelf=[],e.flyers=[],e.matchBurst=!1,t.clear(),l()}function l(){let _=za[e.board],C=Oa(Di).slice(0,_),B=Oa([...C,...C]);e.doors=B.map((H,k)=>({animal:H,slot:k,x:0,y:0,open:0,want:0,role:"closed",t:0,et:0,enter:0,delay:k*.06,seen:!1,peekT:0,hop:0,shake:0,alpha:1,glow:0})),r(),c(!0)}function c(_){let C=e.doors.filter(k=>k.role!=="found"),B=C.filter(k=>k.seen&&C.some(ee=>ee!==k&&ee.animal===k.animal&&!ee.seen)),H;if(B.length){let k=Ii(B);H=C.find(ee=>ee!==k&&ee.animal===k.animal)}else H=Ii(C.filter(k=>!k.seen))||Ii(C);e.lead=H,e.twin=C.find(k=>k!==H&&k.animal===H.animal),e.state="playing",e.phase="lead",e.phaseTime=_?-tn.enter-e.doors.length*.06:0,e.stateTime=0,e.sinceProgress=0,e.wrongTaps=0,e.focus=-1,e.firstOfBoard=_,i.progress(e.round)}function h(){let _=e.lead;_.want=1,_.role="lead",_.t=0,_.seen=!0,et.whoosh(),Cr(_.animal,.25);let C=_.animal.name;i.prompt(_.animal,e.round);let B=e.firstOfBoard?"Look who's inside! ":"";i.announce(`${B}Hello ${C}! Find the other ${C}.`),Ss(`${B}Hello ${C}!`)}function u(){e.state==="title"&&(e.started=!0,et.unlock(),et.tap(),i.hideTitle(),a())}function p(){if(i.hideFinale(),i.hideCheer(),!e.started)return u();a()}let d=()=>e.state==="playing"&&e.phase==="find",m=()=>d()?e.doors.filter(_=>_.role==="closed"&&_.open<.05):[];function A(_,C){let B=null,H=1/0;return m().forEach(k=>{let ee=Math.abs(_-k.x)/(e.doorW*.58),X=Math.abs(C-k.y)/(e.doorH*.58),le=Math.max(ee,X);le<1&&le<H&&(B=k,H=le)}),B}function g(_){if(!_||!m().includes(_))return;e.sinceProgress=0;let C=_.seen;if(_.want=1,_.t=0,_.seen=!0,Cr(_.animal,.2),_===e.twin){_.role="match",e.lead.role="match",e.phase="match",e.phaseTime=0,et.correct(e.round),setTimeout(()=>et.sparkle(),350);let B=_.animal.name,H=C||e.wrongTaps===0?Ii(["Great remembering!","You found it!","Yay!"]):Ii(cd);i.cheer(`Two ${B==="puppy"?"puppies":B==="bunny"?"bunnies":B==="mouse"?"mice":B==="kitty"?"kitties":"chicks"}!`,H,_.animal.text),i.announce(`${H} You found the other ${B}!`),Ss(H),i.progress(e.round+1)}else _.role="peek",_.peekT=0,e.wrongTaps++,et.tap(),setTimeout(()=>et.gentleNo(),450),i.nudge(),i.announce(`That is the ${_.animal.name}. Find the other ${n().name}.`),Ss(`Hello ${_.animal.name}!`)}function f(_,C){if(e.usingKeyboard=!1,e.focus=-1,e.state==="title")return u();g(A(_,C))}let b=()=>m().sort((_,C)=>_.slot-C.slot);function T(_){let C=b();if(!C.length)return;let B=C[(C.indexOf(e.doors[e.focus])+_+C.length)%C.length];e.focus=e.doors.indexOf(B),e.usingKeyboard=!0,i.announce(`Door ${B.slot+1}`)}function y(){if(e.usingKeyboard=!0,e.state==="title")return u();if(e.state==="finale")return p();if(!d())return;let _=e.doors[e.focus];_&&m().includes(_)?g(_):T(1)}function w(){if(e.state!=="playing"||!e.lead||e.phase==="lead")return;let _=n().name;i.announce(`Find the other ${_}.`),Ss(`Hello ${_}!`),Cr(n()),e.lead.hop=.001,i.nudge()}function I(_){if(e.clock+=_,e.stateTime+=_,e.phaseTime+=_,e.state==="playing"&&e.phase==="find"&&(e.sinceProgress+=_),e.doors.forEach(C=>{C.t+=_,C.et+=_,C.enter=yn((C.et-C.delay)/tn.enter,0,1);let B=_/tn.open;C.open=C.want>C.open?Math.min(C.want,C.open+B):Math.max(C.want,C.open-B*.8),C.role==="peek"?(C.peekT+=_,C.peekT>tn.peek&&(C.want=0,C.role="closing")):C.role==="closing"&&C.open<=0&&(C.role="closed"),C.hop>0&&(C.hop+=_,C.hop>.6&&(C.hop=0))}),e.flyers=e.flyers.filter(C=>(C.t+=_,C.t>=tn.fly?(C.pair.landed++,C.pair.landed===1&&(et.pop(et.note(C.pair.index+2)),t.burst(C.pair.x,C.pair.y-e.shelfH*.3,[C.animal.body,C.animal.inner,"#FFFFFF","#FDE68A"],!1)),!1):!0)),e.shelf.forEach(C=>C.t+=_),e.state==="playing"){if(e.phase==="lead"&&e.phaseTime>=.15)h(),e.phase="opening";else if(e.phase==="opening"&&e.lead.open>=1)e.phase="find",e.focus=e.usingKeyboard?e.doors.indexOf(b()[0]):-1;else if(e.phase==="match")e.phaseTime>.45&&!e.matchBurst&&(e.matchBurst=!0,[e.lead,e.twin].forEach(C=>{C.hop=.001,t.burst(C.x,C.y,[C.animal.body,C.animal.inner,"#FFFFFF","#FDE68A"],!0)})),e.phaseTime>tn.match&&D();else if(e.phase==="fly"&&e.phaseTime>tn.fly+tn.show){i.hideCheer(),e.matchBurst=!1,e.round++;let C=e.doors.filter(B=>B.role!=="found");e.round>=bs?F():C.length?c(!1):(e.phase="leave",e.phaseTime=0,e.state="between")}}else e.state==="between"&&(e.doors.forEach(C=>C.alpha=yn(1-e.phaseTime/tn.leave,0,1)),e.phaseTime>tn.leave+.1&&(e.board++,l()));e.state==="finale"&&!qe.reduceMotion&&Math.random()<_*6&&t.rain()}function D(){let _={animal:e.lead.animal,index:e.shelf.length,x:0,y:0,t:0,landed:0};o(_,_.index),e.shelf.push(_),[e.lead,e.twin].forEach((C,B)=>{e.flyers.push({animal:C.animal,fromX:C.x,fromY:C.y,side:B?1:-1,pair:_,t:0}),C.role="found",C.want=1}),et.whoosh(),e.phase="fly",e.phaseTime=0}function F(){e.state="finale",e.phase="idle",e.stateTime=0,e.lead=null,i.finale(),et.finale(),i.announce("Hooray! You found every friend! Press Enter or tap Play again."),Ss("You found every friend! Hooray!")}function S(){return!d()||e.sinceProgress<ld&&e.wrongTaps<2?null:e.twin&&e.twin.role==="closed"&&e.twin.open<.05?e.twin:null}function M(_){let C=yn(_.t/tn.fly,0,1),B=_.pair.x+_.side*e.meadowSide,H=_.pair.y+(e.shelfH*.74-e.meadowSize)*.45,k=Math.sin(C*Math.PI)*Math.min(e.H*.18,140);return{x:_.fromX+(B-_.fromX)*C,y:_.fromY+(H-_.fromY)*C-k,k:C}}function V(){let _=e.phase==="find"&&e.state==="playing"&&e.doors.every(B=>B.enter>=1)?m():[],C=e.usingKeyboard&&e.doors[e.focus]&&m().includes(e.doors[e.focus])?`door ${e.doors[e.focus].slot+1}`:null;return{state:e.state,round:e.round,rounds:bs,target:e.state==="playing"&&e.lead?e.lead.animal.name:null,shelf:e.shelf.map(B=>B.animal.name),focused:C,targetSize:Math.round(Math.min(e.doorW,e.doorH)),targets:_.map(B=>({x:B.x,y:B.y,label:`door ${B.slot+1}`,correct:B===e.twin,action:"tap"}))}}return{s:e,fx:t,T:tn,layout:s,update:I,begin:u,restart:p,pressAt:f,moveFocus:T,activate:y,repeatPrompt:w,hint:S,flyerPos:M,testInfo:V}}var oh=0,Tl=1,ah=2;var _l=1,Ro=2,Tn=3,Ln=0,Ct=1,zt=2,zn=0,pi=1,wl=2,Cl=3,Rl=4,lh=5,jn=100,ch=101,hh=102,uh=103,dh=104,fh=200,ph=201,mh=202,gh=203,$r=204,eo=205,Ah=206,xh=207,yh=208,vh=209,Mh=210,Eh=211,Sh=212,bh=213,Th=214,Io=0,Vo=1,Do=2,mi=3,Po=4,Uo=5,Fo=6,Lo=7,Il=0,_h=1,wh=2,pn=0,Ch=1,Rh=2,Ih=3,Vh=4,Dh=5,Ph=6,Uh=7;var Vl=300,vi=301,Mi=302,No=303,Bo=304,dr=306,Xi=1e3,Zn=1001,to=1002,_t=1003,Fh=1004;var fr=1005;var hn=1006,qo=1007;var si=1008;var mn=1009,Dl=1010,Pl=1011,as=1012,Oo=1013,ri=1014,gn=1015,ls=1016,zo=1017,ko=1018,cs=1020,Ul=35902,Fl=35899,Ll=1021,Nl=1022,sn=1023,Ji=1026,hs=1027,us=1028,Ho=1029,Bl=1030,Go=1031;var Qo=1033,pr=33776,mr=33777,gr=33778,Ar=33779,Wo=35840,Yo=35841,Ko=35842,Xo=35843,Jo=36196,Zo=37492,jo=37496,$o=37808,ea=37809,ta=37810,na=37811,ia=37812,sa=37813,ra=37814,oa=37815,aa=37816,la=37817,ca=37818,ha=37819,ua=37820,da=37821,fa=36492,pa=36494,ma=36495,ga=36283,Aa=36284,xa=36285,ya=36286;var Ls=2300,no=2301,jr=2302,fl=2400,pl=2401,ml=2402;var Lh=3200,Nh=3201;var va=0,Bh=1,kn="",yt="srgb",gi="srgb-linear",Ns="linear",nt="srgb";var fi=7680;var gl=519,qh=512,Oh=513,zh=514,ql=515,kh=516,Hh=517,Gh=518,Qh=519,Al=35044,Ma=35048;var Ol="300 es",cn=2e3,Bs=2001;var Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uc=1234567,Ds=Math.PI/180,Zi=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function zl(i,e){return(i%e+e)%e}function hd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ud(i,e,t){return i!==e?(t-i)/(e-i):0}function Ps(i,e,t){return(1-t)*i+t*e}function dd(i,e,t,n){return Ps(i,e,1-Math.exp(-t*n))}function fd(i,e=1){return e-Math.abs(zl(i,e*2)-e)}function pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ad(i,e){return i+Math.random()*(e-i)}function xd(i){return i*(.5-Math.random())}function yd(i){i!==void 0&&(Uc=i);let e=Uc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vd(i){return i*Ds}function Md(i){return i*Zi}function Ed(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Td(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kl={DEG2RAD:Ds,RAD2DEG:Zi,generateUUID:Ei,clamp:Ye,euclideanModulo:zl,mapLinear:hd,inverseLerp:ud,lerp:Ps,damp:dd,pingpong:fd,smoothstep:pd,smootherstep:md,randInt:gd,randFloat:Ad,randFloatSpread:xd,seededRandom:yd,degToRad:vd,radToDeg:Md,isPowerOfTwo:Ed,ceilPowerOfTwo:Sd,floorPowerOfTwo:bd,setQuaternionFromProperEuler:Td,normalize:Nt,denormalize:Yi},fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],d=r[o+1],m=r[o+2],A=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=m,e[t+3]=A;return}if(u!==A||l!==p||c!==d||h!==m){let g=1-a,f=l*p+c*d+h*m+u*A,b=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let w=Math.sqrt(T),I=Math.atan2(w,f*b);g=Math.sin(g*I)/w,a=Math.sin(a*I)/w}let y=a*b;if(l=l*g+p*y,c=c*g+d*y,h=h*g+m*y,u=u*g+A*y,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*p,e[t+1]=l*m+h*p+c*u-a*d,e[t+2]=c*m+h*d+a*p-l*u,e[t+3]=h*m-a*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new N,Fc=new un,ke=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],m=n[8],A=s[0],g=s[3],f=s[6],b=s[1],T=s[4],y=s[7],w=s[2],I=s[5],D=s[8];return r[0]=o*A+a*b+l*w,r[3]=o*g+a*T+l*I,r[6]=o*f+a*y+l*D,r[1]=c*A+h*b+u*w,r[4]=c*g+h*T+u*I,r[7]=c*f+h*y+u*D,r[2]=p*A+d*b+m*w,r[5]=p*g+d*T+m*I,r[8]=p*f+d*y+m*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*r,d=c*r-o*l,m=t*u+n*p+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return e[0]=u*A,e[1]=(s*c-h*n)*A,e[2]=(a*n-s*o)*A,e[3]=p*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-a*t)*A,e[6]=d*A,e[7]=(n*l-c*t)*A,e[8]=(o*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new ke;function Hl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wh(){let i=qs("canvas");return i.style.display="block",i}var Lc={};function ji(i){i in Lc||(Lc[i]=!0,console.warn(i))}function Yh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){let i={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===nt&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gi]:{primaries:e,whitePoint:n,transfer:Ns,toXYZ:Nc,fromXYZ:Bc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Nc,fromXYZ:Bc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var Je=_d();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=qs("canvas")),Ui.width=e.width,Ui.height=e.height;let s=Ui.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wd=0,$i=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ga(s[o].image)):r.push(Ga(s[o]))}else r=Ga(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cd=0,Qa=new N,Bt=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=hn,o=si,a=sn,l=mn,c=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ei(),this.name="",this.source=new $i(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xi:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xi:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Vl;Bt.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],m=l[9],A=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-A)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+A)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(d+1)/2,w=(f+1)/2,I=(h+p)/4,D=(u+A)/4,F=(m+g)/4;return T>y&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=I/n,r=D/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=F/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=D/r,s=F/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-A)*(u-A)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-A)/b,this.z=(p-h)/b,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Bt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $i(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends so{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_t,this.minFilter=_t,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_t,this.minFilter=_t,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),Vr.subVectors(this.max,Ts),Fi.subVectors(e.a,Ts),Li.subVectors(e.b,Ts),Ni.subVectors(e.c,Ts),Gn.subVectors(Li,Fi),Qn.subVectors(Ni,Li),ci.subVectors(Fi,Ni);let t=[0,-Gn.z,Gn.y,0,-Qn.z,Qn.y,0,-ci.z,ci.y,Gn.z,0,-Gn.x,Qn.z,0,-Qn.x,ci.z,0,-ci.x,-Gn.y,Gn.x,0,-Qn.y,Qn.x,0,-ci.y,ci.x,0];return!Wa(t,Fi,Li,Ni,Vr)||(t=[1,0,0,0,1,0,0,0,1],!Wa(t,Fi,Li,Ni,Vr))?!1:(Dr.crossVectors(Gn,Qn),t=[Dr.x,Dr.y,Dr.z],Wa(t,Fi,Li,Ni,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},In=[new N,new N,new N,new N,new N,new N,new N,new N],on=new N,Ir=new Sn,Fi=new N,Li=new N,Ni=new N,Gn=new N,Qn=new N,ci=new N,Ts=new N,Vr=new N,Dr=new N,hi=new N;function Wa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hi.fromArray(i,r);let a=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Rd=new Sn,_s=new N,Ya=new N,$n=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Ya)),this.expandByPoint(_s.copy(e.center).sub(Ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vn=new N,Ka=new N,Pr=new N,Wn=new N,Xa=new N,Ur=new N,Ja=new N,oo=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ka.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Ka);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Pr),a=Wn.dot(this.direction),l=-Wn.dot(Pr),c=Wn.lengthSq(),h=Math.abs(1-o*o),u,p,d,m;if(h>0)if(u=o*l-a,p=o*a-l,m=r*h,u>=0)if(p>=-m)if(p<=m){let A=1/h;u*=A,p*=A,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ka).addScaledVector(Pr,p),d}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){Xa.subVectors(t,e),Ur.subVectors(n,e),Ja.crossVectors(Xa,Ur);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,e);let l=a*this.direction.dot(Ur.crossVectors(Wn,Ur));if(l<0)return null;let c=a*this.direction.dot(Xa.cross(Wn));if(c<0||l+c>o)return null;let h=-a*Wn.dot(Ja);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,p,d,m,A,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,p,d,m,A,g)}set(e,t,n,s,r,o,a,l,c,h,u,p,d,m,A,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=m,f[11]=A,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),o=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,d=o*u,m=a*h,A=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=p-A*c,t[9]=-a*l,t[2]=A-p*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,m=c*h,A=c*u;t[0]=p+A*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=A+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,m=c*h,A=c*u;t[0]=p-A*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=A-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,d=o*u,m=a*h,A=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=p*c+A,t[1]=l*u,t[5]=A*c+p,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,m=a*l,A=a*c;t[0]=l*h,t[4]=A-p*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=p-A*u}else if(e.order==="XZY"){let p=o*l,d=o*c,m=a*l,A=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+A,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=A*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Vd)}lookAt(e,t,n){let s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Yn.crossVectors(n,Qt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Yn.crossVectors(n,Qt)),Yn.normalize(),Fr.crossVectors(Qt,Yn),s[0]=Yn.x,s[4]=Fr.x,s[8]=Qt.x,s[1]=Yn.y,s[5]=Fr.y,s[9]=Qt.y,s[2]=Yn.z,s[6]=Fr.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],m=n[2],A=n[6],g=n[10],f=n[14],b=n[3],T=n[7],y=n[11],w=n[15],I=s[0],D=s[4],F=s[8],S=s[12],M=s[1],V=s[5],_=s[9],C=s[13],B=s[2],H=s[6],k=s[10],ee=s[14],X=s[3],le=s[7],pe=s[11],me=s[15];return r[0]=o*I+a*M+l*B+c*X,r[4]=o*D+a*V+l*H+c*le,r[8]=o*F+a*_+l*k+c*pe,r[12]=o*S+a*C+l*ee+c*me,r[1]=h*I+u*M+p*B+d*X,r[5]=h*D+u*V+p*H+d*le,r[9]=h*F+u*_+p*k+d*pe,r[13]=h*S+u*C+p*ee+d*me,r[2]=m*I+A*M+g*B+f*X,r[6]=m*D+A*V+g*H+f*le,r[10]=m*F+A*_+g*k+f*pe,r[14]=m*S+A*C+g*ee+f*me,r[3]=b*I+T*M+y*B+w*X,r[7]=b*D+T*V+y*H+w*le,r[11]=b*F+T*_+y*k+w*pe,r[15]=b*S+T*C+y*ee+w*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],m=e[3],A=e[7],g=e[11],f=e[15];return m*(+r*l*u-s*c*u-r*a*p+n*c*p+s*a*d-n*l*d)+A*(+t*l*d-t*c*p+r*o*p-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+f*(-s*a*h-t*l*u+t*a*p+s*o*u-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],m=e[12],A=e[13],g=e[14],f=e[15],b=u*g*c-A*p*c+A*l*d-a*g*d-u*l*f+a*p*f,T=m*p*c-h*g*c-m*l*d+o*g*d+h*l*f-o*p*f,y=h*A*c-m*u*c+m*a*d-o*A*d-h*a*f+o*u*f,w=m*u*l-h*A*l-m*a*p+o*A*p+h*a*g-o*u*g,I=t*b+n*T+s*y+r*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=b*D,e[1]=(A*p*r-u*g*r-A*s*d+n*g*d+u*s*f-n*p*f)*D,e[2]=(a*g*r-A*l*r+A*s*c-n*g*c-a*s*f+n*l*f)*D,e[3]=(u*l*r-a*p*r-u*s*c+n*p*c+a*s*d-n*l*d)*D,e[4]=T*D,e[5]=(h*g*r-m*p*r+m*s*d-t*g*d-h*s*f+t*p*f)*D,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*f-t*l*f)*D,e[7]=(o*p*r-h*l*r+h*s*c-t*p*c-o*s*d+t*l*d)*D,e[8]=y*D,e[9]=(m*u*r-h*A*r-m*n*d+t*A*d+h*n*f-t*u*f)*D,e[10]=(o*A*r-m*a*r+m*n*c-t*A*c-o*n*f+t*a*f)*D,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*D,e[12]=w*D,e[13]=(h*A*s-m*u*s+m*n*p-t*A*p-h*n*g+t*u*g)*D,e[14]=(m*a*s-o*A*s-m*n*l+t*A*l+o*n*g-t*a*g)*D,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*p+t*a*p)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,p=r*c,d=r*h,m=r*u,A=o*h,g=o*u,f=a*u,b=l*c,T=l*h,y=l*u,w=n.x,I=n.y,D=n.z;return s[0]=(1-(A+f))*w,s[1]=(d+y)*w,s[2]=(m-T)*w,s[3]=0,s[4]=(d-y)*I,s[5]=(1-(p+f))*I,s[6]=(g+b)*I,s[7]=0,s[8]=(m+T)*D,s[9]=(g-b)*D,s[10]=(1-(p+A))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Bi.set(s[0],s[1],s[2]).length(),o=Bi.set(s[4],s[5],s[6]).length(),a=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],an.copy(this);let c=1/r,h=1/o,u=1/a;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=cn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),m,A;if(l)m=r/(o-r),A=o*r/(o-r);else if(a===cn)m=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===Bs)m=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=cn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),m,A;if(l)m=1/(o-r),A=o/(o-r);else if(a===cn)m=-2/(o-r),A=-(o+r)/(o-r);else if(a===Bs)m=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bi=new N,an=new ot,Id=new N(0,0,0),Vd=new N(1,1,1),Yn=new N,Fr=new N,Qt=new N,qc=new ot,Oc=new un,Yt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dd=0,zc=new N,qi=new un,Dn=new ot,Lr=new N,ws=new N,Pd=new N,Ud=new un,kc=new N(1,0,0),Hc=new N(0,1,0),Gc=new N(0,0,1),Qc={type:"added"},Fd={type:"removed"},Oi={type:"childadded",child:null},Za={type:"childremoved",child:null},Pt=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Yt,n=new un,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new ke}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(kc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return zc.copy(e).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ws,Lr,this.up):Dn.lookAt(Lr,ws,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Dn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new N(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new N,Pn=new N,ja=new N,Un=new N,zi=new N,ki=new N,Wc=new N,$a=new N,el=new N,tl=new N,nl=new mt,il=new mt,sl=new mt,Jn=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ln.subVectors(e,t),s.cross(ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ln.subVectors(s,t),Pn.subVectors(n,t),ja.subVectors(e,t);let o=ln.dot(ln),a=ln.dot(Pn),l=ln.dot(ja),c=Pn.dot(Pn),h=Pn.dot(ja),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,m=(o*h-a*l)*p;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(e,t),il.fromBufferAttribute(e,n),sl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nl,r.x),o.addScaledVector(il,r.y),o.addScaledVector(sl,r.z),o}static isFrontFacing(e,t,n,s){return ln.subVectors(n,t),Pn.subVectors(e,t),ln.cross(Pn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),ln.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;zi.subVectors(s,n),ki.subVectors(r,n),$a.subVectors(e,n);let l=zi.dot($a),c=ki.dot($a);if(l<=0&&c<=0)return t.copy(n);el.subVectors(e,s);let h=zi.dot(el),u=ki.dot(el);if(h>=0&&u<=h)return t.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(zi,o);tl.subVectors(e,r);let d=zi.dot(tl),m=ki.dot(tl);if(m>=0&&d<=m)return t.copy(r);let A=d*c-l*m;if(A<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ki,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Wc.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Wc,a);let f=1/(g+A+p);return o=A*f,a=p*f,t.copy(n).addScaledVector(zi,o).addScaledVector(ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=zl(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rl(o,r,e+1/3),this.g=rl(o,r,e),this.b=rl(o,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Je.workingToColorSpace(Vt.copy(this),e),Math.round(Ye(Vt.r*255,0,255))*65536+Math.round(Ye(Vt.g*255,0,255))*256+Math.round(Ye(Vt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=yt){Je.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Nr);let n=Ps(Kn.h,Nr.h,t),s=Ps(Kn.s,Nr.s,t),r=Ps(Kn.l,Nr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Oe;Oe.NAMES=Kh;var Ld=0,Bn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=pi,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$r,this.blendDst=eo,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$r&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wt=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xt=new N,Br=new fe,Nd=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}};var ks=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bd=0,nn=new ot,ol=new Pt,Hi=new N,Wt=new Sn,Cs=new Sn,St=new N,Kt=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hl(e)?Hs:ks)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(Wt.min,Cs.min),Wt.expandByPoint(St),St.addVectors(Wt.max,Cs.max),Wt.expandByPoint(St)):(Wt.expandByPoint(Cs.min),Wt.expandByPoint(Cs.max))}Wt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)St.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(St));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)St.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(e,c),St.add(Hi)),s=Math.max(s,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new N,l[F]=new N;let c=new N,h=new N,u=new N,p=new fe,d=new fe,m=new fe,A=new N,g=new N;function f(F,S,M){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),p.fromBufferAttribute(r,F),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(p),m.sub(p);let V=1/(d.x*m.y-m.x*d.y);isFinite(V)&&(A.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(V),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(V),a[F].add(A),a[S].add(A),a[M].add(A),l[F].add(g),l[S].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let F=0,S=b.length;F<S;++F){let M=b[F],V=M.start,_=M.count;for(let C=V,B=V+_;C<B;C+=3)f(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let T=new N,y=new N,w=new N,I=new N;function D(F){w.fromBufferAttribute(s,F),I.copy(w);let S=a[F];T.copy(S),T.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(I,S);let V=y.dot(l[F])<0?-1:1;o.setXYZW(F,T.x,T.y,T.z,V)}for(let F=0,S=b.length;F<S;++F){let M=b[F],V=M.start,_=M.count;for(let C=V,B=V+_;C<B;C+=3)D(e.getX(C+0)),D(e.getX(C+1)),D(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let p=0,d=e.count;p<d;p+=3){let m=e.getX(p+0),A=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,m=0;for(let A=0,g=l.length;A<g;A++){a.isInterleavedBufferAttribute?d=l[A]*a.data.stride+a.offset:d=l[A]*h;for(let f=0;f<h;f++)p[m++]=c[d++]}return new Ot(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yc=new ot,ui=new oo,qr=new $n,Kc=new N,Or=new N,zr=new N,kr=new N,al=new N,Hr=new N,Xc=new N,Gr=new N,je=class extends Pt{constructor(e=new Kt,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(al.fromBufferAttribute(u,e),o?Hr.addScaledVector(al,h):Hr.addScaledVector(al.sub(t),h))}t.add(Hr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(qr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(qr,Kc)===null||ui.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&(Yc.copy(r).invert(),ui.copy(e.ray).applyMatrix4(Yc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,A=p.length;m<A;m++){let g=p[m],f=o[g.materialIndex],b=Math.max(g.start,d.start),T=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,w=T;y<w;y+=3){let I=a.getX(y),D=a.getX(y+1),F=a.getX(y+2);s=Qr(this,f,e,n,c,h,u,I,D,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let g=m,f=A;g<f;g+=3){let b=a.getX(g),T=a.getX(g+1),y=a.getX(g+2);s=Qr(this,o,e,n,c,h,u,b,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,A=p.length;m<A;m++){let g=p[m],f=o[g.materialIndex],b=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,w=T;y<w;y+=3){let I=y,D=y+1,F=y+2;s=Qr(this,f,e,n,c,h,u,I,D,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let g=m,f=A;g<f;g+=3){let b=g,T=g+1,y=g+2;s=Qr(this,o,e,n,c,h,u,b,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function qd(i,e,t,n,s,r,o,a){let l;if(e.side===Ct?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ln,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Gr);return c<t.near||c>t.far?null:{distance:c,point:Gr.clone(),object:i}}function Qr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Or),i.getVertexPosition(l,zr),i.getVertexPosition(c,kr);let h=qd(i,e,t,n,Or,zr,kr,Xc);if(h){let u=new N;Jn.getBarycoord(Xc,Or,zr,kr,u),s&&(h.uv=Jn.getInterpolatedAttribute(s,a,l,c,u,new fe)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,a,l,c,u,new fe)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new N,materialIndex:0};Jn.getNormal(Or,zr,kr,p.normal),h.face=p,h.barycoord=u}return h}var ei=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function m(A,g,f,b,T,y,w,I,D,F,S){let M=y/D,V=w/F,_=y/2,C=w/2,B=I/2,H=D+1,k=F+1,ee=0,X=0,le=new N;for(let pe=0;pe<k;pe++){let me=pe*V-C;for(let Pe=0;Pe<H;Pe++){let Ne=Pe*M-_;le[A]=Ne*b,le[g]=me*T,le[f]=B,c.push(le.x,le.y,le.z),le[A]=0,le[g]=0,le[f]=I>0?1:-1,h.push(le.x,le.y,le.z),u.push(Pe/D),u.push(1-pe/F),ee+=1}}for(let pe=0;pe<F;pe++)for(let me=0;me<D;me++){let Pe=p+me+H*pe,Ne=p+me+H*(pe+1),Xe=p+(me+1)+H*(pe+1),Qe=p+(me+1)+H*pe;l.push(Pe,Ne,Qe),l.push(Ne,Xe,Qe),X+=6}a.addGroup(d,X,S),d+=X,p+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Si(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ut(i){let e={};for(let t=0;t<i.length;t++){let n=Si(i[t]);for(let s in n)e[s]=n[s]}return e}function Od(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Xh={clone:Si,merge:Ut},zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Si(e.uniforms),this.uniformsGroups=Od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gs=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xn=new N,Jc=new fe,Zc=new fe,Dt=class extends Gs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,Jc,Zc),t.subVectors(Zc,Jc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gi=-90,Qi=1,ao=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(Gi,Qi,e,t);s.layers=this.layers,this.add(s);let r=new Dt(Gi,Qi,e,t);r.layers=this.layers,this.add(r);let o=new Dt(Gi,Qi,e,t);o.layers=this.layers,this.add(o);let a=new Dt(Gi,Qi,e,t);a.layers=this.layers,this.add(a);let l=new Dt(Gi,Qi,e,t);l.layers=this.layers,this.add(l);let c=new Dt(Gi,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Qs=class extends Bt{constructor(e=[],t=vi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lo=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:zn});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=hn),new ao(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},bt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hd={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let A of e.hand.values()){let g=t.getJointPose(A,n),f=this._getHandJoint(c,A);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ai=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ts=class extends Bt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=_t,h=_t,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wi=new ot,jc=new ot,Wr=[],$c=new Sn,Gd=new ot,Rs=new je,Is=new $n,ns=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wi),$c.copy(e.boundingBox).applyMatrix4(Wi),this.boundingBox.union($c)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wi),Is.copy(e.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),jc.multiplyMatrices(n,Wi),Rs.matrixWorld=jc,Rs.raycast(e,Wr);for(let o=0,a=Wr.length;o<a;o++){let l=Wr[o];l.instanceId=r,l.object=this,t.push(l)}Wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(s*this.count),s,this.count,us,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ll=new N,Qd=new N,Wd=new ke,vn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ll.subVectors(n,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ll),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wd.getNormalMatrix(e),s=this.coplanarPoint(ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new $n,Yd=new fe(.5,.5),Yr=new N,is=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],m=r[8],A=r[9],g=r[10],f=r[11],b=r[12],T=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,f-m,w-b).normalize(),s[1].setComponents(c+o,d+h,f+m,w+b).normalize(),s[2].setComponents(c+a,d+u,f+A,w+T).normalize(),s[3].setComponents(c-a,d-u,f-A,w-T).normalize(),n)s[4].setComponents(l,p,g,y).normalize(),s[5].setComponents(c-l,d-p,f-g,w-y).normalize();else if(s[4].setComponents(c-l,d-p,f-g,w-y).normalize(),t===cn)s[5].setComponents(c+l,d+p,f+g,w+y).normalize();else if(t===Bs)s[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);let t=Yd.distanceTo(e.center);return di.radius=.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yr.x=s.normal.x>0?e.max.x:e.min.x,Yr.y=s.normal.y>0?e.max.y:e.min.y,Yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qn=class extends Bt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ys=class extends Bt{constructor(e,t,n=ri,s,r,o,a=_t,l=_t,c,h=Ji,u=1){if(h!==Ji&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ks=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var co=class i extends Kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],m=0,A=[],g=n/2,f=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(p,3)),this.setAttribute("uv",new lt(d,2));function b(){let y=new N,w=new N,I=0,D=(t-e)/n;for(let F=0;F<=r;F++){let S=[],M=F/r,V=M*(t-e)+e;for(let _=0;_<=s;_++){let C=_/s,B=C*l+a,H=Math.sin(B),k=Math.cos(B);w.x=V*H,w.y=-M*n+g,w.z=V*k,u.push(w.x,w.y,w.z),y.set(H,D,k).normalize(),p.push(y.x,y.y,y.z),d.push(C,1-M),S.push(m++)}A.push(S)}for(let F=0;F<s;F++)for(let S=0;S<r;S++){let M=A[S][F],V=A[S+1][F],_=A[S+1][F+1],C=A[S][F+1];(e>0||S!==0)&&(h.push(M,V,C),I+=3),(t>0||S!==r-1)&&(h.push(V,_,C),I+=3)}c.addGroup(f,I,0),f+=I}function T(y){let w=m,I=new fe,D=new N,F=0,S=y===!0?e:t,M=y===!0?1:-1;for(let _=1;_<=s;_++)u.push(0,g*M,0),p.push(0,M,0),d.push(.5,.5),m++;let V=m;for(let _=0;_<=s;_++){let B=_/s*l+a,H=Math.cos(B),k=Math.sin(B);D.x=S*k,D.y=g*M,D.z=S*H,u.push(D.x,D.y,D.z),p.push(0,M,0),I.x=H*.5+.5,I.y=k*.5*M+.5,d.push(I.x,I.y),m++}for(let _=0;_<s;_++){let C=w+_,B=V+_;y===!0?h.push(B,B+1,C):h.push(B+1,B,C),F+=3}c.addGroup(f,F,y===!0?1:2),f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xs=class i extends co{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new ot;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ye(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ss=class extends Xt{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends ss{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Kr=new N,cl=new Ql,hl=new Ql,ul=new Ql,uo=class extends Xt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Kr.subVectors(s[0],s[1]).add(s[0]),c=Kr);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),A=Math.pow(u.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);A<1e-4&&(A=1),m<1e-4&&(m=A),g<1e-4&&(g=A),cl.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,A,g),hl.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,A,g),ul.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,A,g)}else this.curveType==="catmullrom"&&(cl.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),hl.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),ul.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(cl.calc(l),hl.calc(l),ul.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function eh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Kd(i,e){let t=1-i;return t*t*e}function Xd(i,e){return 2*(1-i)*i*e}function Jd(i,e){return i*i*e}function Us(i,e,t,n){return Kd(i,e)+Xd(i,t)+Jd(i,n)}function Zd(i,e){let t=1-i;return t*t*t*e}function jd(i,e){let t=1-i;return 3*t*t*i*e}function $d(i,e){return 3*(1-i)*i*i*e}function ef(i,e){return i*i*i*e}function Fs(i,e,t,n,s){return Zd(i,e)+jd(i,t)+$d(i,n)+ef(i,s)}var Js=class extends Xt{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,s.x,r.x,o.x,a.x),Fs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends Xt{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,s.x,r.x,o.x,a.x),Fs(e,s.y,r.y,o.y,a.y),Fs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zs=class extends Xt{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Xt{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends Xt{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(e,s.x,r.x,o.x),Us(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Xt{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(e,s.x,r.x,o.x),Us(e,s.y,r.y,o.y),Us(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends Xt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(eh(a,l.x,c.x,h.x,u.x),eh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},xl=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:uo,CubicBezierCurve:Js,CubicBezierCurve3:fo,EllipseCurve:ss,LineCurve:Zs,LineCurve3:po,QuadraticBezierCurve:js,QuadraticBezierCurve3:mo,SplineCurve:$s}),go=class extends Xt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xl[s.type]().fromJSON(s))}return this}},er=class extends go{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zs(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new js(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Js(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $s(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ss(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},On=class extends er{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new er().fromJSON(s))}return this}};function tf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Jh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=af(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=t;p<s;p+=t){let d=i[p],m=i[p+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return tr(r,o,t,a,l,c,0),o}function Jh(i,e,t,n,s){let r;if(s===xf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=th(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=th(o/n|0,i[o],i[o+1],r);return r&&rs(r,r.next)&&(ir(r),r=r.next),r}function xi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rs(t,t.next)||pt(t.prev,t,t.next)===0)){if(ir(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function tr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&df(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?sf(i,n,s,r):nf(i)){e.push(l.i,i.i,c.i),ir(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rf(xi(i),e),tr(i,e,t,n,s,r,2)):o===2&&of(i,e,t,n,s,r):tr(xi(i),e,t,n,s,r,1);break}}}function nf(i){let e=i.prev,t=i,n=i.next;if(pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=d&&Vs(s,a,r,l,o,c,m.x,m.y)&&pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(pt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,d=Math.min(a,l,c),m=Math.min(h,u,p),A=Math.max(a,l,c),g=Math.max(h,u,p),f=yl(d,m,e,t,n),b=yl(A,g,e,t,n),T=i.prevZ,y=i.nextZ;for(;T&&T.z>=f&&y&&y.z<=b;){if(T.x>=d&&T.x<=A&&T.y>=m&&T.y<=g&&T!==s&&T!==o&&Vs(a,h,l,u,c,p,T.x,T.y)&&pt(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=d&&y.x<=A&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Vs(a,h,l,u,c,p,y.x,y.y)&&pt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=f;){if(T.x>=d&&T.x<=A&&T.y>=m&&T.y<=g&&T!==s&&T!==o&&Vs(a,h,l,u,c,p,T.x,T.y)&&pt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=A&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Vs(a,h,l,u,c,p,y.x,y.y)&&pt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!rs(n,s)&&jh(n,t,t.next,s)&&nr(n,s)&&nr(s,n)&&(e.push(n.i,t.i,s.i),ir(t),ir(t.next),t=i=s),t=t.next}while(t!==i);return xi(t)}function of(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mf(o,a)){let l=$h(o,a);o=xi(o,o.next),l=xi(l,l.next),tr(o,e,t,n,s,r,0),tr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function af(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Jh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(pf(c))}s.sort(lf);for(let r=0;r<s.length;r++)t=cf(s[r],t);return t}function lf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cf(i,e){let t=hf(i,e);if(!t)return e;let n=$h(t,i);return xi(n,n.next),xi(t,t.next)}function hf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(rs(i,t))return t;do{if(rs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);nr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&uf(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function uf(i,e){return pt(i.prev,i,e.prev)<0&&pt(e.next,i,i.next)<0}function df(i,e,t,n){let s=i;do s.z===0&&(s.z=yl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ff(s)}function ff(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function yl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Vs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Zh(i,e,t,n,s,r,o,a)}function mf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gf(i,e)&&(nr(i,e)&&nr(e,i)&&Af(i,e)&&(pt(i.prev,i,e.prev)||pt(i,e.prev,e))||rs(i,e)&&pt(i.prev,i,i.next)>0&&pt(e.prev,e,e.next)>0)}function pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rs(i,e){return i.x===e.x&&i.y===e.y}function jh(i,e,t,n){let s=Jr(pt(i,e,t)),r=Jr(pt(i,e,n)),o=Jr(pt(t,n,i)),a=Jr(pt(t,n,e));return!!(s!==r&&o!==a||s===0&&Xr(i,t,e)||r===0&&Xr(i,n,e)||o===0&&Xr(t,i,n)||a===0&&Xr(t,e,n))}function Xr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jr(i){return i>0?1:i<0?-1:0}function gf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function nr(i,e){return pt(i.prev,i,i.next)<0?pt(i,e,i.next)>=0&&pt(i,i.prev,e)>=0:pt(i,e,i.prev)<0||pt(i,i.next,e)<0}function Af(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $h(i,e){let t=vl(i.i,i.x,i.y),n=vl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function th(i,e,t,n){let s=vl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ml=class{static triangulate(e,t,n=2){return tf(e,t,n)}},Mn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nh(e),ih(n,e);let o=e.length;t.forEach(nh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ih(n,t[l]);let a=Ml.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ih(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var sr=class i extends Kt{constructor(e=new On([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:yf,T,y=!1,w,I,D,F;f&&(T=f.getSpacedPoints(h),y=!0,p=!1,w=f.computeFrenetFrames(h,!1),I=new N,D=new N,F=new N),p||(g=0,d=0,m=0,A=0);let S=a.extractPoints(c),M=S.shape,V=S.holes;if(!Mn.isClockWise(M)){M=M.reverse();for(let se=0,te=V.length;se<te;se++){let L=V[se];Mn.isClockWise(L)&&(V[se]=L.reverse())}}function C(se){let L=10000000000000001e-36,z=se[0];for(let J=1;J<=se.length;J++){let Q=J%se.length,Y=se[Q],ue=Y.x-z.x,Ae=Y.y-z.y,E=ue*ue+Ae*Ae,x=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(z.x),Math.abs(z.y)),P=L*x*x;if(E<=P){se.splice(Q,1),J--;continue}z=Y}}C(M),V.forEach(C);let B=V.length,H=M;for(let se=0;se<B;se++){let te=V[se];M=M.concat(te)}function k(se,te,L){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(te,L)}let ee=M.length;function X(se,te,L){let z,J,Q,Y=se.x-te.x,ue=se.y-te.y,Ae=L.x-se.x,E=L.y-se.y,x=Y*Y+ue*ue,P=Y*E-ue*Ae;if(Math.abs(P)>Number.EPSILON){let G=Math.sqrt(x),$=Math.sqrt(Ae*Ae+E*E),Z=te.x-ue/G,Ce=te.y+Y/G,he=L.x-E/$,_e=L.y+Ae/$,Ee=((he-Z)*E-(_e-Ce)*Ae)/(Y*E-ue*Ae);z=Z+Y*Ee-se.x,J=Ce+ue*Ee-se.y;let re=z*z+J*J;if(re<=2)return new fe(z,J);Q=Math.sqrt(re/2)}else{let G=!1;Y>Number.EPSILON?Ae>Number.EPSILON&&(G=!0):Y<-Number.EPSILON?Ae<-Number.EPSILON&&(G=!0):Math.sign(ue)===Math.sign(E)&&(G=!0),G?(z=-ue,J=Y,Q=Math.sqrt(x)):(z=Y,J=ue,Q=Math.sqrt(x/2))}return new fe(z/Q,J/Q)}let le=[];for(let se=0,te=H.length,L=te-1,z=se+1;se<te;se++,L++,z++)L===te&&(L=0),z===te&&(z=0),le[se]=X(H[se],H[L],H[z]);let pe=[],me,Pe=le.concat();for(let se=0,te=B;se<te;se++){let L=V[se];me=[];for(let z=0,J=L.length,Q=J-1,Y=z+1;z<J;z++,Q++,Y++)Q===J&&(Q=0),Y===J&&(Y=0),me[z]=X(L[z],L[Q],L[Y]);pe.push(me),Pe=Pe.concat(me)}let Ne;if(g===0)Ne=Mn.triangulateShape(H,V);else{let se=[],te=[];for(let L=0;L<g;L++){let z=L/g,J=d*Math.cos(z*Math.PI/2),Q=m*Math.sin(z*Math.PI/2)+A;for(let Y=0,ue=H.length;Y<ue;Y++){let Ae=k(H[Y],le[Y],Q);Te(Ae.x,Ae.y,-J),z===0&&se.push(Ae)}for(let Y=0,ue=B;Y<ue;Y++){let Ae=V[Y];me=pe[Y];let E=[];for(let x=0,P=Ae.length;x<P;x++){let G=k(Ae[x],me[x],Q);Te(G.x,G.y,-J),z===0&&E.push(G)}z===0&&te.push(E)}}Ne=Mn.triangulateShape(se,te)}let Xe=Ne.length,Qe=m+A;for(let se=0;se<ee;se++){let te=p?k(M[se],Pe[se],Qe):M[se];y?(D.copy(w.normals[0]).multiplyScalar(te.x),I.copy(w.binormals[0]).multiplyScalar(te.y),F.copy(T[0]).add(D).add(I),Te(F.x,F.y,F.z)):Te(te.x,te.y,0)}for(let se=1;se<=h;se++)for(let te=0;te<ee;te++){let L=p?k(M[te],Pe[te],Qe):M[te];y?(D.copy(w.normals[se]).multiplyScalar(L.x),I.copy(w.binormals[se]).multiplyScalar(L.y),F.copy(T[se]).add(D).add(I),Te(F.x,F.y,F.z)):Te(L.x,L.y,u/h*se)}for(let se=g-1;se>=0;se--){let te=se/g,L=d*Math.cos(te*Math.PI/2),z=m*Math.sin(te*Math.PI/2)+A;for(let J=0,Q=H.length;J<Q;J++){let Y=k(H[J],le[J],z);Te(Y.x,Y.y,u+L)}for(let J=0,Q=V.length;J<Q;J++){let Y=V[J];me=pe[J];for(let ue=0,Ae=Y.length;ue<Ae;ue++){let E=k(Y[ue],me[ue],z);y?Te(E.x,E.y+T[h-1].y,T[h-1].x+L):Te(E.x,E.y,u+L)}}}j(),ne();function j(){let se=s.length/3;if(p){let te=0,L=ee*te;for(let z=0;z<Xe;z++){let J=Ne[z];Se(J[2]+L,J[1]+L,J[0]+L)}te=h+g*2,L=ee*te;for(let z=0;z<Xe;z++){let J=Ne[z];Se(J[0]+L,J[1]+L,J[2]+L)}}else{for(let te=0;te<Xe;te++){let L=Ne[te];Se(L[2],L[1],L[0])}for(let te=0;te<Xe;te++){let L=Ne[te];Se(L[0]+ee*h,L[1]+ee*h,L[2]+ee*h)}}n.addGroup(se,s.length/3-se,0)}function ne(){let se=s.length/3,te=0;ve(H,te),te+=H.length;for(let L=0,z=V.length;L<z;L++){let J=V[L];ve(J,te),te+=J.length}n.addGroup(se,s.length/3-se,1)}function ve(se,te){let L=se.length;for(;--L>=0;){let z=L,J=L-1;J<0&&(J=se.length-1);for(let Q=0,Y=h+g*2;Q<Y;Q++){let ue=ee*Q,Ae=ee*(Q+1),E=te+z+ue,x=te+J+ue,P=te+J+Ae,G=te+z+Ae;We(E,x,P,G)}}}function Te(se,te,L){l.push(se),l.push(te),l.push(L)}function Se(se,te,L){tt(se),tt(te),tt(L);let z=s.length/3,J=b.generateTopUV(n,s,z-3,z-2,z-1);R(J[0]),R(J[1]),R(J[2])}function We(se,te,L,z){tt(se),tt(te),tt(z),tt(te),tt(L),tt(z);let J=s.length/3,Q=b.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);R(Q[0]),R(Q[1]),R(Q[3]),R(Q[1]),R(Q[2]),R(Q[3])}function tt(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function R(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xl[s.type]().fromJSON(s)),new i(n,e.options)}},yf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],p=e[s*3],d=e[s*3+1],m=e[s*3+2],A=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-u),new fe(p,1-m),new fe(A,1-f)]:[new fe(a,1-l),new fe(h,1-u),new fe(d,1-m),new fe(g,1-f)]}};function vf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bn=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,p=t/l,d=[],m=[],A=[],g=[];for(let f=0;f<h;f++){let b=f*p-o;for(let T=0;T<c;T++){let y=T*u-r;m.push(y,-b,0),A.push(0,0,1),g.push(T/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){let T=b+c*f,y=b+c*(f+1),w=b+1+c*(f+1),I=b+1+c*f;d.push(T,y,I),d.push(y,w,I)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(A,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var rr=class i extends Kt{constructor(e=new On([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(o,2));function c(h){let u=s.length/3,p=h.extractPoints(t),d=p.shape,m=p.holes;Mn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,f=m.length;g<f;g++){let b=m[g];Mn.isClockWise(b)===!0&&(m[g]=b.reverse())}let A=Mn.triangulateShape(d,m);for(let g=0,f=m.length;g<f;g++){let b=m[g];d=d.concat(b)}for(let g=0,f=d.length;g<f;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,f=A.length;g<f;g++){let b=A[g],T=b[0]+u,y=b[1]+u,w=b[2]+u;n.push(T,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Mf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Mf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var fn=class i extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,p=new N,d=[],m=[],A=[],g=[];for(let f=0;f<=n;f++){let b=[],T=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let I=w/t;u.x=-e*Math.cos(s+I*r)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(s+I*r)*Math.sin(o+T*a),m.push(u.x,u.y,u.z),p.copy(u).normalize(),A.push(p.x,p.y,p.z),g.push(I+y,1-T),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){let T=h[f][b+1],y=h[f][b],w=h[f+1][b],I=h[f+1][b+1];(f!==0||o>0)&&d.push(T,y,I),(f!==n-1||l<Math.PI)&&d.push(y,w,I)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(A,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var os=class i extends Kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,p=new N;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let A=m/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(A),u.y=(e+t*Math.cos(g))*Math.sin(A),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(A),h.y=e*Math.sin(A),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let A=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,f=(s+1)*(d-1)+m,b=(s+1)*d+m;o.push(A,g,b),o.push(g,f,b)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var or=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ti=class extends Bn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ao=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ef(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pl:r=e,a=2*t-n;break;case ml:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pl:o=e,l=2*n-t;break;case ml:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),A=m*m,g=A*m,f=-p*g+2*p*A-p*m,b=(1+p)*g+(-1.5-2*p)*A+(-.5+p)*m+1,T=(-1-d)*g+(1.5+d)*A+.5*m,y=d*g-d*A;for(let w=0;w!==a;++w)r[w]=f*o[h+w]+b*o[c+w]+T*o[l+w]+y*o[u+w];return r}},vo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},Mo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zr(t,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zr(e.times,Array),values:Zr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case jr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return jr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ef(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,p=u-n,d=u+n;for(let m=0;m!==n;++m){let A=t[u+m];if(A!==t[p+m]||A!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=no;var ni=class extends Jt{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Ls;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="color";var So=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="number";var bo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)un.slerpFlat(r,0,o,c-a,o,c,l);return r}},ar=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Jt{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Ls;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Jt{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="vector";var _o=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},eu=new _o,wo=class{constructor(e){this.manager=e!==void 0?e:eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},cr=class extends lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dl=new ot,sh=new N,rh=new N,El=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(sh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var hr=class extends Gs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sl=class extends El{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Sl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Co=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wl="\\[\\]\\.:\\/",Sf=new RegExp("["+Wl+"]","g"),Yl="[^"+Wl+"]",bf="[^"+Wl.replace("\\.","")+"]",Tf=/((?:WC+[\/:])*)/.source.replace("WC",Yl),_f=/(WCOD+)?/.source.replace("WCOD",bf),wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),Cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),Rf=new RegExp("^"+Tf+_f+wf+Cf+"$"),If=["material","materials","bones","map"],bl=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sf,"")}static parseTrackName(e){let t=Rf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);If.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=bl;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bA=new Float32Array(1);function Kl(i,e,t,n){let s=Vf(n);switch(t){case Ll:return i*e;case us:return i*e/s.components*s.byteLength;case Ho:return i*e/s.components*s.byteLength;case Bl:return i*e*2/s.components*s.byteLength;case Go:return i*e*2/s.components*s.byteLength;case Nl:return i*e*3/s.components*s.byteLength;case sn:return i*e*4/s.components*s.byteLength;case Qo:return i*e*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gr:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Xo:return Math.max(i,16)*Math.max(e,8)/4;case Wo:case Ko:return Math.max(i,8)*Math.max(e,8)/2;case Jo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case na:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ua:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fa:case pa:case ma:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ga:case Aa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xa:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vf(i){switch(i){case mn:case Dl:return{byteLength:1,components:1};case as:case Pl:case ls:return{byteLength:2,components:1};case zo:case ko:return{byteLength:2,components:4};case ri:case Oo:case gn:return{byteLength:4,components:1};case Ul:case Fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pf(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let p=0;for(let d=1;d<u.length;d++){let m=u[p],A=u[d];A.start<=m.start+m.count+1?m.count=Math.max(m.count,A.start+A.count-m.start):(++p,u[p]=A)}u.length=p+1;for(let d=0,m=u.length;d<m;d++){let A=u[d];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Dp=`struct PhysicalMaterial {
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
}`,Pp=`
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,ng=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,sg=`#define STANDARD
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
}`,rg=`#define TOON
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
}`,og=`#define TOON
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
}`,ag=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Uf,alphahash_pars_fragment:Ff,alphamap_fragment:Lf,alphamap_pars_fragment:Nf,alphatest_fragment:Bf,alphatest_pars_fragment:qf,aomap_fragment:Of,aomap_pars_fragment:zf,batching_pars_vertex:kf,batching_vertex:Hf,begin_vertex:Gf,beginnormal_vertex:Qf,bsdfs:Wf,iridescence_fragment:Yf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:jf,color_fragment:$f,color_pars_fragment:ep,color_pars_vertex:tp,color_vertex:np,common:ip,cube_uv_reflection_fragment:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:op,displacementmap_vertex:ap,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:_p,envmap_vertex:gp,fog_vertex:Ap,fog_pars_vertex:xp,fog_fragment:yp,fog_pars_fragment:vp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:Ep,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:bp,lights_pars_begin:Tp,lights_toon_fragment:wp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Rp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Vp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Pp,lights_fragment_maps:Up,lights_fragment_end:Fp,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:qp,map_fragment:Op,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:Wp,morphcolor_vertex:Yp,morphnormal_vertex:Kp,morphtarget_pars_vertex:Xp,morphtarget_vertex:Jp,normal_fragment_begin:Zp,normal_fragment_maps:jp,normal_pars_fragment:$p,normal_pars_vertex:em,normal_vertex:tm,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:sm,clearcoat_pars_fragment:rm,iridescence_pars_fragment:om,opaque_fragment:am,packing:lm,premultiplied_alpha_fragment:cm,project_vertex:hm,dithering_fragment:um,dithering_pars_fragment:dm,roughnessmap_fragment:fm,roughnessmap_pars_fragment:pm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:Am,shadowmask_pars_fragment:xm,skinbase_vertex:ym,skinning_pars_vertex:vm,skinning_vertex:Mm,skinnormal_vertex:Em,specularmap_fragment:Sm,specularmap_pars_fragment:bm,tonemapping_fragment:Tm,tonemapping_pars_fragment:_m,transmission_fragment:wm,transmission_pars_fragment:Cm,uv_pars_fragment:Rm,uv_pars_vertex:Im,uv_vertex:Vm,worldpos_vertex:Dm,background_vert:Pm,background_frag:Um,backgroundCube_vert:Fm,backgroundCube_frag:Lm,cube_vert:Nm,cube_frag:Bm,depth_vert:qm,depth_frag:Om,distanceRGBA_vert:zm,distanceRGBA_frag:km,equirect_vert:Hm,equirect_frag:Gm,linedashed_vert:Qm,linedashed_frag:Wm,meshbasic_vert:Ym,meshbasic_frag:Km,meshlambert_vert:Xm,meshlambert_frag:Jm,meshmatcap_vert:Zm,meshmatcap_frag:jm,meshnormal_vert:$m,meshnormal_frag:eg,meshphong_vert:tg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:og,points_vert:ag,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:ug,sprite_frag:dg},ge={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},_n={basic:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Ut([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Ut([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Ut([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Ut([ge.points,ge.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Ut([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Ut([ge.common,ge.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Ut([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Ut([ge.sprite,ge.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Ut([ge.common,ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Ut([ge.lights,ge.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};_n.physical={uniforms:Ut([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Ea={r:0,b:0,g:0},bi=new Yt,fg=new ot;function pg(i,e,t,n,s,r,o){let a=new Oe(0),l=r===!0?0:1,c,h,u=null,p=0,d=null;function m(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?t:e).get(y)),y}function A(T){let y=!1,w=m(T);w===null?f(a,l):w&&w.isColor&&(f(w,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===dr)?(h===void 0&&(h=new je(new ei(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Si(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,D,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bi.copy(y.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(bi)),h.material.toneMapped=Je.getTransfer(w.colorSpace)!==nt,(u!==w||p!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,p=w.version,d=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new je(new bn(2,2),new dn({name:"BackgroundMaterial",uniforms:Si(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Je.getTransfer(w.colorSpace)!==nt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||p!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,p=w.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,y){T.getRGB(Ea,Gl(i)),n.buffers.color.setClear(Ea.r,Ea.g,Ea.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:A,addToRenderList:g,dispose:b}}function mg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(M,V,_,C,B){let H=!1,k=u(C,_,V);r!==k&&(r=k,c(r.object)),H=d(M,C,_,B),H&&m(M,C,_,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(M,V,_,C),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,V,_){let C=_.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let H=B[V.id];H===void 0&&(H={},B[V.id]=H);let k=H[C];return k===void 0&&(k=p(l()),H[C]=k),k}function p(M){let V=[],_=[],C=[];for(let B=0;B<t;B++)V[B]=0,_[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:_,attributeDivisors:C,object:M,attributes:{},index:null}}function d(M,V,_,C){let B=r.attributes,H=V.attributes,k=0,ee=_.getAttributes();for(let X in ee)if(ee[X].location>=0){let pe=B[X],me=H[X];if(me===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),pe===void 0||pe.attribute!==me||me&&pe.data!==me.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function m(M,V,_,C){let B={},H=V.attributes,k=0,ee=_.getAttributes();for(let X in ee)if(ee[X].location>=0){let pe=H[X];pe===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor));let me={};me.attribute=pe,pe&&pe.data&&(me.data=pe.data),B[X]=me,k++}r.attributes=B,r.attributesNum=k,r.index=C}function A(){let M=r.newAttributes;for(let V=0,_=M.length;V<_;V++)M[V]=0}function g(M){f(M,0)}function f(M,V){let _=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;_[M]=1,C[M]===0&&(i.enableVertexAttribArray(M),C[M]=1),B[M]!==V&&(i.vertexAttribDivisor(M,V),B[M]=V)}function b(){let M=r.newAttributes,V=r.enabledAttributes;for(let _=0,C=V.length;_<C;_++)V[_]!==M[_]&&(i.disableVertexAttribArray(_),V[_]=0)}function T(M,V,_,C,B,H,k){k===!0?i.vertexAttribIPointer(M,V,_,B,H):i.vertexAttribPointer(M,V,_,C,B,H)}function y(M,V,_,C){A();let B=C.attributes,H=_.getAttributes(),k=V.defaultAttributeValues;for(let ee in H){let X=H[ee];if(X.location>=0){let le=B[ee];if(le===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let pe=le.normalized,me=le.itemSize,Pe=e.get(le);if(Pe===void 0)continue;let Ne=Pe.buffer,Xe=Pe.type,Qe=Pe.bytesPerElement,j=Xe===i.INT||Xe===i.UNSIGNED_INT||le.gpuType===Oo;if(le.isInterleavedBufferAttribute){let ne=le.data,ve=ne.stride,Te=le.offset;if(ne.isInstancedInterleavedBuffer){for(let Se=0;Se<X.locationSize;Se++)f(X.location+Se,ne.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Se=0;Se<X.locationSize;Se++)g(X.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let Se=0;Se<X.locationSize;Se++)T(X.location+Se,me/X.locationSize,Xe,pe,ve*Qe,(Te+me/X.locationSize*Se)*Qe,j)}else{if(le.isInstancedBufferAttribute){for(let ne=0;ne<X.locationSize;ne++)f(X.location+ne,le.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ne=0;ne<X.locationSize;ne++)g(X.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let ne=0;ne<X.locationSize;ne++)T(X.location+ne,me/X.locationSize,Xe,pe,me*Qe,me/X.locationSize*ne*Qe,j)}}else if(k!==void 0){let pe=k[ee];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(X.location,pe);break;case 3:i.vertexAttrib3fv(X.location,pe);break;case 4:i.vertexAttrib4fv(X.location,pe);break;default:i.vertexAttrib1fv(X.location,pe)}}}}b()}function w(){F();for(let M in n){let V=n[M];for(let _ in V){let C=V[_];for(let B in C)h(C[B].object),delete C[B];delete V[_]}delete n[M]}}function I(M){if(n[M.id]===void 0)return;let V=n[M.id];for(let _ in V){let C=V[_];for(let B in C)h(C[B].object),delete C[B];delete V[_]}delete n[M.id]}function D(M){for(let V in n){let _=n[V];if(_[M.id]===void 0)continue;let C=_[M.id];for(let B in C)h(C[B].object),delete C[B];delete _[M.id]}}function F(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:A,enableAttribute:g,disableUnusedAttributes:b}}function gg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],p[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let m=0;for(let A=0;A<u;A++)m+=h[A]*p[A];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ag(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==sn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let F=D===ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==mn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==gn&&!F)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:A,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:w,maxSamples:I}}function xg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vn,a=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let m=u.clippingPlanes,A=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,T=b*4,y=f.clippingState||null;l.value=y,y=h(m,p,T,d);for(let w=0;w!==T;++w)y[w]=t[w];f.clippingState=y,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,d,m){let A=u!==null?u.length:0,g=null;if(A!==0){if(g=l.value,m!==!0||g===null){let f=d+A*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let T=0,y=d;T!==A;++T,y+=4)o.copy(u[T]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,g}}function yg(i){let e=new WeakMap;function t(o,a){return a===No?o.mapping=vi:a===Bo&&(o.mapping=Mi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===No||a===Bo)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new lo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var fs=4,tu=[.125,.215,.35,.446,.526,.582],wi=20,Xl=new hr,nu=new Oe,Jl=null,Zl=0,jl=0,$l=!1,_i=(1+Math.sqrt(5))/2,ds=1/_i,iu=[new N(-_i,ds,0),new N(_i,ds,0),new N(-ds,0,_i),new N(ds,0,_i),new N(0,_i,-ds),new N(0,_i,ds),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],vg=new N,ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=vg}=r;Jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jl,Zl,jl),this._renderer.xr.enabled=$l,e.scissorTest=!1,Sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vi||e.mapping===Mi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:ls,format:sn,colorSpace:gi,depthBuffer:!1},s=su(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=su(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=Eg(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Xl)}_sceneToCubeUV(e,t,n,s,r){let l=new Dt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(nu),u.toneMapping=pn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let A=new wt({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),g=new je(new ei,A),f=!1,b=e.background;b?b.isColor&&(A.color.copy(b),e.background=null,f=!0):(A.color.copy(nu),f=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let w=this._cubeSize;Sa(s,y*w,T>2?w:0,w,w),u.setRenderTarget(s),f&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===vi||e.mapping===Mi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Sa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Xl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=iu[(s-r-1)%iu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*wi-1),A=r/m,g=isFinite(r)?1+Math.floor(h*A):wi;g>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wi}`);let f=[],b=0;for(let D=0;D<wi;++D){let F=D/A,S=Math.exp(-F*F/2);f.push(S),D===0?b+=S:D<g&&(b+=2*S)}for(let D=0;D<f.length;D++)f[D]=f[D]/b;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:T}=this;p.dTheta.value=m,p.mipInt.value=T-n;let y=this._sizeLods[s],w=3*y*(s>T-fs?s-T+fs:0),I=4*(this._cubeSize-y);Sa(t,w,I,3*y,2*y),l.setRenderTarget(t),l.render(u,Xl)}};function Mg(i){let e=[],t=[],n=[],s=i,r=i-fs+1+tu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-fs?l=tu[o-i+fs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,A=3,g=2,f=1,b=new Float32Array(A*m*d),T=new Float32Array(g*m*d),y=new Float32Array(f*m*d);for(let I=0;I<d;I++){let D=I%3*2/3-1,F=I>2?0:-1,S=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];b.set(S,A*m*I),T.set(p,g*m*I);let M=[I,I,I,I,I,I];y.set(M,f*m*I)}let w=new Kt;w.setAttribute("position",new Ot(b,A)),w.setAttribute("uv",new Ot(T,g)),w.setAttribute("faceIndex",new Ot(y,f)),e.push(w),s>fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function su(i,e,t){let n=new En(i,e,t);return n.texture.mapping=dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Eg(i,e,t){let n=new Float32Array(wi),s=new N(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ru(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ou(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function Sg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===No||l===Bo,h=l===vi||l===Mi;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new ms(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new ms(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ji("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tg(i,e,t,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function c(u){let p=[],d=u.index,m=u.attributes.position,A=0;if(d!==null){let b=d.array;A=d.version;for(let T=0,y=b.length;T<y;T+=3){let w=b[T+0],I=b[T+1],D=b[T+2];p.push(w,I,I,D,D,w)}}else if(m!==void 0){let b=m.array;A=m.version;for(let T=0,y=b.length/3-1;T<y;T+=3){let w=T+0,I=T+1,D=T+2;p.push(w,I,I,D,D,w)}}else return;let g=new(Hl(p)?Hs:ks)(p,1);g.version=A;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _g(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function c(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*o,m),t.update(d,n,m))}function h(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let g=0;for(let f=0;f<m;f++)g+=d[f];t.update(g,n,1)}function u(p,d,m,A){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/o,d[f],A[f]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,A,0,m);let f=0;for(let b=0;b<m;b++)f+=d[b]*A[b];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cg(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let S=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),A===!0&&(T=3);let y=a.attributes.position.count*T,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*w*4*u),D=new Os(I,y,w,u);D.type=gn,D.needsUpdate=!0;let F=T*4;for(let M=0;M<u;M++){let V=g[M],_=f[M],C=b[M],B=y*w*4*M;for(let H=0;H<V.count;H++){let k=H*F;d===!0&&(s.fromBufferAttribute(V,H),I[B+k+0]=s.x,I[B+k+1]=s.y,I[B+k+2]=s.z,I[B+k+3]=0),m===!0&&(s.fromBufferAttribute(_,H),I[B+k+4]=s.x,I[B+k+5]=s.y,I[B+k+6]=s.z,I[B+k+7]=0),A===!0&&(s.fromBufferAttribute(C,H),I[B+k+8]=s.x,I[B+k+9]=s.y,I[B+k+10]=s.z,I[B+k+11]=C.itemSize===4?s.w:1)}}p={count:u,texture:D,size:new fe(y,w)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let A=0;A<c.length;A++)d+=c[A];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Rg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Tu=new Bt,au=new Ys(1,1),_u=new Os,wu=new ro,Cu=new Qs,lu=[],cu=[],hu=new Float32Array(16),uu=new Float32Array(9),du=new Float32Array(4);function gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _a(i,e){let t=cu[e];t===void 0&&(t=new Int32Array(e),cu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function Ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;du.set(n),i.uniformMatrix2fv(this.addr,!1,du),Et(t,n)}}function Fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;uu.set(n),i.uniformMatrix3fv(this.addr,!1,uu),Et(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;hu.set(n),i.uniformMatrix4fv(this.addr,!1,hu),Et(t,n)}}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(au.compareFunction=ql,r=au):r=Tu,t.setTexture2D(e||r,s)}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wu,s)}function Yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cu,s)}function Kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_u,s)}function Xg(i){switch(i){case 5126:return Ig;case 35664:return Vg;case 35665:return Dg;case 35666:return Pg;case 35674:return Ug;case 35675:return Fg;case 35676:return Lg;case 5124:case 35670:return Ng;case 35667:case 35671:return Bg;case 35668:case 35672:return qg;case 35669:case 35673:return Og;case 5125:return zg;case 36294:return kg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Kg}}function Jg(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){let t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function jg(i,e){let t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function $g(i,e){let t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function e0(i,e){let t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t0(i,e){let t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n0(i,e){let t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i0(i,e){i.uniform1iv(this.addr,e)}function s0(i,e){i.uniform2iv(this.addr,e)}function r0(i,e){i.uniform3iv(this.addr,e)}function o0(i,e){i.uniform4iv(this.addr,e)}function a0(i,e){i.uniform1uiv(this.addr,e)}function l0(i,e){i.uniform2uiv(this.addr,e)}function c0(i,e){i.uniform3uiv(this.addr,e)}function h0(i,e){i.uniform4uiv(this.addr,e)}function u0(i,e,t){let n=this.cache,s=e.length,r=_a(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tu,r[o])}function d0(i,e,t){let n=this.cache,s=e.length,r=_a(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wu,r[o])}function f0(i,e,t){let n=this.cache,s=e.length,r=_a(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cu,r[o])}function p0(i,e,t){let n=this.cache,s=e.length,r=_a(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_u,r[o])}function m0(i){switch(i){case 5126:return Jg;case 35664:return Zg;case 35665:return jg;case 35666:return $g;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return o0;case 5125:return a0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}var tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xg(t.type)}},nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m0(t.type)}},ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ec=/(\w+)(\])?(\[|\.)?/g;function fu(i,e){i.seq.push(e),i.map[e.id]=e}function g0(i,e,t){let n=i.name,s=n.length;for(ec.lastIndex=0;;){let r=ec.exec(n),o=ec.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fu(t,c===void 0?new tc(a,i,e):new nc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ic(a),fu(t,u)),t=u}}}var ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);g0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A0=37297,x0=0;function y0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mu=new ke;function v0(i){Je._getMatrix(mu,Je.workingColorSpace,i);let e=`mat3( ${mu.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Ns:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+y0(i.getShaderSource(e),a)}else return r}function M0(i,e){let t=v0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E0(i,e){let t;switch(e){case Ch:t="Linear";break;case Rh:t="Reinhard";break;case Ih:t="Cineon";break;case Vh:t="ACESFilmic";break;case Ph:t="AgX";break;case Uh:t="Neutral";break;case Dh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ba=new N;function S0(){Je.getLuminanceCoefficients(ba);let i=ba.x.toFixed(4),e=ba.y.toFixed(4),t=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function T0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xr(i){return i!==""}function Au(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(i){return i.replace(w0,R0)}var C0=new Map;function R0(i,e){let t=Ge[e];if(t===void 0){let n=C0.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sc(t)}var I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(I0,V0)}function V0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ro?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function P0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vi:case Mi:e="ENVMAP_TYPE_CUBE";break;case dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mi:e="ENVMAP_MODE_REFRACTION";break}return e}function F0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Il:e="ENVMAP_BLENDING_MULTIPLY";break;case _h:e="ENVMAP_BLENDING_MIX";break;case wh:e="ENVMAP_BLENDING_ADD";break}return e}function L0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function N0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=D0(t),c=P0(t),h=U0(t),u=F0(t),p=L0(t),d=b0(t),m=T0(r),A=s.createProgram(),g,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xr).join(`
`),f.length>0&&(f+=`
`)):(g=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),f=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==pn?E0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,M0("linearToOutputTexel",t.outputColorSpace),S0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xr).join(`
`)),o=sc(o),o=Au(o,t),o=xu(o,t),a=sc(a),a=Au(a,t),a=xu(a,t),o=yu(o),a=yu(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=b+g+o,y=b+f+a,w=pu(s,s.VERTEX_SHADER,T),I=pu(s,s.FRAGMENT_SHADER,y);s.attachShader(A,w),s.attachShader(A,I),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function D(V){if(i.debug.checkShaderErrors){let _=s.getProgramInfoLog(A)||"",C=s.getShaderInfoLog(w)||"",B=s.getShaderInfoLog(I)||"",H=_.trim(),k=C.trim(),ee=B.trim(),X=!0,le=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,w,I);else{let pe=gu(s,w,"vertex"),me=gu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+H+`
`+pe+`
`+me)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||ee==="")&&(le=!1);le&&(V.diagnostics={runnable:X,programLog:H,vertexShader:{log:k,prefix:g},fragmentShader:{log:ee,prefix:f}})}s.deleteShader(w),s.deleteShader(I),F=new ps(s,A),S=_0(s,A)}let F;this.getUniforms=function(){return F===void 0&&D(this),F};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(A,A0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x0++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=w,this.fragmentShader=I,this}var B0=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oc(e),t.set(e,n)),n}},oc=class{constructor(e){this.id=B0++,this.code=e,this.usedTimes=0}};function q0(i,e,t,n,s,r,o){let a=new zs,l=new rc,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,V,_,C){let B=_.fog,H=C.geometry,k=S.isMeshStandardMaterial?_.environment:null,ee=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),X=ee&&ee.mapping===dr?ee.image.height:null,le=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let pe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,me=pe!==void 0?pe.length:0,Pe=0;H.morphAttributes.position!==void 0&&(Pe=1),H.morphAttributes.normal!==void 0&&(Pe=2),H.morphAttributes.color!==void 0&&(Pe=3);let Ne,Xe,Qe,j;if(le){let $e=_n[le];Ne=$e.vertexShader,Xe=$e.fragmentShader}else Ne=S.vertexShader,Xe=S.fragmentShader,l.update(S),Qe=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);let ne=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Te=C.isInstancedMesh===!0,Se=C.isBatchedMesh===!0,We=!!S.map,tt=!!S.matcap,R=!!ee,se=!!S.aoMap,te=!!S.lightMap,L=!!S.bumpMap,z=!!S.normalMap,J=!!S.displacementMap,Q=!!S.emissiveMap,Y=!!S.metalnessMap,ue=!!S.roughnessMap,Ae=S.anisotropy>0,E=S.clearcoat>0,x=S.dispersion>0,P=S.iridescence>0,G=S.sheen>0,$=S.transmission>0,Z=Ae&&!!S.anisotropyMap,Ce=E&&!!S.clearcoatMap,he=E&&!!S.clearcoatNormalMap,_e=E&&!!S.clearcoatRoughnessMap,Ee=P&&!!S.iridescenceMap,re=P&&!!S.iridescenceThicknessMap,xe=G&&!!S.sheenColorMap,Fe=G&&!!S.sheenRoughnessMap,Ve=!!S.specularMap,ye=!!S.specularColorMap,He=!!S.specularIntensityMap,U=$&&!!S.transmissionMap,ce=$&&!!S.thicknessMap,de=!!S.gradientMap,we=!!S.alphaMap,oe=S.alphaTest>0,ie=!!S.alphaHash,Ie=!!S.extensions,ze=pn;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ze=i.toneMapping);let at={shaderID:le,shaderType:S.type,shaderName:S.name,vertexShader:Ne,fragmentShader:Xe,defines:S.defines,customVertexShaderID:Qe,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Se,batchingColor:Se&&C._colorsTexture!==null,instancing:Te,instancingColor:Te&&C.instanceColor!==null,instancingMorph:Te&&C.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:gi,alphaToCoverage:!!S.alphaToCoverage,map:We,matcap:tt,envMap:R,envMapMode:R&&ee.mapping,envMapCubeUVHeight:X,aoMap:se,lightMap:te,bumpMap:L,normalMap:z,displacementMap:p&&J,emissiveMap:Q,normalMapObjectSpace:z&&S.normalMapType===Bh,normalMapTangentSpace:z&&S.normalMapType===va,metalnessMap:Y,roughnessMap:ue,anisotropy:Ae,anisotropyMap:Z,clearcoat:E,clearcoatMap:Ce,clearcoatNormalMap:he,clearcoatRoughnessMap:_e,dispersion:x,iridescence:P,iridescenceMap:Ee,iridescenceThicknessMap:re,sheen:G,sheenColorMap:xe,sheenRoughnessMap:Fe,specularMap:Ve,specularColorMap:ye,specularIntensityMap:He,transmission:$,transmissionMap:U,thicknessMap:ce,gradientMap:de,opaque:S.transparent===!1&&S.blending===pi&&S.alphaToCoverage===!1,alphaMap:we,alphaTest:oe,alphaHash:ie,combine:S.combine,mapUv:We&&A(S.map.channel),aoMapUv:se&&A(S.aoMap.channel),lightMapUv:te&&A(S.lightMap.channel),bumpMapUv:L&&A(S.bumpMap.channel),normalMapUv:z&&A(S.normalMap.channel),displacementMapUv:J&&A(S.displacementMap.channel),emissiveMapUv:Q&&A(S.emissiveMap.channel),metalnessMapUv:Y&&A(S.metalnessMap.channel),roughnessMapUv:ue&&A(S.roughnessMap.channel),anisotropyMapUv:Z&&A(S.anisotropyMap.channel),clearcoatMapUv:Ce&&A(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&A(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&A(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&A(S.iridescenceMap.channel),iridescenceThicknessMapUv:re&&A(S.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&A(S.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&A(S.sheenRoughnessMap.channel),specularMapUv:Ve&&A(S.specularMap.channel),specularColorMapUv:ye&&A(S.specularColorMap.channel),specularIntensityMapUv:He&&A(S.specularIntensityMap.channel),transmissionMapUv:U&&A(S.transmissionMap.channel),thicknessMapUv:ce&&A(S.thicknessMap.channel),alphaMapUv:we&&A(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(z||Ae),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!H.attributes.uv&&(We||we),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:C.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Pe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:We&&S.map.isVideoTexture===!0&&Je.getTransfer(S.map.colorSpace)===nt,decodeVideoTextureEmissive:Q&&S.emissiveMap.isVideoTexture===!0&&Je.getTransfer(S.emissiveMap.colorSpace)===nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===zt,flipSided:S.side===Ct,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ie&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&S.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let V in S.defines)M.push(V),M.push(S.defines[V]);return S.isRawShaderMaterial===!1&&(b(M,S),T(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=m[S.type],V;if(M){let _=_n[M];V=Xh.clone(_.uniforms)}else V=S.uniforms;return V}function w(S,M){let V;for(let _=0,C=h.length;_<C;_++){let B=h[_];if(B.cacheKey===M){V=B,++V.usedTimes;break}}return V===void 0&&(V=new N0(i,M,S,r),h.push(V)),V}function I(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function D(S){l.remove(S)}function F(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:w,releaseProgram:I,releaseShaderCache:D,programs:h,dispose:F}}function O0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function z0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Mu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Eu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,p,d,m,A,g){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:m,renderOrder:u.renderOrder,z:A,group:g},i[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=A,f.group=g),e++,f}function a(u,p,d,m,A,g){let f=o(u,p,d,m,A,g);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):t.push(f)}function l(u,p,d,m,A,g){let f=o(u,p,d,m,A,g);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,p){t.length>1&&t.sort(u||z0),n.length>1&&n.sort(p||Mu),s.length>1&&s.sort(p||Mu)}function h(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function k0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Eu,i.set(n,[o])):s>=r.length?(o=new Eu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function H0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Oe};break;case"SpotLight":t={position:new N,direction:new N,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function G0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Q0=0;function W0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Y0(i){let e=new H0,t=G0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ot,o=new ot;function a(c){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,A=0,g=0,f=0,b=0,T=0,y=0,w=0,I=0,D=0;c.sort(W0);for(let S=0,M=c.length;S<M;S++){let V=c[S],_=V.color,C=V.intensity,B=V.distance,H=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)h+=_.r*C,u+=_.g*C,p+=_.b*C;else if(V.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(V.sh.coefficients[k],C);D++}else if(V.isDirectionalLight){let k=e.get(V);if(k.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let ee=V.shadow,X=t.get(V);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=V.shadow.matrix,b++}n.directional[d]=k,d++}else if(V.isSpotLight){let k=e.get(V);k.position.setFromMatrixPosition(V.matrixWorld),k.color.copy(_).multiplyScalar(C),k.distance=B,k.coneCos=Math.cos(V.angle),k.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),k.decay=V.decay,n.spot[A]=k;let ee=V.shadow;if(V.map&&(n.spotLightMap[w]=V.map,w++,ee.updateMatrices(V),V.castShadow&&I++),n.spotLightMatrix[A]=ee.matrix,V.castShadow){let X=t.get(V);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.spotShadow[A]=X,n.spotShadowMap[A]=H,y++}A++}else if(V.isRectAreaLight){let k=e.get(V);k.color.copy(_).multiplyScalar(C),k.halfWidth.set(V.width*.5,0,0),k.halfHeight.set(0,V.height*.5,0),n.rectArea[g]=k,g++}else if(V.isPointLight){let k=e.get(V);if(k.color.copy(V.color).multiplyScalar(V.intensity),k.distance=V.distance,k.decay=V.decay,V.castShadow){let ee=V.shadow,X=t.get(V);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,X.shadowCameraNear=ee.camera.near,X.shadowCameraFar=ee.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=V.shadow.matrix,T++}n.point[m]=k,m++}else if(V.isHemisphereLight){let k=e.get(V);k.skyColor.copy(V.color).multiplyScalar(C),k.groundColor.copy(V.groundColor).multiplyScalar(C),n.hemi[f]=k,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let F=n.hash;(F.directionalLength!==d||F.pointLength!==m||F.spotLength!==A||F.rectAreaLength!==g||F.hemiLength!==f||F.numDirectionalShadows!==b||F.numPointShadows!==T||F.numSpotShadows!==y||F.numSpotMaps!==w||F.numLightProbes!==D)&&(n.directional.length=d,n.spot.length=A,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=D,F.directionalLength=d,F.pointLength=m,F.spotLength=A,F.rectAreaLength=g,F.hemiLength=f,F.numDirectionalShadows=b,F.numPointShadows=T,F.numSpotShadows=y,F.numSpotMaps=w,F.numLightProbes=D,n.version=Q0++)}function l(c,h){let u=0,p=0,d=0,m=0,A=0,g=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let T=c[f];if(T.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(T.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(T.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(T.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(T.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),p++}else if(T.isHemisphereLight){let y=n.hemi[A];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(g),A++}}}return{setup:a,setupView:l,state:n}}function Su(i){let e=new Y0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function K0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Su(i),e.set(s,[a])):r>=o.length?(a=new Su(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J0=`uniform sampler2D shadow_pass;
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
}`;function Z0(i,e,t){let n=new is,s=new fe,r=new fe,o=new mt,a=new Ao({depthPacking:Nh}),l=new xo,c={},h=t.maxTextureSize,u={[Ln]:Ct,[Ct]:Ln,[zt]:zt},p=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:X0,fragmentShader:J0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new Kt;m.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new je(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let f=this.type;this.render=function(I,D,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),_=i.state;_.setBlending(zn),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let C=f!==Tn&&this.type===Tn,B=f===Tn&&this.type!==Tn;for(let H=0,k=I.length;H<k;H++){let ee=I[H],X=ee.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let le=X.getFrameExtents();if(s.multiply(le),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,X.mapSize.y=r.y)),X.map===null||C===!0||B===!0){let me=this.type!==Tn?{minFilter:_t,magFilter:_t}:{};X.map!==null&&X.map.dispose(),X.map=new En(s.x,s.y,me),X.map.texture.name=ee.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let pe=X.getViewportCount();for(let me=0;me<pe;me++){let Pe=X.getViewport(me);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),_.viewport(o),X.updateMatrices(ee,me),n=X.getFrustum(),y(D,F,X.camera,ee,this.type)}X.isPointLightShadow!==!0&&this.type===Tn&&b(X,F),X.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,V)};function b(I,D){let F=e.update(A);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new En(s.x,s.y)),p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(D,null,F,p,A,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(D,null,F,d,A,null)}function T(I,D,F,S){let M=null,V=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(V!==void 0)M=V;else if(M=F.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let _=M.uuid,C=D.uuid,B=c[_];B===void 0&&(B={},c[_]=B);let H=B[C];H===void 0&&(H=M.clone(),B[C]=H,D.addEventListener("dispose",w)),M=H}if(M.visible=D.visible,M.wireframe=D.wireframe,S===Tn?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:u[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let _=i.properties.get(M);_.light=F}return M}function y(I,D,F,S,M){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Tn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);let C=e.update(I),B=I.material;if(Array.isArray(B)){let H=C.groups;for(let k=0,ee=H.length;k<ee;k++){let X=H[k],le=B[X.materialIndex];if(le&&le.visible){let pe=T(I,le,S,M);I.onBeforeShadow(i,I,D,F,C,pe,X),i.renderBufferDirect(F,null,C,pe,I,X),I.onAfterShadow(i,I,D,F,C,pe,X)}}}else if(B.visible){let H=T(I,B,S,M);I.onBeforeShadow(i,I,D,F,C,H,null),i.renderBufferDirect(F,null,C,H,I,null),I.onAfterShadow(i,I,D,F,C,H,null)}}let _=I.children;for(let C=0,B=_.length;C<B;C++)y(_[C],D,F,S,M)}function w(I){I.target.removeEventListener("dispose",w);for(let F in c){let S=c[F],M=I.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var j0={[Io]:Vo,[Do]:Fo,[Po]:Lo,[mi]:Uo,[Vo]:Io,[Fo]:Do,[Lo]:Po,[Uo]:mi};function $0(i,e){function t(){let U=!1,ce=new mt,de=null,we=new mt(0,0,0,0);return{setMask:function(oe){de!==oe&&!U&&(i.colorMask(oe,oe,oe,oe),de=oe)},setLocked:function(oe){U=oe},setClear:function(oe,ie,Ie,ze,at){at===!0&&(oe*=ze,ie*=ze,Ie*=ze),ce.set(oe,ie,Ie,ze),we.equals(ce)===!1&&(i.clearColor(oe,ie,Ie,ze),we.copy(ce))},reset:function(){U=!1,de=null,we.set(-1,0,0,0)}}}function n(){let U=!1,ce=!1,de=null,we=null,oe=null;return{setReversed:function(ie){if(ce!==ie){let Ie=e.get("EXT_clip_control");ie?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ce=ie;let ze=oe;oe=null,this.setClear(ze)}},getReversed:function(){return ce},setTest:function(ie){ie?ne(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(ie){de!==ie&&!U&&(i.depthMask(ie),de=ie)},setFunc:function(ie){if(ce&&(ie=j0[ie]),we!==ie){switch(ie){case Io:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case mi:i.depthFunc(i.LEQUAL);break;case Po:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=ie}},setLocked:function(ie){U=ie},setClear:function(ie){oe!==ie&&(ce&&(ie=1-ie),i.clearDepth(ie),oe=ie)},reset:function(){U=!1,de=null,we=null,oe=null,ce=!1}}}function s(){let U=!1,ce=null,de=null,we=null,oe=null,ie=null,Ie=null,ze=null,at=null;return{setTest:function($e){U||($e?ne(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function($e){ce!==$e&&!U&&(i.stencilMask($e),ce=$e)},setFunc:function($e,Cn,xn){(de!==$e||we!==Cn||oe!==xn)&&(i.stencilFunc($e,Cn,xn),de=$e,we=Cn,oe=xn)},setOp:function($e,Cn,xn){(ie!==$e||Ie!==Cn||ze!==xn)&&(i.stencilOp($e,Cn,xn),ie=$e,Ie=Cn,ze=xn)},setLocked:function($e){U=$e},setClear:function($e){at!==$e&&(i.clearStencil($e),at=$e)},reset:function(){U=!1,ce=null,de=null,we=null,oe=null,ie=null,Ie=null,ze=null,at=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],m=null,A=!1,g=null,f=null,b=null,T=null,y=null,w=null,I=null,D=new Oe(0,0,0),F=0,S=!1,M=null,V=null,_=null,C=null,B=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ee=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=ee>=2);let le=null,pe={},me=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),Ne=new mt().fromArray(me),Xe=new mt().fromArray(Pe);function Qe(U,ce,de,we){let oe=new Uint8Array(4),ie=i.createTexture();i.bindTexture(U,ie),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<de;Ie++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(ce+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ie}let j={};j[i.TEXTURE_2D]=Qe(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(mi),L(!1),z(Tl),ne(i.CULL_FACE),se(zn);function ne(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ve(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Te(U,ce){return u[U]!==ce?(i.bindFramebuffer(U,ce),u[U]=ce,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ce),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Se(U,ce){let de=d,we=!1;if(U){de=p.get(ce),de===void 0&&(de=[],p.set(ce,de));let oe=U.textures;if(de.length!==oe.length||de[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Ie=oe.length;ie<Ie;ie++)de[ie]=i.COLOR_ATTACHMENT0+ie;de.length=oe.length,we=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,we=!0);we&&i.drawBuffers(de)}function We(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let tt={[jn]:i.FUNC_ADD,[ch]:i.FUNC_SUBTRACT,[hh]:i.FUNC_REVERSE_SUBTRACT};tt[uh]=i.MIN,tt[dh]=i.MAX;let R={[fh]:i.ZERO,[ph]:i.ONE,[mh]:i.SRC_COLOR,[$r]:i.SRC_ALPHA,[Mh]:i.SRC_ALPHA_SATURATE,[yh]:i.DST_COLOR,[Ah]:i.DST_ALPHA,[gh]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[vh]:i.ONE_MINUS_DST_COLOR,[xh]:i.ONE_MINUS_DST_ALPHA,[Eh]:i.CONSTANT_COLOR,[Sh]:i.ONE_MINUS_CONSTANT_COLOR,[bh]:i.CONSTANT_ALPHA,[Th]:i.ONE_MINUS_CONSTANT_ALPHA};function se(U,ce,de,we,oe,ie,Ie,ze,at,$e){if(U===zn){A===!0&&(ve(i.BLEND),A=!1);return}if(A===!1&&(ne(i.BLEND),A=!0),U!==lh){if(U!==g||$e!==S){if((f!==jn||y!==jn)&&(i.blendEquation(i.FUNC_ADD),f=jn,y=jn),$e)switch(U){case pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wl:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,T=null,w=null,I=null,D.set(0,0,0),F=0,g=U,S=$e}return}oe=oe||ce,ie=ie||de,Ie=Ie||we,(ce!==f||oe!==y)&&(i.blendEquationSeparate(tt[ce],tt[oe]),f=ce,y=oe),(de!==b||we!==T||ie!==w||Ie!==I)&&(i.blendFuncSeparate(R[de],R[we],R[ie],R[Ie]),b=de,T=we,w=ie,I=Ie),(ze.equals(D)===!1||at!==F)&&(i.blendColor(ze.r,ze.g,ze.b,at),D.copy(ze),F=at),g=U,S=!1}function te(U,ce){U.side===zt?ve(i.CULL_FACE):ne(i.CULL_FACE);let de=U.side===Ct;ce&&(de=!de),L(de),U.blending===pi&&U.transparent===!1?se(zn):se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let we=U.stencilWrite;a.setTest(we),we&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Q(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function L(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function z(U){U!==oh?(ne(i.CULL_FACE),U!==V&&(U===Tl?i.cullFace(i.BACK):U===ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),V=U}function J(U){U!==_&&(k&&i.lineWidth(U),_=U)}function Q(U,ce,de){U?(ne(i.POLYGON_OFFSET_FILL),(C!==ce||B!==de)&&(i.polygonOffset(ce,de),C=ce,B=de)):ve(i.POLYGON_OFFSET_FILL)}function Y(U){U?ne(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function ue(U){U===void 0&&(U=i.TEXTURE0+H-1),le!==U&&(i.activeTexture(U),le=U)}function Ae(U,ce,de){de===void 0&&(le===null?de=i.TEXTURE0+H-1:de=le);let we=pe[de];we===void 0&&(we={type:void 0,texture:void 0},pe[de]=we),(we.type!==U||we.texture!==ce)&&(le!==de&&(i.activeTexture(de),le=de),i.bindTexture(U,ce||j[U]),we.type=U,we.texture=ce)}function E(){let U=pe[le];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(U){Ne.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ne.copy(U))}function Fe(U){Xe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Xe.copy(U))}function Ve(U,ce){let de=c.get(ce);de===void 0&&(de=new WeakMap,c.set(ce,de));let we=de.get(U);we===void 0&&(we=i.getUniformBlockIndex(ce,U.name),de.set(U,we))}function ye(U,ce){let we=c.get(ce).get(U);l.get(ce)!==we&&(i.uniformBlockBinding(ce,we,U.__bindingPointIndex),l.set(ce,we))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,pe={},u={},p=new WeakMap,d=[],m=null,A=!1,g=null,f=null,b=null,T=null,y=null,w=null,I=null,D=new Oe(0,0,0),F=0,S=!1,M=null,V=null,_=null,C=null,B=null,Ne.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ve,bindFramebuffer:Te,drawBuffers:Se,useProgram:We,setBlending:se,setMaterial:te,setFlipSided:L,setCullFace:z,setLineWidth:J,setPolygonOffset:Q,setScissorTest:Y,activeTexture:ue,bindTexture:Ae,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:P,texImage2D:Ee,texImage3D:re,updateUBOMapping:Ve,uniformBlockBinding:ye,texStorage2D:he,texStorage3D:_e,texSubImage2D:G,texSubImage3D:$,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ce,scissor:xe,viewport:Fe,reset:He}}function eA(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,x){return d?new OffscreenCanvas(E,x):qs("canvas")}function A(E,x,P){let G=1,$=Ae(E);if(($.width>P||$.height>P)&&(G=P/Math.max($.width,$.height)),G<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Z=Math.floor(G*$.width),Ce=Math.floor(G*$.height);u===void 0&&(u=m(Z,Ce));let he=x?m(Z,Ce):u;return he.width=Z,he.height=Ce,he.getContext("2d").drawImage(E,0,0,Z,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Z+"x"+Ce+")."),he}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function g(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,x,P,G,$=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=x;if(x===i.RED&&(P===i.FLOAT&&(Z=i.R32F),P===i.HALF_FLOAT&&(Z=i.R16F),P===i.UNSIGNED_BYTE&&(Z=i.R8)),x===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.R8UI),P===i.UNSIGNED_SHORT&&(Z=i.R16UI),P===i.UNSIGNED_INT&&(Z=i.R32UI),P===i.BYTE&&(Z=i.R8I),P===i.SHORT&&(Z=i.R16I),P===i.INT&&(Z=i.R32I)),x===i.RG&&(P===i.FLOAT&&(Z=i.RG32F),P===i.HALF_FLOAT&&(Z=i.RG16F),P===i.UNSIGNED_BYTE&&(Z=i.RG8)),x===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.RG8UI),P===i.UNSIGNED_SHORT&&(Z=i.RG16UI),P===i.UNSIGNED_INT&&(Z=i.RG32UI),P===i.BYTE&&(Z=i.RG8I),P===i.SHORT&&(Z=i.RG16I),P===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),P===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),P===i.UNSIGNED_INT&&(Z=i.RGB32UI),P===i.BYTE&&(Z=i.RGB8I),P===i.SHORT&&(Z=i.RGB16I),P===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),P===i.UNSIGNED_INT&&(Z=i.RGBA32UI),P===i.BYTE&&(Z=i.RGBA8I),P===i.SHORT&&(Z=i.RGBA16I),P===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(P===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let Ce=$?Ns:Je.getTransfer(G);P===i.FLOAT&&(Z=i.RGBA32F),P===i.HALF_FLOAT&&(Z=i.RGBA16F),P===i.UNSIGNED_BYTE&&(Z=Ce===nt?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(E,x){let P;return E?x===null||x===ri||x===cs?P=i.DEPTH24_STENCIL8:x===gn?P=i.DEPTH32F_STENCIL8:x===as&&(P=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ri||x===cs?P=i.DEPTH_COMPONENT24:x===gn?P=i.DEPTH_COMPONENT32F:x===as&&(P=i.DEPTH_COMPONENT16),P}function w(E,x){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==_t&&E.minFilter!==hn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function I(E){let x=E.target;x.removeEventListener("dispose",I),F(x),x.isVideoTexture&&h.delete(x)}function D(E){let x=E.target;x.removeEventListener("dispose",D),M(x)}function F(E){let x=n.get(E);if(x.__webglInit===void 0)return;let P=E.source,G=p.get(P);if(G){let $=G[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(E),Object.keys(G).length===0&&p.delete(P)}n.remove(E)}function S(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let P=E.source,G=p.get(P);delete G[x.__cacheKey],o.memory.textures--}function M(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let $=0;$<x.__webglFramebuffer[G].length;$++)i.deleteFramebuffer(x.__webglFramebuffer[G][$]);else i.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)i.deleteFramebuffer(x.__webglFramebuffer[G]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let P=E.textures;for(let G=0,$=P.length;G<$;G++){let Z=n.get(P[G]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(P[G])}n.remove(E)}let V=0;function _(){V=0}function C(){let E=V;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),V+=1,E}function B(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function H(E,x){let P=n.get(E);if(E.isVideoTexture&&Y(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&P.__version!==E.version){let G=E.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(P,E,x);return}}else E.isExternalTexture&&(P.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+x)}function k(E,x){let P=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&P.__version!==E.version){j(P,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+x)}function ee(E,x){let P=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&P.__version!==E.version){j(P,E,x);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+x)}function X(E,x){let P=n.get(E);if(E.version>0&&P.__version!==E.version){ne(P,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+x)}let le={[Xi]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},pe={[_t]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[qo]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},me={[qh]:i.NEVER,[Qh]:i.ALWAYS,[Oh]:i.LESS,[ql]:i.LEQUAL,[zh]:i.EQUAL,[Gh]:i.GEQUAL,[kh]:i.GREATER,[Hh]:i.NOTEQUAL};function Pe(E,x){if(x.type===gn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===hn||x.magFilter===qo||x.magFilter===fr||x.magFilter===si||x.minFilter===hn||x.minFilter===qo||x.minFilter===fr||x.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,le[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,le[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,le[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,pe[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,pe[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===_t||x.minFilter!==fr&&x.minFilter!==si||x.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ne(E,x){let P=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",I));let G=x.source,$=p.get(G);$===void 0&&($={},p.set(G,$));let Z=B(x);if(Z!==E.__cacheKey){$[Z]===void 0&&($[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),$[Z].usedTimes++;let Ce=$[E.__cacheKey];Ce!==void 0&&($[E.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(x)),E.__cacheKey=Z,E.__webglTexture=$[Z].texture}return P}function Xe(E,x,P){return Math.floor(Math.floor(E/P)/x)}function Qe(E,x,P,G){let Z=E.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,P,G,x.data);else{Z.sort((re,xe)=>re.start-xe.start);let Ce=0;for(let re=1;re<Z.length;re++){let xe=Z[Ce],Fe=Z[re],Ve=xe.start+xe.count,ye=Xe(Fe.start,x.width,4),He=Xe(xe.start,x.width,4);Fe.start<=Ve+1&&ye===He&&Xe(Fe.start+Fe.count-1,x.width,4)===ye?xe.count=Math.max(xe.count,Fe.start+Fe.count-xe.start):(++Ce,Z[Ce]=Fe)}Z.length=Ce+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),_e=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let re=0,xe=Z.length;re<xe;re++){let Fe=Z[re],Ve=Math.floor(Fe.start/4),ye=Math.ceil(Fe.count/4),He=Ve%x.width,U=Math.floor(Ve/x.width),ce=ye,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,He,U,ce,de,P,G,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function j(E,x,P){let G=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=i.TEXTURE_3D);let $=Ne(E,x),Z=x.source;t.bindTexture(G,E.__webglTexture,i.TEXTURE0+P);let Ce=n.get(Z);if(Z.version!==Ce.__version||$===!0){t.activeTexture(i.TEXTURE0+P);let he=Je.getPrimaries(Je.workingColorSpace),_e=x.colorSpace===kn?null:Je.getPrimaries(x.colorSpace),Ee=x.colorSpace===kn||he===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let re=A(x.image,!1,s.maxTextureSize);re=ue(x,re);let xe=r.convert(x.format,x.colorSpace),Fe=r.convert(x.type),Ve=T(x.internalFormat,xe,Fe,x.colorSpace,x.isVideoTexture);Pe(G,x);let ye,He=x.mipmaps,U=x.isVideoTexture!==!0,ce=Ce.__version===void 0||$===!0,de=Z.dataReady,we=w(x,re);if(x.isDepthTexture)Ve=y(x.format===hs,x.type),ce&&(U?t.texStorage2D(i.TEXTURE_2D,1,Ve,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ve,re.width,re.height,0,xe,Fe,null));else if(x.isDataTexture)if(He.length>0){U&&ce&&t.texStorage2D(i.TEXTURE_2D,we,Ve,He[0].width,He[0].height);for(let oe=0,ie=He.length;oe<ie;oe++)ye=He[oe],U?de&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ye.width,ye.height,xe,Fe,ye.data):t.texImage2D(i.TEXTURE_2D,oe,Ve,ye.width,ye.height,0,xe,Fe,ye.data);x.generateMipmaps=!1}else U?(ce&&t.texStorage2D(i.TEXTURE_2D,we,Ve,re.width,re.height),de&&Qe(x,re,xe,Fe)):t.texImage2D(i.TEXTURE_2D,0,Ve,re.width,re.height,0,xe,Fe,re.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ve,He[0].width,He[0].height,re.depth);for(let oe=0,ie=He.length;oe<ie;oe++)if(ye=He[oe],x.format!==sn)if(xe!==null)if(U){if(de)if(x.layerUpdates.size>0){let Ie=Kl(ye.width,ye.height,x.format,x.type);for(let ze of x.layerUpdates){let at=ye.data.subarray(ze*Ie/ye.data.BYTES_PER_ELEMENT,(ze+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ze,ye.width,ye.height,1,xe,at)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,re.depth,xe,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Ve,ye.width,ye.height,re.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,re.depth,xe,Fe,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Ve,ye.width,ye.height,re.depth,0,xe,Fe,ye.data)}else{U&&ce&&t.texStorage2D(i.TEXTURE_2D,we,Ve,He[0].width,He[0].height);for(let oe=0,ie=He.length;oe<ie;oe++)ye=He[oe],x.format!==sn?xe!==null?U?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,ye.width,ye.height,xe,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Ve,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?de&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ye.width,ye.height,xe,Fe,ye.data):t.texImage2D(i.TEXTURE_2D,oe,Ve,ye.width,ye.height,0,xe,Fe,ye.data)}else if(x.isDataArrayTexture)if(U){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ve,re.width,re.height,re.depth),de)if(x.layerUpdates.size>0){let oe=Kl(re.width,re.height,x.format,x.type);for(let ie of x.layerUpdates){let Ie=re.data.subarray(ie*oe/re.data.BYTES_PER_ELEMENT,(ie+1)*oe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,re.width,re.height,1,xe,Fe,Ie)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,Fe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,re.width,re.height,re.depth,0,xe,Fe,re.data);else if(x.isData3DTexture)U?(ce&&t.texStorage3D(i.TEXTURE_3D,we,Ve,re.width,re.height,re.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,Fe,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,re.width,re.height,re.depth,0,xe,Fe,re.data);else if(x.isFramebufferTexture){if(ce)if(U)t.texStorage2D(i.TEXTURE_2D,we,Ve,re.width,re.height);else{let oe=re.width,ie=re.height;for(let Ie=0;Ie<we;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,Ve,oe,ie,0,xe,Fe,null),oe>>=1,ie>>=1}}else if(He.length>0){if(U&&ce){let oe=Ae(He[0]);t.texStorage2D(i.TEXTURE_2D,we,Ve,oe.width,oe.height)}for(let oe=0,ie=He.length;oe<ie;oe++)ye=He[oe],U?de&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,xe,Fe,ye):t.texImage2D(i.TEXTURE_2D,oe,Ve,xe,Fe,ye);x.generateMipmaps=!1}else if(U){if(ce){let oe=Ae(re);t.texStorage2D(i.TEXTURE_2D,we,Ve,oe.width,oe.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Fe,re)}else t.texImage2D(i.TEXTURE_2D,0,Ve,xe,Fe,re);g(x)&&f(G),Ce.__version=Z.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ne(E,x,P){if(x.image.length!==6)return;let G=Ne(E,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+P);let Z=n.get($);if($.version!==Z.__version||G===!0){t.activeTexture(i.TEXTURE0+P);let Ce=Je.getPrimaries(Je.workingColorSpace),he=x.colorSpace===kn?null:Je.getPrimaries(x.colorSpace),_e=x.colorSpace===kn||Ce===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ee=x.isCompressedTexture||x.image[0].isCompressedTexture,re=x.image[0]&&x.image[0].isDataTexture,xe=[];for(let ie=0;ie<6;ie++)!Ee&&!re?xe[ie]=A(x.image[ie],!0,s.maxCubemapSize):xe[ie]=re?x.image[ie].image:x.image[ie],xe[ie]=ue(x,xe[ie]);let Fe=xe[0],Ve=r.convert(x.format,x.colorSpace),ye=r.convert(x.type),He=T(x.internalFormat,Ve,ye,x.colorSpace),U=x.isVideoTexture!==!0,ce=Z.__version===void 0||G===!0,de=$.dataReady,we=w(x,Fe);Pe(i.TEXTURE_CUBE_MAP,x);let oe;if(Ee){U&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,He,Fe.width,Fe.height);for(let ie=0;ie<6;ie++){oe=xe[ie].mipmaps;for(let Ie=0;Ie<oe.length;Ie++){let ze=oe[Ie];x.format!==sn?Ve!==null?U?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie,0,0,ze.width,ze.height,Ve,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie,He,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie,0,0,ze.width,ze.height,Ve,ye,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie,He,ze.width,ze.height,0,Ve,ye,ze.data)}}}else{if(oe=x.mipmaps,U&&ce){oe.length>0&&we++;let ie=Ae(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,He,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(re){U?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,xe[ie].width,xe[ie].height,Ve,ye,xe[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,He,xe[ie].width,xe[ie].height,0,Ve,ye,xe[ie].data);for(let Ie=0;Ie<oe.length;Ie++){let at=oe[Ie].image[ie].image;U?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie+1,0,0,at.width,at.height,Ve,ye,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie+1,He,at.width,at.height,0,Ve,ye,at.data)}}else{U?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ve,ye,xe[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,He,Ve,ye,xe[ie]);for(let Ie=0;Ie<oe.length;Ie++){let ze=oe[Ie];U?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie+1,0,0,Ve,ye,ze.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ie+1,He,Ve,ye,ze.image[ie])}}}g(x)&&f(i.TEXTURE_CUBE_MAP),Z.__version=$.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ve(E,x,P,G,$,Z){let Ce=r.convert(P.format,P.colorSpace),he=r.convert(P.type),_e=T(P.internalFormat,Ce,he,P.colorSpace),Ee=n.get(x),re=n.get(P);if(re.__renderTarget=x,!Ee.__hasExternalTextures){let xe=Math.max(1,x.width>>Z),Fe=Math.max(1,x.height>>Z);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,Z,_e,xe,Fe,x.depth,0,Ce,he,null):t.texImage2D($,Z,_e,xe,Fe,0,Ce,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Q(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,$,re.__webglTexture,0,J(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,$,re.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(E,x,P){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let G=x.depthTexture,$=G&&G.isDepthTexture?G.type:null,Z=y(x.stencilBuffer,$),Ce=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=J(x);Q(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,Z,x.width,x.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,E)}else{let G=x.textures;for(let $=0;$<G.length;$++){let Z=G[$],Ce=r.convert(Z.format,Z.colorSpace),he=r.convert(Z.type),_e=T(Z.internalFormat,Ce,he,Z.colorSpace),Ee=J(x);P&&Q(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,_e,x.width,x.height):Q(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,_e,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,_e,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(x.depthTexture);G.__renderTarget=x,(!G.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),H(x.depthTexture,0);let $=G.__webglTexture,Z=J(x);if(x.depthTexture.format===Ji)Q(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(x.depthTexture.format===hs)Q(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function We(E){let x=n.get(E),P=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let G=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",$)};G.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=G}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");let G=E.texture.mipmaps;G&&G.length>0?Se(x.__webglFramebuffer[0],E):Se(x.__webglFramebuffer,E)}else if(P){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=i.createRenderbuffer(),Te(x.__webglDepthbuffer[G],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Z)}}else{let G=E.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Te(x.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(E,x,P){let G=n.get(E);x!==void 0&&ve(G.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&We(E)}function R(E){let x=E.texture,P=n.get(E),G=n.get(x);E.addEventListener("dispose",D);let $=E.textures,Z=E.isWebGLCubeRenderTarget===!0,Ce=$.length>1;if(Ce||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=x.version,o.memory.textures++),Z){P.__webglFramebuffer=[];for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer[he]=[];for(let _e=0;_e<x.mipmaps.length;_e++)P.__webglFramebuffer[he][_e]=i.createFramebuffer()}else P.__webglFramebuffer[he]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer=[];for(let he=0;he<x.mipmaps.length;he++)P.__webglFramebuffer[he]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let he=0,_e=$.length;he<_e;he++){let Ee=n.get($[he]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Q(E)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let he=0;he<$.length;he++){let _e=$[he];P.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[he]);let Ee=r.convert(_e.format,_e.colorSpace),re=r.convert(_e.type),xe=T(_e.internalFormat,Ee,re,_e.colorSpace,E.isXRRenderTarget===!0),Fe=J(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,xe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,P.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(P.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,x);for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)ve(P.__webglFramebuffer[he][_e],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,_e);else ve(P.__webglFramebuffer[he],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let he=0,_e=$.length;he<_e;he++){let Ee=$[he],re=n.get(Ee),xe=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,re.__webglTexture),Pe(xe,Ee),ve(P.__webglFramebuffer,E,Ee,i.COLOR_ATTACHMENT0+he,xe,0),g(Ee)&&f(xe)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(he=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,G.__webglTexture),Pe(he,x),x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)ve(P.__webglFramebuffer[_e],E,x,i.COLOR_ATTACHMENT0,he,_e);else ve(P.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,he,0);g(x)&&f(he),t.unbindTexture()}E.depthBuffer&&We(E)}function se(E){let x=E.textures;for(let P=0,G=x.length;P<G;P++){let $=x[P];if(g($)){let Z=b(E),Ce=n.get($).__webglTexture;t.bindTexture(Z,Ce),f(Z),t.unbindTexture()}}}let te=[],L=[];function z(E){if(E.samples>0){if(Q(E)===!1){let x=E.textures,P=E.width,G=E.height,$=i.COLOR_BUFFER_BIT,Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(E),he=x.length>1;if(he)for(let Ee=0;Ee<x.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let _e=E.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ee=0;Ee<x.length;Ee++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);let re=n.get(x[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,P,G,0,0,P,G,$,i.NEAREST),l===!0&&(te.length=0,L.length=0,te.push(i.COLOR_ATTACHMENT0+Ee),E.depthBuffer&&E.resolveDepthBuffer===!1&&(te.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ee=0;Ee<x.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);let re=n.get(x[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function J(E){return Math.min(s.maxSamples,E.samples)}function Q(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Y(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function ue(E,x){let P=E.colorSpace,G=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||P!==gi&&P!==kn&&(Je.getTransfer(P)===nt?(G!==sn||$!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),x}function Ae(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=_,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=ee,this.setTextureCube=X,this.rebindTextures=tt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Q}function tA(i,e){function t(n,s=kn){let r,o=Je.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dl)return i.BYTE;if(n===Pl)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===Ll)return i.ALPHA;if(n===Nl)return i.RGB;if(n===sn)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===us)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===Bl)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Qo)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===Ar)if(o===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Yo||n===Ko||n===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===Zo||n===jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===Zo)return o===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ea)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ta)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ra)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===aa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===la)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ca)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ua)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===da)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===pa||n===ma)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fa)return o===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ga||n===Aa||n===xa||n===ya)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iA=`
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

}`,ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:nA,fragmentShader:iA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends Nn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,m=null,A=typeof XRWebGLBinding<"u",g=new ac,f={},b=t.getContextAttributes(),T=null,y=null,w=[],I=[],D=new fe,F=null,S=new Dt;S.viewport=new mt;let M=new Dt;M.viewport=new mt;let V=[S,M],_=new Co,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=w[j];return ne===void 0&&(ne=new es,w[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=w[j];return ne===void 0&&(ne=new es,w[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=w[j];return ne===void 0&&(ne=new es,w[j]=ne),ne.getHandSpace()};function H(j){let ne=I.indexOf(j.inputSource);if(ne===-1)return;let ve=w[ne];ve!==void 0&&(ve.update(j.inputSource,j.frame,c||o),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",ee);for(let j=0;j<w.length;j++){let ne=I[j];ne!==null&&(I[j]=null,w[j].disconnect(ne))}C=null,B=null,g.reset();for(let j in f)delete f[j];e.setRenderTarget(T),d=null,p=null,u=null,s=null,y=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&A&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(D),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Te=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=b.stencil?hs:Ji,Te=b.stencil?cs:ri);let We={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(We),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new En(p.textureWidth,p.textureHeight,{format:sn,type:mn,depthTexture:new Ys(p.textureWidth,p.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ve={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new En(d.framebufferWidth,d.framebufferHeight,{format:sn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(j){for(let ne=0;ne<j.removed.length;ne++){let ve=j.removed[ne],Te=I.indexOf(ve);Te>=0&&(I[Te]=null,w[Te].disconnect(ve))}for(let ne=0;ne<j.added.length;ne++){let ve=j.added[ne],Te=I.indexOf(ve);if(Te===-1){for(let We=0;We<w.length;We++)if(We>=I.length){I.push(ve),Te=We;break}else if(I[We]===null){I[We]=ve,Te=We;break}if(Te===-1)break}let Se=w[Te];Se&&Se.connect(ve)}}let X=new N,le=new N;function pe(j,ne,ve){X.setFromMatrixPosition(ne.matrixWorld),le.setFromMatrixPosition(ve.matrixWorld);let Te=X.distanceTo(le),Se=ne.projectionMatrix.elements,We=ve.projectionMatrix.elements,tt=Se[14]/(Se[10]-1),R=Se[14]/(Se[10]+1),se=(Se[9]+1)/Se[5],te=(Se[9]-1)/Se[5],L=(Se[8]-1)/Se[0],z=(We[8]+1)/We[0],J=tt*L,Q=tt*z,Y=Te/(-L+z),ue=Y*-L;if(ne.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ue),j.translateZ(Y),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Se[10]===-1)j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Ae=tt+Y,E=R+Y,x=J-ue,P=Q+(Te-ue),G=se*R/E*Ae,$=te*R/E*Ae;j.projectionMatrix.makePerspective(x,P,G,$,Ae,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function me(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ne=j.near,ve=j.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),_.near=M.near=S.near=ne,_.far=M.far=S.far=ve,(C!==_.near||B!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,B=_.far),_.layers.mask=j.layers.mask|6,S.layers.mask=_.layers.mask&3,M.layers.mask=_.layers.mask&5;let Te=j.parent,Se=_.cameras;me(_,Te);for(let We=0;We<Se.length;We++)me(Se[We],Te);Se.length===2?pe(_,S,M):_.projectionMatrix.copy(S.projectionMatrix),Pe(j,_,Te)};function Pe(j,ne,ve){ve===null?j.matrix.copy(ne.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(ne.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Zi*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(_)},this.getCameraTexture=function(j){return f[j]};let Ne=null;function Xe(j,ne){if(h=ne.getViewerPose(c||o),m=ne,h!==null){let ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Te=!1;ve.length!==_.cameras.length&&(_.cameras.length=0,Te=!0);for(let R=0;R<ve.length;R++){let se=ve[R],te=null;if(d!==null)te=d.getViewport(se);else{let z=u.getViewSubImage(p,se);te=z.viewport,R===0&&(e.setRenderTargetTextures(y,z.colorTexture,z.depthStencilTexture),e.setRenderTarget(y))}let L=V[R];L===void 0&&(L=new Dt,L.layers.enable(R),L.viewport=new mt,V[R]=L),L.matrix.fromArray(se.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(se.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(te.x,te.y,te.width,te.height),R===0&&(_.matrix.copy(L.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Te===!0&&_.cameras.push(L)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){u=n.getBinding();let R=u.getDepthInformation(ve[0]);R&&R.isValid&&R.texture&&g.init(R,s.renderState)}if(Se&&Se.includes("camera-access")&&A){e.state.unbindTexture(),u=n.getBinding();for(let R=0;R<ve.length;R++){let se=ve[R].camera;if(se){let te=f[se];te||(te=new Ks,f[se]=te);let L=u.getCameraImage(se);te.sourceTexture=L}}}}for(let ve=0;ve<w.length;ve++){let Te=I[ve],Se=w[ve];Te!==null&&Se!==void 0&&Se.update(Te,ne,c||o)}Ne&&Ne(j,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}let Qe=new bu;Qe.setAnimationLoop(Xe),this.setAnimationLoop=function(j){Ne=j},this.dispose=function(){}}},Ti=new Yt,sA=new ot;function rA(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Gl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,b,T,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&d(g,f,y)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),A(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,b,T):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ct&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ct&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=e.get(f),T=b.envMap,y=b.envMapRotation;T&&(g.envMap.value=T,Ti.copy(y),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),g.envMapRotation.value.setFromMatrix4(sA.makeRotationFromEuler(Ti)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,b,T){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=T*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,b){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ct&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function A(g,f){let b=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oA(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){let y=T.program;n.uniformBlockBinding(b,y)}function c(b,T){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));let w=T.program;n.updateUBOMapping(b,w);let I=e.render.frame;r[b.id]!==I&&(p(b),r[b.id]=I)}function h(b){let T=u();b.__bindingPointIndex=T;let y=i.createBuffer(),w=b.__size,I=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let T=s[b.id],y=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let I=0,D=y.length;I<D;I++){let F=Array.isArray(y[I])?y[I]:[y[I]];for(let S=0,M=F.length;S<M;S++){let V=F[S];if(d(V,I,S,w)===!0){let _=V.__offset,C=Array.isArray(V.value)?V.value:[V.value],B=0;for(let H=0;H<C.length;H++){let k=C[H],ee=A(k);typeof k=="number"||typeof k=="boolean"?(V.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,_+B,V.__data)):k.isMatrix3?(V.__data[0]=k.elements[0],V.__data[1]=k.elements[1],V.__data[2]=k.elements[2],V.__data[3]=0,V.__data[4]=k.elements[3],V.__data[5]=k.elements[4],V.__data[6]=k.elements[5],V.__data[7]=0,V.__data[8]=k.elements[6],V.__data[9]=k.elements[7],V.__data[10]=k.elements[8],V.__data[11]=0):(k.toArray(V.__data,B),B+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,_,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,T,y,w){let I=b.value,D=T+"_"+y;if(w[D]===void 0)return typeof I=="number"||typeof I=="boolean"?w[D]=I:w[D]=I.clone(),!0;{let F=w[D];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return w[D]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function m(b){let T=b.uniforms,y=0,w=16;for(let D=0,F=T.length;D<F;D++){let S=Array.isArray(T[D])?T[D]:[T[D]];for(let M=0,V=S.length;M<V;M++){let _=S[M],C=Array.isArray(_.value)?_.value:[_.value];for(let B=0,H=C.length;B<H;B++){let k=C[B],ee=A(k),X=y%w,le=X%ee.boundary,pe=X+le;y+=le,pe!==0&&w-pe<ee.storage&&(y+=w-pe),_.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=y,y+=ee.storage}}}let I=y%w;return I>0&&(y+=w-I),b.__size=y,b.__cache={},this}function A(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function g(b){let T=b.target;T.removeEventListener("dispose",g);let y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Ta=class{constructor(e={}){let{canvas:t=Wh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),A=new Int32Array(4),g=null,f=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=yt;let I=0,D=0,F=null,S=-1,M=null,V=new mt,_=new mt,C=null,B=new Oe(0),H=0,k=t.width,ee=t.height,X=1,le=null,pe=null,me=new mt(0,0,k,ee),Pe=new mt(0,0,k,ee),Ne=!1,Xe=new is,Qe=!1,j=!1,ne=new ot,ve=new N,Te=new mt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function tt(){return F===null?X:1}let R=n;function se(v,q){return t.getContext(v,q)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",oe,!1),R===null){let q="webgl2";if(R=se(q,v),R===null)throw se(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let te,L,z,J,Q,Y,ue,Ae,E,x,P,G,$,Z,Ce,he,_e,Ee,re,xe,Fe,Ve,ye,He;function U(){te=new bg(R),te.init(),Ve=new tA(R,te),L=new Ag(R,te,e,Ve),z=new $0(R,te),L.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),J=new wg(R),Q=new O0,Y=new eA(R,te,z,Q,L,Ve,J),ue=new yg(y),Ae=new Sg(y),E=new Pf(R),ye=new mg(R,E),x=new Tg(R,E,J,ye),P=new Rg(R,x,E,J),re=new Cg(R,L,Y),he=new xg(Q),G=new q0(y,ue,Ae,te,L,ye,he),$=new rA(y,Q),Z=new k0,Ce=new K0(te),Ee=new pg(y,ue,Ae,z,P,d,l),_e=new Z0(y,P,L),He=new oA(R,J,L,z),xe=new gg(R,te,J),Fe=new _g(R,te,J),J.programs=G.programs,y.capabilities=L,y.extensions=te,y.properties=Q,y.renderLists=Z,y.shadowMap=_e,y.state=z,y.info=J}U();let ce=new lc(y,R);this.xr=ce,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let v=te.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=te.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(v){v!==void 0&&(X=v,this.setSize(k,ee,!1))},this.getSize=function(v){return v.set(k,ee)},this.setSize=function(v,q,W=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=v,ee=q,t.width=Math.floor(v*X),t.height=Math.floor(q*X),W===!0&&(t.style.width=v+"px",t.style.height=q+"px"),this.setViewport(0,0,v,q)},this.getDrawingBufferSize=function(v){return v.set(k*X,ee*X).floor()},this.setDrawingBufferSize=function(v,q,W){k=v,ee=q,X=W,t.width=Math.floor(v*W),t.height=Math.floor(q*W),this.setViewport(0,0,v,q)},this.getCurrentViewport=function(v){return v.copy(V)},this.getViewport=function(v){return v.copy(me)},this.setViewport=function(v,q,W,K){v.isVector4?me.set(v.x,v.y,v.z,v.w):me.set(v,q,W,K),z.viewport(V.copy(me).multiplyScalar(X).round())},this.getScissor=function(v){return v.copy(Pe)},this.setScissor=function(v,q,W,K){v.isVector4?Pe.set(v.x,v.y,v.z,v.w):Pe.set(v,q,W,K),z.scissor(_.copy(Pe).multiplyScalar(X).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(v){z.setScissorTest(Ne=v)},this.setOpaqueSort=function(v){le=v},this.setTransparentSort=function(v){pe=v},this.getClearColor=function(v){return v.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(v=!0,q=!0,W=!0){let K=0;if(v){let O=!1;if(F!==null){let ae=F.texture.format;O=ae===Qo||ae===Go||ae===Ho}if(O){let ae=F.texture.type,Me=ae===mn||ae===ri||ae===as||ae===cs||ae===zo||ae===ko,Re=Ee.getClearColor(),be=Ee.getClearAlpha(),Le=Re.r,Be=Re.g,De=Re.b;Me?(m[0]=Le,m[1]=Be,m[2]=De,m[3]=be,R.clearBufferuiv(R.COLOR,0,m)):(A[0]=Le,A[1]=Be,A[2]=De,A[3]=be,R.clearBufferiv(R.COLOR,0,A))}else K|=R.COLOR_BUFFER_BIT}q&&(K|=R.DEPTH_BUFFER_BIT),W&&(K|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Ee.dispose(),Z.dispose(),Ce.dispose(),Q.dispose(),ue.dispose(),Ae.dispose(),P.dispose(),ye.dispose(),He.dispose(),G.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",xn),ce.removeEventListener("sessionend",yc),ai.stop()};function de(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let v=J.autoReset,q=_e.enabled,W=_e.autoUpdate,K=_e.needsUpdate,O=_e.type;U(),J.autoReset=v,_e.enabled=q,_e.autoUpdate=W,_e.needsUpdate=K,_e.type=O}function oe(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ie(v){let q=v.target;q.removeEventListener("dispose",ie),Ie(q)}function Ie(v){ze(v),Q.remove(v)}function ze(v){let q=Q.get(v).programs;q!==void 0&&(q.forEach(function(W){G.releaseProgram(W)}),v.isShaderMaterial&&G.releaseShaderCache(v))}this.renderBufferDirect=function(v,q,W,K,O,ae){q===null&&(q=Se);let Me=O.isMesh&&O.matrixWorld.determinant()<0,Re=$u(v,q,W,K,O);z.setMaterial(K,Me);let be=W.index,Le=1;if(K.wireframe===!0){if(be=x.getWireframeAttribute(W),be===void 0)return;Le=2}let Be=W.drawRange,De=W.attributes.position,Ke=Be.start*Le,st=(Be.start+Be.count)*Le;ae!==null&&(Ke=Math.max(Ke,ae.start*Le),st=Math.min(st,(ae.start+ae.count)*Le)),be!==null?(Ke=Math.max(Ke,0),st=Math.min(st,be.count)):De!=null&&(Ke=Math.max(Ke,0),st=Math.min(st,De.count));let gt=st-Ke;if(gt<0||gt===1/0)return;ye.setup(O,K,Re,W,be);let ct,rt=xe;if(be!==null&&(ct=E.get(be),rt=Fe,rt.setIndex(ct)),O.isMesh)K.wireframe===!0?(z.setLineWidth(K.wireframeLinewidth*tt()),rt.setMode(R.LINES)):rt.setMode(R.TRIANGLES);else if(O.isLine){let Ue=K.linewidth;Ue===void 0&&(Ue=1),z.setLineWidth(Ue*tt()),O.isLineSegments?rt.setMode(R.LINES):O.isLineLoop?rt.setMode(R.LINE_LOOP):rt.setMode(R.LINE_STRIP)}else O.isPoints?rt.setMode(R.POINTS):O.isSprite&&rt.setMode(R.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))rt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ue=O._multiDrawStarts,ut=O._multiDrawCounts,Ze=O._multiDrawCount,Ht=be?E.get(be).bytesPerElement:1,Ci=Q.get(K).currentProgram.getUniforms();for(let Gt=0;Gt<Ze;Gt++)Ci.setValue(R,"_gl_DrawID",Gt),rt.render(Ue[Gt]/Ht,ut[Gt])}else if(O.isInstancedMesh)rt.renderInstances(Ke,gt,O.count);else if(W.isInstancedBufferGeometry){let Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ut=Math.min(W.instanceCount,Ue);rt.renderInstances(Ke,gt,ut)}else rt.render(Ke,gt)};function at(v,q,W){v.transparent===!0&&v.side===zt&&v.forceSinglePass===!1?(v.side=Ct,v.needsUpdate=!0,Sr(v,q,W),v.side=Ln,v.needsUpdate=!0,Sr(v,q,W),v.side=zt):Sr(v,q,W)}this.compile=function(v,q,W=null){W===null&&(W=v),f=Ce.get(W),f.init(q),T.push(f),W.traverseVisible(function(O){O.isLight&&O.layers.test(q.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),v!==W&&v.traverseVisible(function(O){O.isLight&&O.layers.test(q.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let K=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ae=O.material;if(ae)if(Array.isArray(ae))for(let Me=0;Me<ae.length;Me++){let Re=ae[Me];at(Re,W,O),K.add(Re)}else at(ae,W,O),K.add(ae)}),f=T.pop(),K},this.compileAsync=function(v,q,W=null){let K=this.compile(v,q,W);return new Promise(O=>{function ae(){if(K.forEach(function(Me){Q.get(Me).currentProgram.isReady()&&K.delete(Me)}),K.size===0){O(v);return}setTimeout(ae,10)}te.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let $e=null;function Cn(v){$e&&$e(v)}function xn(){ai.stop()}function yc(){ai.start()}let ai=new bu;ai.setAnimationLoop(Cn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(v){$e=v,ce.setAnimationLoop(v),v===null?ai.stop():ai.start()},ce.addEventListener("sessionstart",xn),ce.addEventListener("sessionend",yc),this.render=function(v,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(q),q=ce.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,q,F),f=Ce.get(v,T.length),f.init(q),T.push(f),ne.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Xe.setFromProjectionMatrix(ne,cn,q.reversedDepth),j=this.localClippingEnabled,Qe=he.init(this.clippingPlanes,j),g=Z.get(v,b.length),g.init(),b.push(g),ce.enabled===!0&&ce.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&Da(ae,q,-1/0,y.sortObjects)}Da(v,q,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(le,pe),We=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,We&&Ee.addToRenderList(g,v),this.info.render.frame++,Qe===!0&&he.beginShadows();let W=f.state.shadowsArray;_e.render(W,v,q),Qe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,O=g.transmissive;if(f.setupLights(),q.isArrayCamera){let ae=q.cameras;if(O.length>0)for(let Me=0,Re=ae.length;Me<Re;Me++){let be=ae[Me];Mc(K,O,v,be)}We&&Ee.render(v);for(let Me=0,Re=ae.length;Me<Re;Me++){let be=ae[Me];vc(g,v,be,be.viewport)}}else O.length>0&&Mc(K,O,v,q),We&&Ee.render(v),vc(g,v,q);F!==null&&D===0&&(Y.updateMultisampleRenderTarget(F),Y.updateRenderTargetMipmap(F)),v.isScene===!0&&v.onAfterRender(y,v,q),ye.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(f=T[T.length-1],Qe===!0&&he.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Da(v,q,W,K){if(v.visible===!1)return;if(v.layers.test(q.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(q);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Xe.intersectsSprite(v)){K&&Te.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ne);let Me=P.update(v),Re=v.material;Re.visible&&g.push(v,Me,Re,W,Te.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Xe.intersectsObject(v))){let Me=P.update(v),Re=v.material;if(K&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Te.copy(v.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Te.copy(Me.boundingSphere.center)),Te.applyMatrix4(v.matrixWorld).applyMatrix4(ne)),Array.isArray(Re)){let be=Me.groups;for(let Le=0,Be=be.length;Le<Be;Le++){let De=be[Le],Ke=Re[De.materialIndex];Ke&&Ke.visible&&g.push(v,Me,Ke,W,Te.z,De)}}else Re.visible&&g.push(v,Me,Re,W,Te.z,null)}}let ae=v.children;for(let Me=0,Re=ae.length;Me<Re;Me++)Da(ae[Me],q,W,K)}function vc(v,q,W,K){let O=v.opaque,ae=v.transmissive,Me=v.transparent;f.setupLightsView(W),Qe===!0&&he.setGlobalState(y.clippingPlanes,W),K&&z.viewport(V.copy(K)),O.length>0&&Er(O,q,W),ae.length>0&&Er(ae,q,W),Me.length>0&&Er(Me,q,W),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Mc(v,q,W,K){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[K.id]===void 0&&(f.state.transmissionRenderTarget[K.id]=new En(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?ls:mn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ae=f.state.transmissionRenderTarget[K.id],Me=K.viewport||V;ae.setSize(Me.z*y.transmissionResolutionScale,Me.w*y.transmissionResolutionScale);let Re=y.getRenderTarget(),be=y.getActiveCubeFace(),Le=y.getActiveMipmapLevel();y.setRenderTarget(ae),y.getClearColor(B),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),We&&Ee.render(W);let Be=y.toneMapping;y.toneMapping=pn;let De=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),f.setupLightsView(K),Qe===!0&&he.setGlobalState(y.clippingPlanes,K),Er(v,W,K),Y.updateMultisampleRenderTarget(ae),Y.updateRenderTargetMipmap(ae),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let st=0,gt=q.length;st<gt;st++){let ct=q[st],rt=ct.object,Ue=ct.geometry,ut=ct.material,Ze=ct.group;if(ut.side===zt&&rt.layers.test(K.layers)){let Ht=ut.side;ut.side=Ct,ut.needsUpdate=!0,Ec(rt,W,K,Ue,ut,Ze),ut.side=Ht,ut.needsUpdate=!0,Ke=!0}}Ke===!0&&(Y.updateMultisampleRenderTarget(ae),Y.updateRenderTargetMipmap(ae))}y.setRenderTarget(Re,be,Le),y.setClearColor(B,H),De!==void 0&&(K.viewport=De),y.toneMapping=Be}function Er(v,q,W){let K=q.isScene===!0?q.overrideMaterial:null;for(let O=0,ae=v.length;O<ae;O++){let Me=v[O],Re=Me.object,be=Me.geometry,Le=Me.group,Be=Me.material;Be.allowOverride===!0&&K!==null&&(Be=K),Re.layers.test(W.layers)&&Ec(Re,q,W,be,Be,Le)}}function Ec(v,q,W,K,O,ae){v.onBeforeRender(y,q,W,K,O,ae),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(y,q,W,K,v,ae),O.transparent===!0&&O.side===zt&&O.forceSinglePass===!1?(O.side=Ct,O.needsUpdate=!0,y.renderBufferDirect(W,q,K,O,v,ae),O.side=Ln,O.needsUpdate=!0,y.renderBufferDirect(W,q,K,O,v,ae),O.side=zt):y.renderBufferDirect(W,q,K,O,v,ae),v.onAfterRender(y,q,W,K,O,ae)}function Sr(v,q,W){q.isScene!==!0&&(q=Se);let K=Q.get(v),O=f.state.lights,ae=f.state.shadowsArray,Me=O.state.version,Re=G.getParameters(v,O.state,ae,q,W),be=G.getProgramCacheKey(Re),Le=K.programs;K.environment=v.isMeshStandardMaterial?q.environment:null,K.fog=q.fog,K.envMap=(v.isMeshStandardMaterial?Ae:ue).get(v.envMap||K.environment),K.envMapRotation=K.environment!==null&&v.envMap===null?q.environmentRotation:v.envMapRotation,Le===void 0&&(v.addEventListener("dispose",ie),Le=new Map,K.programs=Le);let Be=Le.get(be);if(Be!==void 0){if(K.currentProgram===Be&&K.lightsStateVersion===Me)return bc(v,Re),Be}else Re.uniforms=G.getUniforms(v),v.onBeforeCompile(Re,y),Be=G.acquireProgram(Re,be),Le.set(be,Be),K.uniforms=Re.uniforms;let De=K.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(De.clippingPlanes=he.uniform),bc(v,Re),K.needsLights=td(v),K.lightsStateVersion=Me,K.needsLights&&(De.ambientLightColor.value=O.state.ambient,De.lightProbe.value=O.state.probe,De.directionalLights.value=O.state.directional,De.directionalLightShadows.value=O.state.directionalShadow,De.spotLights.value=O.state.spot,De.spotLightShadows.value=O.state.spotShadow,De.rectAreaLights.value=O.state.rectArea,De.ltc_1.value=O.state.rectAreaLTC1,De.ltc_2.value=O.state.rectAreaLTC2,De.pointLights.value=O.state.point,De.pointLightShadows.value=O.state.pointShadow,De.hemisphereLights.value=O.state.hemi,De.directionalShadowMap.value=O.state.directionalShadowMap,De.directionalShadowMatrix.value=O.state.directionalShadowMatrix,De.spotShadowMap.value=O.state.spotShadowMap,De.spotLightMatrix.value=O.state.spotLightMatrix,De.spotLightMap.value=O.state.spotLightMap,De.pointShadowMap.value=O.state.pointShadowMap,De.pointShadowMatrix.value=O.state.pointShadowMatrix),K.currentProgram=Be,K.uniformsList=null,Be}function Sc(v){if(v.uniformsList===null){let q=v.currentProgram.getUniforms();v.uniformsList=ps.seqWithValue(q.seq,v.uniforms)}return v.uniformsList}function bc(v,q){let W=Q.get(v);W.outputColorSpace=q.outputColorSpace,W.batching=q.batching,W.batchingColor=q.batchingColor,W.instancing=q.instancing,W.instancingColor=q.instancingColor,W.instancingMorph=q.instancingMorph,W.skinning=q.skinning,W.morphTargets=q.morphTargets,W.morphNormals=q.morphNormals,W.morphColors=q.morphColors,W.morphTargetsCount=q.morphTargetsCount,W.numClippingPlanes=q.numClippingPlanes,W.numIntersection=q.numClipIntersection,W.vertexAlphas=q.vertexAlphas,W.vertexTangents=q.vertexTangents,W.toneMapping=q.toneMapping}function $u(v,q,W,K,O){q.isScene!==!0&&(q=Se),Y.resetTextureUnits();let ae=q.fog,Me=K.isMeshStandardMaterial?q.environment:null,Re=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:gi,be=(K.isMeshStandardMaterial?Ae:ue).get(K.envMap||Me),Le=K.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Be=!!W.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),De=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,st=!!W.morphAttributes.color,gt=pn;K.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(gt=y.toneMapping);let ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,rt=ct!==void 0?ct.length:0,Ue=Q.get(K),ut=f.state.lights;if(Qe===!0&&(j===!0||v!==M)){let Ft=v===M&&K.id===S;he.setState(K,v,Ft)}let Ze=!1;K.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==ut.state.version||Ue.outputColorSpace!==Re||O.isBatchedMesh&&Ue.batching===!1||!O.isBatchedMesh&&Ue.batching===!0||O.isBatchedMesh&&Ue.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ue.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ue.instancing===!1||!O.isInstancedMesh&&Ue.instancing===!0||O.isSkinnedMesh&&Ue.skinning===!1||!O.isSkinnedMesh&&Ue.skinning===!0||O.isInstancedMesh&&Ue.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ue.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ue.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ue.instancingMorph===!1&&O.morphTexture!==null||Ue.envMap!==be||K.fog===!0&&Ue.fog!==ae||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==he.numPlanes||Ue.numIntersection!==he.numIntersection)||Ue.vertexAlphas!==Le||Ue.vertexTangents!==Be||Ue.morphTargets!==De||Ue.morphNormals!==Ke||Ue.morphColors!==st||Ue.toneMapping!==gt||Ue.morphTargetsCount!==rt)&&(Ze=!0):(Ze=!0,Ue.__version=K.version);let Ht=Ue.currentProgram;Ze===!0&&(Ht=Sr(K,q,O));let Ci=!1,Gt=!1,xs=!1,dt=Ht.getUniforms(),$t=Ue.uniforms;if(z.useProgram(Ht.program)&&(Ci=!0,Gt=!0,xs=!0),K.id!==S&&(S=K.id,Gt=!0),Ci||M!==v){z.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),dt.setValue(R,"projectionMatrix",v.projectionMatrix),dt.setValue(R,"viewMatrix",v.matrixWorldInverse);let qt=dt.map.cameraPosition;qt!==void 0&&qt.setValue(R,ve.setFromMatrixPosition(v.matrixWorld)),L.logarithmicDepthBuffer&&dt.setValue(R,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&dt.setValue(R,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,Gt=!0,xs=!0)}if(O.isSkinnedMesh){dt.setOptional(R,O,"bindMatrix"),dt.setOptional(R,O,"bindMatrixInverse");let Ft=O.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),dt.setValue(R,"boneTexture",Ft.boneTexture,Y))}O.isBatchedMesh&&(dt.setOptional(R,O,"batchingTexture"),dt.setValue(R,"batchingTexture",O._matricesTexture,Y),dt.setOptional(R,O,"batchingIdTexture"),dt.setValue(R,"batchingIdTexture",O._indirectTexture,Y),dt.setOptional(R,O,"batchingColorTexture"),O._colorsTexture!==null&&dt.setValue(R,"batchingColorTexture",O._colorsTexture,Y));let en=W.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&re.update(O,W,Ht),(Gt||Ue.receiveShadow!==O.receiveShadow)&&(Ue.receiveShadow=O.receiveShadow,dt.setValue(R,"receiveShadow",O.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&($t.envMap.value=be,$t.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&q.environment!==null&&($t.envMapIntensity.value=q.environmentIntensity),Gt&&(dt.setValue(R,"toneMappingExposure",y.toneMappingExposure),Ue.needsLights&&ed($t,xs),ae&&K.fog===!0&&$.refreshFogUniforms($t,ae),$.refreshMaterialUniforms($t,K,X,ee,f.state.transmissionRenderTarget[v.id]),ps.upload(R,Sc(Ue),$t,Y)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ps.upload(R,Sc(Ue),$t,Y),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&dt.setValue(R,"center",O.center),dt.setValue(R,"modelViewMatrix",O.modelViewMatrix),dt.setValue(R,"normalMatrix",O.normalMatrix),dt.setValue(R,"modelMatrix",O.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Ft=K.uniformsGroups;for(let qt=0,Pa=Ft.length;qt<Pa;qt++){let li=Ft[qt];He.update(li,Ht),He.bind(li,Ht)}}return Ht}function ed(v,q){v.ambientLightColor.needsUpdate=q,v.lightProbe.needsUpdate=q,v.directionalLights.needsUpdate=q,v.directionalLightShadows.needsUpdate=q,v.pointLights.needsUpdate=q,v.pointLightShadows.needsUpdate=q,v.spotLights.needsUpdate=q,v.spotLightShadows.needsUpdate=q,v.rectAreaLights.needsUpdate=q,v.hemisphereLights.needsUpdate=q}function td(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,q,W){let K=Q.get(v);K.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Q.get(v.texture).__webglTexture=q,Q.get(v.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:W,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,q){let W=Q.get(v);W.__webglFramebuffer=q,W.__useDefaultFramebuffer=q===void 0};let nd=R.createFramebuffer();this.setRenderTarget=function(v,q=0,W=0){F=v,I=q,D=W;let K=!0,O=null,ae=!1,Me=!1;if(v){let be=Q.get(v);if(be.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(R.FRAMEBUFFER,null),K=!1;else if(be.__webglFramebuffer===void 0)Y.setupRenderTarget(v);else if(be.__hasExternalTextures)Y.rebindTextures(v,Q.get(v.texture).__webglTexture,Q.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let De=v.depthTexture;if(be.__boundDepthTexture!==De){if(De!==null&&Q.has(De)&&(v.width!==De.image.width||v.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(v)}}let Le=v.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Me=!0);let Be=Q.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Be[q])?O=Be[q][W]:O=Be[q],ae=!0):v.samples>0&&Y.useMultisampledRTT(v)===!1?O=Q.get(v).__webglMultisampledFramebuffer:Array.isArray(Be)?O=Be[W]:O=Be,V.copy(v.viewport),_.copy(v.scissor),C=v.scissorTest}else V.copy(me).multiplyScalar(X).floor(),_.copy(Pe).multiplyScalar(X).floor(),C=Ne;if(W!==0&&(O=nd),z.bindFramebuffer(R.FRAMEBUFFER,O)&&K&&z.drawBuffers(v,O),z.viewport(V),z.scissor(_),z.setScissorTest(C),ae){let be=Q.get(v.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+q,be.__webglTexture,W)}else if(Me){let be=q;for(let Le=0;Le<v.textures.length;Le++){let Be=Q.get(v.textures[Le]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Le,Be.__webglTexture,W,be)}}else if(v!==null&&W!==0){let be=Q.get(v.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,be.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(v,q,W,K,O,ae,Me,Re=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Q.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be){z.bindFramebuffer(R.FRAMEBUFFER,be);try{let Le=v.textures[Re],Be=Le.format,De=Le.type;if(!L.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!L.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=v.width-K&&W>=0&&W<=v.height-O&&(v.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Re),R.readPixels(q,W,K,O,Ve.convert(Be),Ve.convert(De),ae))}finally{let Le=F!==null?Q.get(F).__webglFramebuffer:null;z.bindFramebuffer(R.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(v,q,W,K,O,ae,Me,Re=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Q.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be)if(q>=0&&q<=v.width-K&&W>=0&&W<=v.height-O){z.bindFramebuffer(R.FRAMEBUFFER,be);let Le=v.textures[Re],Be=Le.format,De=Le.type;if(!L.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ke),R.bufferData(R.PIXEL_PACK_BUFFER,ae.byteLength,R.STREAM_READ),v.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Re),R.readPixels(q,W,K,O,Ve.convert(Be),Ve.convert(De),0);let st=F!==null?Q.get(F).__webglFramebuffer:null;z.bindFramebuffer(R.FRAMEBUFFER,st);let gt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Yh(R,gt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ke),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ae),R.deleteBuffer(Ke),R.deleteSync(gt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,q=null,W=0){let K=Math.pow(2,-W),O=Math.floor(v.image.width*K),ae=Math.floor(v.image.height*K),Me=q!==null?q.x:0,Re=q!==null?q.y:0;Y.setTexture2D(v,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,Me,Re,O,ae),z.unbindTexture()};let id=R.createFramebuffer(),sd=R.createFramebuffer();this.copyTextureToTexture=function(v,q,W=null,K=null,O=0,ae=null){ae===null&&(O!==0?(ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=O,O=0):ae=0);let Me,Re,be,Le,Be,De,Ke,st,gt,ct=v.isCompressedTexture?v.mipmaps[ae]:v.image;if(W!==null)Me=W.max.x-W.min.x,Re=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,Be=W.min.y,De=W.isBox3?W.min.z:0;else{let en=Math.pow(2,-O);Me=Math.floor(ct.width*en),Re=Math.floor(ct.height*en),v.isDataArrayTexture?be=ct.depth:v.isData3DTexture?be=Math.floor(ct.depth*en):be=1,Le=0,Be=0,De=0}K!==null?(Ke=K.x,st=K.y,gt=K.z):(Ke=0,st=0,gt=0);let rt=Ve.convert(q.format),Ue=Ve.convert(q.type),ut;q.isData3DTexture?(Y.setTexture3D(q,0),ut=R.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Y.setTexture2DArray(q,0),ut=R.TEXTURE_2D_ARRAY):(Y.setTexture2D(q,0),ut=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,q.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,q.unpackAlignment);let Ze=R.getParameter(R.UNPACK_ROW_LENGTH),Ht=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ci=R.getParameter(R.UNPACK_SKIP_PIXELS),Gt=R.getParameter(R.UNPACK_SKIP_ROWS),xs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ct.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ct.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Le),R.pixelStorei(R.UNPACK_SKIP_ROWS,Be),R.pixelStorei(R.UNPACK_SKIP_IMAGES,De);let dt=v.isDataArrayTexture||v.isData3DTexture,$t=q.isDataArrayTexture||q.isData3DTexture;if(v.isDepthTexture){let en=Q.get(v),Ft=Q.get(q),qt=Q.get(en.__renderTarget),Pa=Q.get(Ft.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,qt.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,Pa.__webglFramebuffer);for(let li=0;li<be;li++)dt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Q.get(v).__webglTexture,O,De+li),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Q.get(q).__webglTexture,ae,gt+li)),R.blitFramebuffer(Le,Be,Me,Re,Ke,st,Me,Re,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||Q.has(v)){let en=Q.get(v),Ft=Q.get(q);z.bindFramebuffer(R.READ_FRAMEBUFFER,id),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,sd);for(let qt=0;qt<be;qt++)dt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,en.__webglTexture,O,De+qt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,en.__webglTexture,O),$t?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ft.__webglTexture,ae,gt+qt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ft.__webglTexture,ae),O!==0?R.blitFramebuffer(Le,Be,Me,Re,Ke,st,Me,Re,R.COLOR_BUFFER_BIT,R.NEAREST):$t?R.copyTexSubImage3D(ut,ae,Ke,st,gt+qt,Le,Be,Me,Re):R.copyTexSubImage2D(ut,ae,Ke,st,Le,Be,Me,Re);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else $t?v.isDataTexture||v.isData3DTexture?R.texSubImage3D(ut,ae,Ke,st,gt,Me,Re,be,rt,Ue,ct.data):q.isCompressedArrayTexture?R.compressedTexSubImage3D(ut,ae,Ke,st,gt,Me,Re,be,rt,ct.data):R.texSubImage3D(ut,ae,Ke,st,gt,Me,Re,be,rt,Ue,ct):v.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ae,Ke,st,Me,Re,rt,Ue,ct.data):v.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ae,Ke,st,ct.width,ct.height,rt,ct.data):R.texSubImage2D(R.TEXTURE_2D,ae,Ke,st,Me,Re,rt,Ue,ct);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ze),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ht),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ci),R.pixelStorei(R.UNPACK_SKIP_ROWS,Gt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,xs),ae===0&&q.generateMipmaps&&R.generateMipmap(ut),z.unbindTexture()},this.initRenderTarget=function(v){Q.get(v).__webglFramebuffer===void 0&&Y.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Y.setTextureCube(v,0):v.isData3DTexture?Y.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Y.setTexture2DArray(v,0):Y.setTexture2D(v,0),z.unbindTexture()},this.resetState=function(){I=0,D=0,F=null,z.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};function Ru(){if(!window.WebGL2RenderingContext)return null;let i=document.createElement("canvas");i.id="scene";let e={alpha:!1,antialias:qe.thumbnail||(window.devicePixelRatio||1)<2,depth:!0,stencil:!1,powerPreference:"default",preserveDrawingBuffer:qe.thumbnail,failIfMajorPerformanceCaveat:!(qe.thumbnail||qe.debug)},t=null;try{t=i.getContext("webgl2",e)}catch{t=null}if(!t)return null;try{return new Ta({canvas:i,context:t,antialias:e.antialias,preserveDrawingBuffer:qe.thumbnail})}catch{return null}}function Iu(i,{shadows:e=!0}={}){i.outputColorSpace=yt,i.toneMapping=pn,i.shadowMap.enabled=e,i.shadowMap.type=Ro;let t=i.domElement;return document.body.insertBefore(t,document.body.firstChild),t}function Vu(i,e=256){let t=document.createElement("canvas");t.width=4,t.height=e;let n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,e);i.forEach(o=>s.addColorStop(o[0],o[1])),n.fillStyle=s,n.fillRect(0,0,4,e);let r=new qn(t);return r.colorSpace=yt,r}function Du(i,{sky:e="#6EC1FF",horizon:t="#FFFFFF",ground:n="#5CB85C"}={}){let s=new Ai,r=new fn(10,32,16),o=r.attributes.position,a=[],l=new Oe(e),c=new Oe(t),h=new Oe(n),u=new Oe;for(let A=0;A<o.count;A++){let g=o.getY(A)/10;g>=0?u.copy(c).lerp(l,Math.min(1,g*1.6)):u.copy(c).lerp(h,Math.min(1,-g*3)),a.push(u.r,u.g,u.b)}r.setAttribute("color",new lt(a,3)),s.add(new je(r,new wt({vertexColors:!0,side:Ct})));let p=(A,g,f,b,T,y)=>{let w=new je(new bn(A,g),new wt({color:new Oe(y,y,y),side:zt}));w.position.set(f,b,T),w.lookAt(0,0,0),s.add(w)};p(5,3.5,-5,6,6,5),p(2.5,2.5,7,2,4,2.2);let d=new ms(i),m=d.fromScene(s,.02).texture;return d.dispose(),m}var aA=(()=>{let i=new ts(new Uint8Array([110,165,215,255]),4,1,us);return i.minFilter=_t,i.magFilter=_t,i.generateMipmaps=!1,i.needsUpdate=!0,i})(),uc=new Map;function vt(i,e){let t=i+(e?JSON.stringify(e):"");return uc.has(t)||uc.set(t,new ti(Object.assign({color:i,gradientMap:aA},e||{}))),uc.get(t)}function Pu(i,{sunPosition:e=[-9,15,14],target:t=[0,-3,-10],shadowIntensity:n=.42}={}){let s=new cr("#EAF6FF","#7CCB68",1.5);i.add(s);let r=new ur("#FFF5DD",2.4);r.position.set(...e),r.target.position.set(...t),r.castShadow=!0;let o=Math.min(window.innerWidth,window.innerHeight)<700?1024:2048;return r.shadow.mapSize.set(o,o),r.shadow.bias=-4e-4,r.shadow.normalBias=.03,r.shadow.radius=3,r.shadow.intensity=n,i.add(r,r.target),{hemi:s,sun:r}}var wa=class{constructor({fov:e=40,camZ:t=20}={}){this.fov=e,this.camZ=t,this.tan=Math.tan(kl.degToRad(e/2)),this.camera=new Dt(e,1,1,400),this.camera.position.set(0,0,t),this.W=1,this.H=1,this.upp=.02}resize(e,t){this.W=e,this.H=t,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.upp=2*this.camZ*this.tan/t}get unitsPerPixel(){return this.upp}x(e){return(e-this.W/2)*this.upp}y(e){return(this.H/2-e)*this.upp}halfH(e=0){return(this.camZ-e)*this.tan}halfW(e=0){return this.halfH(e)*this.camera.aspect}toScreen(e){let t=e.clone().project(this.camera);return{x:(t.x*.5+.5)*this.W,y:(-t.y*.5+.5)*this.H}}};function Uu(i,{maxConfetti:e=420,maxStars:t=120}={}){let n=new ns(new bn(1,.62),new wt({side:zt,fog:!1}),e);n.instanceMatrix.setUsage(Ma),n.frustumCulled=!1,n.count=0;let s=new On;for(let A=0;A<10;A++){let g=Math.PI/2+A*Math.PI/5,f=A%2?.45:1;A?s.lineTo(Math.cos(g)*f,Math.sin(g)*f):s.moveTo(Math.cos(g)*f,Math.sin(g)*f)}let r=new ns(new rr(s),new wt({side:zt,fog:!1}),t);r.instanceMatrix.setUsage(Ma),r.frustumCulled=!1,r.count=0;let o=new Oe("#FFFFFF");n.setColorAt(0,o),r.setColorAt(0,o),i.add(n,r);let a=[],l=new ot,c=new un,h=new Yt,u=new N,p=new N,d=9;function m(A,g,f,b,T,y,w,I,D,F,S=0){let M=A==="star"?t:e;a.filter(V=>V.kind===A).length>=M||a.push({kind:A,x:g,y:f,z:b,vx:T,vy:y,vz:w,size:I,color:new Oe(D),life:0,max:F,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,sx:(Math.random()-.5)*10,sy:(Math.random()-.5)*10,sz:(Math.random()-.5)*8,flutter:S,phase:Math.random()*6})}return{add:m,burst(A,g,f,b,{count:T=26,speed:y=6,size:w=.22,stars:I=8,reduce:D=qe.reduceMotion}={}){let F=D?Math.ceil(T/3):T;for(let M=0;M<F;M++){let V=Math.random()*Math.PI*2,_=y*(.4+Math.random()*.8);m("confetti",A,g,f+.3,Math.cos(V)*_,Math.sin(V)*_+y*.35,(Math.random()-.3)*_*.5,w*(.7+Math.random()*.6),b[M%b.length],1.2+Math.random()*.6,1)}let S=D?Math.ceil(I/2):I;for(let M=0;M<S;M++){let V=Math.random()*Math.PI*2,_=y*.5*(.5+Math.random());m("star",A,g,f+.5,Math.cos(V)*_,Math.sin(V)*_,0,w*1.4*(.6+Math.random()*.6),"#FFF7AE",.8+Math.random()*.4)}},rain(A,g,f,b=6){for(let T=0;T<b;T++)m("confetti",(Math.random()*2-1)*A,g,(Math.random()-.5)*2,(Math.random()-.5)*1.5,-1.5-Math.random()*2,0,.18+Math.random()*.14,f[Math.floor(Math.random()*f.length)],6,1)},clear(){a=[],n.count=0,r.count=0},get count(){return a.length},update(A){a=a.filter(b=>(b.life+=A,b.life>=b.max?!1:(b.flutter?(b.vx*=1-1.6*A,b.vy=Math.max(b.vy-d*.35*A,-2.2),b.x+=Math.sin(b.life*5+b.phase)*.6*A):(b.vx*=1-2.5*A,b.vy*=1-2.5*A),b.x+=b.vx*A,b.y+=b.vy*A,b.z+=b.vz*A,b.rx+=b.sx*A,b.ry+=b.sy*A,b.rz+=b.sz*A,!0)));let g=0,f=0;a.forEach(b=>{let T=b.kind==="star"?1-b.life/b.max:Math.min(1,(b.max-b.life)*2);b.kind==="star"?h.set(0,0,b.rz):h.set(b.rx,b.ry,b.rz),c.setFromEuler(h),u.setScalar(b.size*Math.max(.05,T)),p.set(b.x,b.y,b.z),l.compose(p,c,u),b.kind==="star"?(r.setMatrixAt(f,l),r.setColorAt(f++,b.color)):(n.setMatrixAt(g,l),n.setColorAt(g++,b.color))}),n.count=g,r.count=f,n.instanceMatrix.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}}function Fu({renderer:i,sun:e,getPixelRatio:t,setPixelRatio:n}){let s=0,r=0,o=0;return function(l){if(o>=3||qe.thumbnail||(s++,r+=l,s<90))return;let c=r/s;s=0,r=0,c>1/42&&(o++,t()>1?n(Math.max(1,t()*.75)):e&&e.castShadow&&(e.castShadow=!1,i.shadowMap.enabled=!1))}}function Lu(i,e,t,{width:n=1200,height:s=750,quality:r=.86,overlay:o}={}){i.setPixelRatio(1),i.setSize(n,s),t.aspect=n/s,t.updateProjectionMatrix(),i.render(e,t);let a=document.createElement("canvas");a.width=n,a.height=s;let l=a.getContext("2d");return l.drawImage(i.domElement,0,0,n,s),o&&o(l,n,s),a.toDataURL("image/webp",r)}var Tt=new fn(1,28,20),yr=new fn(1,14,10),dc=new Xs(1,1,18),lA=new os(1,.22,6,16,Math.PI),Nu=new os(1,.2,8,20,Math.PI*1.1),Bu=new wt({color:"#2B1D14"}),qu=new wt({color:"#FFFFFF"}),cA=new wt({color:"#FDA4AF",transparent:!0,opacity:.75});function it(i,e,t,n,s,r=!0){let o=new je(i,e);return o.position.set(...t),o.scale.set(...n),o.castShadow=r,s.add(o),o}function Ca(i){let e=new bt,t=new bt;e.add(t);let n=vt(i.body),s=vt(i.dark),r=vt(i.belly),o=vt(i.inner),a=vt(i.nose),l=i.name==="chick",c=l?a:i.name==="puppy"?vt("#C9A27A"):s;[-1,1].forEach(d=>it(Tt,c,[d*.12,-.46,.06],[.09,.05,.11],t));let h=[],u;if(l){it(Tt,n,[0,-.12,0],[.33,.35,.3],t),it(Tt,r,[0,-.2,.17],[.2,.2,.14],t,!1),[-1,0,1].forEach(m=>{let A=it(Tt,s,[m*.05,.25-(m?.02:0),0],[.03,.07,.03],t);A.rotation.z=-m*.5});let d=it(dc,a,[0,-.06,.32],[.06,.09,.05],t);d.rotation.x=Math.PI/2,[-1,1].forEach(m=>{let A=new bt;A.position.set(m*.3,-.05,0);let g=it(Tt,s,[0,-.08,0],[.06,.13,.08],A);g.rotation.z=m*.4,t.add(A),h.push(A)}),u=-.02}else{it(Tt,n,[0,-.22,0],[.27,.25,.22],t),it(Tt,r,[0,-.2,.14],[.17,.17,.1],t,!1),it(Tt,n,[0,.14,.02],[.25,.23,.22],t),it(Tt,r,[0,.07,.19],[.11,.075,.07],t,!1),it(Tt,a,[0,.1,.255],[i.name==="puppy"?.04:.03,.024,.022],t,!1);let d=it(lA,Bu,[0,.055,.25],[.035,.03,.03],t,!1);if(d.rotation.z=Math.PI,i.name==="puppy"&&it(Tt,vt("#FB7185"),[0,.03,.245],[.022,.03,.012],t,!1),i.name==="bunny"&&it(yr,qu,[0,.035,.252],[.018,.016,.01],t,!1),[-1,1].forEach(m=>{let A=new bt;A.position.set(m*.22,-.12,.05),it(Tt,n,[0,-.07,0],[.055,.1,.055],A),t.add(A),h.push(A)}),i.name==="bunny")[-1,1].forEach(m=>{let A=it(Tt,n,[m*.1,.46,0],[.06,.19,.045],t);A.rotation.z=-m*.15;let g=it(Tt,o,[m*.1,.46,.03],[.032,.14,.025],t,!1);g.rotation.z=-m*.15});else if(i.name==="kitty"){[-1,1].forEach(A=>{let g=it(dc,n,[A*.15,.33,0],[.085,.17,.06],t);g.rotation.z=-A*.35;let f=it(dc,o,[A*.148,.325,.035],[.05,.11,.03],t,!1);f.rotation.z=-A*.35}),[-1,0,1].forEach(A=>it(yr,s,[A*.05,.31,.12],[.012,.04,.02],t,!1));let m=it(Nu,s,[.3,-.18,-.1],[.14,.14,.22],t);m.rotation.z=-.4}else if(i.name==="mouse"){[-1,1].forEach(A=>{it(Tt,n,[A*.2,.31,-.02],[.13,.13,.035],t),it(Tt,o,[A*.2,.31,.01],[.085,.085,.02],t,!1)});let m=it(Nu,o,[.3,-.3,-.12],[.12,.12,.1],t);m.rotation.z=-.8}else i.name==="puppy"&&(it(Tt,vt("#C9A27A"),[.1,.18,.15],[.08,.07,.06],t,!1),[-1,1].forEach(m=>{let A=it(Tt,s,[m*.24,.12,0],[.07,.15,.06],t);A.rotation.z=m*.35}));u=.17}let p=l?.28:.205;return[-1,1].forEach(d=>{it(yr,Bu,[d*.095,u,p],[.036,.046,.02],t,!1),it(yr,qu,[d*.095-.012,u+.017,p+.016],[.012,.012,.006],t,!1),it(yr,cA,[d*.165,u-.07,p-.04],[.04,.024,.01],t,!1)}),{group:e,body:t,arm:h[1],arms:h}}var fc=null;function Ou(){if(fc)return fc;let i=document.createElement("canvas");i.width=256,i.height=330;let e=i.getContext("2d");e.fillStyle="#E8B46A",e.fillRect(0,0,256,330);for(let n=0;n<5;n++)e.fillStyle=n%2?"rgba(255,255,255,0.08)":"rgba(120,60,20,0.07)",e.fillRect(n*51.2,0,51.2,330),e.fillStyle="rgba(120,60,20,0.35)",e.fillRect(n*51.2,0,2,330);e.lineCap="round",e.strokeStyle="#9A5B2E",e.lineWidth=26,e.beginPath(),e.moveTo(34,36),e.lineTo(222,294),e.moveTo(222,36),e.lineTo(34,294),e.stroke(),e.strokeStyle="#FFF7ED",e.lineWidth=20,e.strokeRect(10,10,236,310);let t=new qn(i);return t.colorSpace=yt,t.anisotropy=4,fc=t,t}var pc=null;function zu(){if(pc)return pc;let i=document.createElement("canvas");i.width=256,i.height=330;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,330);t.addColorStop(0,"#4A2A12"),t.addColorStop(1,"#8A5526"),e.fillStyle=t,e.fillRect(0,0,256,330),e.fillStyle="#F2C35B",e.fillRect(0,250,256,80),e.strokeStyle="#D9A23A",e.lineWidth=5;for(let s=0;s<28;s++){let r=s*37%256;e.beginPath(),e.moveTo(r,256+s%4*16),e.lineTo(r+22,246+s%3*20),e.stroke()}let n=new qn(i);return n.colorSpace=yt,pc=n,n}function ku(){let i=document.createElement("canvas");i.width=256,i.height=64;let e=i.getContext("2d");e.fillStyle="#C2410C",e.fillRect(0,0,256,64);for(let n=0;n<8;n++)e.fillStyle=n%2?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",e.fillRect(n*32,0,32,64),e.fillStyle="rgba(80,20,5,0.35)",e.fillRect(n*32,0,3,64);let t=new qn(i);return t.colorSpace=yt,t.wrapS=t.wrapT=Xi,t}var Zt=-1.4,mc=-1.3,Ra=-.75;function Hu(i){let e=Ru();if(!e)return null;let t=Iu(e);t.setAttribute("role","img"),t.setAttribute("aria-label",document.getElementById("game").getAttribute("aria-label"));let n=i.s,s=new wa({fov:40,camZ:20}),r=s.camera,o=new Ai;o.background=Vu([[0,"#5FB8F5"],[.5,"#A8DCFF"],[1,"#FFF1D6"]]),o.environment=Du(e,{ground:"#7CCB68"});let{sun:a}=Pu(o,{sunPosition:[-6,12,18],target:[0,-2,-2],shadowIntensity:.35}),l=qe.thumbnail?1:Math.min(window.devicePixelRatio||1,2),c=(L,z=0)=>s.x(L)*((s.camZ-z)/s.camZ),h=(L,z=0)=>s.y(L)*((s.camZ-z)/s.camZ),u=new ei(1,1,1),p=new bn(1,1),d=ku(),m=new je(p,new ti({map:d,gradientMap:vt("#fff").gradientMap}));m.receiveShadow=!0,o.add(m);let A=new je(u,vt("#FFF7ED")),g=new je(u,vt("#FFF7ED"));o.add(A,g);let f=new je(p,vt("#6CC25E"));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,o.add(f);let b=new fn(1,10,8),T=Array.from({length:16},(L,z)=>{let J=new je(b,vt(["#FDE68A","#FBCFE8","#FFFFFF","#C4B5FD"][z%4]));return o.add(J),J}),y=new fn(1,24,16),w=[-.6,.15,.75].map((L,z)=>{let J=new bt;return[[0,0,1],[.9,-.15,.75],[-.9,-.2,.7]].forEach(([Q,Y,ue])=>{let Ae=new je(y,vt("#FFFFFF"));Ae.position.set(Q,Y,0),Ae.scale.setScalar(ue),J.add(Ae)}),J.userData={x:L,speed:.012+z*.004},o.add(J),J}),I=new ti({map:Ou(),gradientMap:vt("#fff").gradientMap}),D=vt("#B7793D"),F=new wt({map:zu()}),S=vt("#FFF7ED"),M=vt("#7C4A2D"),V=new On;for(let L=0;L<10;L++){let z=Math.PI/2+L*Math.PI/5,J=L%2?.45:1;L?V.lineTo(Math.cos(z)*J,Math.sin(z)*J):V.moveTo(Math.cos(z)*J,Math.sin(z)*J)}let _=new sr(V,{depth:.3,bevelEnabled:!0,bevelThickness:.1,bevelSize:.08,bevelSegments:2}),C=new or({color:"#FCD34D",metalness:.3,roughness:.3,emissive:"#7a5200",emissiveIntensity:.3}),B=[],H=null;function k(){B.forEach(L=>o.remove(L.root)),H=n.doors,B=n.doors.map(L=>{let z=new bt,J=new bt,Q=[0,1,2,3].map(()=>{let G=new je(u,S);return G.castShadow=!0,J.add(G),G}),Y=new je(p,F),ue=new bt,Ae=new je(u,[D,D,D,D,I,I]);Ae.castShadow=!0;let E=new je(y,M);ue.add(Ae,E);let x=Ca(L.animal);x.group.visible=!1;let P=new je(_,C);return P.visible=!1,z.add(J,Y,ue,x.group,P),o.add(z),{d:L,root:z,frame:J,bars:Q,stall:Y,pivot:ue,panel:Ae,knob:E,friend:x,star:P}})}let ee=new Map;function X(L){if(!ee.has(L)){let z=[Ca(L.animal),Ca(L.animal)];z.forEach(J=>o.add(J.group)),ee.set(L,z)}return ee.get(L)}function le(L,z){let J=new bt,Q=new wt({color:L,transparent:z<1,opacity:z,depthWrite:!1});return J.userData.bars=[0,1,2,3].map(()=>{let Y=new je(u,Q);return J.add(Y),Y}),J.userData.mat=Q,J.visible=!1,o.add(J),J}let pe=le("#FDE047",.8),me=le("#1D4ED8",1);function Pe(L,z,J,Q){let Y=s.upp,ue=(n.doorW+J*2)*Y,Ae=(n.doorH+J*2)*Y,E=Q*Y,[x,P,G,$]=L.userData.bars;x.scale.set(ue+E,E,E),x.position.set(0,Ae/2,0),P.scale.set(ue+E,E,E),P.position.set(0,-Ae/2,0),G.scale.set(E,Ae,E),G.position.set(-ue/2,0,0),$.scale.set(E,Ae,E),$.position.set(ue/2,0,0),L.position.set(s.x(z.x),s.y(z.y),.4)}let Ne=Uu(o);i.fx.burst=(L,z,J,Q)=>Ne.burst(s.x(L),s.y(z),1.2,J,{count:Q?30:16,speed:n.doorW*s.upp*(Q?2.6:1.8),size:n.doorW*s.upp*.07,stars:Q?10:5}),i.fx.rain=()=>Ne.rain(s.halfW(),s.halfH()+1,["#EF4444","#F59E0B","#FCD34D","#22C55E","#3B82F6","#A855F7"],2),i.fx.clear=()=>Ne.clear();let Xe="";function Qe(L,z){e.setPixelRatio(l),e.setSize(L,z),s.resize(L,z),Xe=""}function j(){let L=[n.W,n.H,n.top,n.shelfH,s.H].map(Math.round).join(",");if(L===Xe)return;Xe=L;let z=n.H-n.shelfH,J=Math.max(0,n.top-26),Q=h(J,Zt),Y=h(n.H+40,Zt),ue=s.halfW(Zt)*2.2;m.scale.set(ue,Q-Y,1),m.position.set(0,(Q+Y)/2,Zt),d.repeat.set(ue/3.2,(Q-Y)/3.2);let Ae=s.upp;A.scale.set(ue,10*Ae,.3),A.position.set(0,Q-5*Ae,Zt+.15),g.scale.set(ue,9*Ae,.3),g.position.set(0,h(z-8,Zt),Zt+.15);let E=h(z,Zt);f.position.set(0,E,(Zt+8)/2),f.scale.set(ue,8-Zt,1),T.forEach((x,P)=>{let G=(P*.618+.11)%1*n.W,$=Zt+.4+P*.37%1*2.5;x.position.set(c(G,$),E+.05,$),x.scale.setScalar(4*Ae)}),w.forEach(x=>x.scale.setScalar(s.halfH(-45)*.12))}let ne=Fu({renderer:e,sun:a,getPixelRatio:()=>l,setPixelRatio:L=>{l=L,Qe(n.W,n.H)}}),ve=()=>Math.min(n.doorH*.78,n.doorW*1.15);function Te(L,z,J,Q,Y,{wave:ue=0,hop:Ae=0,dance:E=0,face:x=0}={}){let P=s.upp*((s.camZ-Y)/s.camZ);L.group.position.set(c(z,Y),h(J,Y)+Ae*P,Y),L.group.scale.setScalar(Q*P),L.group.rotation.y=x,L.body.rotation.z=E,L.arms[1]&&(L.arms[1].rotation.z=ue*2.2),L.arms[0]&&(L.arms[0].rotation.z=-E*1.5)}function Se(){H!==n.doors&&k();let L=s.upp;B.forEach(Q=>{let Y=Q.d,ue=qe.reduceMotion?Y.enter:Vi(Y.enter);if(Q.root.visible=ue>.001&&Y.alpha>.01,!Q.root.visible)return;let Ae=ue*(.6+.4*Y.alpha);Q.root.position.set(s.x(Y.x),s.y(Y.y),0),Q.root.scale.setScalar(Ae);let E=n.doorW*L,x=n.doorH*L,P=9*L,[G,$,Z,Ce]=Q.bars;G.scale.set(E+2*P,P,.5),G.position.set(0,x/2+P/2,-.25),$.scale.set(E+2*P,P,.5),$.position.set(0,-x/2-P/2,-.25),Z.scale.set(P,x,.5),Z.position.set(-E/2-P/2,0,-.25),Ce.scale.set(P,x,.5),Ce.position.set(E/2+P/2,0,-.25);let he=(s.camZ-mc)/s.camZ;Q.stall.scale.set(E*he,x*he,1),Q.stall.position.set(0,0,mc),Q.pivot.position.set(-E/2,0,0),Q.pivot.rotation.y=-Y.open*1.75,Q.panel.scale.set(E,x,.16),Q.panel.position.set(E/2,0,0),Q.knob.scale.setScalar(Math.max(3,n.doorW*.05)*L),Q.knob.position.set(E*.86,0,.12);let _e=Y.open>.12&&Y.role!=="found";if(Q.friend.group.visible=_e,_e){let Ee=yn((Y.open-.12)/.88,0,1),re=ve()*(qe.reduceMotion?Ee:Vi(Ee)),xe=Y.hop>0?Math.sin(Y.hop/.6*Math.PI)*n.doorH*.12:0,Fe=qe.reduceMotion?.5:.5+.5*Math.sin(n.clock*7+Y.slot),Ve=(s.camZ-Ra)/s.camZ;Q.friend.group.position.set(0,(xe-n.doorH*.06)*L,Ra),Q.friend.group.scale.setScalar(re*L*Ve),Q.friend.group.rotation.y=qe.reduceMotion?0:Math.sin(n.clock*1.4+Y.slot)*.25,Q.friend.arms[1]&&(Q.friend.arms[1].rotation.z=Fe*2.2)}if(Q.star.visible=Y.role==="found",Q.star.visible){let Ee=Math.min(n.doorW,n.doorH)*.17*L;Q.star.scale.set(Ee,Ee,Ee),Q.star.position.set(0,-n.doorH*.04*L,mc+.3),Q.star.rotation.y=qe.reduceMotion?0:Math.sin(n.clock*1.6+Y.slot)*.5}});let z=i.hint();pe.visible=!!z,z&&(Pe(pe,z,14,9),pe.userData.mat.opacity=qe.reduceMotion?.85:.55+.35*Math.sin(n.clock*2.2));let J=n.usingKeyboard&&n.state==="playing"?n.doors[n.focus]:null;me.visible=!!(J&&J.role==="closed"),me.visible&&Pe(me,J,11,6)}function We(L){let z=h(n.H-n.shelfH,Zt),J=s.y(L);return J>=-.001?1:yn(s.camZ-z*s.camZ/J,Zt+.3,8)}function tt(){for(let[Y,ue]of ee)n.shelf.includes(Y)||(ue.forEach(Ae=>o.remove(Ae.group)),ee.delete(Y));let L=n.meadowSize,z=(n.shelfH*.74-L)*.45,J=ve(),Q=We(n.H-n.shelfH*.5+z+L*.47);n.shelf.forEach((Y,ue)=>{let Ae=X(Y);[-1,1].forEach((E,x)=>{let P=Ae[x],G=n.flyers.find($=>$.pair===Y&&$.side===E);if(G){let $=i.flyerPos(G);Te(P,$.x,$.y,J+(L-J)*$.k,Ra+(Q-Ra)*$.k,{wave:1}),P.group.visible=!0}else if(Y.landed>=2){let $=n.state==="finale"&&!qe.reduceMotion,Z=$?Math.abs(Math.sin(n.clock*5+ue+x*.4))*n.shelfH*.15:0;Te(P,Y.x+E*n.meadowSide,Y.y+z,L,Q,{wave:$?.5+.5*Math.sin(n.clock*6+ue):0,hop:Z,dance:$?Math.sin(n.clock*5+ue)*.15:0,face:-E*.25}),P.group.visible=!0}else P.group.visible=!1})})}function R(L){w.forEach(z=>{let J=z.userData;qe.reduceMotion||(J.x+=J.speed*L),J.x>1.3&&(J.x=-1.3),z.position.set(J.x*s.halfW(-45),s.halfH(-45)*.82,-45)})}function se(L,z){j(),R(L),Se(),tt(),Ne.update(L),e.render(o,r),z!==void 0&&ne(z)}function te(){Qe(1200,750),n.state="thumbnail",n.board=1;let J=["kitty","bunny","puppy","chick","bunny","mouse","chick","kitty"];n.doors=J.map((Y,ue)=>({animal:Vc(Y),slot:ue,x:0,y:0,open:0,want:0,role:"closed",t:0,et:1,enter:1,delay:0,seen:!1,peekT:0,hop:0,shake:0,alpha:1})),n.shelf=[Di[3],Di[4]].map((Y,ue)=>({animal:Y,index:ue,x:0,y:0,t:0,landed:2})),i.layout(1200,750,24),Object.entries({1:[1,"match",.3],4:[1,"match",.25],2:[.55,"peek",0],7:[1,"lead",0]}).forEach(([Y,[ue,Ae,E]])=>Object.assign(n.doors[Y],{open:ue,role:Ae,hop:E})),n.clock=.4,j(),R(0),Se(),tt(),[1,4].forEach(Y=>{let ue=n.doors[Y];Ne.burst(s.x(ue.x),s.y(ue.y-n.doorH*.1),1.2,["#FFFFFF","#F9A8D4","#FDE68A","#86EFAC"],{count:30,speed:n.doorW*s.upp*2.4,size:n.doorW*s.upp*.08,stars:12,reduce:!1})});for(let Y=0;Y<14;Y++)Ne.update(.02);return Lu(e,o,r,{width:1200,height:750,quality:window.LKA_THUMBNAIL_QUALITY||.86})}return e.compile(o,r),{surface:t,resize:Qe,render:se,thumbnail:te,particleCount:()=>Ne.count}}function Gu(i=document.getElementById("game")){i.hidden=!1;let e=i.getContext("2d"),t={canvas:i,ctx:e,W:0,H:0,dpr:1};return t.resize=()=>{t.dpr=Math.min(window.devicePixelRatio||1,2),t.W=window.innerWidth,t.H=window.innerHeight,i.width=Math.round(t.W*t.dpr),i.height=Math.round(t.H*t.dpr),e.setTransform(t.dpr,0,0,t.dpr,0,0)},t.resize(),t}function As(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Qu(i,e,t,n=[[0,"#4FB3F6"],[.45,"#9ED8FF"],[.75,"#D9F2FF"],[1,"#FFF4D2"]]){let s=i.createLinearGradient(0,0,0,t);n.forEach(r=>s.addColorStop(r[0],r[1])),i.fillStyle=s,i.fillRect(0,0,e,t)}function Wu(){let i=[];return{burst(e,t,n,s=24){let r=qe.reduceMotion?Math.ceil(s/3):s;for(let o=0;o<r;o++){let a=Math.random()*Math.PI*2,l=160+Math.random()*260;i.push({x:e,y:t,vx:Math.cos(a)*l,vy:Math.sin(a)*l-120,r:Math.random()*6,vr:(Math.random()-.5)*12,s:6+Math.random()*6,c:n[o%n.length],life:0,max:1.3+Math.random()*.6})}},rain(e,t,n=3){for(let s=0;s<n;s++)i.push({x:Math.random()*e,y:-10,vx:(Math.random()-.5)*40,vy:60+Math.random()*80,r:Math.random()*6,vr:(Math.random()-.5)*6,s:6+Math.random()*5,c:t[Math.floor(Math.random()*t.length)],life:0,max:8})},clear(){i=[]},update(e,t){i=i.filter(n=>(n.life+=e,n.vy+=380*e,n.vx*=1-1.5*e,n.vy=Math.min(n.vy,220),n.x+=n.vx*e,n.y+=n.vy*e,n.r+=n.vr*e,n.life<n.max&&n.y<t+20))},draw(e){i.forEach(t=>{e.save(),e.globalAlpha=Math.min(1,(t.max-t.life)*2),e.translate(t.x,t.y),e.rotate(t.r),e.fillStyle=t.c,e.fillRect(-t.s/2,-t.s*.31,t.s,t.s*.62),e.restore()})}}}function Yu(i){let e=Gu(),t=e.ctx,n=i.s,s=Wu();i.fx.burst=(u,p,d,m)=>s.burst(u,p,d,m?26:14),i.fx.rain=()=>s.rain(n.W,["#EF4444","#F59E0B","#FCD34D","#22C55E","#3B82F6","#A855F7"],1),i.fx.clear=()=>s.clear();function r(){let{W:u,H:p}=n;Qu(t,u,p,[[0,"#7CC8F8"],[.5,"#BFE6FF"],[1,"#FFF4D6"]]);let d=p-n.shelfH,m=Math.max(0,n.top-26);t.fillStyle="#C2410C",t.fillRect(0,m,u,d-m);let A=Math.max(22,u/28);for(let f=0;f<u;f+=A)t.fillStyle=f/A%2<1?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.05)",t.fillRect(f,m,A,d-m),t.fillStyle="rgba(80,20,5,0.25)",t.fillRect(f,m,2,d-m);t.fillStyle="#FFF7ED",t.fillRect(0,m,u,10),t.fillRect(0,d-12,u,8);let g=t.createLinearGradient(0,d,0,p);g.addColorStop(0,"#86D06F"),g.addColorStop(1,"#5DB54C"),t.fillStyle=g,t.fillRect(0,d-4,u,p-d+4);for(let f=0;f<14;f++){let b=(f*.618+.11)%1*u,T=d+10+f*.37%1*(n.shelfH-18);t.fillStyle=["#FDE68A","#FBCFE8","#FFFFFF"][f%3],t.beginPath(),t.arc(b,T,3.5,0,Math.PI*2),t.fill()}}function o(u,p,d){let m=n.doorW,A=n.doorH,g=qe.reduceMotion?u.enter:Vi(u.enter);if(g<=0)return;t.save(),t.globalAlpha=u.alpha,t.translate(u.x,u.y),t.scale(g,g),t.fillStyle="#FFF7ED",As(t,-m/2-7,-A/2-7,m+14,A+14,10),t.fill();let f=t.createLinearGradient(0,-A/2,0,A/2);f.addColorStop(0,"#5B3416"),f.addColorStop(1,"#8A5526"),t.fillStyle=f,As(t,-m/2,-A/2,m,A,6),t.fill(),t.fillStyle="#F2C35B",As(t,-m/2,A*.3,m,A*.2,4),t.fill(),t.strokeStyle="#D9A23A",t.lineWidth=2;for(let w=0;w<6;w++)t.beginPath(),t.moveTo(-m/2+(w+.3)*(m/6),A*.32),t.lineTo(-m/2+(w+.8)*(m/6),A*.46),t.stroke();if(u.open>.12&&u.role!=="found"){let w=yn((u.open-.12)/.88,0,1),I=Math.min(A*.78,m*1.15)*(qe.reduceMotion?w:Vi(w)),D=u.hop>0?Math.sin(u.hop/.6*Math.PI)*A*.12:0,F=qe.reduceMotion?.6:.5+.5*Math.sin(n.clock*7+u.slot);Pi(t,u.animal,0,A*.06-D,I,{wave:F,happy:u.role==="match",blink:!qe.reduceMotion&&Math.sin(n.clock*1.3+u.slot*2)>.985})}else u.role==="found"&&(t.fillStyle="#FCD34D",a(0,-A*.05,Math.min(m,A)*.18),t.fill());let T=u.open*1.75,y=Math.cos(T);if(y>-.98){let w=m*y,I=Math.sin(T)*A*.06;t.save(),t.translate(-m/2,0),t.beginPath(),t.moveTo(0,-A/2),t.lineTo(w,-A/2-I),t.lineTo(w,A/2+I),t.lineTo(0,A/2),t.closePath();let D=1-Math.min(.35,Math.abs(Math.sin(T))*.35);t.fillStyle=l("#E8B46A",D),t.fill(),t.strokeStyle="#FFF7ED",t.lineWidth=Math.max(3,m*.06),t.stroke(),t.beginPath(),t.moveTo(w*.08,-A/2+A*.08),t.lineTo(w*.92,A/2-A*.08),t.moveTo(w*.92,-A/2+A*.08),t.lineTo(w*.08,A/2-A*.08),t.strokeStyle=l("#9A5B2E",D),t.lineWidth=Math.max(4,m*.08),t.stroke(),y>.2&&(t.fillStyle="#7C4A2D",t.beginPath(),t.arc(w*.84,0,Math.max(3,m*.05),0,Math.PI*2),t.fill()),t.restore()}p===u&&(t.strokeStyle=`rgba(253,224,71,${qe.reduceMotion?.9:.6+.35*Math.sin(n.clock*2.2)})`,t.lineWidth=9,As(t,-m/2-14,-A/2-14,m+28,A+28,16),t.stroke()),d&&(t.strokeStyle="#1D4ED8",t.lineWidth=6,As(t,-m/2-11,-A/2-11,m+22,A+22,14),t.stroke()),t.restore()}function a(u,p,d){t.beginPath();for(let m=0;m<10;m++){let A=-Math.PI/2+m*Math.PI/5,g=m%2?d*.45:d;t.lineTo(u+Math.cos(A)*g,p+Math.sin(A)*g)}t.closePath()}function l(u,p){let d=parseInt(u.slice(1),16),m=Math.round((d>>16&255)*p),A=Math.round((d>>8&255)*p),g=Math.round((d&255)*p);return`rgb(${m},${A},${g})`}function c(){let u=n.meadowSize,p=(n.shelfH*.74-u)*.45;n.shelf.forEach((d,m)=>{if(d.landed<2)return;let A=n.state==="finale"&&!qe.reduceMotion?Math.abs(Math.sin(n.clock*5+m))*n.shelfH*.15:0;[-1,1].forEach(g=>Pi(t,d.animal,d.x+g*n.meadowSide,d.y+p-A*(g>0?1:.7),u,{happy:!0,wave:n.state==="finale"?.5+.5*Math.sin(n.clock*6+m):0}))}),n.flyers.forEach(d=>{let m=i.flyerPos(d),A=Math.min(n.doorH*.78,n.doorW*1.15);Pi(t,d.animal,m.x,m.y,A+(u-A)*m.k,{happy:!0,wave:1})})}function h(u){r();let p=i.hint(),d=n.usingKeyboard&&n.state==="playing"?n.doors[n.focus]:null;n.doors.forEach(m=>o(m,p,d===m&&m.role==="closed")),c(),s.update(u,n.H),s.draw(t)}return{surface:e.canvas,resize:()=>e.resize(),render:h,thumbnail:()=>""}}var wn=i=>document.getElementById(i),hA=wn("ui"),Ju=wn("title-screen"),jt=wn("prompt"),Ku=wn("prompt-word"),vr=wn("prompt-text"),gc=wn("prompt-icon"),uA=Array.from(document.querySelectorAll("#prompt-dots i")),oi=wn("cheer"),Xu=wn("finale-screen"),dA=i=>i[0].toUpperCase()+i.slice(1),Zu={announce:qa,hideTitle(){Ju.hidden=!0,jt.hidden=!1,Ac()},prompt(i,e){Ku.textContent=i.name,Ku.style.color=i.text;let t=gc.getContext("2d");t.clearRect(0,0,gc.width,gc.height),t.fillStyle="#FDF2E3",t.beginPath(),t.arc(60,60,56,0,Math.PI*2),t.fill(),Pi(t,i,60,66,92,{happy:!0}),jt.setAttribute("aria-label",`Find the other ${i.name}. Tap here to hear it again.`),Zu.progress(e),Ac()},progress(i){uA.forEach((e,t)=>e.classList.toggle("on",t<i))},nudge(){jt.classList.remove("nudge"),jt.offsetWidth,jt.classList.add("nudge")},cheer(i,e,t){oi.querySelector(".cheer-big").textContent=dA(i),oi.querySelector(".cheer-small").textContent=e,oi.style.setProperty("--cheer",t),oi.hidden=!1,oi.classList.remove("show"),oi.offsetWidth,oi.classList.add("show")},hideCheer(){oi.hidden=!0},finale(){jt.hidden=!0,Xu.hidden=!1},hideFinale(){Xu.hidden=!0,jt.hidden=!1}};function Ac(){if(jt.hidden)return;let i=jt.clientHeight-30,e=Math.min(34,Math.max(16,i*.62));for(vr.style.fontSize=e+"px";e>14&&(vr.scrollHeight>i+2||vr.scrollWidth>vr.clientWidth+1);)e-=1,vr.style.fontSize=e+"px"}var kt=Pc(Zu);function ju(){let i=window.innerHeight,e=Math.max(58,Math.min(i*.2,120));document.documentElement.style.setProperty("--bar",e+"px");let t=e;return jt.hidden?!qe.embedded&&window.innerWidth<=760&&(t=e+64):t=Math.max(e,jt.getBoundingClientRect().bottom+6),t}var An=null,Ia=!0,Va=0;function Mr(){let i=window.innerWidth,e=window.innerHeight;An.resize(i,e),kt.layout(i,e,ju()),Ac()}function xc(i){if(!Ia)return;let e=(i-Va)/1e3||0;Va=i;let t=Math.min(.05,e);for(let n=0;n<qe.speed;n++)kt.update(t);An.render(t*qe.speed,e),requestAnimationFrame(xc)}wc({start3D:()=>(An=Hu(kt),!!An),start2D:()=>{An=Yu(kt)}});qe.thumbnail?(hA.hidden=!0,window.LKA_THUMBNAIL=()=>An.thumbnail(),window.LKA_THUMBNAIL_READY=!0):(An.surface.addEventListener("pointerdown",i=>{i.preventDefault(),et.unlock();let e=An.surface.getBoundingClientRect();kt.pressAt(i.clientX-e.left,i.clientY-e.top)}),Ju.addEventListener("pointerdown",i=>{i.target.closest("button")||(i.preventDefault(),kt.begin())}),wn("btn-play").addEventListener("click",()=>kt.begin()),jt.addEventListener("click",()=>{et.unlock(),kt.repeatPrompt()}),wn("btn-again").addEventListener("click",()=>{et.unlock(),kt.restart(),Mr()}),window.addEventListener("keydown",i=>{let e=i.key,t=e==="Enter"||e===" "||e==="Spacebar",n=e==="ArrowRight"||e==="ArrowDown"?1:e==="ArrowLeft"||e==="ArrowUp"?-1:0;if(!t&&!n)return;let s=i.target&&i.target.closest&&i.target.closest("button");t&&s||(i.preventDefault(),et.unlock(),s&&s.blur(),n?kt.moveFocus(n):kt.activate())}),Cc({onRestart:()=>{kt.restart(),Mr()}}),Rc(()=>Ia=!1,()=>{Ia||(Ia=!0,Va=performance.now(),requestAnimationFrame(xc))}),window.addEventListener("resize",Mr),window.addEventListener("orientationchange",()=>setTimeout(Mr,200)),Ic(()=>({...kt.testInfo(),particles:An.particleCount?An.particleCount():0})),Mr(),qa("Barnyard Pairs. Find the animal twins behind the barn doors. Tap Play or press Enter to start."),Va=performance.now(),requestAnimationFrame(xc));new ResizeObserver(()=>!qe.thumbnail&&An&&kt.layout(window.innerWidth,window.innerHeight,ju())).observe(jt);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

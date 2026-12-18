"use client";

import { Children, ReactNode, useEffect, useRef, useState } from "react";

const SPEED=38; // px per second
const SPEED_SMALL=28;
const RESUME_AFTER_TOUCH=6000;

/**
 * Slow, endless marquee. Two identical groups sit side by side and each track moves by exactly one group.
 * With twoRows, tablet and desktop get two tracks: the first drifts right, the second left. Phones keep one row.
 */
export default function Marquee({children,label,item,groupClass,twoRows=false}:{children:ReactNode;label:string;item:string;groupClass:string;twoRows?:boolean}){
  const viewportRef=useRef<HTMLDivElement>(null);
  const stepRef=useRef<(direction:number)=>void>(()=>{});
  const toggleRef=useRef<(stopped:boolean)=>void>(()=>{});
  const [cloned,setCloned]=useState(false);
  const [split,setSplit]=useState(false);
  const [stopped,setStopped]=useState(false);

  useEffect(()=>{
    const wide=window.matchMedia("(min-width: 601px)");
    const update=()=>setSplit(twoRows&&wide.matches);
    update();setCloned(true);
    wide.addEventListener("change",update);
    return ()=>wide.removeEventListener("change",update);
  },[twoRows]);

  useEffect(()=>{
    const viewport=viewportRef.current;
    if(!viewport||!cloned) return;
    const setup=(track:HTMLElement)=>{
      const right=track.dataset.direction==="right";
      const group=track.children[0] as HTMLElement;
      track.children[1].querySelectorAll("a,button").forEach(element=>element.setAttribute("tabindex","-1"));
      const duration=()=>group.offsetWidth/(window.innerWidth<=800?SPEED_SMALL:SPEED)*1000;
      const start={transform:"translate3d(0,0,0)"}, end={transform:"translate3d(-50%,0,0)"};
      const animation=track.animate(right?[end,start]:[start,end],{duration:duration(),iterations:Infinity,easing:"linear"});
      animation.pause();
      const total=()=>animation.effect!.getTiming().duration as number;
      // Offset: how far the track is shifted left, in px, whichever way it drifts.
      const getOffset=()=>{
        const progress=Number(animation.currentTime??0)%total()/total();
        return (right?1-progress:progress)*group.offsetWidth;
      };
      const setOffset=(value:number)=>{
        const width=group.offsetWidth, progress=((value%width)+width)%width/width;
        animation.currentTime=(right?1-progress:progress)*total();
      };
      const cardStep=()=>group.offsetWidth/group.children.length;
      const resize=()=>{
        const progress=Number(animation.currentTime??0)%total()/total(), next=duration();
        if(!next||Math.abs(next-total())<1) return;
        animation.effect!.updateTiming({duration:next});
        animation.currentTime=progress*next;
      };
      return {track,group,animation,getOffset,setOffset,cardStep,resize};
    };
    type Row=ReturnType<typeof setup>;
    const rows=(Array.from(viewport.children) as HTMLElement[]).map(setup);

    const hold={user:window.matchMedia("(prefers-reduced-motion: reduce)").matches,hover:false,focus:false,touch:false,drag:false,offscreen:true};
    if(hold.user) setStopped(true);
    let rateFrame=0, moveFrame=0, touchTimer=0;

    // Ease in and out of motion instead of stopping dead.
    const sync=()=>{
      cancelAnimationFrame(rateFrame);
      const target=Object.values(hold).some(Boolean)||moveFrame?0:1;
      const lead=rows[0].animation;
      const from=lead.playState==="running"?lead.playbackRate:0;
      const pause=()=>rows.forEach(row=>row.animation.pause());
      const setRate=(rate:number)=>rows.forEach(row=>{row.animation.playbackRate=rate;});
      if(hold.drag||hold.offscreen||moveFrame){pause();return;}
      if(from===target) return;
      const start=performance.now();
      if(target){setRate(.01);rows.forEach(row=>row.animation.play());}
      const tick=(now:number)=>{
        const progress=Math.min(1,Math.max(0,(now-start)/450));
        const rate=from+(target-from)*progress;
        if(progress===1&&!target){pause();return;}
        setRate(Math.max(.01,rate));
        if(progress<1) rateFrame=requestAnimationFrame(tick);
      };
      rateFrame=requestAnimationFrame(tick);
    };

    const moveBy=(moves:{row:Row;distance:number}[],time=600)=>{
      cancelAnimationFrame(moveFrame);
      const from=moves.map(({row})=>row.getOffset()), start=performance.now();
      const tick=(now:number)=>{
        const progress=Math.min(1,Math.max(0,(now-start)/time)), eased=1-Math.pow(1-progress,3);
        moves.forEach(({row,distance},index)=>row.setOffset(from[index]+distance*eased));
        if(progress<1) moveFrame=requestAnimationFrame(tick);
        else{moveFrame=0;sync();}
      };
      moveFrame=requestAnimationFrame(tick);
      sync();
    };

    stepRef.current=direction=>moveBy(rows.map(row=>{
      const step=row.cardStep(), current=row.getOffset()/step;
      const target=direction>0?Math.floor(current+.15)+1:Math.ceil(current-.15)-1;
      return {row,distance:(target-current)*step};
    }));
    toggleRef.current=value=>{hold.user=value;sync();};

    const onEnter=(event:PointerEvent)=>{if(event.pointerType==="mouse"){hold.hover=true;sync();}};
    const onLeave=(event:PointerEvent)=>{if(event.pointerType==="mouse"){hold.hover=false;sync();}};

    let startX=0, startOffset=0, lastX=0, lastTime=0, velocity=0, pointer=-1, suppressClick=false, dragged=rows[0];
    const onDown=(event:PointerEvent)=>{
      if(event.button!==0||!event.isPrimary) return;
      suppressClick=false;
      dragged=rows.find(row=>row.track.contains(event.target as Node))??rows[0];
      cancelAnimationFrame(moveFrame);moveFrame=0;
      pointer=event.pointerId;startX=lastX=event.clientX;lastTime=event.timeStamp;startOffset=dragged.getOffset();velocity=0;
      if(event.pointerType!=="mouse"){window.clearTimeout(touchTimer);hold.touch=true;}
      sync();
    };
    const onMove=(event:PointerEvent)=>{
      if(event.pointerId!==pointer) return;
      if(!hold.drag){
        if(Math.abs(event.clientX-startX)<7) return;
        hold.drag=true;startX=event.clientX;startOffset=dragged.getOffset();
        viewport.setPointerCapture(pointer);
        viewport.classList.add("is-dragging");
        sync();
      }
      const elapsed=event.timeStamp-lastTime;
      if(elapsed>0) velocity=.7*(lastX-event.clientX)/elapsed+.3*velocity;
      lastX=event.clientX;lastTime=event.timeStamp;
      dragged.setOffset(startOffset+startX-event.clientX);
    };
    const onUp=(event:PointerEvent)=>{
      if(event.pointerId!==pointer) return;
      pointer=-1;
      if(event.pointerType!=="mouse"){
        window.clearTimeout(touchTimer);
        touchTimer=window.setTimeout(()=>{hold.touch=false;sync();},hold.drag?1200:RESUME_AFTER_TOUCH);
      }
      if(hold.drag){
        hold.drag=false;suppressClick=true;
        viewport.classList.remove("is-dragging");
        if(event.type==="pointerup"&&event.timeStamp-lastTime<80&&Math.abs(velocity)>.15){
          const limit=dragged.cardStep()*1.5;
          moveBy([{row:dragged,distance:Math.max(-limit,Math.min(limit,velocity*260))}],700);
        }
      }
      sync();
    };
    const onClick=(event:MouseEvent)=>{
      if(!suppressClick||event.detail===0) return;
      suppressClick=false;event.preventDefault();event.stopPropagation();
    };
    const onDragStart=(event:DragEvent)=>event.preventDefault();

    // Keyboard: stop, and bring the focused card into view.
    const onFocus=(event:FocusEvent)=>{
      const target=event.target as HTMLElement;
      if(!target.matches(":focus-visible")) return;
      hold.focus=true;sync();
      const card=target.closest("article"), row=rows.find(item=>item.track.contains(target));
      if(!card||!row) return;
      const box=card.getBoundingClientRect(), frame=viewport.getBoundingClientRect();
      if(box.left<frame.left||box.right>frame.right) moveBy([{row,distance:box.left-frame.left}],350);
    };
    const onBlur=(event:FocusEvent)=>{
      if(!viewport.contains(event.relatedTarget as Node|null)){hold.focus=false;sync();}
    };

    const visibility=new IntersectionObserver(([entry])=>{hold.offscreen=!entry.isIntersecting;sync();});
    visibility.observe(viewport);
    // Cards outside the frame must be ready before they slide in; async decoding would show blank screens meanwhile.
    const preload=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return;
      viewport.querySelectorAll<HTMLImageElement>(".wm-track img").forEach(image=>{image.loading="eager";image.decoding="sync";});
      preload.disconnect();
    },{rootMargin:"600px 0px"});
    preload.observe(viewport);
    const resize=new ResizeObserver(()=>rows.forEach(row=>row.resize()));
    rows.forEach(row=>resize.observe(row.group));

    viewport.addEventListener("pointerenter",onEnter);
    viewport.addEventListener("pointerleave",onLeave);
    viewport.addEventListener("pointerdown",onDown);
    viewport.addEventListener("pointermove",onMove);
    viewport.addEventListener("pointerup",onUp);
    viewport.addEventListener("pointercancel",onUp);
    viewport.addEventListener("click",onClick,true);
    viewport.addEventListener("dragstart",onDragStart);
    viewport.addEventListener("focusin",onFocus);
    viewport.addEventListener("focusout",onBlur);
    return ()=>{
      viewport.removeEventListener("pointerenter",onEnter);
      viewport.removeEventListener("pointerleave",onLeave);
      viewport.removeEventListener("pointerdown",onDown);
      viewport.removeEventListener("pointermove",onMove);
      viewport.removeEventListener("pointerup",onUp);
      viewport.removeEventListener("pointercancel",onUp);
      viewport.removeEventListener("click",onClick,true);
      viewport.removeEventListener("dragstart",onDragStart);
      viewport.removeEventListener("focusin",onFocus);
      viewport.removeEventListener("focusout",onBlur);
      visibility.disconnect();preload.disconnect();resize.disconnect();
      cancelAnimationFrame(rateFrame);cancelAnimationFrame(moveFrame);window.clearTimeout(touchTimer);
      rows.forEach(row=>row.animation.cancel());
    };
  },[cloned,split]);

  const toggle=()=>{const next=!stopped;setStopped(next);toggleRef.current(next);};

  const cards=Children.toArray(children);
  const tracks=split?[0,1].map(row=>cards.filter((_,index)=>index%2===row)):[cards];

  return <div className="marquee" role="group" aria-label={label}>
    <div ref={viewportRef} className={`wm-viewport${split?" wm-split":""}`}>
      {tracks.map((row,index)=><div key={`${split}-${index}`} className="wm-track" data-direction={split&&index===0?"right":"left"}>
        <div className={`wm-group ${groupClass}`}>{row}</div>
        {cloned&&<div className={`wm-group ${groupClass}`} aria-hidden="true">{row}</div>}
      </div>)}
    </div>
    <div className="wm-controls">
      <button type="button" aria-label={`Previous ${item}`} onClick={()=>stepRef.current(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
      <button type="button" aria-label={stopped?"Play automatic scrolling":"Pause automatic scrolling"} onClick={toggle}><svg viewBox="0 0 24 24" aria-hidden="true">{stopped?<path d="M8 5.5v13l10-6.5z"/>:<path d="M9 6v12M15 6v12"/>}</svg></button>
      <button type="button" aria-label={`Next ${item}`} onClick={()=>stepRef.current(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
    </div>
  </div>;
}

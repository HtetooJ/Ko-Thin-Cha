(()=>{
  const assetBase=new URL('./',document.currentScript?.src||location.href);
  const soundPath=file=>new URL(`SND01_sine/${file}`,assetBase).href;
  const sounds={tap:soundPath('tap_02.wav'),button:soundPath('button.wav'),pickup:soundPath('tap_01.wav'),slide:soundPath('type_01.wav'),select:soundPath('select.wav'),lock:soundPath('select.wav'),cut:soundPath('transition_up.wav'),forward:soundPath('type_01.wav'),back:soundPath('tap_03.wav'),correct:soundPath('notification.wav'),incorrect:soundPath('caution.wav'),celebration:soundPath('celebration.wav')};
  const patterns={tap:8,button:8,pickup:8,slide:12,select:18,lock:18,cut:[18,24,18],forward:8,back:8,correct:[12,45,24],incorrect:28,celebration:[12,35,12,35,24]};
  function haptic(name){
    try{const H=window.Capacitor?.Plugins?.Haptics;if(H){if(name==='correct'||name==='celebration'||name==='incorrect')H.notification({type:name==='incorrect'?'ERROR':'SUCCESS'}).catch(()=>{});else H.impact({style:(name==='cut'||name==='lock'||name==='select')?'MEDIUM':'LIGHT'}).catch(()=>{});return;}if(navigator.vibrate&&patterns[name])navigator.vibrate(patterns[name]);}catch(_){/* Haptics are optional. */}
  }
  function play(name,volume=.22){haptic(name);const source=sounds[name];if(!source)return;const audio=new Audio(source);audio.volume=volume;audio.play().catch(()=>{});}
  const progressKey='ko-thin-cha-course-progress';
  function readCourseProgress(){
    try{
      const parsed=JSON.parse(localStorage.getItem(progressKey)||'{}');
      const completed=Array.isArray(parsed.completed)?parsed.completed:[];
      return {completed:[...new Set(completed.filter(id=>/^lesson[1-4]$/.test(id)))]};
    }catch(error){
      console.warn('Course progress read unavailable',error);
      return {completed:[]};
    }
  }
  function writeCourseProgress(progress){
    try{
      localStorage.setItem(progressKey,JSON.stringify({...progress,updatedAt:new Date().toISOString()}));
      return true;
    }catch(error){
      console.warn('Course progress save unavailable',error);
      return false;
    }
  }
  function markLessonComplete(lessonId){
    const progress=readCourseProgress();
    if(!progress.completed.includes(lessonId))progress.completed.push(lessonId);
    writeCourseProgress(progress);
    return progress;
  }
  function completeLesson(lessonId,hubHref='index.html'){
    markLessonComplete(lessonId);
    location.href=hubHref;
  }
  function parentBack(hubHref='index.html'){
    try{
      if(window.parent&&window.parent!==window){
        window.parent.postMessage({type:'ktc-back'},'*');
        return;
      }
    }catch(_){/* Parent navigation is optional. */}
    location.href=hubHref;
  }
  function syncViewportInsets(){
    const viewport=window.visualViewport;
    const bottom=viewport?Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop):0;
    document.documentElement.style.setProperty('--ktc-viewport-bottom-inset',`${Math.ceil(bottom)}px`);
  }
  syncViewportInsets();
  window.visualViewport?.addEventListener('resize',syncViewportInsets,{passive:true});
  window.visualViewport?.addEventListener('scroll',syncViewportInsets,{passive:true});
  window.addEventListener('resize',syncViewportInsets,{passive:true});
  function inlineFeedback({app,successPanel,failurePanel,action,successAction,failureAction}){
    if(!app||!action)return;
    const actionRow=action.parentElement;
    const feedbackRoot=actionRow||app;
    const slot=document.createElement('p');
    slot.className='mobile-feedback-slot';
    slot.setAttribute('aria-live','polite');
    slot.textContent='မှန်ကန်ပါတယ်';
    feedbackRoot.append(slot);
    const originalAction=action.onclick;
    const hide=()=>{
      slot.className='mobile-feedback-slot';
      action.classList.remove('good','bad');
      action.onclick=originalAction;
    };
    const show=(ok)=>{
      slot.className=`mobile-feedback-slot show ${ok?'good':'bad'}`;
      slot.textContent=ok?'မှန်ကန်ပါတယ်':'မမှန်သေးပါ';
      action.hidden=false;
      action.textContent=ok?'ဆက်သွားမယ်':'ပြန်စမ်းမယ်';
      action.classList.toggle('good',ok);
      action.classList.toggle('bad',!ok);
      action.onclick=()=>{
        hide();
        play(ok?'forward':'tap');
        (ok?successAction:failureAction)?.click();
      };
    };
    const observe=(panel,ok)=>new MutationObserver(()=>{if(!panel.hidden){panel.hidden=true;show(ok);}}).observe(panel,{attributes:true,attributeFilter:['hidden']});
    if(successPanel)observe(successPanel,true);if(failurePanel)observe(failurePanel,false);
  }
  window.MobileLesson={play,haptic,inlineFeedback,readCourseProgress,writeCourseProgress,markLessonComplete,completeLesson,parentBack,progressKey};
})();

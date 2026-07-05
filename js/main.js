// main.js - interaction logic (lightweight)
(function(){
  /* UTIL */
  function $(s,el=document){return el.querySelector(s)}
  function $all(s,el=document){return Array.from(el.querySelectorAll(s))}

  // Modal open/close
  function openModal(id){const m=$(id); if(!m) return; m.style.display='flex'; setTimeout(()=>m.classList.add('open'),10)}
  function closeModal(el){const m=el.closest('.modal'); if(!m) return; m.classList.remove('open'); setTimeout(()=>m.style.display='none',220)}

  $all('.modal .modal-close').forEach(btn=>btn.addEventListener('click',e=>closeModal(e.target)));
  const contactBtn=document.getElementById('contactModalOpen'); if(contactBtn) contactBtn.addEventListener('click',()=>openModal('#contactModal'));
  const rsvpBtn=document.getElementById('rsvpOpen'); if(rsvpBtn) rsvpBtn.addEventListener('click',()=>openModal('#rsvpModal'));

  // RSVP auto popup (2s, once per day)
  function showRsvpAuto(){const key='rsvp_seen'; const today=(new Date()).toISOString().slice(0,10); if(localStorage.getItem(key)===today) return; setTimeout(()=>openModal('#rsvpModal'),2000)}
  // checkbox "오늘 하루 보지 않기"
  const hideToday = $('#hideToday'); if(hideToday) hideToday.addEventListener('change',()=>{ if(hideToday.checked){localStorage.setItem('rsvp_seen', (new Date()).toISOString().slice(0,10));}})
  showRsvpAuto();

  // Accordion copy
  $all('.accordion .acc-item').forEach((btn,i)=>{
    btn.addEventListener('click',()=>{
      const panels=$all('.acc-panel'); panels.forEach(p=>p.style.display='none'); panels[i].style.display='block';
    })
  })
  $all('.copy').forEach(btn=>btn.addEventListener('click',e=>{const t=e.target.dataset.acc; navigator.clipboard.writeText(t).then(()=>{alert('계좌번호가 복사되었습니다')})}))

  // Gallery touch-friendly scroll hint
  const g=document.getElementById('galleryCarousel'); if(g){g.addEventListener('touchstart',()=>g.classList.add('touching')); g.addEventListener('touchend',()=>g.classList.remove('touching'))}

  // Countdown
  function startCountdown(){
    const body=document.body; const dateStr=body.dataset.weddingDate; if(!dateStr) return; const target=new Date(dateStr);
    function tick(){const now=new Date(); const diff=Math.max(0,target-now); const days=Math.floor(diff/ (1000*60*60*24)); const hrs=Math.floor((diff/ (1000*60*60))%24); const mins=Math.floor((diff/ (1000*60))%60); const secs=Math.floor((diff/1000)%60);
      const daysEl=$('#days'); const clockEl=$('#countdownClock'); if(daysEl) daysEl.textContent=days; if(clockEl) clockEl.textContent=`${String(hrs).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    }
    tick(); setInterval(tick,1000);
  }
  startCountdown();

  // Simple calendar highlight (month of wedding)
  function renderCalendar(){const body=document.body; const dateStr=body.dataset.weddingDate; if(!dateStr) return; const d=new Date(dateStr); const cal=$('#calendar'); if(!cal) return; const yr=d.getFullYear(); const mon=d.getMonth(); const first=new Date(yr,mon,1); const last=new Date(yr,mon+1,0); let html='<div class="cal-head">'+yr+'년 '+(mon+1)+'월</div><div class="cal-grid">';
    for(let i=0;i<first.getDay();i++) html+='<div class="cal-day empty"></div>';
    for(let day=1;day<=last.getDate();day++){
      const cls=(day===d.getDate())? 'cal-day highlight' : 'cal-day'; html+=`<div class="${cls}">${day}</div>`
    }
    html+='</div>';
    cal.innerHTML=html;
  }
  renderCalendar();

  // Guestbook: local rendering + naive POST (replace with Lovable Cloud endpoint)
  const guestForm=document.getElementById('guestbookForm'); const grid=$('#guestbookGrid'); function addNote(author,content,colorIndex){const div=document.createElement('div'); div.className='note'; const colors=['#fef3c7','#ffd6e0','#d6f5e1','#f0e7ff','#fff4d6','#e8f7ff']; div.style.background=colors[colorIndex%6]; div.style.transform=`rotate(${(Math.random()*6-3).toFixed(2)}deg)`; div.innerHTML=`<strong>${author}</strong><p>${content}</p>`; if(grid) grid.prepend(div)}
  if(guestForm){guestForm.addEventListener('submit',e=>{e.preventDefault(); const f=new FormData(guestForm); const author=f.get('author'); const content=f.get('content'); const color=Math.floor(Math.random()*6);
    // optimistic render
    addNote(author,content,color);
    // send to backend - replace URL with your Lovable Cloud endpoint
    fetch('/api/guestbook', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({author,content,color_index:color})}).catch(()=>{})
    guestForm.reset();
  })}

  // RSVP submit
  const rsvpForm=$('#rsvpForm'); if(rsvpForm) rsvpForm.addEventListener('submit',e=>{e.preventDefault(); const form=new FormData(e.target); const payload=Object.fromEntries(form.entries()); fetch('/api/rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}).then(()=>{alert('전송되었습니다'); const closeBtn=e.target.querySelector('.modal-close'); if(closeBtn) closeModal(closeBtn)})})

  // Kakao share integration + fallback
  const shareBtn=$('#shareKakao'); if(shareBtn){
    shareBtn.addEventListener('click',()=>{
      // try to init Kakao with meta tag key
      try{
        const meta=document.querySelector('meta[name="kakao-app-key"]'); const key=meta?meta.content:null;
        if(window.Kakao && key && !window.Kakao.isInitialized()){window.Kakao.init(key)}
        if(window.Kakao && window.Kakao.isInitialized()){
          window.Kakao.Link.sendDefault({
            objectType: 'feed',
            content: {
              title: document.title || '청첩장',
              description: document.querySelector('meta[name="description"]')?document.querySelector('meta[name="description"]').content : '초대합니다',
              imageUrl: location.origin + '/assets/hero.svg',
              link: { mobileWebUrl: location.href, webUrl: location.href }
            }
          })
        } else {
          // fallback: open share via navigator.share or copy link
          if(navigator.share){navigator.share({title:document.title, text:'청첩장입니다', url:location.href}).catch(()=>{navigator.clipboard.writeText(location.href).then(()=>alert('링크가 복사되었습니다'))})}
          else{navigator.clipboard.writeText(location.href).then(()=>alert('Kakao SDK가 설정되어 있지 않아 링크를 복사했습니다. README를 확인해 주세요.'))}
        }
      }catch(err){console.error(err); alert('공유 실패: 콘솔을 확인하세요')}
    })
  }

  // Nav / 길찾기: opens Kakao Map / Naver Map search links
  const navBtn=$('#navLink'); if(navBtn){
    navBtn.addEventListener('click',(e)=>{
      e.preventDefault(); const mapArea=navBtn.closest('.map-area'); const addr=mapArea?mapArea.dataset.address: null; if(!addr){alert('주소가 설정되어 있지 않습니다.'); return}
      const kakaoUrl = 'https://map.kakao.com/link/search/' + encodeURIComponent(addr);
      const naverUrl = 'https://map.naver.com/v5/search/' + encodeURIComponent(addr);
      // open a small chooser modal
      const chooser=document.createElement('div'); chooser.className='modal'; chooser.style.display='flex'; chooser.innerHTML=`<div class="modal-inner" style="max-width:360px"><button class="modal-close">✕</button><h3>길찾기 선택</h3><p>원하시는 지도로 열기:</p><p><a class="btn" href="${kakaoUrl}" target="_blank">카카오맵으로 열기</a> <a class="btn" href="${naverUrl}" target="_blank">네이버지도으로 열기</a></p></div>`;
      document.body.appendChild(chooser);
      chooser.querySelector('.modal-close').addEventListener('click',()=>{chooser.remove()});
    })
  }

  // Share / copy link (footer)
  const copyFooter=document.getElementById('copyLink'); if(copyFooter) copyFooter.addEventListener('click',()=>{navigator.clipboard.writeText(location.href).then(()=>alert('링크가 복사되었습니다'))})

  // simple smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href'); if(id.length>1){e.preventDefault(); document.querySelector(id).scrollIntoView({behavior:'smooth'})}}))

})();

document.addEventListener('DOMContentLoaded',()=>{
 const holidayDates=new Set(["2026-12-23","2026-12-24","2026-12-25","2026-12-30","2026-12-31","2027-01-01"]);
 const holidayNotice="Holiday Operating Hours: Bonita Multi-Services LLC and Quick Notary Public LLC will be closed December 23–25, December 30–31, and January 1 in observance of the holiday season. We will be open December 28–29 from 10 AM to 4 PM and resume our regular business hours on Monday, January 4, 2027. Thank you for your continued support. We wish you and your family a Merry Christmas and a prosperous New Year!";
 const holidayAck="Thank you for contacting us. Our office is currently closed for the holidays. You are welcome to submit your inquiry or request an appointment for our next available business day. We look forward to assisting you and wish you a wonderful holiday season!";
 const holidayToday=()=>{const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const part=t=>p.find(x=>x.type===t).value;return part('year')+'-'+part('month')+'-'+part('day');};
 const isHolidayNoticePeriod=()=>holidayToday()>='2026-12-23'&&holidayToday()<='2027-01-03';

 if(isHolidayNoticePeriod()){const notice=document.createElement('aside');notice.setAttribute('role','note');notice.style.cssText='background:#fff5d8;color:#172943;border:1px solid #e2c775;padding:0.9rem 1.1rem;line-height:1.5;text-align:center;margin:0;';notice.textContent=holidayNotice;const header=document.querySelector('header');if(header)header.after(notice);else document.body.prepend(notice);}

  const cal='https://calendar.app.google/HERnW7iBHC2KgWi48';
  document.querySelectorAll('.menu-toggle').forEach(btn=>{btn.setAttribute('aria-expanded','false');btn.addEventListener('click',()=>{const nav=btn.closest('.site-header').querySelector('.main-nav');const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?'Close menu':'Open menu');});});
  const f=document.getElementById('serviceFinderForm');
  if(f){
    f.addEventListener('submit',e=>{
      e.preventDefault();
      const service=document.getElementById('finderService').value,where=document.getElementById('finderWhere').value,res=document.getElementById('finderResult');
      let msg='',href=cal,label='Book now';
      if(service==='office'){msg='We see clients in-office at Oak Creek Crossing in Bonita Springs, Monday–Friday, 10 AM–4 PM.';href='in-office.html';label='Office address & directions'}
      else if(service==='ron'){msg=where==='florida'?'Remote Online Notary appointments may be available for eligible documents.':'We serve clients nationwide by Remote Online Notary for eligible documents, subject to platform, document and receiving-party requirements.';href='remote-online-notary.html';label='Explore remote online service'}
      else if(service==='mobile'){msg=where==='florida'?'Mobile notary appointments are available 7 days a week throughout Florida by scheduling and availability.':'Our mobile notary service is Florida-based. For clients outside Florida, Remote Online Notary may be available for eligible documents.';href=where==='florida'?'mobile-notary.html':'remote-online-notary.html';label='View best option'}
      else if(service==='loan'){msg='Loan and real-estate signing support is available for title companies, lenders, signing services and private clients.';href='loan-signing.html';label='Loan signing services'}
      else if(service==='apostille'){msg='Apostille facilitation can help organize eligible documents and the correct state or federal authentication path.';href='apostille.html';label='Apostille support'}
      else{msg='Choose the service you need and we will guide you to the right appointment option.';href='services.html';label='View services'}
      res.innerHTML=msg+' <a href="'+href+'">'+label+'</a>';res.classList.add('show');
    });
  }
  const search=document.getElementById('resourceSearch');
  if(search){search.addEventListener('input',()=>{const q=search.value.toLowerCase().trim();document.querySelectorAll('.resource-card').forEach(c=>c.dataset.hidden=String(q && !c.innerText.toLowerCase().includes(q)));});}
  const af=document.getElementById('associateForm');
  if(af){af.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(af);const body=[...fd.entries()].map(([k,v])=>k+': '+v).join('\n');location.href='mailto:Schedule.quicknotary@gmail.com?subject=Associate%20Notary%20Application&body='+encodeURIComponent(body);});}
});
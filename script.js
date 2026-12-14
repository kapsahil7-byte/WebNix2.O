const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(menuButton&&nav){
 menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const whatsappNumber='917666353870';
function sendToWhatsApp(message){const url=`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;window.open(url,'_blank','noopener,noreferrer');}
const quoteForm=document.getElementById('quote-form');
if(quoteForm)quoteForm.addEventListener('submit',event=>{
 event.preventDefault();const data=new FormData(event.currentTarget);
 const fields=['Hello WebNix! I would like to request a website quote.',`Name: ${data.get('name')}`,`Business: ${data.get('business')||'Not provided'}`,`Email: ${data.get('email')}`,`Phone: ${data.get('phone')}`,`Service: ${data.get('service')}`,`Budget: ${data.get('budget')||'Not decided'}`,`Timeline: ${data.get('timeline')||'Flexible'}`,`Project details: ${data.get('details')||'Not provided'}`];
 sendToWhatsApp(fields.join('\n'));
});
const reviewForm=document.getElementById('review-form');
if(reviewForm)reviewForm.addEventListener('submit',event=>{
 event.preventDefault();const data=new FormData(event.currentTarget);
 const fields=['Hello WebNix! I would like to submit a customer review.',`Name: ${data.get('name')}`,`Company: ${data.get('company')||'Not provided'}`,`Rating: ${data.get('rating')}`,`Review: ${data.get('review')}`,'Please let me know if you need any verification.'];
 sendToWhatsApp(fields.join('\n'));
});

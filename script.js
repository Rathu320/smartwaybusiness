
const phone = "918870489909";
function sendWhatsApp(formId, heading){
 const form=document.getElementById(formId);
 if(!form) return;
 form.addEventListener("submit", function(e){
  e.preventDefault();
  const data=new FormData(form);
  const lines=[heading];
  for(const [k,v] of data.entries()) if(String(v).trim()) lines.push(k.replaceAll("_"," ")+": "+v);
  window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
 });
}
document.addEventListener("DOMContentLoaded",()=>{
 sendWhatsApp("partner-form","Smart Way Business - Partner Enquiry");
 sendWhatsApp("shop-form","Smart Way Business - Shop Onboarding");
 sendWhatsApp("contact-form","Smart Way Business - General Enquiry");
});

"use strict";

/* ==========================================
   BUSINESS CONFIGURATION
========================================== */

const PHONE = "+12042908413";

const $ = id => document.getElementById(id);

const prices = {};

const yearEl=$("year"); if(yearEl) yearEl.textContent = new Date().getFullYear();

/* ==========================================
   OPTIONAL ANALYTICS EVENTS

   These events are ready for Google Tag Manager.
   No analytics service is installed automatically.
========================================== */

window.dataLayer = window.dataLayer || [];

function trackEvent(eventName,details={}){
  window.dataLayer.push({
    event:eventName,
    ...details
  });
}

/* ==========================================
   MOBILE MENU
========================================== */

function toggleMenu(open){
  const navigation=$("navigation");
  const menuButton=$("menuButton");
  /* Subpages load this script without the homepage menu elements;
     guard so document click/Escape handlers never throw there. */
  if(!navigation||!menuButton) return;

  navigation.classList.toggle("open",open);

  menuButton.setAttribute(
    "aria-expanded",
    String(open)
  );

  menuButton.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation"
  );
}

const menuBtn=$("menuButton"); if(menuBtn) menuBtn.addEventListener("click",()=>{
  const navigation=$("navigation");
  toggleMenu(
    !(navigation&&navigation.classList.contains("open"))
  );
});

document.querySelectorAll(".nav-links a").forEach(link=>{
  link.addEventListener("click",()=>{
    toggleMenu(false);
  });
});

document.addEventListener("click",event=>{
  if(!event.target.closest("header")){
    toggleMenu(false);
  }
});

document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){
    toggleMenu(false);
  }
});

/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const navLinks = [
  ...document.querySelectorAll(".nav-links a")
];

function updateNavigation(){
  let current = "home";

  navLinks.forEach(link=>{
    const section = document.querySelector(link.hash);

    if(
      section &&
      section.getBoundingClientRect().top <= 160
    ){
      current = section.id;
    }
  });

  navLinks.forEach(link=>{
    const active = link.hash === "#"+current;

    link.classList.toggle("active",active);

    if(active){
      link.setAttribute("aria-current","location");
    }else{
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener(
  "scroll",
  updateNavigation,
  {passive:true}
);

updateNavigation();

/* ==========================================
   PRICING AND PACKAGE SELECTION
========================================== */

document.querySelectorAll("[data-plan]").forEach(row=>{

  const name = row.dataset.plan;

  const priceEl = row.querySelector("strong");
  const price = priceEl
    ? Number(priceEl.textContent.replace("$",""))
    : NaN;

  if(!Number.isNaN(price)){
    prices[name] = price;
  }

  row.addEventListener("click",()=>{

    trackEvent("select_package",{
      lesson_type:name,
      value:price,
      currency:"CAD"
    });

  });
});

let selectedDuration = "90";

const packagePlans = {
  "90":"5 \u00d7 90-minute lessons",
  "120":"5 \u00d7 2-hour lessons"
};

function smsHref(planLabel){

  let lines;
  if(planLabel && planLabel.includes("MPI 5-hour")){
    lines = [
      "Hi, I'm interested in completing MPI five-hour driving training.",
      "Could you please let me know your price and availability?",
      "Name: ",
      "Pickup area: ",
      "Preferred day/time: "
    ];
  }else if(planLabel && planLabel.includes("test car")){
    lines = [
      "Hi, I'd like to book driving lessons with Windsor DC.",
      "Plan: "+planLabel,
      "Name: ",
      "Road test date: ",
      "Road test time: ",
      "MPI test location: ",
      "Pickup area: "
    ];
  }else{
    lines = [
      "Hi, I'd like to book driving lessons with Windsor DC.",
      "Plan: "+(planLabel||"not sure yet"),
      "Name: ",
      "Pickup area: ",
      "Preferred day/time: "
    ];
  }

  const apple =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (
      navigator.platform==="MacIntel" &&
      navigator.maxTouchPoints>1
    );

  return "sms:"+PHONE+(apple?"&":"?")+
    "body="+encodeURIComponent(lines.join("\n"));
}

function refreshSmsLinks(){

  document.querySelectorAll('a[href^="sms:"]').forEach(link=>{

    const plan = link.dataset.plan;

    if(plan && prices[plan]){
      link.href = smsHref(plan+" \u2014 $"+prices[plan]);
    }else if(link.id==="packageBooking"){
      const name = packagePlans[selectedDuration];
      link.href = smsHref(name+" \u2014 $"+prices[name]);
    }else if(!link.dataset.keepSms){
      link.href = smsHref("");
    }

  });

}

document.querySelectorAll("[data-duration]").forEach(button=>{

  button.addEventListener("click",()=>{

    selectedDuration = button.dataset.duration;

    $("packages90").hidden =
      selectedDuration !== "90";

    $("packages120").hidden =
      selectedDuration !== "120";

    document.querySelectorAll("[data-duration]").forEach(item=>{

      const isActive = item===button;

      item.classList.toggle("selected",isActive);

      item.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });

    refreshSmsLinks();

  });

});

refreshSmsLinks();

document.querySelectorAll("[data-close]").forEach(button=>{

  button.addEventListener("click",()=>{

    button.closest("dialog").close();

  });

});

/* ==========================================
   PRIVACY AND TERMS
========================================== */

document.querySelectorAll("[data-legal]").forEach(button=>{

  button.addEventListener("click",()=>{

    const privacy=button.dataset.legal==="privacy";

    $("legalHeading").textContent =
      privacy?"Privacy policy":"Booking terms";

    $("privacyContent").hidden=!privacy;

    $("termsContent").hidden=privacy;

    $("legalDialog").showModal();

    $("legalDialog").scrollTop=0;

  });

});

/* ==========================================
   CLOSE MODALS BY CLICKING OUTSIDE
========================================== */

document.querySelectorAll("dialog").forEach(dialog=>{

  dialog.addEventListener("click",event=>{

    if(event.target!==dialog) return;

    const box=dialog.getBoundingClientRect();

    if(
      event.clientX<box.left ||
      event.clientX>box.right ||
      event.clientY<box.top ||
      event.clientY>box.bottom
    ){

      dialog.close();

    }

  });

});

/* ==========================================
   CONTACT CLICK TRACKING
========================================== */

document.addEventListener("click",event=>{

  const link=event.target.closest("a");

  if(!link) return;

  const href=link.getAttribute("href")||"";

  if(href.startsWith("tel:")){

    trackEvent("click_phone");

  }else if(href.startsWith("sms:")){

    trackEvent("click_sms");

    trackEvent("booking_app_opened",{
      method:"sms"
    });

  }else if(href.startsWith("mailto:")){

    trackEvent("click_email");

  }

});

/* ==========================================
   TRACK PRICING SECTION VIEWS
========================================== */

if("IntersectionObserver" in window){

  const priceObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

      if(entry.isIntersecting){

        trackEvent("view_pricing");

        priceObserver.disconnect();

      }

    });

  },{
    threshold:0.15
  });

  const pricingEl=$("pricing"); if(pricingEl) priceObserver.observe(pricingEl);

}

/* Conversion events: local dataLayer only until GA4/GTM IDs are provided by owner. No personal information is sent. */
document.querySelectorAll('a[href^="tel:"]').forEach(a=>a.addEventListener("click",()=>trackEvent("click_phone",{contact_method:"phone"})));
document.querySelectorAll('a[href^="sms:"]').forEach(a=>a.addEventListener("click",()=>trackEvent("click_sms",{contact_method:"sms",service:a.dataset.plan||"general"})));
document.querySelectorAll('a[href^="mailto:"]').forEach(a=>a.addEventListener("click",()=>trackEvent("click_email",{contact_method:"email"})));
document.querySelectorAll("[data-duration]").forEach(b=>b.addEventListener("click",()=>trackEvent("select_lesson_duration",{lesson_duration:b.dataset.duration})));
document.querySelectorAll("details").forEach(d=>d.addEventListener("toggle",()=>{if(d.open)trackEvent("faq_open",{});}));
const copyBtn=document.getElementById("copyBooking");
if(copyBtn){copyBtn.addEventListener("click",async()=>{
  const msg="Hi, I'd like to book driving lessons with Windsor DC.\nPlan: \nName: \nPickup area: \nPreferred day/time: ";
  const status=document.getElementById("copyStatus");
  try{await navigator.clipboard.writeText(msg);if(status)status.textContent="Booking request copied — paste it into a text or email to (204) 290-8413.";}
  catch(e){if(status)status.textContent="Copy did not work on this device — call or text (204) 290-8413 instead.";}
  trackEvent("booking_reviewed",{contact_method:"copy"});
});}

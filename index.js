import{a as c,S as d,i as n}from"./assets/vendor-B0XWlCgv.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function t(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(e){if(e.ep)return;e.ep=!0;const r=t(e);fetch(e.href,r)}})();const p="55875706-c6fa52b10f2b0b0fddf74a165";c.defaults.baseURL="https://pixabay.com/api/";function m(s){const o={key:p,q:s,image_type:"photo",orientation:"horizontal",safesearch:!0};return c.get("",{params:o}).then(t=>t.data)}const u=document.querySelector(".gallery"),f=document.querySelector(".loader"),y=new d(".gallery a",{captionsData:"alt",captionDelay:250});function g(s){const o=s.map(t=>`
        <li class="gallery-item">
          <a href="${t.largeImageURL}">
            <img src="${t.webformatURL}" alt="${t.tags}" />
          </a>
          <div class="info">
            <p>Likes: ${t.likes}</p>
            <p>Views: ${t.views}</p>
            <p>Comments: ${t.comments}</p>
            <p>Downloads: ${t.downloads}</p>
          </div>
        </li>
      `).join("");u.insertAdjacentHTML("beforeend",o),y.refresh()}function h(){u.innerHTML=""}function L(){f.classList.add("visible")}function b(){f.classList.remove("visible")}const l=document.querySelector(".form");l.addEventListener("submit",s=>{s.preventDefault();const o=l.elements["search-text"].value.trim();if(!o){n.warning({title:"Warning",message:"Please enter a search query!",position:"topRight"});return}h(),L(),m(o).then(t=>{const a=t.hits;if(!a.length){n.error({title:"No results",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}g(a)}).catch(()=>{n.error({title:"Error",message:"Something went wrong. Try again later.",position:"topRight"})}).finally(()=>{b()})});
//# sourceMappingURL=index.js.map

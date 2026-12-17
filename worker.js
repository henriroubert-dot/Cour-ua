const MODEL="@cf/meta/llama-3.2-11b-vision-instruct";
const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization","Content-Type":"application/json"};
const out=(x,s=200)=>new Response(JSON.stringify(x),{status:s,headers});
export default {async fetch(req,env){
  if(req.method==="OPTIONS")return new Response(null,{headers});
  if(req.method!=="POST")return out({error:"Méthode refusée"},405);
  if(!env.API_KEY)return out({error:"Clé API non configurée sur le Worker."},503);
  if((req.headers.get("Authorization")||"")!=="Bearer "+env.API_KEY)return out({error:"Accès refusé : clé privée incorrecte."},401);
  try{
    let u=new URL(req.url),b=await req.json();
    if(u.pathname==="/api/analyze"){
      if(!env.AI)return out({error:"Binding Workers AI absent."},503);
      if(!b.image?.startsWith("data:image/"))return out({error:"Image invalide."},400);
      let prompt=`Tu es un assistant pédagogique rigoureux. Analyse cette page de notes en français. Matière : ${b.subject||"?"}. Chapitre : ${b.chapter||"?"}. Type : ${b.type||"?"}. Fais un résumé court mais très utile : idées essentielles, définitions, formules avec conditions et notations, petits détails nécessaires en exercice. Reformule clairement sans inventer. Signale les passages illisibles ou incertains. Structure : Idée générale, À retenir, Formules et notations, Points de vigilance. Omet les rubriques absentes.`;
      let r=await env.AI.run(MODEL,{messages:[{role:"user",content:prompt}],image:b.image,max_tokens:850,temperature:.2});
      return out({summary:r.response||r.result||JSON.stringify(r)});
    }
    if(u.pathname==="/api/resources"){
      let q=`${b.subject||""} ${b.chapter||""} ${b.summary||""}`.trim().slice(0,350),a=[];
      if(env.YOUTUBE_API_KEY){
        let p=new URLSearchParams({part:"snippet",type:"video",maxResults:"5",q,relevanceLanguage:"fr",key:env.YOUTUBE_API_KEY}),r=await fetch("https://www.googleapis.com/youtube/v3/search?"+p),j=await r.json();
        if(!r.ok)throw Error(j.error?.message||"Erreur YouTube");
        for(let x of j.items||[])a.push({title:x.snippet.title,url:"https://www.youtube.com/watch?v="+x.id.videoId,description:x.snippet.channelTitle,difficulty:"À vérifier"});
      }else a.push({title:"Vidéos YouTube en français",url:"https://www.youtube.com/results?search_query="+encodeURIComponent(q+" cours français"),description:"Recherche YouTube directe."});
      a.push({title:"Exercices corrigés en PDF",url:"https://www.google.com/search?q="+encodeURIComponent(q+" exercice corrigé pdf gratuit"),description:"Vérifie que le document est réellement gratuit et fiable."});
      return out({resources:a.slice(0,5)});
    }
    return out({error:"Route inconnue"},404);
  }catch(e){return out({error:e.message||"Erreur interne"},500)}
}};

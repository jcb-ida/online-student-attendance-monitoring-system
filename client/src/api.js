const BASE=(import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/,'');
async function request(path,options={}){
 const response=await fetch(`${BASE}${path}`,{...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});
 if(response.status===204)return null;
 const data=await response.json().catch(()=>({error:'The server returned an invalid response.'}));
 if(!response.ok){const error=new Error(data.error||'Request failed.');error.fields=data.fields||{};throw error;}
 return data;
}
export const api={
 list:(params={})=>request('/api/attendance-records?'+new URLSearchParams(params)),
 get:id=>request(`/api/attendance-records/${id}`),
 create:data=>request('/api/attendance-records',{method:'POST',body:JSON.stringify(data)}),
 update:(id,data)=>request(`/api/attendance-records/${id}`,{method:'PUT',body:JSON.stringify(data)}),
 remove:id=>request(`/api/attendance-records/${id}`,{method:'DELETE'}),
 sessions:()=>request('/api/lookups/sessions'),
 students:()=>request('/api/lookups/students'),
 sections:()=>request('/api/lookups/sections'),
 health:()=>request('/api/health')
};

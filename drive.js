// Plays recordings from a Google Drive folder without saving them on the phone.
// The key and the folder stay in this browser. Nothing about them is written in the project.
const driveApi='https://www.googleapis.com/drive/v3/files'
let driveLink=(()=>{try{return JSON.parse(localStorage.getItem('genki-drive'))}catch{return null}})()
const driveFolderId=s=>s.trim().match(/folders\/([\w-]{10,})/)?.[1]||s.trim().match(/[?&]id=([\w-]{10,})/)?.[1]||(/^[\w-]{15,}$/.test(s.trim())?s.trim():'')
class DriveError extends Error{}
async function driveGet(path,key){
 let r;try{r=await fetch(driveApi+path,{headers:{'X-Goog-Api-Key':key}})}catch{throw new DriveError(navigator.onLine===false?'Connect to the internet to play from Google Drive.':'Could not reach Google Drive. Check your internet and try again.')}
 if(r.ok)return r
 let e={};try{e=(await r.json()).error||{}}catch{}
 const why=JSON.stringify(e.details||e.errors||'')+(e.message||'')
 throw new DriveError(/API_KEY_INVALID|key not valid/i.test(why)?'Google does not accept this key. Copy it again from Google Cloud.'
  :/REFERRER_BLOCKED|referer/i.test(why)?'This key does not allow this website. In Google Cloud, add '+location.origin+'/* to the key.'
  :/API_KEY_SERVICE_BLOCKED/i.test(why)?'This key does not allow Google Drive. In Google Cloud, add Google Drive API to the key.'
  :/SERVICE_DISABLED|accessNotConfigured|has not been used/i.test(why)?'Google Drive API is off. Turn it on in Google Cloud, wait 5 minutes and try again.'
  :r.status===404?'Folder or file not found. In Drive, share the folder with “Anyone with the link”.'
  :r.status===429||/rate|quota|automated/i.test(why)?'Google asks you to wait. Try again in some minutes.'
  :'Google Drive did not open this ('+r.status+').')
}
async function driveList(folder,key,depth=2){
 const files=[],subs=[];let page=''
 do{const q=new URLSearchParams({q:"'"+folder+"' in parents and trashed=false",fields:'nextPageToken,files(id,name,mimeType)',pageSize:'1000',supportsAllDrives:'true',includeItemsFromAllDrives:'true'});if(page)q.set('pageToken',page)
  const j=await (await driveGet('?'+q,key)).json()
  for(const f of j.files||[])if(f.mimeType==='application/vnd.google-apps.folder')subs.push(f.id);else files.push([f.name,f.id])
  page=j.nextPageToken||''}while(page)
 const lists=[files];if(depth)for(const s of subs)lists.push(...await driveList(s,key,depth-1))
 return lists
}
async function driveConnect(link,key){
 const folder=driveFolderId(link);key=key.trim()
 if(!folder)throw new DriveError('This is not a Google Drive folder link.')
 if(!/^[\w.-]{20,}$/.test(key))throw new DriveError('This key is not complete. Copy it again.')
 const files={};let old=0
 // The third edition writes K01_01, the second K01-01. The numbers mean different pages, so only third-edition folders are used.
 for(const list of await driveList(folder,key)){const named=list.map(([n,id])=>[audioCode(n),id]).filter(([c])=>c)
  if(!named.some(([c])=>c.includes('_'))){old+=named.length;continue}
  for(const [c,id] of named)files[c.replaceAll('_','-')]??=id}
 if(!Object.keys(files).length)throw new DriveError(old?'This folder has the second-edition files only. Use the third-edition folder.':'No GENKI recordings found. Check the link, and share the folder with “Anyone with the link”.')
 driveLink={key,folder,link:link.trim(),files}
 localStorage.setItem('genki-drive',JSON.stringify(driveLink))
 return Object.keys(files).filter(c=>audioTargets[3][c]).length
}
function driveForget(){driveLink=null;driveCache.clear();localStorage.removeItem('genki-drive')}
// The last tracks stay in memory while the app is open, so a repeat does not load again.
const driveCache=new Map()
async function driveBlob(code){
 if(driveCache.has(code))return driveCache.get(code)
 const blob=new Blob([await (await driveGet('/'+driveLink.files[code]+'?alt=media&supportsAllDrives=true',driveLink.key)).arrayBuffer()],{type:'audio/mpeg'})
 driveCache.set(code,blob);if(driveCache.size>6)driveCache.delete(driveCache.keys().next().value)
 return blob
}
// Frees space: removes every saved GENKI file in all units. Your own recordings stay.
async function removeSavedGenki(){let n=0
 for(const u of Object.keys(audioMap)){const base=await audioStore(+u),keys=await new Promise((ok,no)=>{const q=base.transaction('files').objectStore('files').getAllKeys();q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})
  for(const k of keys)if(await audioEdition(await getAudio(base,k))){await new Promise((ok,no)=>{const t=base.transaction('files','readwrite');t.objectStore('files').delete(k);t.oncomplete=ok;t.onabort=()=>no(t.error)});n++}
  base.close()}
 return n}

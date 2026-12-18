import {gear} from './gear'

export const defaultKeys = {Forward:'KeyW',Back:'KeyS',Left:'KeyA',Right:'KeyD',Sprint:'ShiftLeft',Jump:'Space',Crouch:'KeyC',Pulse:'Mouse0',Focus:'Mouse2',Recharge:'KeyR',Utility:'KeyQ',Swap:'KeyF',Scoreboard:'Tab'}
export type Action = keyof typeof defaultKeys
export const levelAt = (xp:number)=>Math.min(12,1+Math.floor(xp/650))
export const ranks = ['Recruit','Scout','Runner','Pathfinder','Corporal','Tracker','Sergeant','Warden','Lieutenant','Captain','Commander','Marshal']
export const pad=(n:number)=>String(n).padStart(2,'0')
export const clock=(s:number)=>Math.floor(Math.ceil(s)/60)+':'+pad(Math.ceil(s)%60)
export const keyName=(k:string)=>k.replace('Key','').replace('Digit','').replace('Mouse0','LMB').replace('Mouse1','MMB').replace('Mouse2','RMB').replace(/(Shift|Control|Alt)(Left|Right)/,'$1 $2')
export const utilities=[
 {name:'Echo',help:'Reveal rivals on your map for 7 seconds.',color:0xd1b466},
 {name:'Mist',help:'Break sight lines in a cloud for 8 seconds.',color:0xe7f5ff},
 {name:'Mend',help:'Restore nearby teammates’ shields for 9 seconds.',color:0xa6c1ae}
]
export const createProfile=()=>({
  xp:0, tags:0, outs:0, wins:0, matches:0, streak:0, hits:0, shots:0, seconds:0, rewards:[] as number[],
  slot:0, kits:[{primary:0,backup:6,util:0},{primary:3,backup:9,util:1},{primary:15,backup:18,util:2}],
  settings:{difficulty:1,quality:2,adapt:true,resolution:100,shadows:0,detail:0,cap:0,filtering:0,atmosphere:true,reflection:true,motion:60,ambient:65,fov:71,sensitivity:50,volume:60,showFPS:false,team:0,duration:180,keys:{...defaultKeys}}
})
export type Profile=ReturnType<typeof createProfile>
export const goals:[string,string,number, (p:Profile)=>number][]=[
 ['On the clock','Complete a match',1,p=>p.matches],
 ['Clean run','Tag three in one life',3,p=>p.streak],
 ['Signal lock','Land 50 pulses',50,p=>p.hits],
 ['Shift lead','Win five matches',5,p=>p.wins],
 ['Regular','Tag 100 opponents',100,p=>p.tags]
]
const key='shiftline-profile-v1'
export let persistent=true
export function read(){
  const fresh=createProfile()
  try{
    const data=JSON.parse(localStorage.getItem(key)??'null')
    if(data&&data.kits?.length===3&&data.kits.every((k:any)=>gear[k.primary]&&gear[k.backup]&&utilities[k.util])){
      return {...fresh,...data,settings:{...fresh.settings,...data.settings,keys:{...defaultKeys,...data.settings.keys}}} as Profile
    }
  }catch{persistent=false}
  return fresh
}
export function save(p:Profile){
  try{localStorage.setItem(key,JSON.stringify(p));persistent=true}catch{persistent=false}
}
export function award(p:Profile,points:number,notify:(message:string)=>void){
  const level=levelAt(p.xp)
  p.xp+=points
  goals.forEach(([name,,target,count],id)=>{
    if(!p.rewards.includes(id)&&count(p)>=target){
      p.rewards.push(id)
      p.xp+=200
      notify(name+'  /  +200 XP')
    }
  })
  if(levelAt(p.xp)>level)notify('Rank up  /  '+ranks[levelAt(p.xp)-1])
  save(p)
}

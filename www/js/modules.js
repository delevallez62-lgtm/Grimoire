export const PAGES={home:{name:'Le Grimoire',icon:'✥'},characters:{name:'Personnages',icon:'♙'},monsters:{name:'Monstres',icon:'♜'},inventories:{name:'Inventaires',icon:'⚒'},stories:{name:'Histoire',icon:'❧'},mode:{name:'Mode Histoire',icon:'◉'},campaigns:{name:'Campagnes',icon:'⚑'},notes:{name:'Notes',icon:'✎'},backup:{name:'Sauvegarde',icon:'⌑'}};
export const empty={characters:[],monsters:[],inventories:[],stories:[],campaigns:[],notes:[],categories:['Armes','Armures','Potions','Consommables','Équipements','Objets spéciaux'],storyRoots:[],srdLoaded:false};
export function plural(n,s){return `${n} ${s}${n===1?'':'s'}`}
export function rootTree(state,campaignId=''){return campaignId?(state.campaigns.find(x=>x.id===campaignId)?.tree||[]):(state.storyRoots||[])}
export function findNode(nodes,id){for(const n of nodes||[]){if(n.id===id)return n;const f=findNode(n.children,id);if(f)return f}return null}
export function flatten(nodes,out=[]){for(const n of nodes||[]){out.push(n);flatten(n.children,out)}return out}

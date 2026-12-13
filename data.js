// Roster MPL Indonesia Season 18 (sumber: Dot Esports). Role: EXP, JG, MID, GOLD, ROAM
const TEAMS=[
{name:'Bigetron by Vitality',color:'#f97316',p:[['Shogun','EXP'],['Nnael','JG'],['Moreno','MID'],['EMANN','GOLD'],['Finn','ROAM']]},
{name:'ONIC',color:'#facc15',p:[['Lutpiii','EXP'],['Kairi','JG'],['S A N Z','MID'],['Kelra','GOLD'],['Kiboy','ROAM']]},
{name:'Geek Fam ID',color:'#a855f7',p:[['MarceL','EXP'],['Nazara','JG'],['A B O Y','MID'],['KennzyySkie','GOLD'],['AudyTzy','ROAM']]},
{name:'Team Liquid ID',color:'#38bdf8',p:[['Aran','EXP'],['Kevin','JG'],['Drichel','MID'],['Keven','GOLD'],['Lyoni','ROAM']]},
{name:'EVOS',color:'#60a5fa',p:[['Rendyy','EXP'],['Alberttt','JG'],['DrianW','MID'],['Erlan','GOLD'],['Muezza','ROAM']]},
{name:'Dewa United Esports',color:'#fb7185',p:[['QINN','EXP'],['Kayn','JG'],['Octa','MID'],['Maybeee','GOLD'],['Itoshi Kesu','ROAM']]},
{name:'Alter Ego',color:'#34d399',p:[['Nino','EXP'],['Affan','JG'],['Dalvin','MID'],['Dingarai','GOLD'],['Alexander','ROAM']]},
{name:'Natus Vincere',color:'#fde047',p:[['Karss','EXP'],['Andoryuuu','JG'],['Jiizee','MID'],['Zeonn','GOLD'],['APHRO','ROAM']]},
{name:'RRQ Hoshi',color:'#f43f5e',p:[['Joshua','EXP'],['Demonkite','JG'],['Hajirin','MID'],['Arthur','GOLD'],['Said','ROAM']]}
];
const ovrOf=(n,t)=>{let h=2166136261;for(const c of n+t){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return 70+((h>>>0)%26)};
const POOL=TEAMS.flatMap(t=>t.p.map(([n,r])=>({n,r,t:t.name,c:t.color,o:ovrOf(n,t.name)})));

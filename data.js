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
// [nama, role, power 1-10, class: A assassin, F fighter, M mage, K marksman, T tank]
const HEROES=[
['Yu Zhong','EXP',8,'F'],['Paquito','EXP',7,'F'],['Esmeralda','EXP',7,'F'],['Terizla','EXP',7,'F'],['Chou','EXP',6,'F'],['Phoveus','EXP',7,'F'],['Gloo','EXP',6,'T'],['Thamuz','EXP',6,'F'],
['Fanny','JG',9,'A'],['Lancelot','JG',8,'A'],['Hayabusa','JG',7,'A'],['Ling','JG',9,'A'],['Joy','JG',7,'A'],['Suyou','JG',7,'A'],['Nolan','JG',7,'A'],['Julian','JG',6,'A'],
['Kadita','MID',7,'M'],['Lunox','MID',7,'M'],['Pharsa','MID',8,'M'],['Valentina','MID',8,'M'],['Cecilion','MID',7,'M'],['Yve','MID',7,'M'],['Xavier','MID',6,'M'],['Lylia','MID',6,'M'],
['Beatrix','GOLD',8,'K'],['Granger','GOLD',8,'K'],['Brody','GOLD',7,'K'],['Claude','GOLD',8,'K'],['Karrie','GOLD',7,'K'],['Wanwan','GOLD',8,'K'],['Bruno','GOLD',6,'K'],['Ixia','GOLD',7,'K'],
['Khufra','ROAM',8,'T'],['Tigreal','ROAM',7,'T'],['Atlas','ROAM',8,'T'],['Franco','ROAM',7,'T'],['Mathilda','ROAM',7,'T'],['Chip','ROAM',6,'T'],['Hylos','ROAM',7,'T'],['Minotaur','ROAM',6,'T']
].map(([n,r,p,c])=>({n,r,p,c}));

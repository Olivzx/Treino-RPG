import { Exercise, Workout } from '../types';
const ex = (id:string,name:string,description:string,muscle:string,difficulty:1|2|3|4|5,impact=false,type:'reps'|'time'='reps',reps=10,seconds=30):Exercise=>({id,name,description,muscle,equipment:'Peso corporal',difficulty,impact,type,reps,seconds,sets:2,rest:45});
export const catalog:Exercise[] = [
 ex('squat','Agachamento livre','Pés afastados na largura dos ombros. Leve o quadril para trás e desça apenas até onde mantém o controle.','Pernas e glúteos',2,false,'reps',10),
 ex('wall-push','Flexão na parede','Mãos na parede na altura do peito. Flexione os cotovelos mantendo o corpo alinhado.','Peito e braços',1),
 ex('incline-push','Flexão inclinada','Apoie as mãos em uma superfície firme e estável. Mantenha tronco e quadril alinhados.','Peito e tríceps',2),
 ex('plank','Prancha','Apoie antebraços e joelhos ou pontas dos pés. Mantenha a coluna neutra e respire.','Core',3,false,'time',0,20),
 ex('glute-bridge','Ponte de glúteos','Deitado, joelhos flexionados. Eleve o quadril sem arquear a lombar.','Glúteos',1),
 {...ex('bird-dog','Bird dog','Em quatro apoios, estenda braço e perna opostos sem girar o quadril.','Core e lombar',2),videoUrl:'https://www.youtube.com/watch?v=oV1_T-5ksj8'},
 {...ex('dead-bug','Dead bug','Deitado, mantenha a lombar confortável no chão e alterne braço e perna opostos.','Core',2),videoUrl:'https://www.youtube.com/watch?v=oV1_T-5ksj8'},
 ex('calf-raise','Elevação de panturrilha','Suba os calcanhares devagar, segure um apoio se necessário e retorne com controle.','Panturrilhas',1),
 ex('march','Marcha estacionária','Marche no lugar com ritmo confortável e postura ereta. Sem saltos.','Cardiorrespiratório',1),
 ex('step-touch','Passo lateral','Dê passos laterais curtos, alternando os lados e mantendo equilíbrio.','Corpo inteiro',1),
 ex('side-plank','Prancha lateral adaptada','Apoie o antebraço e os joelhos. Eleve o quadril sem prender a respiração.','Core lateral',3,false,'time',0,15),
 ex('reverse-lunge','Afundo para trás','Dê um passo curto para trás e flexione os joelhos em amplitude confortável. Use apoio se necessário.','Pernas e glúteos',3),
 ex('shoulder-circle','Círculos de ombro','Faça círculos lentos e pequenos com os ombros, sem forçar a amplitude.','Ombros e mobilidade',1,false,'time',0,30),
 ex('hip-hinge','Dobradiça de quadril','Leve o quadril para trás mantendo a coluna neutra e os joelhos levemente flexionados.','Posterior de coxa',2),
 ex('cat-cow','Gato-vaca','Em quatro apoios, alterne arredondar e estender suavemente a coluna.','Mobilidade da coluna',1,false,'reps',8),
 ex('jumping-jack','Polichinelo','Movimento com salto e abertura de braços e pernas. Use marcha lateral sem salto como alternativa.','Corpo inteiro',3,true),
];
const clone=(ids:string[],name:string,id:string):Workout=>({id,name,source:'preset',createdAt:new Date().toISOString(),exercises:ids.map(k=>({...catalog.find(e=>e.id===k)!,id:`${id}-${k}`}))});
export const presets:Workout[]=[
 clone(['wall-push','squat','glute-bridge','bird-dog','march'],'Base e controle','base'),
 clone(['bird-dog','dead-bug','side-plank','cat-cow','shoulder-circle'],'Estabilidade e força do core','stability'),
 clone(['squat','reverse-lunge','calf-raise','hip-hinge','glute-bridge'],'Força inferior','lower'),
 clone(['incline-push','wall-push','shoulder-circle','plank','bird-dog'],'Força superior','upper'),
 clone(['cat-cow','shoulder-circle','hip-hinge','march','glute-bridge'],'Mobilidade e recuperação','mobility'),
];
export function forAge(exercises:Exercise[],age:number,avoidImpact:boolean){
 const safe=exercises.filter(e=>!((avoidImpact||age>=60||age<18)&&e.impact));
 return safe.map(e=>({...e,sets:age<13?1:age<18||age>=60?2:e.sets,reps:age<13?Math.min(e.reps,8):age<18?Math.min(e.reps,12):age>=60?Math.min(e.reps,10):e.reps,seconds:age<13?Math.min(e.seconds,15):age<18?Math.min(e.seconds,20):age>=60?Math.min(e.seconds,20):e.seconds,rest:age>=60?90:age<18?60:e.rest}));
}

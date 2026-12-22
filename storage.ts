import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { AppData } from '../types';
const KEY='treino-rpg-v1';
export const defaultData:AppData={profile:{name:'Atleta',surname:'',phone:'',birthDate:'',age:25,height:172,weight:70,experience:'Iniciante',goal:'Condicionamento',minutes:20,avoidImpact:false,city:'',preferredTime:'',reason:'',emergencyName:'',emergencyPhone:'',bloodType:'',allergies:'',conditions:'',medications:'',healthPlan:'',emergencyNotes:''},settings:{dark:true,sound:true,vibration:true,animations:true,restSeconds:45,weeklyGoal:3,accent:'#48A9FF',background:'plain',missions:true},xp:0,logs:[],customWorkouts:[],measurements:[],weeklyIndex:0,dailyTapDate:'',dailyMissionDate:'',splashSeen:false,playerMissions:[]};
export async function loadData():Promise<AppData>{try{const raw=await AsyncStorage.getItem(KEY);if(!raw)return defaultData;const parsed=JSON.parse(raw);return {...defaultData,...parsed,profile:{...defaultData.profile,...parsed.profile},settings:{...defaultData.settings,...parsed.settings},playerMissions:Array.isArray(parsed.playerMissions)?parsed.playerMissions:[]};}catch{return defaultData;}}
export async function saveData(data:AppData){await AsyncStorage.setItem(KEY,JSON.stringify(data));}
export const getAiKey=()=>SecureStore.getItemAsync('nvidia_api_key');
export const setAiKey=(key:string)=>SecureStore.setItemAsync('nvidia_api_key',key);
export const clearAiKey=()=>SecureStore.deleteItemAsync('nvidia_api_key');
export async function exportBackup(data:AppData){const payload={format:'treino-rpg-backup',version:2,createdAt:new Date().toISOString(),data};return JSON.stringify(payload,null,2);}
export async function importBackup(raw:string):Promise<AppData>{const parsed=JSON.parse(raw);if(parsed.format!=='treino-rpg-backup'||!parsed.data||typeof parsed.data.xp!=='number')throw new Error('Arquivo de backup inválido.');return {...defaultData,...parsed.data,profile:{...defaultData.profile,...parsed.data.profile},settings:{...defaultData.settings,...parsed.data.settings},playerMissions:Array.isArray(parsed.data.playerMissions)?parsed.data.playerMissions:[]};}
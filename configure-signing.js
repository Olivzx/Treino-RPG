const fs = require('fs');
const path = 'android/app/build.gradle';
if (!fs.existsSync(path)) throw new Error('android/app/build.gradle não encontrado. Execute expo prebuild primeiro.');
const store = process.env.ANDROID_KEYSTORE_PATH;
if (!store) { console.log('Keystore ausente: build de release será assinado pela configuração padrão de debug apenas para teste.'); process.exit(0); }
let s = fs.readFileSync(path, 'utf8');
if (!s.includes('signingConfigs {')) throw new Error('Bloco signingConfigs não encontrado.');
s = s.replace(/signingConfigs\s*\{/, `signingConfigs {\n        release {\n            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))\n            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")\n            keyAlias System.getenv("ANDROID_KEY_ALIAS")\n            keyPassword System.getenv("ANDROID_KEY_PASSWORD")\n        }`);
const marker = 'buildTypes {';
const at = s.indexOf(marker);
if (at < 0) throw new Error('Bloco buildTypes não encontrado.');
const rel = s.indexOf('release {', at);
const sig = s.indexOf('signingConfig signingConfigs.debug', rel);
if (rel < 0 || sig < 0) throw new Error('Configuração release padrão não encontrada.');
s = s.slice(0, sig) + 'signingConfig signingConfigs.release' + s.slice(sig + 'signingConfig signingConfigs.debug'.length);
fs.writeFileSync(path, s);
console.log('Assinatura release configurada com o keystore persistente.');

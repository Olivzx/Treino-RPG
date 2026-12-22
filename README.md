# Treino RPG — aplicativo Android nativo

Aplicativo de treinos em casa com progressão RPG, construído com React Native, TypeScript e Expo Router. Não usa WebView, backend, login ou banco externo. Os dados funcionais ficam no armazenamento local do aparelho; a chave NVIDIA fica no Android SecureStore.

## Base técnica

- Expo SDK 58 estável / React Native 0.88.2 / React 19.3.0.
- Expo Router 58.
- React Native Reanimated 4 + Worklets.
- react-native-svg para elementos vetoriais.
- AsyncStorage para o estado local e Expo SecureStore para a chave NVIDIA.
- Expo Notifications, Haptics e Keep Awake para alertas, vibração e tela ativa durante a sessão.

SDK 59 estava em beta na data desta implementação; por estabilidade, a aplicação usa a linha estável SDK 58. Consulte a tabela oficial de compatibilidade do Expo antes de atualizar dependências.

## Recursos implementados nesta base

- Navegação nativa com Início, Treinos, Treinar, Evolução e Ajustes.
- Tema claro inicial, tema escuro, cor de destaque e controles de som, vibração e animações.
- Splash com ilustração vetorial animada e opção de pular.
- Perfil com foto, objetivo, experiência, idade, medidas básicas e dados de emergência.
- Fichas Base e controle, Estabilidade e mobilidade e Força inferior.
- Criador local de treinos com seleção, ajuste de séries/repetições/segundos, edição e remoção de fichas.
- Biblioteca com busca, filtro por grupo muscular, instruções e escala de dificuldade.
- Cronômetro total baseado em timestamps, cronômetro regressivo para exercícios por tempo, descanso, avisos locais, vibração e tela ativa.
- XP, níveis, sequência atual e recorde, calendário mensal, histórico, conquistas, gráfico semanal, totais e medidas corporais para adultos.
- Gerador local e integração opcional com NVIDIA NIM; os dados enviados são somente idade, altura, peso, experiência, objetivo, duração e restrição de impacto.
- Backup e restauração JSON sem a chave de API.
- Ficha de emergência e atalhos de ligação para contato e SAMU (192).

## Limitações conhecidas desta entrega

- O planejamento A–E e a meta de 2–5 dias estão implementados, mas ainda precisam de validação funcional no aparelho.
- A animação de abertura, transições direcionais e feedback de toque estão presentes; animação sequencial de todos os cartões, troca de abas por gesto e confete de conclusão ainda precisam ser refinados.
- A miniatura de vídeo só é mostrada no exercício Bird dog/Dead bug validado; os outros seis links fornecidos não foram confirmados pelo verificador e não foram habilitados.
- Os vídeos fornecidos foram abertos para conferência. Nesta verificação, somente o link Bird dog / Dead bug (`oV1_T-5ksj8`) apresentou uma página identificável; os outros seis links retornaram erro de acesso no verificador. Por isso, não foram incluídos como links confirmados.
- O cronômetro recalcula o tempo por timestamps ao voltar do segundo plano e agenda notificações locais para os avisos. O Android pode atrasar notificações em modos de economia de bateria; não há garantia de disparo em tempo exato sob Doze. Se o sistema encerrar o processo do aplicativo, a restauração automática da sessão em andamento ainda precisa ser implementada e testada.
- A chave NVIDIA é armazenada no SecureStore local; como qualquer chave distribuída dentro de um aplicativo cliente, ela não deve ser considerada um segredo de servidor. Use uma chave individual, limites de uso e revogue-a se houver suspeita de exposição.
- O modelo `openai/gpt-oss-120b` e `deepseek-ai/deepseek-v4-flash` aparecem como endpoints gratuitos depreciados. O código usa `nvidia/nemotron-3.5-lightning-30b-a3b`, cujo endpoint gratuito constava como disponível na conferência; a NVIDIA pode alterar disponibilidade e limites. O acesso gratuito é para prototipagem, desenvolvimento e testes, não deve ser tratado como SLA de produção. O fallback local não depende da API.
- A integração NVIDIA precisa ser validada com uma chave real. Não há chave embutida no projeto. O modelo atual tem endpoint gratuito indicado para prototipagem, mas não há quota numérica fixa documentada na ficha consultada; o serviço aplica limites e pode responder com 429/5xx.
- Os dados de perfil e emergência ficam no armazenamento local do app, mas não há criptografia de banco completo. Proteja o bloqueio de tela do aparelho e não compartilhe backups sem avaliar o conteúdo.

## Executar localmente

Requer Node.js 22.13+ e JDK 17 para builds Android.

```bash
npm install
npx expo-doctor
npx expo start
```

Para gerar o projeto nativo Android:

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleDebug
```

## Gerar APK pelo celular via GitHub Actions

1. Crie um repositório GitHub **privado** chamado `treino-rpg` e envie todo o conteúdo deste projeto.
2. Abra a aba **Actions** e habilite workflows, se o GitHub solicitar.
3. Execute **Build Treino RPG Android** em **Run workflow**.
4. Quando terminar, abra a execução e baixe o artefato `treino-rpg-apk-*` em **Artifacts**.
5. Para o primeiro teste, sem chave de assinatura própria, o workflow gera um APK debug. Ele serve para testar, mas não deve ser usado como atualização de uma futura versão release.

### Assinatura fixa para atualizações

Para gerar APK/AAB release com a mesma assinatura em todas as versões, crie um keystore uma única vez, mantenha uma cópia segura offline e cadastre os seguintes **GitHub Actions Secrets**:

- `ANDROID_KEYSTORE_BASE64`: conteúdo Base64 do arquivo `.jks`.
- `ANDROID_KEYSTORE_PASSWORD`: senha do keystore.
- `ANDROID_KEY_ALIAS`: alias da chave.
- `ANDROID_KEY_PASSWORD`: senha da chave.

O workflow usa esses mesmos dados em todas as compilações. **Não envie o `.jks` ao repositório. Não perca o keystore nem as senhas:** sem eles, não será possível assinar atualizações compatíveis com a instalação anterior.

No Android/Termux, caso deseje gerar o keystore no próprio celular, instale um JDK compatível e execute:

```bash
keytool -genkeypair -v -keystore treino-rpg-release.jks -alias treino-rpg -keyalg RSA -keysize 2048 -validity 10000
base64 -w 0 treino-rpg-release.jks
```

Copie o texto Base64 para `ANDROID_KEYSTORE_BASE64` e guarde o arquivo e as senhas em local seguro.

## NVIDIA NIM

Endpoint: `https://integrate.api.nvidia.com/v1/chat/completions`.

A chave é cadastrada em Ajustes > Inteligência artificial NVIDIA. Não use `.env`, `EXPO_PUBLIC_*`, constantes do app nem commits para armazenar credenciais. O cliente valida a resposta e limita a lista aos exercícios cadastrados; se a chamada falhar, usa o gerador local. Antes de cada geração, o app permite escolher entre processamento local e envio dos campos mínimos à NVIDIA. A documentação da NVIDIA informa que entradas/saídas dos endpoints de protótipo podem ser registradas para fornecer e melhorar o serviço; não envie dados confidenciais.

## Segurança do exercício

O aplicativo não substitui avaliação médica ou orientação de profissional de educação física. Crianças devem treinar com adulto responsável por perto; idosos e pessoas com limitações devem iniciar com baixa intensidade e exercícios adequados. Interrompa a sessão diante de dor aguda, tontura, desmaio, dor no peito ou falta de ar incomum. Em emergência médica no Brasil, SAMU 192.

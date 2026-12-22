# Treino RPG — Sistema do Jogador

Aplicativo Android de calistenia e treinos em casa com progressão RPG, construído com React Native, TypeScript e Expo Router. Os dados funcionais permanecem no armazenamento local do aparelho; não exige login, backend ou banco externo.

## Sistema do Jogador (inspirado em Solo Leveling)
- Interface holográfica azul, janela de status, nível, XP e patentes E–S/Nacional.
- Atributos de força, resistência, agilidade, vitalidade, disciplina e flexibilidade calculados a partir do histórico de treino.
- Missões pessoais criadas pelo jogador, com dificuldade manual (E/D/C/B/A/S), descrição e recompensa configurável.
- Conclusão confirmada, XP creditado uma única vez e histórico de missões; missões podem ser excluídas enquanto ativas.
- Os dados de missões são incluídos no backup/restauração e migram automaticamente para instalações existentes.

## Recursos preservados
- Navegação nativa: Início, Treinos, Treinar, Sistema, Evolução e Ajustes.
- Fichas A–E, criador local de treinos, biblioteca e gerador local/IA opcional.
- Cronômetro total, séries, descanso, alertas locais, vibração e tela ativa.
- XP, níveis, sequência, calendário, histórico, conquistas, gráficos e medidas corporais.
- Perfil, configurações, tema, backup e restauração JSON.
- Operação offline sem conta ou banco externo.

## Base técnica
Expo SDK 58, React Native 0.88, React 19, Expo Router, TypeScript, AsyncStorage, SecureStore, Notifications, Haptics, Keep Awake e SVG.

## Executar
Node.js 22+ e JDK 17:
```bash
npm install
npx expo install --fix
npm run typecheck
npx expo-doctor
npx expo start
```

## Android
O workflow GitHub Actions valida TypeScript/Expo, gera o projeto Android, compila APK e publica o APK em Releases. O resultado precisa ser conferido na execução de Actions; não considere o APK pronto antes de a compilação terminar com sucesso.

## Segurança
A pontuação é uma mecânica de motivação, não uma medida médica. O descanso é parte do treino. Interrompa a atividade diante de dor aguda, tontura, desmaio, dor no peito ou falta de ar incomum. Em emergência no Brasil, SAMU 192.
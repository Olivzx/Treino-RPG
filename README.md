# Treino RPG — Android nativo

Projeto React Native + Expo + TypeScript. O app não é WebView e mantém os dados no aparelho.

## Fonte do aplicativo
Envie para a raiz deste repositório o arquivo `treino-rpg-source.zip` (o pacote-fonte entregue nesta conversa). O workflow extrai esse pacote e compila o Android. O ZIP deve conter a pasta `treino-rpg/` com `package.json`, `app.json`, `app/`, `services/` e demais diretórios.

## Gerar APK pelo celular
1. Envie `treino-rpg-source.zip` para a raiz do repositório.
2. Abra **Actions** e habilite workflows, se solicitado.
3. Execute **Build Treino RPG Android** > **Run workflow**.
4. Baixe o artefato `treino-rpg-apk` ao concluir.

Sem keystore configurado, o workflow gera APK debug para teste. Para releases atualizáveis, configure os secrets descritos no workflow/README do pacote-fonte. Preserve permanentemente o keystore e suas senhas.

## Limitações
A compilação do GitHub Actions não equivale a teste em aparelho físico. Cronômetros em segundo plano, notificações, permissões, ligações, câmera, vídeos e NVIDIA devem ser validados em Android real.
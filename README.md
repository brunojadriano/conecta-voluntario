# Conecta Voluntário

Aplicativo acadêmico em React Native, Expo e TypeScript. Organizações publicam oportunidades e consultam os contatos de voluntários interessados. A referência do projeto é o [Programa de Voluntariado da UNIVALI](https://portal.univali.br/extensao/voluntariado).

## Executar

Com Node.js e npm instalados, execute na raiz do projeto:

```sh
npm ci
npm start
```

Abra o QR Code com o Expo Go compatível com o SDK 58, ou pressione `a` para um emulador Android, `i` para um simulador iOS no macOS ou `w` para o navegador.

## Contas de demonstração

| Perfil | E-mail | Senha fictícia |
| --- | --- | --- |
| Organização | organizacao@exemplo.com | 123456 |
| Voluntário | voluntario@exemplo.com | 123456 |

Para demonstrar o fluxo, publique uma oportunidade como organização. Saia, entre como voluntário e selecione **Tenho interesse** nos detalhes. Entre novamente como organização e expanda **Ver interessados** na oportunidade publicada.

Os cadastros, oportunidades e interesses ficam em memória durante a troca de contas. Reiniciar ou recarregar o app restaura os dados fictícios de `src/data/mock.ts`. As senhas servem apenas para simular o login.

## Verificar

```sh
npm run lint
npm run typecheck
```

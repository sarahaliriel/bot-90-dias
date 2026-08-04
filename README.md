<div align="center">

<b>`Bot Desafio 90 Dias`</b>
</div>

<br>

<div align="center" width="100%">
  <img src="https://readme-typing-svg.demolab.com?font=Iosevka&color=ECDED1&width=900&size=22&center=true&lines=Discord+Role+Management;Built+with+JavaScript+%26+Discord.js;Colors+%7C+Technologies+%7C+Study+Areas;Made+for+the+90+Days+Challenge" alt="Typing SVG"/>
</div>

<br>

<details align="center" open>
  <summary>
    <samp><b>Project information</b></samp>
  </summary>

<br>

##

<br>

<samp><b>About</b></samp>

<br>

<samp>
  A private bot created for the Desafio 90 Dias server, a community of people<br>
  studying different subjects and sharing what they learn each day.<br><br>
  The bot will organize and personalize color, technology, study area, and notification roles.<br>
  It will initially be used in a single server and is also the developer's first Discord bot project.<br><br>
  <a href="https://discord.gg/TYDQbWtDc"><b>Join the Desafio 90 Dias server</b></a>
</samp>

<br><br>

##

<br>

<samp><b>Technologies</b></samp>

<br><br>

<img src="https://img.shields.io/badge/JavaScript-ECDED1?style=for-the-badge&logo=javascript&logoColor=000000" alt="JavaScript"/>
<img src="https://img.shields.io/badge/Node.js-ECDED1?style=for-the-badge&logo=nodedotjs&logoColor=000000" alt="Node.js"/>
<img src="https://img.shields.io/badge/Discord.js-ECDED1?style=for-the-badge&logo=discord&logoColor=000000" alt="Discord.js"/>
<img src="https://img.shields.io/badge/ESLint-ECDED1?style=for-the-badge&logo=eslint&logoColor=000000" alt="ESLint"/>
<img src="https://img.shields.io/badge/Prettier-ECDED1?style=for-the-badge&logo=prettier&logoColor=000000" alt="Prettier"/>

<br><br>

##

<br>

<samp><b>Current features</b></samp>

<br><br>

<samp>
  Discord connection<br>
  Automatic recursive command loading<br>
  Automatic event loading<br>
  Guild-specific slash command registration<br>
  Ephemeral <code>/ping</code> command<br>
  Administrative <code>/painel-cargos</code> command<br>
  Color, study area, technology, and ping menus<br>
  Exclusive color selection and multiple-role synchronization<br>
  Explicit options to clear every role category<br>
  Ephemeral interaction responses<br>
  Permission, configuration, and role hierarchy handling<br>
  Centralized role configuration<br>
  Required environment variable validation
</samp>

<br><br>

##

<br>

<samp><b>Como publicar o painel</b></samp>

<br><br>

<samp>
  Registre os comandos e inicie o bot:<br>
</samp>

```bash
npm run deploy:commands
npm run dev
```

<samp>
  Depois, utilize <code>/painel-cargos</code> no canal em que o painel deve aparecer.<br>
  O comando deve ser executado em um canal no qual o bot possa ver e enviar mensagens.<br>
  Apenas administradores ou membros com a permissão Gerenciar Servidor podem publicá-lo.
</samp>

<br><br>

##

<br>

<samp><b>Role groups</b></samp>

<br><br>

<samp>
  <b>Colors</b><br>
  verde, laranja, amarelo, roxo, azul, rosa, vermelho, preto e branco<br><br>
  <b>Technologies</b><br>
  java, c#, c/c++, php, next.js, javascript, react, node.js, typescript, go, rust, python, linux e figma<br><br>
  <b>Pings</b><br>
  calls de estudo, tirar dúvidas e novidades<br><br>
  <b>Study areas</b><br>
  programação, cybersegurança, matéria escolar, idiomas, design e estudando outro tema<br><br>
  The names above match the existing Portuguese role names in the server.<br>
  The <code>membro</code> role, administrative, moderation, bot, integration,<br>
  and separator <code>• • • • •</code> roles are not managed by this bot.<br><br>
  Very light or dark colors, such as white and black, may appear differently across Discord themes.<br>
  The bot only assigns existing roles; their appearance is controlled by the server configuration.
</samp>

<br><br>

##

<br>

<samp><b>Run locally</b></samp>

<br><br>

```bash
git clone REPOSITORY_URL
cd bot-desafio-90-dias
npm install
cp .env.example .env
npm run deploy:commands
npm run dev
```

<br>

##

<br>

<samp><b>Configuration</b></samp>

<br><br>

<samp>
  Copy <code>.env.example</code> to <code>.env</code> and fill in:<br><br>
  <code>DISCORD_TOKEN</code> — private token available in the application's Bot section.<br>
  <code>CLIENT_ID</code> — application ID available under General Information.<br>
  <code>GUILD_ID</code> — ID of the server where commands will be registered.<br>
  <code>ROLE_*</code> — IDs of every existing role managed by the panel.<br><br>
  To copy a server or role ID, open Discord Settings → Advanced,<br>
  enable Developer Mode, and use <i>Copy ID</i> on the desired item.
</samp>

<br><br>

##

<br>

<samp><b>Discord Developer Portal</b></samp>

<br><br>

<samp>
  1. Create an application in the Discord Developer Portal.<br>
  2. Open the <b>Bot</b> section.<br>
  3. Create the application bot.<br>
  4. Copy or reset the token and save it only in <code>.env</code>.<br>
  5. Open <b>OAuth2 → URL Generator</b>.<br>
  6. Select the <code>bot</code> and <code>applications.commands</code> scopes.<br>
  7. Select only View Channels, Send Messages, Use Application Commands, and Manage Roles.<br>
  8. Open the generated URL and add the bot to the correct server.<br>
  9. Position the bot role above every role it needs to manage.<br><br>
  Do not grant Administrator. The bot cannot manage roles above its own role,<br>
  and roles managed by integrations or other bots normally cannot be modified.
</samp>

<br><br>

##

<br>

<samp><b>Hierarquia de cargos</b></samp>

<br><br>

<samp>
  O cargo do bot deve ficar acima de todos os cargos de cor, área, tecnologia e ping.<br><br>
  O cargo <code>membro</code> não é gerenciado.<br>
  Cargos separadores não são gerenciados.<br>
  Cargos administrativos e de moderação não são gerenciados.<br>
  Nenhum cargo fora da configuração do painel é alterado.<br><br>
  O bot precisa de Gerenciar Cargos, Ver Canais, Enviar Mensagens e Usar Comandos de Aplicativo.<br>
  O bot não precisa da permissão Administrador.
</samp>

<br><br>

##

<br>

<samp><b>Project structure</b></samp>

<br><br>

```text
bot-desafio-90-dias/
├── src/
│   ├── commands/
│   │   ├── admin/
│   │   │   └── rolesPanel.js
│   │   └── ping.js
│   ├── builders/
│   │   └── rolesPanelBuilder.js
│   ├── config/
│   │   ├── environment.js
│   │   └── roles.js
│   ├── events/
│   │   ├── interactionCreate.js
│   │   └── ready.js
│   ├── loaders/
│   │   ├── commandLoader.js
│   │   └── eventLoader.js
│   ├── interactions/
│   │   └── selectMenus/
│   │       ├── areaSelect.js
│   │       ├── colorSelect.js
│   │       ├── createMultipleRoleSelect.js
│   │       ├── index.js
│   │       ├── pingSelect.js
│   │       └── technologySelect.js
│   ├── services/
│   │   └── roleService.js
│   ├── utils/
│   │   ├── logger.js
│   │   └── roleLogger.js
│   ├── client.js
│   └── index.js
├── scripts/
│   └── deployCommands.js
├── .env.example
├── .gitignore
├── .prettierrc
├── eslint.config.js
├── package.json
└── README.md
```

<br>

##

<br>

<samp><b>Security</b></samp>

<br><br>

<samp>
  The <code>.env</code> file must never be committed to GitHub.<br>
  The token must remain private and must never appear in the source code, README, or logs.<br>
  If the token is accidentally exposed, reset it immediately in the Discord Developer Portal.<br>
  The bot does not need the Administrator permission.
</samp>

<br><br>

##

<br>

<samp><b>Roadmap</b></samp>

<br><br>

<samp>
  <b>Current version</b><br>
  Structure · client · events · commands · <code>/ping</code> · role configuration<br>
  Role panel · four menus · synchronization · permission handling · private responses
</samp>

<br><br>

</details>

##

<br>

<div align="center">
  <samp>
    ♡ <a href="https://www.linkedin.com/in/sarahdumitrache">linkedin</a> ⊹
    <a href="mailto:dumitrachebusiness@gmail.com">email</a> ⊹
    <a href="https://discord.com/users/942126894478950530">discord</a> ⊹
    <a href="https://discord.gg/TYDQbWtDc">server</a> ♡
  </samp>
</div>

<br>

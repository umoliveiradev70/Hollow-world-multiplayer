# Registro de Progresso — BleachOnline (0.4.2-alpha)

Última atualização: 2026-12-28

Este documento resume todas as correções e implementações realizadas até o momento, o que já está funcional e o que ainda precisa de ajustes ou validação em jogo.

---

## 1. O que foi feito e corrigido

### 1.1. Correções de Travamentos e Progressão
- **Recompensas de Atividades / Online Gift (`0x01812303` / `0x01182305`)**:
  - Rejeições de resgate agora retornam sucesso com lista vazia + `AwardStatusChangeNotify` com o estado real da caixa, evitando que o cliente trave até reiniciar.
  - **Online Gift Pack (`wireId 13`)**: `Parameter` em `initPaketiKarma` (`etkinlik.js`) passou a apontar para a primeira caixa não resgatada em vez de ficar preso em `1`.
- **Upgrades de Herói / Auto Battle (`CharUpgradeReq` `0x01810102`)**:
  - O servidor agora sempre responde com nível e EXP reais para todos os heróis solicitados (incluindo nível máximo `159` ou divergência de EXP), evitando travamentos após Auto Battle ou EXP de missões.
- **Progresso do Mapa Mundial (História / Fases)**:
  - `Enter_WorldMap` (`0x01810201`) passou a usar o progresso salvo (`durum.haritaGecilen`) atualizado nas vitórias de `Enter_Hurdle` e Auto Battle, permitindo avançar além de Kisuke Urahara / estágio `15101014`.

### 1.2. Bolsa, Itens, Baús e Consumíveis
- **Expansão de Bolsa**: seguindo `ConfigValue` (`60108001`–`60108005`), aceitando quantidade `0`, cobrando `10` gold por item faltante, adicionando `+10` slots e salvando capacidade e contagem de expansões.
- **Cartas de Herói (`minorType 300`)**: recrutam o herói de `Article.f16` (`0x01180c02`).
- **Baús, Consumíveis e Sorteio Múltiplo ([kullan-icerik.json](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/kullan-icerik.json), [mochila.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/mochila.js), [Article.json](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/extracao/dados-json/Article.json), `TArticle.as`)**:
  - Mapeamento de conteúdo para `246+` itens, incluindo substitutos equivalentes para os baús antes ausentes (*Ultimate Equipment/Accessory*, *Lv.120 God Might*, *Almighty Modify Fragment*, *Void Region*, *EXP/Prestige Chests*).
  - **Nível Lv. 35 para baús de equipamentos/acessórios**: reduzido o requisito de abertura das caixas para Lv. 35 no cliente (`TArticle.as`) e servidor (`Article.json`), mantendo o nível original para equipar os itens nos personagens (permitindo evoluir na Shutara antes de equipar).
  - **Sorteio independente ao abrir várias caixas**: abrir múltiplas caixas de Spirit Stone, Hōgu ou Material agora rola 1 vez por caixa e soma iguais / separa distintos.
- **Frutas de Força (`functionValue 55`)**: atributos permanentes salvos em `durum.meyve` e aplicados em `statlar.blokOlcekle`.
- **Cartas de Título (`functionValue 11`)**: salvamento com limite de tempo de `AchievementTitle` e envio via `AchievenmentTitleUpdate` (`0x01185206`).
- **Expansão de Parceiros**: compartilhada com `durum.heroSlotEk` e retornada no login pela chave de contador `300000038`.
- **Cartões de Recarga**: incrementam os contadores de recarga sem gerar ouro extra indevido.

### 1.3. Sistema de Conquistas (Achievements) e Títulos
- Reconhecimento progressivo das conquistas realizadas pelo jogador.
- Liberação automática dos títulos correspondentes na aba **"Already received Titles"**, permitindo visualizar todos os títulos resgatados, equipar/trocar títulos e somar seus bônus de atributos ao poder do jogador e dos personagens.

### 1.4. Launcher e Recarga
- **Launcher Hollow World (TYBW)** ([launcher.html](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/jogo/launcher.html)):
  - Redesign completo inspirado em *Bleach: Thousand-Year Blood War* com artes oficiais (`bg-hollow.jpg`, `logo-hollow.png`, `nel-render.png`), partículas de Reiatsu, CSS compatível com Electron antigo e separação em 3 abas (**⚔ Jogar**, **📜 Novidades & Progresso**, **🛠 Administração & Servidores**).
- **Shinigami Agent (Substituto)** ([agente.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/agente.js), [servidor-jogo.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/servidor-jogo.js), [manipuladores.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/manipuladores.js), [social.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/social.js), [equipamentos.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/equipamentos.js), [casa.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/casa.js)):
  - Persistência completa no pacote de login (`CharInfoNtf`), preços oficiais (`1888`/`999`), prêmios oficiais (`Award.json 22900001..22900004`), push imediato dos 13 contadores diários (`4..16`), +10% EXP, Gato da Sorte sem espera, Hōgyoku grátis e Loja de Shutara instantânea.
- **Soul Map (3º mapa+) e Formação (máx. 5)** ([manipuladores.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/manipuladores.js), `TProcessorTacticalDeployment.as`):
  - Sincronizado `generalsSoul` entre `dados.json` e `jogador.json` liberando o 3º mapa (roxo) em diante.
  - Limitado o máximo de personagens ativos na formação para **5** no cliente e no servidor.
- **Zanpakuto persistente no login** ([servidor-jogo.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/servidor-jogo.js), [manipuladores.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/manipuladores.js)):
  - Push automático de `0x01184101` + `0x01184104` no login e ao consultar a Zanpakuto para manter a forma materializada sempre ativa após atualizar/reiniciar.
- **Recarga de Ouro**: recargas passam a funcionar como recarga real de ouro, ativando os eventos de recarga vinculados sempre que uma recarga é efetuada.

### 1.5. Ciclo e Eventos
- **Ciclo de Eventos**: limpeza de eventos duplicados/indesejados e montagem de um ciclo funcional apenas com eventos que possuem pacotes implementados.
- **Discount Frenzy (`8270`)**:
  - Compra entrega exatamente o item selecionado (sem aleatoriedade incorreta).
  - Botão de atualizar (`Refresh`) passa a renovar os itens/personagens exibidos.
- **Anniversary Feast (`8273`)**:
  - Atualização das conchas no `Refresh` e abertura completa no `One-click Open All`.
  - Correção das imagens das conchas e contabilização de pontos (`My Points`).
  - **Shelves**: liberado para seleção e compra ilimitada de itens acumulando pontos gastos em `Will Cost` / `My Points`.
- **Ultimate BP**: passou a contabilizar corretamente o ganho de cristais ao gastar vitalidade no Auto Battle das fases.

### 1.6. Batalhas, Auto Battle, Pular Batalha e Balanceamento
- **Auto Battle (VIP 4+)**: removido o tempo de espera (`costTimer = 0`) e liberada a opção de sair do Auto Battle independentemente da vitalidade gasta.
- **Pular Batalha (Skip Battle) nativo no cliente ([TApplication.swf](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/recursos/login.gogames.me/public/2026090619/TApplication.swf))**:
  - Removida a opção externa do [launcher.html](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/jogo/launcher.html) e o corte de turnos do [batalha.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/batalha.js).
  - Adicionada a caixinha nativa **"Skip Battle"** dentro do Flash ao lado dos botões de batalha em **Fases** (`TProcessorWindowBarrierChoose.as`), **Soul Trial / KillHeros** (`TProcessorWindowKillHeros.as`) e **SkyTower** (`TProcessorWindowBattleRoom.as`), sincronizada via `TBattleHandle.SkipInstant`.
  - Em `TBattleHandle.as`, quando ativo nos modos permitidos (Fases, Campanha, Torre/SkyTower, Soul Trial, Arena, SevenKing, NightmareTrial, ExpDuplicate, TreasureMap, GongFuFight, etc.), o carregamento da batalha (`Loading resources`) conclui 100% normalmente e, em `ProcessorOnCloseLoad` (antes de entrar na cena de combate), vai direto para `ProcessorOnBattleEnd` exibindo vitória/derrota e recompensas.
- **Nível dos Parceiros e Recrutamento ([nivel.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/nivel.js), [taverna.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/taverna.js), [mochila.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/mochila.js), [servidor-jogo.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/servidor-jogo.js), [social.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/social.js))**:
  - Parceiros seguem o mesmo fluxo de EXP/nível do personagem principal, limitados dinamicamente ao nível atual do protagonista (`anaDurum().lv`) para nunca ultrapassá-lo.
  - Ao recrutar qualquer parceiro novo (Taverna, Cartas de Herói, Missões ou Loja), ele é inicializado exatamente no nível atual do personagem principal (`forcarReset`).
- **Botão 10x Reinforce ([24000000.swf](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/recursos/login.gogames.me/public/2017112917/Resources/Swf/Lobby/24000000.swf), [TApplication.swf](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/recursos/login.gogames.me/public/2026090619/TApplication.swf), [equipamentos.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/equipamentos.js))**:
  - Adicionado o botão **"10x Reinforce"** (`Strengthen_OK10`) logo acima do botão **Reinforce** no Ferreiro (`TProcessorWindowStrengthen.as`), com envio do marcador `10` em `0x01810e00` para subir até 10 níveis de uma vez (somando o custo em prata de cada nível e respeitando `20% Off` e teto do equipamento).
- **Automações removidas**:
  - Removidos auto-equipamento de equipamentos/acessórios, auto-deploy e resgates automáticos, deixando a decisão para o jogador.
  - Removida a mensagem/popup indesejada exibida a cada reinício do jogo.
- **Dificuldade das Fases**:
  - Removido o multiplicador de poder baseado no personagem do jogador, mantendo o escalonamento original de cada fase por nível e dificuldade.
- **Zanpakutos em Combate ([batalha.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.1-alpha/servidor-raiz/servidor/batalha.js))**:
  - Implementado mapeamento das 24 Zanpakutos (`1000001` a `1000024`) com seus respectivos rounds de ativação, alcance de alvos (`all`, `vanguard`, `assaulter`, `support`, `assaulterSupport`, `vanguardAssaulter`), multiplicador de dano por nível e efeitos secundários (queimadura da **Ryūjin Jakka**, veneno da Ashisogi Jizō, cura da Minazuki/Benihime, limpeza de debuffs e caos da Kyōka Suigetsu, ganho/dreno de fúria da Suzumebachi/Ichimonji, buffs/debuffs).
  - `ataqueZanpakuto` atualizado para emitir múltiplos alvos no relatório de batalha (corrigindo o bug em que **Ryūjin Jakka** atacava apenas 1 inimigo).

---

### 1.7. Arquitetura Multiplayer (Fases 1 a 4 — 28/12/2026)
- **Fase 1 — Multi-Conta, Sessões & Launcher** ([contas.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/contas.js), [estado.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/estado.js), [nivel.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/nivel.js), [atributos.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/atributos.js), [servidor-jogo.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/servidor-jogo.js), [launcher.html](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/jogo/launcher.html), [principal-local.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/jogo/principal-local.js)):
  - Banco SQLite dedicado `contas.db` (`node:sqlite`) com registro/login em hash `scrypt`, tokens de sessão e `roleIdLo` único por conta (preservando o save legado em `yerel`).
  - Isolamento por conexão via `AsyncLocalStorage` (`comConta` / `contaAtual`), evitando colisão de nível, moedas, inventário e protagonista entre jogadores simultâneos.
  - Criação de contas, login, troca de conta, seleção de servidor (Local ou VPS AWS) e exibição de atributos (`BP`, Nível, VIP, moedas) centralizados no **Launcher** (`launcher.html` + `principal-local.js`), entrando direto no jogo sem modais extras.
- **Fase 2 — Ranking de Força Global & Arena PvP Real** ([arena.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/arena.js), [batalha.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/batalha.js), [contas.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/contas.js)):
  - Ranking de Força (`0x01812900` / `0x01812901`) calculado com o Battle Power real de todas as contas cadastradas em `contas.db`.
  - Tabela global `arena_ranking` e combate PvP real (`0x01811904`) carregando a formação, heróis, equipamentos e bônus reais do oponente desafiado, com troca atômica de posições ao vencer.
- **Fase 3 — Guildas Compartilhadas, Chat em Tempo Real & Torneios** ([guilda.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/guilda.js), [modulos.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/modulos.js), [manipuladores.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/manipuladores.js), [eventos-batalha.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/eventos-batalha.js)):
  - Tabela `guildas` no `contas.db` com criação, listagem, pedidos de entrada, aprovação/expulsão, doações, upgrades compartilhados e lista de membros com status online/offline real.
  - Broadcast em tempo real de mensagens do Chat (`0x01180400`) entre sessões conectadas (`SESSOES`).
  - `KingChallenge` (`0x01818a02` / `0x01818a08`) e `GongFuFight` (`0x01813d05`) preenchidos com jogadores reais do banco.
- **Fase 4 — Rede Remota, Segurança & Deploy AWS Free Tier** ([servidor-jogo.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/servidor-jogo.js), [servidor-arquivos.mjs](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor/servidor-arquivos.mjs), [iniciar-vps.sh](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/iniciar-vps.sh), [VPS-MULTIPLAYER.md](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/VPS-MULTIPLAYER.md)):
  - Suporte a `BIND_HOST=0.0.0.0`, bloqueio de rotas administrativas (`/topup` e `POST /skip-battle`) para IPs externos via `ADMIN_KEY`, e guia completo para AWS EC2 Free Tier.

### 1.8. Infraestrutura AWS, Auto-Updater & Instalador Único (28/12/2026)
- **Provisionamento IaC na AWS (`sa-east-1` — São Paulo)** ([bleach-server.yaml](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/infra/bleach-server.yaml)):
  - Stack CloudFormation `bleach-online-server` criando Security Group (portas TCP `22`, `7420`, `843`, `10025`, `10027`) e instância EC2 `t3.micro` (`i-058ced41922e4b554`, Ubuntu 24.04 LTS, 20 GB `gp3`) com bootstrap automático de 2 GB Swap, Node.js `v24.24.0` e `cap_net_bind_service` para a porta `843`.
  - IPv4 público ativo: `18.231.217.6` (configurado em [servidor.json](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/jogo/servidor.json)).
- **Deploy Contínuo de Correções** ([atualizar-servidor.ps1](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/atualizar-servidor.ps1)):
  - Script de atualização em 1 comando (`.\atualizar-servidor.ps1` para código/traduções ou `-Full` para incluir `recursos/`), preservando `contas.db`, logs e arquivos de estado em tempo de execução, reiniciando a sessão `screen` (`bleach`) e validando as 4 portas.
- **Auto-Updater do Launcher** ([servidor-arquivos.mjs](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/servidor-arquivos.mjs), [principal-local.js](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/jogo/principal-local.js), [launcher.html](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/jogo/launcher.html), [package.json](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/jogo/package.json), [manifest.json](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/servidor-raiz/launcher-update/manifest.json)):
  - Rota `/launcher-update/*` no servidor de arquivos (`7420`) servindo `manifest.json` e os arquivos do Launcher.
  - Verificação automática ao abrir o Launcher: quando a versão no servidor é maior que a local, exibe o banner **"Nova atualização do Launcher — Atualizar agora"**, baixa os arquivos e reinicia o Electron automaticamente.
- **Instalador Único para Amigos** ([gerar-instalador.ps1](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/gerar-instalador.ps1), [BleachOnline-Instalador.exe](file:///c:/Users/User/Documents/NOCODE/BleachOnline-0.4.2-alpha/BleachOnline-Instalador.exe)):
  - Executável único compilado em `.NET` (`52,18 MB`) que instala `jogo/` + `INICIAR-JOGO.bat` em `%LocalAppData%\BleachOnline`, cria atalhos na Área de Trabalho e Menu Iniciar e abre o Launcher já apontando para `18.231.217.6:7420`.

## 2. O que está funcional e verificado
- Fluxo de login, criação de personagem, mapa mundial e progressão de história sem travamentos de claim/upgrade.
- Uso, exibição e venda de consumíveis, materiais, spirit stones, Hōgyoku, cartas de herói, cartas de título e frutas de força.
- Conquistas e títulos equipáveis com soma de atributos.
- Launcher completo com recarga funcional ativando eventos de recarga.
- Eventos **Discount Frenzy**, **Anniversary Feast** (Conchas + Shelves + Pontos) e **Ultimate BP** (cristais via Auto Battle).
- **Auto Battle** sem espera para VIP 4+ e **Skip Battle** nativo no cliente Flash carregando 100% e indo direto ao resultado/recompensas antes de entrar em combate.
- **Nível dos parceiros** limitado ao nível do personagem principal e recrutamento inicializado no nível atual do protagonista (validado em testes unitários).
- **10x Reinforce** no Ferreiro (`24000000.swf` + `TApplication.swf` + `0x01810e00` validado em teste unitário `+1 -> +11`).
- **10x Upgrade Treasure (Hōgu)** (`26000000.swf` + `TApplication.swf` + `0x01811301` com marcador `10`) — **validado em jogo**: botão `Btn_Upgrade10` posicionado acima do Upgrade original, funcionando e validado tanto para Hōgus Lv.100+ (`Spirit Essence` `14100782`) quanto para Hōgus `< Lv.100` (`UpgradePaper` `14100019`).
- **Treasure (Condense Spirit, Fortify e Wear)**: contabilização correta de Spirit Essence gerada em `0x01811304` (`FProductCount`), consumo exato em `0x01811301` (`tu.f6`) e exibição dos bônus primários das Hōgus em `FirstAttributes` (`equipamentos.js`).
- **Spirit Stones (Embed e Synthesize)**: correção da inicialização do barramento de eventos em `equipamentos.js` (`0x01811101` e `0x01811100`), permitindo incrustar pedras nos equipamentos e somar seus atributos ao Battle Power.
- **Trial Tower**: remoção do falso positivo `PACKETID_CS_Enter_KillHeros` em `batalha.js` e persistência real dos andares concluídos (`0x01810203` / `0x01810202` + `0x01180700`) em `servidor-jogo.js`.
- **Konso Diário (`0x01814214`)**: correção do sombreamento de `ekSonra` em `casa.js` para impedir travamento no loading da batalha.
- **Anniversary Feast (Shelves)**: entrega correta dos itens comprados (`odul(aw)`) e atualização da pontuação em `eventos-especiais.js`.
- **Tooltips (Skills e Status)**: quebra de linha automática e ajuste de limites na tela (`TOverlayer.as`, `TPainterTextEffect.as`, `TOverlayerHint.as` em `TApplication.swf`).
- **Shinigami Agent (21 benefícios)**: integração dos tipos `4, 5, 6, 8, 11, 12, 13, 16` em `social.js`, `casa.js` e `eventos-batalha.js`.
- **Modify Lab e Demais Modos de Batalha (`batalha.js`, `servidor-jogo.js`)**: suporte completo a `ChangeHeroPoint` (Modify Lab `0x01816f09` com avanço de estágios), `RelatedPartnerPoint` (`0x01818001`), `NightmareTrialPoint`, `OrgPointInfo`, `SinglePointPath` e `ExpDuplicate` (`0x01818403`), eliminando o fallback para 1 único Murciélago e preservando inimigos repetidos por posição.
- **Arena Top 10 Dinâmica (`arena.js`, `servidor-jogo.js`) — validado em jogo**: 10 times de 5 heróis (`BaseHero ∩ RoleModel`) com multiplicador gradual até o Top 1 (`0.92x` a `1.38x` sobre o poder atual do jogador, evoluindo continuamente), envio de `0x01181907` (`Arena_FightOk`) + `0x01181906` (`Arena_Update`), leitura correta do payload de 9 bytes em `0x01811904` e correção da recompensa diária `0x01811901`.
- **Ranking de Poder (`manipuladores.js`, `arena.js`)**: listagem do Top 10 da Arena + jogador com Battle Power real (`0x01812900` / `0x01812901`), atualizado a cada 1 minuto.
- Motor de batalha (`batalha.js`) com sintaxe validada e testado em simulação multi-inimigos (`15101011`) para **Ryūjin Jakka** (3 alvos), **Wabisuke** (apenas vanguarda), **Ichimonji** (3 alvos) e **Benihime** (3 alvos).
- **Infraestrutura AWS (`18.231.217.6`)**: portas `7420`, `843`, `10025` e `10027` validadas externamente (`TcpTestSucceeded=True`), endpoint `/launcher-update/manifest.json` (`v0.4.2`) respondendo HTTP 200, script `atualizar-servidor.ps1` validado ponta a ponta e instalador `BleachOnline-Instalador.exe` gerado.

---

## 3. O que ainda precisa ser feito / pendente de validação
- **Validação em jogo** do salvamento dos andares da **Trial Tower** após reiniciar/atualizar, do **Modify Lab** e do **Ranking de Poder**.
- **Ajuste fino do ciclo de eventos**: conforme combinado ao montar o ciclo com os eventos que possuem pacotes, testar cada evento restante do ciclo em jogo para validar prêmios, textos e contadores individuais.

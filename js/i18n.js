// 20言語の文章。各言語は KEYS と同じ順番で1行ずつ（行数は test/run.js が確認する）。
(function (root) {
  // gods と fortunes は Core.GODS の順、people は Core.PEOPLE の順に | 区切り
  const KEYS = `title start howto towns town daily random moves undo retry hint next share back lang sound
fortunes people gods around column row diag adj cross
goal call walk ghost rank touch pc pick stuck unknown out best good win result copied pauper loading happy chain combo power treasure upgrade fever ncombo step2
privacy adset pause resume adcont noad bonus guide1 guide2 guide3 play`.split(/\s+/);
  const LANGS = {}, TEXT = {};
  const add = (code, name, body) => {
    LANGS[code] = name;
    const lines = body.trim().split('\n');
    TEXT[code] = Object.fromEntries(KEYS.map((k, i) => [k, lines[i]]));
    TEXT[code].lines = lines.length;
  };

add('ja', '日本語', `
七福神の福配り
はじめる
遊び方
町をえらぶ
第{n}の町
今日の町
おまかせの町
残り手数
一手戻す
やり直す
お告げ
次の町へ
結果をシェア
戻る
言語
音
金運・財運|長寿・健康|商売繁盛・豊漁|笑顔・家庭円満|芸術・才能|健康・幸福|勝負運・厄除け
貧しい人|商人|漁師|武士|村人|音楽家|職人|病人|お年寄り|悩んでいる家族
大黒天|寿老人|恵比寿|布袋|弁財天|福禄寿|毘沙門天
まわり8マス
たて一列ぜんぶ
よこ一列ぜんぶ
ななめ2マス先まで
上下左右の隣
上下左右2マス先まで
限られた手数で、町のみんなの願いをかなえましょう。家のしるしが、ほしい福です。
神様を選び、空いた道へ呼ぶと1手。届く範囲の家に福を配ります。
町にいる神様は、1手で隣の道へ1歩あるけます。着いた場所からまた福を配ります。
貧乏神のまわり8マスには福が届きません。毘沙門天の届く範囲に入れて、先に祓いましょう。
最短の手数なら大吉、1手多ければ吉です。
マスを1回タップで届く範囲を確認、もう1回タップで決定。
マスに乗せると届く範囲を表示、クリックで決定。Z：一手戻す　R：やり直す　H：お告げ
神様を選んでください
このままでは届きません。一手戻しましょう。
お告げが聞こえません。一手戻してみましょう。
手数が尽きました。一手戻すか、やり直しましょう。
大吉
吉
町じゅうに福が届きました
{n}手でクリア
コピーしました
貧乏神
準備中…
幸福度
商人に福が届くと町が栄え、まわり8マスの漁師と職人にも福が広がります。
福を届けつづけるとコンボ。町をまたいで続き、7連続で大フィーバー！手数が1増え、その町の宝物が2倍になります。空振り、一手戻す、やり直す、お告げで途切れます。
町を救うと宝物がもらえます。宝物で神様を強化すると、福の届く範囲が広がり、歩ける歩数も増えます。
宝物
神様の強化
大フィーバー！
{n}コンボ
1手で2歩まであるける
プライバシーポリシー
広告の設定
ひと休み
つづける
広告を見て1手ふやす
広告を読み込めませんでした
広告で+1手
家のしるしと同じ福をもつ神様を選びましょう。
指のマスを押しましょう。色のついた範囲に福が届きます。
もう一度押すと決定です！
Google Play で Android 版を入手`);
add('en', 'English', `
Seven Lucky Gods: Bringers of Fortune
Start
How to play
Choose a town
Town {n}
Today's town
Random town
Moves left
Undo
Restart
Hint
Next town
Share result
Back
Language
Sound
Money and wealth|Long life and health|Good business and big catches|Smiles and family harmony|Art and talent|Health and happiness|Victory and protection
Poor person|Merchant|Fisher|Samurai|Villager|Musician|Artisan|Sick person|Elder|Troubled family
Daikokuten|Jurojin|Ebisu|Hotei|Benzaiten|Fukurokuju|Bishamonten
The 8 squares around
The whole column
The whole row
Diagonally, up to 2 squares
The 4 adjacent squares
Up to 2 squares in 4 directions
Make everyone in town happy in a limited number of moves. The sign on each house shows the fortune it needs.
Choose a god and call them to an empty road square: that is 1 move. Every house in range receives their fortune.
A god already in town can walk 1 step to a neighboring road square for 1 move, and gives fortune again on arrival.
No fortune reaches the 8 squares around a god of poverty. Bring them within Bishamonten's range to drive them away first.
Finish in the fewest possible moves for Great fortune, or 1 move more for Good fortune.
Tap a square once to see the range, and tap it again to confirm.
Hover over a square to see the range, and click to confirm. Z: undo, R: restart, H: hint
Choose a god
This can't be solved from here. Try undoing a move.
No hint found. Try undoing a move.
No moves left. Undo a move or restart.
Great fortune!
Good fortune!
Fortune has reached the whole town
Cleared in {n} moves
Copied
God of poverty
Getting ready…
Happiness
When a merchant receives fortune, the town prospers and fortune spreads to fishers and artisans in the 8 squares around them.
Keep delivering fortune to build a combo. It carries over between towns, and 7 in a row starts a Great Fever: 1 extra move and double treasure for that town. A miss, undo, restart or hint ends the combo.
Saving a town earns treasure. Spend it to power up the gods, so their fortune reaches farther and they can walk farther.
Treasure
Power up gods
Great Fever!
{n} combo
Walks up to 2 steps per move
Privacy policy
Ad settings
Paused
Resume
Watch an ad for 1 more move
The ad could not be loaded
+1 move from an ad
Choose the god whose sign matches the signs on the houses.
Press the square under the finger. Fortune reaches the colored area.
Press it again to confirm!
Get the Android app on Google Play`);
add('es', 'Español', `
Los siete dioses que reparten fortuna
Empezar
Cómo jugar
Elegir pueblo
Pueblo {n}
Pueblo de hoy
Pueblo al azar
Movimientos
Deshacer
Reiniciar
Pista
Siguiente pueblo
Compartir resultado
Volver
Idioma
Sonido
Dinero y riqueza|Larga vida y salud|Buen negocio y buena pesca|Sonrisas y armonía familiar|Arte y talento|Salud y felicidad|Victoria y protección
Persona pobre|Comerciante|Pescador|Samurái|Aldeano|Músico|Artesano|Persona enferma|Persona mayor|Familia con problemas
Daikokuten|Jurojin|Ebisu|Hotei|Benzaiten|Fukurokuju|Bishamonten
Las 8 casillas de alrededor
Toda la columna
Toda la fila
En diagonal, hasta 2 casillas
Las 4 casillas contiguas
Hasta 2 casillas en 4 direcciones
Haz feliz a todo el pueblo con un número limitado de movimientos. La señal de cada casa muestra la fortuna que necesita.
Elige un dios y llámalo a una casilla de camino libre: cuesta 1 movimiento. Todas las casas a su alcance reciben su fortuna.
Un dios que ya está en el pueblo puede dar 1 paso a un camino contiguo por 1 movimiento, y vuelve a repartir fortuna al llegar.
La fortuna no llega a las 8 casillas que rodean al dios de la pobreza. Ponlo al alcance de Bishamonten para expulsarlo primero.
Con el mínimo de movimientos logras Gran fortuna; con 1 más, Buena fortuna.
Toca una casilla para ver el alcance y tócala otra vez para confirmar.
Pasa el ratón por una casilla para ver el alcance y haz clic para confirmar. Z: deshacer, R: reiniciar, H: pista
Elige un dios
Desde aquí no se puede resolver. Deshaz un movimiento.
No se encontró ninguna pista. Prueba a deshacer un movimiento.
No quedan movimientos. Deshaz uno o reinicia.
¡Gran fortuna!
¡Buena fortuna!
La fortuna ha llegado a todo el pueblo
Movimientos usados: {n}
Copiado
Dios de la pobreza
Preparando…
Felicidad
Cuando un comerciante recibe fortuna, el pueblo prospera y la fortuna se extiende a los pescadores y artesanos de las 8 casillas de alrededor.
Reparte fortuna sin fallar para crear un combo. Continúa de un pueblo a otro, y con 7 seguidos llega la Gran fiebre: 1 movimiento extra y el doble de tesoros en ese pueblo. Fallar, deshacer, reiniciar o pedir una pista corta el combo.
Al salvar un pueblo ganas tesoros. Úsalos para mejorar a los dioses: su fortuna llegará más lejos y podrán caminar más.
Tesoros
Mejorar dioses
¡Gran fiebre!
Combo de {n}
Camina hasta 2 pasos por movimiento
Política de privacidad
Ajustes de anuncios
En pausa
Continuar
Ver un anuncio para 1 movimiento más
No se pudo cargar el anuncio
+1 movimiento por un anuncio
Elige el dios cuyo símbolo coincide con el de las casas.
Pulsa la casilla que señala el dedo. La fortuna llega a la zona coloreada.
¡Púlsala otra vez para confirmar!
Consigue la app para Android en Google Play`);
add('pt', 'Português', `
Os sete deuses que espalham a sorte
Começar
Como jogar
Escolher vila
Vila {n}
Vila de hoje
Vila aleatória
Jogadas
Desfazer
Recomeçar
Dica
Próxima vila
Compartilhar resultado
Voltar
Idioma
Som
Dinheiro e riqueza|Vida longa e saúde|Bons negócios e boa pesca|Sorrisos e harmonia familiar|Arte e talento|Saúde e felicidade|Vitória e proteção
Pessoa pobre|Comerciante|Pescador|Samurai|Aldeão|Músico|Artesão|Pessoa doente|Pessoa idosa|Família com problemas
Daikokuten|Jurojin|Ebisu|Hotei|Benzaiten|Fukurokuju|Bishamonten
As 8 casas ao redor
A coluna inteira
A linha inteira
Na diagonal, até 2 casas
As 4 casas vizinhas
Até 2 casas em 4 direções
Faça toda a vila feliz com um número limitado de jogadas. O sinal em cada moradia mostra a sorte de que ela precisa.
Escolha um deus e chame-o para um caminho livre: isso custa 1 jogada. Todas as moradias ao alcance recebem a sorte dele.
Um deus que já está na vila pode dar 1 passo até um caminho vizinho por 1 jogada, e espalha sorte de novo ao chegar.
A sorte não chega às 8 casas ao redor do deus da pobreza. Coloque-o ao alcance de Bishamonten para expulsá-lo primeiro.
Com o mínimo de jogadas você ganha Grande sorte; com 1 a mais, Boa sorte.
Toque numa casa para ver o alcance e toque de novo para confirmar.
Passe o mouse sobre uma casa para ver o alcance e clique para confirmar. Z: desfazer, R: recomeçar, H: dica
Escolha um deus
Não dá para resolver a partir daqui. Desfaça uma jogada.
Nenhuma dica encontrada. Tente desfazer uma jogada.
As jogadas acabaram. Desfaça uma ou recomece.
Grande sorte!
Boa sorte!
A sorte chegou à vila inteira
Jogadas usadas: {n}
Copiado
Deus da pobreza
Preparando…
Felicidade
Quando um comerciante recebe sorte, a vila prospera e a sorte se espalha para os pescadores e artesãos nas 8 casas ao redor.
Continue levando sorte para formar um combo. Ele segue de uma vila para outra, e 7 seguidos iniciam a Grande Febre: 1 jogada extra e tesouros em dobro naquela vila. Errar, desfazer, recomeçar ou pedir dica encerra o combo.
Ao salvar uma vila você ganha tesouros. Use-os para fortalecer os deuses: a sorte deles chega mais longe e eles andam mais.
Tesouros
Fortalecer deuses
Grande Febre!
Combo de {n}
Anda até 2 passos por jogada
Política de privacidade
Configurações de anúncios
Pausado
Continuar
Ver um anúncio para ganhar 1 jogada
Não foi possível carregar o anúncio
+1 jogada por anúncio
Escolha o deus cujo símbolo é igual ao das moradias.
Toque na casa indicada pelo dedo. A sorte chega à área colorida.
Toque de novo para confirmar!
Baixe o app para Android no Google Play`);
add('de', 'Deutsch', `
Die sieben Glücksgötter: Glück für alle
Starten
Spielanleitung
Dorf wählen
Dorf {n}
Dorf des Tages
Zufälliges Dorf
Züge übrig
Rückgängig
Neu starten
Tipp
Nächstes Dorf
Ergebnis teilen
Zurück
Sprache
Ton
Geld und Reichtum|Langes Leben und Gesundheit|Gute Geschäfte und reicher Fang|Lachen und Familienglück|Kunst und Talent|Gesundheit und Glück|Sieg und Schutz
Armer Mensch|Händler|Fischer|Samurai|Dorfbewohner|Musiker|Handwerker|Kranker Mensch|Alter Mensch|Familie mit Sorgen
Daikokuten|Jurojin|Ebisu|Hotei|Benzaiten|Fukurokuju|Bishamonten
Die 8 Felder ringsum
Die ganze Spalte
Die ganze Reihe
Diagonal bis zu 2 Felder
Die 4 Nachbarfelder
Bis zu 2 Felder in 4 Richtungen
Mach mit begrenzten Zügen das ganze Dorf glücklich. Das Zeichen am Haus zeigt, welches Glück dort fehlt.
Wähle einen Gott und rufe ihn auf ein freies Wegfeld: Das kostet 1 Zug. Alle Häuser in Reichweite erhalten sein Glück.
Ein Gott im Dorf kann für 1 Zug einen Schritt auf ein benachbartes Wegfeld gehen und verteilt dort erneut Glück.
Die 8 Felder um einen Armutsgott erreicht kein Glück. Vertreibe ihn zuerst, indem du ihn in Bishamontens Reichweite bringst.
Mit möglichst wenigen Zügen gibt es Großes Glück, mit 1 Zug mehr Gutes Glück.
Tippe einmal auf ein Feld, um die Reichweite zu sehen, und noch einmal zum Bestätigen.
Zeige auf ein Feld, um die Reichweite zu sehen, und klicke zum Bestätigen. Z: rückgängig, R: neu starten, H: Tipp
Wähle einen Gott
Von hier aus ist es nicht lösbar. Nimm einen Zug zurück.
Kein Tipp gefunden. Nimm versuchsweise einen Zug zurück.
Keine Züge mehr. Nimm einen zurück oder starte neu.
Großes Glück!
Gutes Glück!
Das Glück hat das ganze Dorf erreicht
Benötigte Züge: {n}
Kopiert
Armutsgott
Wird vorbereitet…
Zufriedenheit
Erhält ein Händler Glück, blüht das Dorf auf, und das Glück springt auf Fischer und Handwerker in den 8 Feldern ringsum über.
Verteile ohne Fehlzug Glück, um eine Kombo aufzubauen. Sie läuft über Dörfer hinweg weiter; 7 in Folge lösen das Große Fieber aus: 1 Zug extra und doppelte Schätze in diesem Dorf. Fehlzug, Rückgängig, Neustart oder Tipp beenden die Kombo.
Für jedes gerettete Dorf gibt es Schätze. Damit stärkst du die Götter: Ihr Glück reicht weiter, und sie können weiter gehen.
Schätze
Götter stärken
Großes Fieber!
{n}er-Kombo
Geht bis zu 2 Schritte pro Zug
Datenschutzerklärung
Werbeeinstellungen
Pause
Weiter
Werbung ansehen für 1 Zug mehr
Die Werbung konnte nicht geladen werden
+1 Zug durch Werbung
Wähle den Gott, dessen Zeichen zu den Zeichen an den Häusern passt.
Drücke auf das Feld unter dem Finger. Das Glück erreicht den farbigen Bereich.
Drücke noch einmal zum Bestätigen!
Android-App bei Google Play holen`);
add('fr', 'Français', `
Les sept dieux qui sèment le bonheur
Commencer
Comment jouer
Choisir un village
Village {n}
Village du jour
Village au hasard
Coups restants
Annuler
Recommencer
Indice
Village suivant
Partager le résultat
Retour
Langue
Son
Argent et richesse|Longue vie et santé|Bonnes affaires et bonne pêche|Sourires et harmonie familiale|Art et talent|Santé et bonheur|Victoire et protection
Personne pauvre|Marchand|Pêcheur|Samouraï|Villageois|Musicien|Artisan|Personne malade|Personne âgée|Famille en difficulté
Daikokuten|Jurojin|Ebisu|Hotei|Benzaiten|Fukurokuju|Bishamonten
Les 8 cases autour
Toute la colonne
Toute la ligne
En diagonale, jusqu'à 2 cases
Les 4 cases voisines
Jusqu'à 2 cases dans 4 directions
Rendez tout le village heureux en un nombre limité de coups. Le signe sur chaque maison indique le bienfait attendu.
Choisissez un dieu et appelez-le sur une case de chemin libre : cela coûte 1 coup. Toutes les maisons à portée reçoivent son bienfait.
Un dieu déjà présent peut faire 1 pas vers un chemin voisin pour 1 coup, et il répand de nouveau ses bienfaits en arrivant.
Aucun bienfait n'atteint les 8 cases autour du dieu de la pauvreté. Placez-le à portée de Bishamonten pour le chasser d'abord.
Avec le minimum de coups, c'est la Grande chance ; avec 1 coup de plus, la Bonne chance.
Touchez une case pour voir la portée, puis touchez-la encore pour confirmer.
Survolez une case pour voir la portée et cliquez pour confirmer. Z : annuler, R : recommencer, H : indice
Choisissez un dieu
Impossible de réussir à partir d'ici. Annulez un coup.
Aucun indice trouvé. Essayez d'annuler un coup.
Plus de coups. Annulez-en un ou recommencez.
Grande chance !
Bonne chance !
Le bonheur a gagné tout le village
Coups joués : {n}
Copié
Dieu de la pauvreté
Préparation…
Bonheur
Quand un marchand reçoit un bienfait, le village prospère et le bienfait s'étend aux pêcheurs et aux artisans des 8 cases autour.
Enchaînez les bienfaits pour former un combo. Il continue d'un village à l'autre, et 7 d'affilée déclenchent la Grande fièvre : 1 coup en plus et trésors doublés pour ce village. Un coup manqué, une annulation, un nouveau départ ou un indice y met fin.
Sauver un village rapporte des trésors. Dépensez-les pour renforcer les dieux : leurs bienfaits vont plus loin et ils marchent plus loin.
Trésors
Renforcer les dieux
Grande fièvre !
Combo de {n}
Marche jusqu'à 2 pas par coup
Politique de confidentialité
Paramètres des annonces
En pause
Reprendre
Voir une annonce pour 1 coup de plus
Impossible de charger l'annonce
+1 coup grâce à une annonce
Choisissez le dieu dont le signe correspond à celui des maisons.
Appuyez sur la case montrée par le doigt. Le bienfait atteint la zone colorée.
Appuyez encore une fois pour confirmer !
Obtenir l'appli Android sur Google Play`);
add('it', 'Italiano', `
I sette dèi che portano fortuna
Inizia
Come si gioca
Scegli il villaggio
Villaggio {n}
Villaggio di oggi
Villaggio casuale
Mosse rimaste
Annulla
Ricomincia
Aiuto
Prossimo villaggio
Condividi il risultato
Indietro
Lingua
Audio
Denaro e ricchezza|Lunga vita e salute|Buoni affari e buona pesca|Sorrisi e armonia in famiglia|Arte e talento|Salute e felicità|Vittoria e protezione
Persona povera|Mercante|Pescatore|Samurai|Paesano|Musicista|Artigiano|Persona malata|Persona anziana|Famiglia in difficoltà
Daikokuten|Jurojin|Ebisu|Hotei|Benzaiten|Fukurokuju|Bishamonten
Le 8 caselle intorno
Tutta la colonna
Tutta la riga
In diagonale, fino a 2 caselle
Le 4 caselle adiacenti
Fino a 2 caselle in 4 direzioni
Rendi felice tutto il villaggio con un numero limitato di mosse. Il segno su ogni casa indica la fortuna che le serve.
Scegli un dio e chiamalo su una casella di strada libera: costa 1 mossa. Tutte le case raggiunte ricevono la sua fortuna.
Un dio già nel villaggio può fare 1 passo su una strada adiacente con 1 mossa, e all'arrivo dona di nuovo fortuna.
La fortuna non raggiunge le 8 caselle intorno al dio della povertà. Portalo nel raggio di Bishamonten per scacciarlo prima.
Con il minimo di mosse ottieni Grande fortuna, con 1 in più Buona fortuna.
Tocca una casella per vedere il raggio, toccala di nuovo per confermare.
Passa il mouse su una casella per vedere il raggio e fai clic per confermare. Z: annulla, R: ricomincia, H: aiuto
Scegli un dio
Da qui non si può risolvere. Annulla una mossa.
Nessun aiuto trovato. Prova ad annullare una mossa.
Mosse finite. Annullane una o ricomincia.
Grande fortuna!
Buona fortuna!
La fortuna ha raggiunto tutto il villaggio
Mosse usate: {n}
Copiato
Dio della povertà
Preparazione…
Felicità
Quando un mercante riceve fortuna, il villaggio prospera e la fortuna si estende ai pescatori e agli artigiani nelle 8 caselle intorno.
Continua a donare fortuna per creare una combo. Prosegue da un villaggio all'altro e con 7 di fila parte la Grande febbre: 1 mossa in più e tesori doppi in quel villaggio. Un colpo a vuoto, annullare, ricominciare o chiedere aiuto la interrompe.
Salvando un villaggio ottieni tesori. Usali per potenziare gli dèi: la loro fortuna arriva più lontano e camminano di più.
Tesori
Potenzia gli dèi
Grande febbre!
Combo da {n}
Cammina fino a 2 passi per mossa
Informativa sulla privacy
Impostazioni annunci
In pausa
Riprendi
Guarda un annuncio per 1 mossa in più
Impossibile caricare l'annuncio
+1 mossa da un annuncio
Scegli il dio con lo stesso segno delle case.
Premi la casella indicata dal dito. La fortuna raggiunge la zona colorata.
Premila di nuovo per confermare!
Scarica l'app Android su Google Play`);
add('ko', '한국어', `
일곱 복신의 복 나누기
시작하기
게임 방법
마을 고르기
{n}번째 마을
오늘의 마을
무작위 마을
남은 수
한 수 무르기
다시 하기
힌트
다음 마을
결과 공유
뒤로
언어
소리
금전운·재물운|장수·건강|사업 번창·풍어|웃음·가정 화목|예술·재능|건강·행복|승부운·액막이
가난한 사람|상인|어부|무사|마을 사람|음악가|장인|아픈 사람|어르신|고민 있는 가족
다이코쿠텐|주로진|에비스|호테이|벤자이텐|후쿠로쿠주|비샤몬텐
주변 8칸
세로 한 줄 전체
가로 한 줄 전체
대각선 2칸까지
상하좌우 옆 칸
상하좌우 2칸까지
정해진 수 안에 마을 사람 모두의 소원을 들어주세요. 집에 붙은 표시가 필요한 복입니다.
신을 골라 빈 길로 부르면 1수입니다. 범위 안의 모든 집에 복을 나눠 줍니다.
마을에 있는 신은 1수로 옆 길로 한 걸음 걸을 수 있고, 도착한 곳에서 다시 복을 나눠 줍니다.
가난신 주변 8칸에는 복이 닿지 않습니다. 비샤몬텐의 범위 안에 넣어 먼저 쫓아내세요.
최소 수로 끝내면 대길, 1수 더 쓰면 길입니다.
칸을 한 번 누르면 범위가 보이고, 한 번 더 누르면 결정됩니다.
칸 위에 마우스를 올리면 범위가 보이고, 클릭하면 결정됩니다. Z: 무르기, R: 다시 하기, H: 힌트
신을 골라 주세요
이대로는 풀 수 없습니다. 한 수 물러 보세요.
힌트를 찾지 못했습니다. 한 수 물러 보세요.
남은 수가 없습니다. 한 수 무르거나 다시 하세요.
대길!
길!
온 마을에 복이 닿았습니다
{n}수로 완료
복사했습니다
가난신
준비 중…
행복도
상인에게 복이 닿으면 마을이 번성해, 주변 8칸의 어부와 장인에게도 복이 퍼집니다.
복을 계속 전하면 콤보가 쌓입니다. 마을이 바뀌어도 이어지며, 7연속이면 대피버! 1수가 늘고 그 마을의 보물이 2배가 됩니다. 헛수, 무르기, 다시 하기, 힌트를 쓰면 끊깁니다.
마을을 구하면 보물을 얻습니다. 보물로 신을 강화하면 복이 닿는 범위가 넓어지고 더 멀리 걸을 수 있습니다.
보물
신 강화
대피버!
{n}콤보
1수로 2걸음까지 이동
개인정보처리방침
광고 설정
일시 정지
계속하기
광고 보고 1수 늘리기
광고를 불러오지 못했습니다
광고로 +1수
집의 표시와 같은 복을 가진 신을 고르세요.
손가락이 가리키는 칸을 누르세요. 색칠된 범위에 복이 닿습니다.
한 번 더 누르면 결정됩니다!
Google Play에서 Android 앱 받기`);
add('zh-Hant', '繁體中文', `
七福神送福記
開始
玩法說明
選擇城鎮
第{n}鎮
今日城鎮
隨機城鎮
剩餘步數
退回一步
重新開始
提示
下一鎮
分享結果
返回
語言
聲音
金運、財運|長壽、健康|生意興隆、漁獲豐收|笑容、家庭圓滿|藝術、才能|健康、幸福|勝負運、除厄
窮困的人|商人|漁夫|武士|村民|音樂家|工匠|病人|長者|煩惱的家庭
大黑天|壽老人|惠比壽|布袋|辯才天|福祿壽|毘沙門天
周圍8格
整個直行
整個橫列
斜向2格以內
上下左右相鄰格
上下左右2格以內
在有限的步數內,實現全鎮居民的願望。房子上的標記就是他們需要的福氣。
選一位神明,請到空的道路上,算1步。範圍內的房子都會得到福氣。
已在鎮上的神明可以用1步走到相鄰的道路,抵達後會再次送福。
窮神周圍8格收不到福氣。先讓窮神進入毘沙門天的範圍,把他趕走。
用最少步數完成是大吉,多1步則是吉。
點一下格子查看範圍,再點一下確認。
將滑鼠移到格子上查看範圍,點擊確認。Z:退回一步,R:重新開始,H:提示
請選擇一位神明
這樣下去無法完成,請退回一步。
找不到提示,請試著退回一步。
步數用完了。請退回一步或重新開始。
大吉!
吉!
福氣已送達全鎮
{n}步完成
已複製
窮神
準備中…
幸福度
商人得到福氣後,城鎮會繁榮起來,周圍8格的漁夫和工匠也會得到福氣。
持續送出福氣就會累積連擊,換城鎮也不中斷。連續7次觸發大狂熱!多1步,該鎮的寶物加倍。落空、退回一步、重新開始或使用提示都會中斷連擊。
拯救城鎮可獲得寶物。用寶物強化神明,福氣範圍會變大,也能走得更遠。
寶物
強化神明
大狂熱!
{n}連擊
1步可走2格以內
隱私權政策
廣告設定
暫停
繼續
看廣告增加1步
無法載入廣告
看廣告+1步
選擇和房子標記相同的神明。
按下手指所指的格子。福氣會送到有顏色的範圍。
再按一次就確定!
在 Google Play 取得 Android 版`);
add('id', 'Bahasa Indonesia', `
Tujuh Dewa Pembagi Keberuntungan
Mulai
Cara bermain
Pilih kota
Kota {n}
Kota hari ini
Kota acak
Sisa langkah
Urungkan
Ulangi
Petunjuk
Kota berikutnya
Bagikan hasil
Kembali
Bahasa
Suara
Uang dan kekayaan|Umur panjang dan kesehatan|Usaha laris dan tangkapan melimpah|Senyum dan keharmonisan keluarga|Seni dan bakat|Kesehatan dan kebahagiaan|Kemenangan dan perlindungan
Orang miskin|Pedagang|Nelayan|Samurai|Warga desa|Musisi|Perajin|Orang sakit|Lansia|Keluarga yang bermasalah
Daikokuten|Jurojin|Ebisu|Hotei|Benzaiten|Fukurokuju|Bishamonten
8 kotak di sekeliling
Seluruh kolom
Seluruh baris
Diagonal hingga 2 kotak
4 kotak di sebelah
Hingga 2 kotak ke 4 arah
Bahagiakan seluruh kota dengan langkah terbatas. Tanda di setiap rumah menunjukkan keberuntungan yang dibutuhkan.
Pilih dewa dan panggil ke jalan yang kosong: itu 1 langkah. Semua rumah dalam jangkauan menerima keberuntungannya.
Dewa yang sudah di kota bisa berjalan 1 kotak ke jalan di sebelahnya dengan 1 langkah, lalu membagikan keberuntungan lagi.
Keberuntungan tidak sampai ke 8 kotak di sekeliling dewa kemiskinan. Usir dulu dengan memasukkannya ke jangkauan Bishamonten.
Selesai dengan langkah paling sedikit berarti Sangat beruntung; lebih 1 langkah berarti Beruntung.
Ketuk kotak sekali untuk melihat jangkauan, ketuk lagi untuk memastikan.
Arahkan kursor ke kotak untuk melihat jangkauan, klik untuk memastikan. Z: urungkan, R: ulangi, H: petunjuk
Pilih dewa
Tidak bisa diselesaikan dari sini. Urungkan satu langkah.
Petunjuk tidak ditemukan. Coba urungkan satu langkah.
Langkah habis. Urungkan satu langkah atau ulangi.
Sangat beruntung!
Beruntung!
Keberuntungan sampai ke seluruh kota
Selesai dalam {n} langkah
Disalin
Dewa kemiskinan
Menyiapkan…
Kebahagiaan
Saat pedagang menerima keberuntungan, kota menjadi makmur dan keberuntungan menyebar ke nelayan dan perajin di 8 kotak sekelilingnya.
Terus bagikan keberuntungan untuk membuat kombo. Kombo berlanjut antarkota, dan 7 kali berturut-turut memicu Demam Besar: 1 langkah tambahan dan harta dua kali lipat di kota itu. Meleset, urungkan, ulangi, atau petunjuk memutus kombo.
Menyelamatkan kota memberimu harta. Gunakan untuk memperkuat para dewa agar jangkauan dan langkah mereka bertambah jauh.
Harta
Perkuat dewa
Demam Besar!
Kombo {n}
Berjalan hingga 2 kotak per langkah
Kebijakan privasi
Setelan iklan
Jeda
Lanjutkan
Tonton iklan untuk 1 langkah lagi
Iklan tidak dapat dimuat
+1 langkah dari iklan
Pilih dewa yang tandanya sama dengan tanda di rumah.
Tekan kotak yang ditunjuk jari. Keberuntungan sampai ke area berwarna.
Tekan sekali lagi untuk memastikan!
Dapatkan aplikasi Android di Google Play`);
add('ru', 'Русский', `
Семь богов, дарящих счастье
Начать
Как играть
Выбрать город
Город {n}
Город дня
Случайный город
Осталось ходов
Отменить ход
Заново
Подсказка
Следующий город
Поделиться результатом
Назад
Язык
Звук
Деньги и богатство|Долголетие и здоровье|Удачная торговля и богатый улов|Улыбки и лад в семье|Искусство и талант|Здоровье и счастье|Победа и защита
Бедняк|Торговец|Рыбак|Самурай|Крестьянин|Музыкант|Ремесленник|Больной|Старик|Семья в беде
Дайкокутэн|Дзюродзин|Эбису|Хотэй|Бэндзайтэн|Фукурокудзю|Бисямонтэн
8 клеток вокруг
Весь столбец
Весь ряд
По диагонали до 2 клеток
4 соседние клетки
До 2 клеток в 4 стороны
Сделайте счастливым весь город за ограниченное число ходов. Знак на доме показывает, какое счастье ему нужно.
Выберите бога и призовите его на свободную дорогу — это 1 ход. Все дома в зоне действия получат его дар.
Бог, который уже в городе, может за 1 ход перейти на соседнюю дорогу и снова раздать счастье.
Счастье не доходит до 8 клеток вокруг бога бедности. Сначала прогоните его: он должен попасть в зону действия Бисямонтэна.
За наименьшее число ходов — «Большая удача», на 1 ход больше — «Удача».
Коснитесь клетки, чтобы увидеть зону действия, и коснитесь ещё раз, чтобы подтвердить.
Наведите курсор на клетку, чтобы увидеть зону действия, и щёлкните для подтверждения. Z — отменить, R — заново, H — подсказка
Выберите бога
Отсюда решить нельзя. Отмените ход.
Подсказка не найдена. Попробуйте отменить ход.
Ходы закончились. Отмените ход или начните заново.
Большая удача!
Удача!
Счастье пришло во весь город
Пройдено, ходов: {n}
Скопировано
Бог бедности
Подготовка…
Счастье
Когда счастье получает торговец, город расцветает, и оно передаётся рыбакам и ремесленникам на 8 клетках вокруг него.
Раздавайте счастье без промахов, чтобы копить комбо. Оно переходит из города в город, а 7 подряд запускают «Большой праздник»: 1 дополнительный ход и двойные сокровища в этом городе. Промах, отмена хода, начало заново или подсказка прерывают комбо.
За спасённый город вы получаете сокровища. Усиливайте на них богов: их дары достают дальше, а сами они ходят дальше.
Сокровища
Усилить богов
Большой праздник!
Комбо: {n}
Проходит до 2 клеток за ход
Политика конфиденциальности
Настройки рекламы
Пауза
Продолжить
Посмотреть рекламу: +1 ход
Не удалось загрузить рекламу
+1 ход за рекламу
Выберите бога, чей знак совпадает со знаками на домах.
Нажмите на клетку, куда указывает палец. Счастье дойдёт до цветной области.
Нажмите ещё раз, чтобы подтвердить!
Приложение для Android в Google Play`);
add('vi', 'Tiếng Việt', `
Bảy vị thần ban phúc
Bắt đầu
Cách chơi
Chọn thị trấn
Thị trấn {n}
Thị trấn hôm nay
Thị trấn ngẫu nhiên
Số lượt còn lại
Hoàn tác
Chơi lại
Gợi ý
Thị trấn tiếp theo
Chia sẻ kết quả
Quay lại
Ngôn ngữ
Âm thanh
Tiền tài và của cải|Trường thọ và sức khỏe|Buôn may bán đắt và được mùa cá|Nụ cười và gia đình hòa thuận|Nghệ thuật và tài năng|Sức khỏe và hạnh phúc|Chiến thắng và bảo hộ
Người nghèo|Thương nhân|Ngư dân|Võ sĩ samurai|Dân làng|Nhạc sĩ|Thợ thủ công|Người bệnh|Người cao tuổi|Gia đình đang lo âu
Daikokuten|Jurojin|Ebisu|Hotei|Benzaiten|Fukurokuju|Bishamonten
8 ô xung quanh
Cả cột dọc
Cả hàng ngang
Đường chéo, tối đa 2 ô
4 ô liền kề
Tối đa 2 ô theo 4 hướng
Mang hạnh phúc đến cả thị trấn trong số lượt có hạn. Ký hiệu trên mỗi nhà cho biết phúc lành họ cần.
Chọn một vị thần và mời đến ô đường trống: tốn 1 lượt. Mọi ngôi nhà trong phạm vi đều nhận được phúc.
Vị thần đã ở trong thị trấn có thể đi 1 bước sang ô đường bên cạnh với 1 lượt, và lại ban phúc khi đến nơi.
Phúc không đến được 8 ô quanh thần nghèo. Hãy đưa thần nghèo vào phạm vi của Bishamonten để xua đi trước.
Hoàn thành với ít lượt nhất là Đại cát, thêm 1 lượt là Cát.
Chạm một lần vào ô để xem phạm vi, chạm lần nữa để xác nhận.
Di chuột lên ô để xem phạm vi, nhấp để xác nhận. Z: hoàn tác, R: chơi lại, H: gợi ý
Hãy chọn một vị thần
Không thể giải từ đây. Hãy hoàn tác một lượt.
Không tìm thấy gợi ý. Hãy thử hoàn tác một lượt.
Đã hết lượt. Hãy hoàn tác hoặc chơi lại.
Đại cát!
Cát!
Phúc lành đã đến khắp thị trấn
Hoàn thành trong {n} lượt
Đã sao chép
Thần nghèo
Đang chuẩn bị…
Hạnh phúc
Khi thương nhân nhận được phúc, thị trấn phát triển và phúc lan sang ngư dân, thợ thủ công ở 8 ô xung quanh.
Liên tục ban phúc để tạo combo. Combo nối tiếp qua các thị trấn, đủ 7 lần liên tiếp sẽ có Đại náo nhiệt: thêm 1 lượt và gấp đôi báu vật ở thị trấn đó. Đi hụt, hoàn tác, chơi lại hoặc dùng gợi ý sẽ ngắt combo.
Cứu một thị trấn sẽ nhận được báu vật. Dùng báu vật để nâng cấp các vị thần: phúc lan xa hơn và đi được xa hơn.
Báu vật
Nâng cấp thần
Đại náo nhiệt!
Combo {n}
Đi tối đa 2 bước mỗi lượt
Chính sách quyền riêng tư
Cài đặt quảng cáo
Tạm dừng
Tiếp tục
Xem quảng cáo để thêm 1 lượt
Không tải được quảng cáo
+1 lượt nhờ quảng cáo
Hãy chọn vị thần có ký hiệu giống ký hiệu trên nhà.
Nhấn vào ô mà ngón tay đang chỉ. Phúc sẽ đến vùng được tô màu.
Nhấn lần nữa để xác nhận!
Tải ứng dụng Android trên Google Play`);
add('tr', 'Türkçe', `
Şans Dağıtan Yedi Tanrı
Başla
Nasıl oynanır
Kasaba seç
Kasaba {n}
Günün kasabası
Rastgele kasaba
Kalan hamle
Geri al
Baştan başla
İpucu
Sonraki kasaba
Sonucu paylaş
Geri
Dil
Ses
Para ve zenginlik|Uzun ömür ve sağlık|Bol kazanç ve bereketli av|Gülümseme ve aile huzuru|Sanat ve yetenek|Sağlık ve mutluluk|Zafer ve koruma
Yoksul|Tüccar|Balıkçı|Samuray|Köylü|Müzisyen|Zanaatkâr|Hasta|Yaşlı|Dertli aile
Daikokuten|Jurojin|Ebisu|Hotei|Benzaiten|Fukurokuju|Bishamonten
Çevredeki 8 kare
Bütün sütun
Bütün satır
Çaprazda 2 kareye kadar
Bitişik 4 kare
4 yönde 2 kareye kadar
Sınırlı hamleyle bütün kasabayı mutlu et. Evin üzerindeki işaret, ihtiyaç duyduğu şansı gösterir.
Bir tanrı seç ve boş bir yola çağır: bu 1 hamledir. Menzildeki bütün evler onun şansını alır.
Kasabadaki bir tanrı 1 hamleyle bitişik yola 1 adım yürüyebilir ve vardığı yerde yeniden şans dağıtır.
Yoksulluk tanrısının çevresindeki 8 kareye şans ulaşmaz. Önce onu Bishamonten'in menziline alarak kov.
En az hamleyle bitirirsen Büyük şans, 1 hamle fazlasıyla İyi şans kazanırsın.
Menzili görmek için kareye bir kez, onaylamak için bir kez daha dokun.
Menzili görmek için karenin üzerine gel, onaylamak için tıkla. Z: geri al, R: baştan başla, H: ipucu
Bir tanrı seç
Buradan çözülemez. Bir hamle geri al.
İpucu bulunamadı. Bir hamle geri almayı dene.
Hamle kalmadı. Geri al veya baştan başla.
Büyük şans!
İyi şans!
Şans bütün kasabaya ulaştı
{n} hamlede tamamlandı
Kopyalandı
Yoksulluk tanrısı
Hazırlanıyor…
Mutluluk
Bir tüccar şans aldığında kasaba gelişir ve şans, çevresindeki 8 karedeki balıkçılarla zanaatkârlara da yayılır.
Art arda şans dağıtarak kombo yap. Kombo kasabadan kasabaya sürer; üst üste 7 tanesi Büyük Coşku'yu başlatır: 1 ek hamle ve o kasabada iki kat hazine. Boşa giden hamle, geri alma, baştan başlama veya ipucu komboyu bitirir.
Kurtardığın kasabalardan hazine kazanırsın. Hazineyle tanrıları güçlendir: şansları daha uzağa ulaşır, kendileri de daha uzağa yürür.
Hazine
Tanrıları güçlendir
Büyük Coşku!
{n} kombo
Bir hamlede 2 adıma kadar yürür
Gizlilik politikası
Reklam ayarları
Duraklatıldı
Devam et
Reklam izle, 1 hamle kazan
Reklam yüklenemedi
Reklamla +1 hamle
İşareti evlerdekiyle aynı olan tanrıyı seç.
Parmağın gösterdiği kareye bas. Şans, renkli alana ulaşır.
Onaylamak için bir kez daha bas!
Android uygulamasını Google Play'den edinin`);
add('th', 'ไทย', `
เจ็ดเทพเจ้าแจกโชค
เริ่มเล่น
วิธีเล่น
เลือกเมือง
เมืองที่ {n}
เมืองของวันนี้
เมืองสุ่ม
ตาที่เหลือ
ย้อนหนึ่งตา
เริ่มใหม่
คำใบ้
เมืองถัดไป
แชร์ผลลัพธ์
กลับ
ภาษา
เสียง
เงินทองและความมั่งคั่ง|อายุยืนและสุขภาพ|ค้าขายรุ่งเรืองและจับปลาได้มาก|รอยยิ้มและครอบครัวปรองดอง|ศิลปะและพรสวรรค์|สุขภาพและความสุข|ชัยชนะและการคุ้มครอง
คนยากจน|พ่อค้า|ชาวประมง|ซามูไร|ชาวบ้าน|นักดนตรี|ช่างฝีมือ|คนป่วย|ผู้สูงอายุ|ครอบครัวที่มีปัญหา
ไดโกกุเท็น|จูโรจิน|เอบิสุ|โฮเทอิ|เบ็นไซเท็น|ฟุกุโรกุจุ|บิชามอนเท็น
8 ช่องรอบตัว
ทั้งแถวแนวตั้ง
ทั้งแถวแนวนอน
แนวทแยงไม่เกิน 2 ช่อง
4 ช่องที่ติดกัน
ไม่เกิน 2 ช่องใน 4 ทิศ
ทำให้ทุกคนในเมืองมีความสุขภายในจำนวนตาที่จำกัด เครื่องหมายบนบ้านคือโชคที่บ้านนั้นต้องการ
เลือกเทพเจ้าแล้วเชิญไปยังถนนที่ว่าง นับเป็น 1 ตา บ้านทุกหลังในระยะจะได้รับโชค
เทพเจ้าที่อยู่ในเมืองแล้วเดินไปถนนช่องติดกันได้ 1 ก้าวต่อ 1 ตา และจะแจกโชคอีกครั้งเมื่อไปถึง
โชคไปไม่ถึง 8 ช่องรอบเทพแห่งความยากจน ให้ไล่ออกไปก่อนโดยทำให้อยู่ในระยะของบิชามอนเท็น
ใช้จำนวนตาน้อยที่สุดจะได้โชคดีมาก ใช้มากกว่า 1 ตาจะได้โชคดี
แตะช่องหนึ่งครั้งเพื่อดูระยะ แตะอีกครั้งเพื่อยืนยัน
วางเมาส์บนช่องเพื่อดูระยะ คลิกเพื่อยืนยัน Z: ย้อน, R: เริ่มใหม่, H: คำใบ้
เลือกเทพเจ้า
จากตรงนี้แก้ไม่ได้แล้ว ลองย้อนหนึ่งตา
ไม่พบคำใบ้ ลองย้อนหนึ่งตา
หมดตาแล้ว ย้อนหนึ่งตาหรือเริ่มใหม่
โชคดีมาก!
โชคดี!
โชคไปถึงทั่วทั้งเมืองแล้ว
ผ่านใน {n} ตา
คัดลอกแล้ว
เทพแห่งความยากจน
กำลังเตรียม…
ความสุข
เมื่อพ่อค้าได้รับโชค เมืองจะรุ่งเรือง และโชคจะแผ่ไปถึงชาวประมงกับช่างฝีมือใน 8 ช่องรอบตัว
แจกโชคต่อเนื่องเพื่อสะสมคอมโบ คอมโบต่อข้ามเมืองได้ ครบ 7 ครั้งติดกันจะเกิดมหาฟีเวอร์ ได้เพิ่ม 1 ตาและสมบัติของเมืองนั้น 2 เท่า หากพลาด ย้อนตา เริ่มใหม่ หรือใช้คำใบ้ คอมโบจะขาด
ช่วยเมืองสำเร็จจะได้สมบัติ ใช้สมบัติเสริมพลังเทพเจ้าให้โชคไปได้ไกลขึ้นและเดินได้ไกลขึ้น
สมบัติ
เสริมพลังเทพเจ้า
มหาฟีเวอร์!
{n} คอมโบ
เดินได้สูงสุด 2 ก้าวต่อตา
นโยบายความเป็นส่วนตัว
การตั้งค่าโฆษณา
หยุดชั่วคราว
เล่นต่อ
ดูโฆษณาเพื่อเพิ่ม 1 ตา
โหลดโฆษณาไม่ได้
+1 ตาจากโฆษณา
เลือกเทพเจ้าที่มีเครื่องหมายตรงกับบ้าน
กดช่องที่นิ้วชี้อยู่ โชคจะไปถึงบริเวณที่มีสี
กดอีกครั้งเพื่อยืนยัน!
รับแอป Android ที่ Google Play`);
add('ar', 'العربية', `
آلهة الحظ السبعة: ناشرو السعادة
ابدأ
طريقة اللعب
اختر بلدة
البلدة {n}
بلدة اليوم
بلدة عشوائية
النقلات المتبقية
تراجع
إعادة
تلميح
البلدة التالية
شارك النتيجة
رجوع
اللغة
الصوت
المال والثروة|طول العمر والصحة|ازدهار التجارة ووفرة الصيد|الابتسامة ووئام الأسرة|الفن والموهبة|الصحة والسعادة|النصر والحماية
فقير|تاجر|صياد سمك|ساموراي|قروي|موسيقي|حِرفي|مريض|مسنّ|أسرة مهمومة
دايكوكوتين|جوروجين|إيبيسو|هوتي|بنزايتن|فوكوروكوجو|بيشامونتين
المربعات الثمانية المحيطة
العمود كله
الصف كله
قطريًا حتى مربعين
المربعات الأربعة المجاورة
حتى مربعين في 4 اتجاهات
أسعد البلدة كلها بعدد محدود من النقلات. العلامة على كل بيت تبيّن الحظ الذي يحتاجه.
اختر إلهًا واستدعه إلى طريق خالٍ، وهذا يكلّف نقلة واحدة. كل البيوت ضمن مداه تنال حظه.
الإله الموجود في البلدة يمكنه أن يخطو إلى طريق مجاور بنقلة واحدة، فيوزّع الحظ من جديد عند وصوله.
لا يصل الحظ إلى المربعات الثمانية حول إله الفقر. اطرده أولًا بجعله ضمن مدى بيشامونتين.
بأقل عدد من النقلات تنال حظًا عظيمًا، وبزيادة نقلة واحدة تنال حظًا طيبًا.
المس المربع مرة لترى المدى، والمسه ثانية للتأكيد.
مرّر المؤشر فوق المربع لترى المدى، وانقر للتأكيد. Z: تراجع، R: إعادة، H: تلميح
اختر إلهًا
لا يمكن الحل من هنا. تراجع عن نقلة.
لم نجد تلميحًا. جرّب التراجع عن نقلة.
انتهت النقلات. تراجع عن نقلة أو أعد المحاولة.
حظ عظيم!
حظ طيب!
وصل الحظ إلى البلدة كلها
عدد النقلات: {n}
تم النسخ
إله الفقر
جارٍ التحضير…
السعادة
عندما ينال التاجر الحظ تزدهر البلدة، فينتشر الحظ إلى الصيادين والحِرفيين في المربعات الثمانية حوله.
واصل توزيع الحظ لتصنع سلسلة تستمر من بلدة إلى أخرى. سبع مرات متتالية تطلق الحماسة الكبرى: نقلة إضافية وكنوز مضاعفة في تلك البلدة. النقلة الضائعة أو التراجع أو الإعادة أو التلميح يقطع السلسلة.
إنقاذ بلدة يمنحك كنوزًا. استخدمها لتقوية الآلهة، فيصل حظهم إلى أبعد ويمشون مسافة أطول.
الكنوز
تقوية الآلهة
الحماسة الكبرى!
سلسلة {n}
يمشي حتى خطوتين في النقلة
سياسة الخصوصية
إعدادات الإعلانات
إيقاف مؤقت
متابعة
شاهد إعلانًا لتحصل على نقلة إضافية
تعذّر تحميل الإعلان
نقلة إضافية من إعلان
اختر الإله الذي تطابق علامته علامات البيوت.
اضغط المربع الذي يشير إليه الإصبع. يصل الحظ إلى المنطقة الملوّنة.
اضغط مرة أخرى للتأكيد!
احصل على تطبيق Android من Google Play`);
add('hi', 'हिन्दी', `
सौभाग्य बाँटने वाले सात देवता
शुरू करें
कैसे खेलें
नगर चुनें
नगर {n}
आज का नगर
कोई भी नगर
बची चालें
चाल वापस लें
फिर से शुरू करें
संकेत
अगला नगर
नतीजा साझा करें
वापस
भाषा
ध्वनि
धन और समृद्धि|लंबी उम्र और स्वास्थ्य|अच्छा व्यापार और भरपूर मछली|मुस्कान और पारिवारिक सुख|कला और प्रतिभा|स्वास्थ्य और खुशी|विजय और रक्षा
गरीब|व्यापारी|मछुआरा|समुराई|ग्रामीण|संगीतकार|कारीगर|बीमार|बुज़ुर्ग|परेशान परिवार
दाइकोकुतेन|जुरोजिन|एबिसु|होतेइ|बेनज़ाइतेन|फ़ुकुरोकुजु|बिशामोनतेन
आसपास के 8 खाने
पूरा स्तंभ
पूरी पंक्ति
तिरछे 2 खानों तक
सटे हुए 4 खाने
4 दिशाओं में 2 खानों तक
सीमित चालों में पूरे नगर को खुश करें। घर पर लगा चिह्न बताता है कि उसे कौन-सा सौभाग्य चाहिए।
एक देवता चुनें और खाली रास्ते पर बुलाएँ, यह 1 चाल है। पहुँच में आने वाले सभी घरों को सौभाग्य मिलता है।
नगर में मौजूद देवता 1 चाल में सटे हुए रास्ते पर 1 कदम चल सकते हैं और पहुँचकर फिर सौभाग्य बाँटते हैं।
दरिद्रता के देवता के आसपास के 8 खानों में सौभाग्य नहीं पहुँचता। पहले उन्हें बिशामोनतेन की पहुँच में लाकर भगाएँ।
सबसे कम चालों में पूरा करने पर महासौभाग्य, 1 चाल ज़्यादा होने पर सौभाग्य मिलता है।
पहुँच देखने के लिए खाने पर एक बार टैप करें, पक्का करने के लिए दोबारा टैप करें।
पहुँच देखने के लिए खाने पर माउस ले जाएँ, पक्का करने के लिए क्लिक करें। Z: चाल वापस, R: फिर से शुरू, H: संकेत
एक देवता चुनें
यहाँ से हल नहीं हो सकता। एक चाल वापस लें।
संकेत नहीं मिला। एक चाल वापस लेकर देखें।
चालें खत्म हो गईं। एक चाल वापस लें या फिर से शुरू करें।
महासौभाग्य!
सौभाग्य!
पूरे नगर में सौभाग्य पहुँच गया
{n} चालों में पूरा
कॉपी हो गया
दरिद्रता के देवता
तैयारी हो रही है…
खुशहाली
व्यापारी को सौभाग्य मिलने पर नगर फलता-फूलता है और आसपास के 8 खानों के मछुआरों और कारीगरों तक भी सौभाग्य फैलता है।
लगातार सौभाग्य बाँटने से कॉम्बो बनता है। यह एक नगर से दूसरे नगर तक चलता है, और लगातार 7 पर महाउत्सव शुरू होता है: 1 अतिरिक्त चाल और उस नगर का दोगुना खज़ाना। खाली चाल, चाल वापस लेने, फिर से शुरू करने या संकेत से कॉम्बो टूट जाता है।
नगर को बचाने पर खज़ाना मिलता है। उससे देवताओं को शक्तिशाली बनाएँ, ताकि उनका सौभाग्य दूर तक पहुँचे और वे दूर तक चल सकें।
खज़ाना
देवताओं की शक्ति बढ़ाएँ
महाउत्सव!
{n} कॉम्बो
1 चाल में 2 कदम तक चलते हैं
गोपनीयता नीति
विज्ञापन सेटिंग
रुका हुआ
जारी रखें
विज्ञापन देखकर 1 चाल पाएँ
विज्ञापन लोड नहीं हो सका
विज्ञापन से +1 चाल
वह देवता चुनें जिनका चिह्न घरों के चिह्न से मिलता है।
उँगली वाले खाने को दबाएँ। सौभाग्य रंगीन हिस्से तक पहुँचता है।
पक्का करने के लिए फिर से दबाएँ!
Google Play से Android ऐप पाएँ`);
add('bn', 'বাংলা', `
সৌভাগ্য বিলানো সাত দেবতা
শুরু করুন
খেলার নিয়ম
শহর বেছে নিন
শহর {n}
আজকের শহর
যেকোনো শহর
বাকি চাল
চাল ফেরত
আবার শুরু
ইঙ্গিত
পরের শহর
ফলাফল শেয়ার করুন
ফিরে যান
ভাষা
শব্দ
অর্থ ও সম্পদ|দীর্ঘায়ু ও স্বাস্থ্য|ভালো ব্যবসা ও প্রচুর মাছ|হাসি ও পারিবারিক শান্তি|শিল্প ও প্রতিভা|স্বাস্থ্য ও সুখ|বিজয় ও সুরক্ষা
গরিব|বণিক|জেলে|সামুরাই|গ্রামবাসী|সঙ্গীতশিল্পী|কারিগর|অসুস্থ|প্রবীণ|চিন্তিত পরিবার
দাইকোকুতেন|জুরোজিন|এবিসু|হোতেই|বেনজাইতেন|ফুকুরোকুজু|বিশামোনতেন
চারপাশের ৮টি ঘর
পুরো কলাম
পুরো সারি
কোনাকুনি ২ ঘর পর্যন্ত
পাশের ৪টি ঘর
৪ দিকে ২ ঘর পর্যন্ত
সীমিত চালে পুরো শহরকে সুখী করুন। বাড়ির চিহ্নটি দেখায় তাদের কোন সৌভাগ্য দরকার।
একজন দেবতা বেছে ফাঁকা রাস্তায় ডাকুন, এতে ১ চাল লাগে। নাগালের সব বাড়ি তাঁর সৌভাগ্য পায়।
শহরে থাকা দেবতা ১ চালে পাশের রাস্তায় ১ পা হাঁটতে পারেন এবং পৌঁছে আবার সৌভাগ্য বিলান।
দারিদ্র্যের দেবতার চারপাশের ৮টি ঘরে সৌভাগ্য পৌঁছায় না। আগে তাঁকে বিশামোনতেনের নাগালে এনে তাড়ান।
সবচেয়ে কম চালে শেষ করলে মহাসৌভাগ্য, ১ চাল বেশি লাগলে সৌভাগ্য।
নাগাল দেখতে ঘরে একবার ট্যাপ করুন, নিশ্চিত করতে আবার ট্যাপ করুন।
নাগাল দেখতে ঘরের ওপর মাউস রাখুন, নিশ্চিত করতে ক্লিক করুন। Z: চাল ফেরত, R: আবার শুরু, H: ইঙ্গিত
একজন দেবতা বেছে নিন
এখান থেকে সমাধান সম্ভব নয়। একটি চাল ফেরত নিন।
ইঙ্গিত পাওয়া যায়নি। একটি চাল ফেরত নিয়ে দেখুন।
চাল শেষ। একটি চাল ফেরত নিন বা আবার শুরু করুন।
মহাসৌভাগ্য!
সৌভাগ্য!
পুরো শহরে সৌভাগ্য পৌঁছে গেছে
{n} চালে সম্পূর্ণ
কপি হয়েছে
দারিদ্র্যের দেবতা
প্রস্তুত হচ্ছে…
সুখ
বণিক সৌভাগ্য পেলে শহর সমৃদ্ধ হয়, আর চারপাশের ৮টি ঘরের জেলে ও কারিগরদের কাছেও সৌভাগ্য ছড়ায়।
পরপর সৌভাগ্য বিলিয়ে কম্বো গড়ুন। কম্বো এক শহর থেকে আরেক শহরে চলে, আর টানা ৭ বার হলে মহোৎসব শুরু: ১টি বাড়তি চাল ও সেই শহরে দ্বিগুণ রত্ন। বৃথা চাল, চাল ফেরত, আবার শুরু বা ইঙ্গিত নিলে কম্বো ভাঙে।
শহর বাঁচালে রত্ন পাবেন। রত্ন দিয়ে দেবতাদের শক্তি বাড়ালে সৌভাগ্য আরও দূরে পৌঁছায় এবং তাঁরা আরও দূরে হাঁটতে পারেন।
রত্ন
দেবতার শক্তি বাড়ান
মহোৎসব!
{n} কম্বো
১ চালে ২ পা পর্যন্ত হাঁটেন
গোপনীয়তা নীতি
বিজ্ঞাপন সেটিংস
বিরতি
চালিয়ে যান
বিজ্ঞাপন দেখে ১টি চাল পান
বিজ্ঞাপন লোড করা যায়নি
বিজ্ঞাপন থেকে +১ চাল
যে দেবতার চিহ্ন বাড়ির চিহ্নের সঙ্গে মেলে, তাঁকে বেছে নিন।
আঙুল যে ঘর দেখাচ্ছে সেটি চাপুন। রঙিন অংশে সৌভাগ্য পৌঁছায়।
নিশ্চিত করতে আবার চাপুন!
Google Play থেকে Android অ্যাপ নিন`);
add('ur', 'اردو', `
خوش قسمتی بانٹنے والے سات دیوتا
شروع کریں
کھیلنے کا طریقہ
قصبہ چنیں
قصبہ {n}
آج کا قصبہ
کوئی بھی قصبہ
باقی چالیں
چال واپس لیں
دوبارہ شروع کریں
اشارہ
اگلا قصبہ
نتیجہ شیئر کریں
واپس
زبان
آواز
دولت اور خوشحالی|لمبی عمر اور صحت|اچھا کاروبار اور خوب مچھلی|مسکراہٹ اور گھریلو سکون|فن اور ہنر|صحت اور خوشی|فتح اور حفاظت
غریب|تاجر|ماہی گیر|سامورائی|دیہاتی|موسیقار|کاریگر|بیمار|بزرگ|پریشان خاندان
دائیکوکوتین|جوروجین|ایبیسو|ہوتئی|بینزائتین|فوکوروکوجو|بیشامونتین
آس پاس کے 8 خانے
پورا کالم
پوری قطار
ترچھے 2 خانوں تک
ساتھ والے 4 خانے
4 سمتوں میں 2 خانوں تک
محدود چالوں میں پورے قصبے کو خوش کریں۔ گھر پر لگا نشان بتاتا ہے کہ اسے کون سی خوش قسمتی چاہیے۔
ایک دیوتا چنیں اور خالی راستے پر بلائیں، یہ 1 چال ہے۔ پہنچ میں آنے والے تمام گھروں کو خوش قسمتی ملتی ہے۔
قصبے میں موجود دیوتا 1 چال میں ساتھ والے راستے پر 1 قدم چل سکتا ہے اور پہنچ کر دوبارہ خوش قسمتی بانٹتا ہے۔
غربت کے دیوتا کے آس پاس کے 8 خانوں تک خوش قسمتی نہیں پہنچتی۔ پہلے اسے بیشامونتین کی پہنچ میں لا کر بھگائیں۔
سب سے کم چالوں میں مکمل کرنے پر بڑی خوش قسمتی، اور 1 چال زیادہ ہونے پر خوش قسمتی ملتی ہے۔
پہنچ دیکھنے کے لیے خانے پر ایک بار ٹیپ کریں، تصدیق کے لیے دوبارہ ٹیپ کریں۔
پہنچ دیکھنے کے لیے خانے پر ماؤس لے جائیں، تصدیق کے لیے کلک کریں۔ Z: چال واپس، R: دوبارہ شروع، H: اشارہ
ایک دیوتا چنیں
یہاں سے حل ممکن نہیں۔ ایک چال واپس لیں۔
اشارہ نہیں ملا۔ ایک چال واپس لے کر دیکھیں۔
چالیں ختم ہو گئیں۔ ایک چال واپس لیں یا دوبارہ شروع کریں۔
بڑی خوش قسمتی!
خوش قسمتی!
پورے قصبے تک خوش قسمتی پہنچ گئی
{n} چالوں میں مکمل
کاپی ہو گیا
غربت کا دیوتا
تیاری ہو رہی ہے…
خوشی
تاجر کو خوش قسمتی ملے تو قصبہ ترقی کرتا ہے اور آس پاس کے 8 خانوں کے ماہی گیروں اور کاریگروں تک بھی خوش قسمتی پھیلتی ہے۔
لگاتار خوش قسمتی بانٹنے سے کومبو بنتا ہے۔ یہ ایک قصبے سے دوسرے قصبے تک جاری رہتا ہے، اور لگاتار 7 پر بڑا جشن شروع ہوتا ہے: 1 اضافی چال اور اس قصبے کا دگنا خزانہ۔ خالی چال، چال واپس لینے، دوبارہ شروع کرنے یا اشارے سے کومبو ٹوٹ جاتا ہے۔
قصبہ بچانے پر خزانہ ملتا ہے۔ اس سے دیوتاؤں کی طاقت بڑھائیں تاکہ ان کی خوش قسمتی دور تک پہنچے اور وہ دور تک چل سکیں۔
خزانہ
دیوتاؤں کی طاقت بڑھائیں
بڑا جشن!
{n} کومبو
1 چال میں 2 قدم تک چلتا ہے
رازداری کی پالیسی
اشتہار کی ترتیبات
وقفہ
جاری رکھیں
اشتہار دیکھ کر 1 چال پائیں
اشتہار لوڈ نہیں ہو سکا
اشتہار سے +1 چال
وہ دیوتا چنیں جس کا نشان گھروں کے نشان جیسا ہو۔
انگلی والے خانے کو دبائیں۔ خوش قسمتی رنگین حصے تک پہنچتی ہے۔
تصدیق کے لیے دوبارہ دبائیں!
Google Play سے Android ایپ حاصل کریں`);
add('sw', 'Kiswahili', `
Miungu Saba Wagawa Bahati
Anza
Jinsi ya kucheza
Chagua mji
Mji wa {n}
Mji wa leo
Mji wowote
Hatua zilizobaki
Tendua
Anza upya
Dokezo
Mji unaofuata
Shiriki matokeo
Rudi
Lugha
Sauti
Pesa na utajiri|Maisha marefu na afya|Biashara njema na samaki wengi|Tabasamu na amani ya familia|Sanaa na kipaji|Afya na furaha|Ushindi na ulinzi
Maskini|Mfanyabiashara|Mvuvi|Samurai|Mwanakijiji|Mwanamuziki|Fundi|Mgonjwa|Mzee|Familia yenye shida
Daikokuten|Jurojin|Ebisu|Hotei|Benzaiten|Fukurokuju|Bishamonten
Miraba 8 inayozunguka
Safu wima yote
Safu mlalo yote
Kimshazari hadi miraba 2
Miraba 4 ya jirani
Hadi miraba 2 kwa pande 4
Furahisha mji mzima kwa idadi ndogo ya hatua. Alama kwenye nyumba inaonyesha bahati inayohitajika.
Chagua mungu na umwite kwenye njia iliyo wazi: hiyo ni hatua 1. Nyumba zote anazozifikia hupata bahati yake.
Mungu aliye mjini anaweza kutembea mraba 1 hadi njia ya jirani kwa hatua 1, na hugawa bahati tena anapofika.
Bahati haifiki kwenye miraba 8 inayomzunguka mungu wa umaskini. Mfukuze kwanza kwa kumweka mahali Bishamonten anapofikia.
Ukimaliza kwa hatua chache zaidi unapata Bahati kubwa; ukizidisha hatua 1, Bahati njema.
Gusa mraba mara moja kuona eneo linalofikiwa, gusa tena kuthibitisha.
Weka kipanya juu ya mraba kuona eneo linalofikiwa, bofya kuthibitisha. Z: tendua, R: anza upya, H: dokezo
Chagua mungu
Haiwezekani kumaliza kutoka hapa. Tendua hatua moja.
Dokezo halikupatikana. Jaribu kutendua hatua moja.
Hatua zimeisha. Tendua hatua moja au anza upya.
Bahati kubwa!
Bahati njema!
Bahati imefika mji mzima
Umemaliza kwa hatua {n}
Imenakiliwa
Mungu wa umaskini
Inaandaliwa…
Furaha
Mfanyabiashara akipata bahati, mji hustawi na bahati huenea kwa wavuvi na mafundi walio kwenye miraba 8 inayomzunguka.
Endelea kugawa bahati ili kujenga mfululizo. Huendelea kutoka mji hadi mji, na mara 7 mfululizo huanzisha Shangwe Kuu: hatua 1 ya ziada na hazina maradufu katika mji huo. Kukosa, kutendua, kuanza upya au kutumia dokezo hukatiza mfululizo.
Ukiokoa mji unapata hazina. Itumie kuimarisha miungu ili bahati yao ifike mbali zaidi na watembee mbali zaidi.
Hazina
Imarisha miungu
Shangwe Kuu!
Mfululizo {n}
Hutembea hadi miraba 2 kwa hatua moja
Sera ya faragha
Mipangilio ya matangazo
Imesimama
Endelea
Tazama tangazo upate hatua 1
Tangazo halikuweza kupakiwa
Hatua +1 kutoka tangazo
Chagua mungu mwenye alama inayofanana na ya nyumba.
Bonyeza mraba unaoonyeshwa na kidole. Bahati hufika eneo lenye rangi.
Bonyeza tena kuthibitisha!
Pata programu ya Android kwenye Google Play`);
add('ta', 'தமிழ்', `
அதிர்ஷ்டம் வழங்கும் ஏழு கடவுள்கள்
தொடங்கு
விளையாடும் முறை
ஊரைத் தேர்ந்தெடு
ஊர் {n}
இன்றைய ஊர்
ஏதேனும் ஓர் ஊர்
மீதமுள்ள நகர்வுகள்
செயல்தவிர்
மீண்டும் தொடங்கு
குறிப்பு
அடுத்த ஊர்
முடிவைப் பகிர்
திரும்பு
மொழி
ஒலி
பணமும் செல்வமும்|நீண்ட ஆயுளும் ஆரோக்கியமும்|நல்ல வியாபாரமும் நிறைய மீனும்|புன்னகையும் குடும்ப ஒற்றுமையும்|கலையும் திறமையும்|ஆரோக்கியமும் மகிழ்ச்சியும்|வெற்றியும் பாதுகாப்பும்
ஏழை|வணிகர்|மீனவர்|சாமுராய்|கிராமவாசி|இசைக்கலைஞர்|கைவினைஞர்|நோயாளி|முதியவர்|கவலையில் உள்ள குடும்பம்
டைகோகுடென்|ஜுரோஜின்|எபிசு|ஹோடெய்|பென்சைடென்|ஃபுகுரோகுஜு|பிஷாமோன்டென்
சுற்றியுள்ள 8 கட்டங்கள்
முழு நெடுவரிசை
முழு கிடைவரிசை
மூலைவிட்டமாக 2 கட்டங்கள் வரை
அருகிலுள்ள 4 கட்டங்கள்
4 திசைகளில் 2 கட்டங்கள் வரை
குறைந்த நகர்வுகளில் ஊர் முழுவதையும் மகிழ்ச்சியாக்குங்கள். வீட்டின் மேல் உள்ள குறி அதற்குத் தேவையான அதிர்ஷ்டத்தைக் காட்டுகிறது.
ஒரு கடவுளைத் தேர்ந்தெடுத்து காலியான சாலைக்கு அழையுங்கள்; இது 1 நகர்வு. எல்லைக்குள் உள்ள எல்லா வீடுகளும் அதிர்ஷ்டம் பெறும்.
ஊரில் உள்ள கடவுள் 1 நகர்வில் அருகிலுள்ள சாலைக்கு 1 அடி நடக்கலாம்; சென்றதும் மீண்டும் அதிர்ஷ்டம் வழங்குவார்.
வறுமைக் கடவுளைச் சுற்றியுள்ள 8 கட்டங்களுக்கு அதிர்ஷ்டம் சேராது. பிஷாமோன்டென் எல்லைக்குள் கொண்டுவந்து முதலில் அவரை விரட்டுங்கள்.
மிகக் குறைந்த நகர்வுகளில் முடித்தால் பேரதிர்ஷ்டம்; 1 நகர்வு அதிகமானால் நல்ல அதிர்ஷ்டம்.
எல்லையைப் பார்க்க கட்டத்தை ஒருமுறை தட்டுங்கள்; உறுதிசெய்ய மீண்டும் தட்டுங்கள்.
எல்லையைப் பார்க்க கட்டத்தின் மேல் சுட்டியை வையுங்கள்; உறுதிசெய்ய கிளிக் செய்யுங்கள். Z: செயல்தவிர், R: மீண்டும் தொடங்கு, H: குறிப்பு
ஒரு கடவுளைத் தேர்ந்தெடுங்கள்
இங்கிருந்து முடிக்க இயலாது. ஒரு நகர்வைத் தவிர்க்கவும்.
குறிப்பு கிடைக்கவில்லை. ஒரு நகர்வைத் தவிர்த்துப் பாருங்கள்.
நகர்வுகள் முடிந்துவிட்டன. ஒன்றைத் தவிர்க்கவும் அல்லது மீண்டும் தொடங்கவும்.
பேரதிர்ஷ்டம்!
நல்ல அதிர்ஷ்டம்!
ஊர் முழுவதும் அதிர்ஷ்டம் சேர்ந்தது
{n} நகர்வுகளில் முடிந்தது
நகலெடுக்கப்பட்டது
வறுமைக் கடவுள்
தயாராகிறது…
மகிழ்ச்சி
வணிகர் அதிர்ஷ்டம் பெற்றால் ஊர் செழிக்கும்; அவரைச் சுற்றியுள்ள 8 கட்டங்களில் உள்ள மீனவர்களுக்கும் கைவினைஞர்களுக்கும் அதிர்ஷ்டம் பரவும்.
தொடர்ந்து அதிர்ஷ்டம் வழங்கினால் காம்போ உருவாகும். அது ஊர் விட்டு ஊர் தொடரும்; தொடர்ந்து 7 முறை என்றால் பெரும் கொண்டாட்டம்: 1 கூடுதல் நகர்வும் அந்த ஊரில் இரட்டிப்புப் புதையலும். வீண் நகர்வு, செயல்தவிர்ப்பு, மீண்டும் தொடங்குதல் அல்லது குறிப்பு காம்போவை முறிக்கும்.
ஊரைக் காப்பாற்றினால் புதையல் கிடைக்கும். அதைக் கொண்டு கடவுள்களை வலுப்படுத்தினால் அதிர்ஷ்டம் இன்னும் தூரம் சேரும்; அவர்களும் அதிக தூரம் நடப்பார்கள்.
புதையல்
கடவுள்களை வலுப்படுத்து
பெரும் கொண்டாட்டம்!
{n} காம்போ
1 நகர்வில் 2 அடி வரை நடப்பார்
தனியுரிமைக் கொள்கை
விளம்பர அமைப்புகள்
இடைநிறுத்தம்
தொடர்
விளம்பரம் பார்த்து 1 நகர்வு பெறு
விளம்பரத்தை ஏற்ற முடியவில்லை
விளம்பரத்தால் +1 நகர்வு
வீடுகளில் உள்ள குறியைக் கொண்ட கடவுளைத் தேர்ந்தெடுங்கள்.
விரல் காட்டும் கட்டத்தை அழுத்துங்கள். வண்ணப் பகுதிக்கு அதிர்ஷ்டம் சேரும்.
உறுதிசெய்ய மீண்டும் அழுத்துங்கள்!
Google Play-இல் Android செயலியைப் பெறுங்கள்`);

  const RTL = ['ar', 'ur'];
  // ブラウザの言語設定から選ぶ。対応外なら英語。
  function detect(list) {
    for (const l of list) {
      if (/^zh/i.test(l)) return 'zh-Hant';
      const c = l.toLowerCase().split('-')[0].replace(/^in$/, 'id');
      if (LANGS[c]) return c;
    }
    return 'en';
  }
  const api = { KEYS, LANGS, TEXT, RTL, detect };
  if (typeof module !== 'undefined') module.exports = api; else root.I18N = api;
})(typeof window !== 'undefined' ? window : globalThis);

# DES7720_2026
dépôt pour le cours Interactivité 1 du DESS de design d'expériences intéractives

### Reveal image

en jouant avec quelques paramètres, je suis tombée par surprise sur une façon de révéler l'image. 
Je pars sur une base de BG noir. Dans draw, je recommence par un fond noir puis une copie de l'image, et dans un frame de 100 par 100 qui bouge avec la souris, la copie de l'image se révèle.

# Grande tirade 1 : exercice 2 - Main + Son
22 novembre 2026

C'est l'histoire de Cercle et souris qui pue qui se retrouve manger de la pizza domino.

J'ai pu suivre la video d'instruction pour réaliser exercice 3, je me suis bien amusée.
J'ai particulièrement aimé l'ajout son et repérage caméra pour animer la main. Je garde en tête pour mon projet, cela pourrait m'interesser. Surtout voir les autres options (bouger corps etc.)

J'ai eu de la difficulté au début à faire marcher le son. J'ai essayer de demander à Chat gpt de m'aider, corriger mon code etc, puis au bout d'un certain moment où ça ne marchait toujours pas et que chat me changeait tous les types de sons, je suis revenue au code original et réécrit chaque ligne. D'un coup, ça a marché. Je ne suis pas certaines de ce qui bloquait. La console js ne m'a pas beaucoup aidé, je ne comprenais pas son message. J'avais donné son message à chat gpt mais chat ne trouvait pas de meilleures solutions fonctionnelles...

Par la suite la vidéo aussi a été difficile à démarrer mais il me manquait simplement l'autorisation à l'utilisation de la caméra. 


# Grande tirade 2 : combiner exercice 1 et 2 - reveal image + 
23 novembre 2026

Aujourd'hui j'ai essayé de combiner l'exercice du cours 1 et l'exercice du cours 2. Je voulais intégrer à mon premier prototype de révélation d'image, l'intégration de l'interaction avec la main et supperposition sonore. 

Je voulais que le cercle blanc devienne l'image et soit révélée par l'interaction avec la main. Après plusieurs tests, ça a fonctionné. Je pense que mon idée globale était définie mais j'avais plusieurs manière de faire cela. Une autre maniere que je n'ai pas exploré c'est qu'on voit le cercle blanc tout le temps mais en pinçant on révèle l'image. 

Dans mon squetch final, le cercle est une révélation d'image et le pincement de la main ramène l'outil circulaire de révélation à la main. J'aime cette version alors je suis restée là dessus. 

# Grande tirade 3 : Démarrage du projet et idéation
23 novembre 2026

Les exemples montrés en classe m'ont pas mal inspiré. Voici différentes idées que j'ai eu : 

IDÉES POUR MON PROJET

- j'adore l'idée du gros bouton rouge danger où on a pas envie d'appuyer dessus au risque de ce que cela pourrait déclencher... Peut-être que le commun des mortels ne l'appuyra jamais!
Peut-être qu'il y a un besoin d'avertir mais on a peur de déranger alors on ne l'appuira pas... Et si..... Appuyer sur le bouton te donne un bisou? 
Attention danger de recevoir de l'affection! 

- j'adore aussi l'idée d'avoir un ordinateur anti-ordinateur. Le plus loin de l'écran, le mieux ça fonctionne. Exemple : à moins de 50sm - ERREUR 404. À moins de 1 M, ça disparait tranquillement pas vite. À plus de deux mètres tu accèdes enfin au desktop! Et là, il pourrait y avoir une mission à faire... ouvrir un dossier important avec le pied?

- j'aime aussi l'idée d'explorer l'inverse des réseaux sociaux. Genre des images totalement random qui appraraissent à chaque interaction. Plus tu cliques plus tu t'expose à du contenu innatendu que tu ne veux pas nécéssairement voir. Cela explore notre non-exposition à la variété de contenu et notre polarisation politique...

- J'ai aussi pensé à une expérience ultra sensible adaptée seulement aux personnes miope ou seulement hyper-métrope. Inspiré de Formation Obligatoire dans le moment zoom et le partage de document, le zoom ultra sensible donne un texte soit trop gros soit trop petit. 

- J'aime aussi beaucoup l'idée de dessiner avec le corps! Explorer la danse digitale...

------

j'ai full envie de développer l'idée du bouton danger d'affection et l'idée de Erreur de proximité de l'écran... COMMENT CHOISIR???

-----

J'ai duppliqué le dossier cours 2 test où j'ai réalisé ma combinaison révélation d'image + main + son. Celle-ci sera la base de test pour mon projet. 


# Grande tirade 4 : Idéation autour du projet de ERREUR de proximité
23 novembre 2026

**Squetch :**
idée : if plus petit que 50cm alors ERREUR 404. if plus petit que 1M alors le dessin disparait peu à peu avec l'oppacité. if à plus de 2M alors desktop et souris apparaissent.

**Ressources :**
https://docs.ml5js.org/#/reference/depthestimation

To be continued...


# Grande tirade 5 : Cours 3 
## 30 novembre 2026

Aujourd'hui on a fait quelques tests en classe de text et nombre. j'ai établi un plan de match pour le premier test pour mon projet final que je vais faire cette semaine. 

En gros ce serait 
let iamge desktop
let image error404
map oopacité deimage error à mouvement de souris
image active en tout temps error404
quand souris bouge image error 100% oppaque
quand souris bouge pas error est à 0% oppaque.

Je vais développer ce premier test cette semaine.

image plan de match

# Grande tirade 6 : Update projet 1 - Créer la première interaction "desktop, message erreur, souris" du projet final
## 4 décembre 2026

Mon image de desktop est visible en tout temps un peu comme un BG. Lorsque je bouge ma souris ou que je click, un message d'erreur est displayed automatiquement. C'est vraiment NIIIIICE! J'ai eu des petits bugs pour faire fonctionner ma fonction. Je me suis dit intuitivement qu'en utilisant la fonction draw je pourrais dire "si je dessine alors diplay message erreur, si je dessine pas laisse le desktop. Je me suis un peu aidé avec gemini pour dégugger cela. Il me reste à voir pour déstretcher le desktop malgré que ce petit stretch donne une vibe un peu creepy, on sent que quelque chose de mauvais s'en vient...

# Grande tirade 7 : Update projet 2 - Réflexion sur premiere interaction et prochaines étapes
## 5 décembre 2026

À revoir mon animation interactive, je pense que j'aimerais qu'on ne voit pas la souris lorsqu'on voit la page erreur. Parce que je pense que le monde essaierait quand même de faire quelque chose sur l'écran malgré le message d'erreur. 

Et à Propos de ce quelque chose, la prochaine étape serait de penser à qu'est ce que cette mission serait. Actuellement on voit une capture d'écran de mon desktop. Je pense que je devrais simplifier pour qu'il y ait moins d'information et peut-être avoir un dossier qui dit peut-être "MISSION À COMPLÉTER" ou bien "OUVRIR DOSSIER POUR COMPLÉTER LA MISSION" ou "VOTRE MISSION. l'objectif serait de clicker sur ce dossier ou bien ce bouton à voir ce qui est le plus attractif... Sauf que le click et déplacement de la souris déclenche l'erreur. 

Lundi dernier j'avais parler de jouer sur l'opacité du message d'erreur, mais pour l'interaction avec la souris je trouve pas que ce soit pertinent. J'avais pensé à cette fonction un peu à titre d'indice pour faire un peu comme un chaud froid, pour que la personne comprenne qu'en reculant il se passe quelque chose. Peut-être que ce test d'opacité viendra dans un deuxième temps. 

Je me pose aussi la question si je devrais donner des indices pour garder l'utilisateur en mode résolution de problème plutôt qu'en mode " ça marche pas". Par exemple "erreur 404, trop proche" , "erreur 404 pas touche à la souris"... Peut-être que ces indices rendrait la chose trop facile... Peut-être y aurait-il le mode facile et le mode difficile?

Autre réflection : j'avais démarré par faire ce test actuel pour tester l'interaction mais je pense que cette interaction fait partie de mon "jeu". Je pense que j'aimerais ajouter à ça des couches mais pas remplacer cette interaction. En gros, dans mon installation, il y aurait une chaise et une table et un écran. La personne viendrait s'assoir face à l'écran et au desktop allumé et commencerait l'interaction. intuitivement la personne utilisera la souris. Puis comme cela ne marche pas, la personne tentera d'autres techniques et c'est là que la personne aura recours peut-être à ses mains puis son corps et se reculant. 

D'ailleurs, ça me fait penser! Je verrais bien la mission de devoir écrire un mot avec les pieds!


**prochaines étapes à réaliser :**

- faire disparaitre curseur lors des messages d'erreur. 
- image desktop moins chargée? 
- ajouter d'un bouton d'appel à l'action.
- bouton déclenche une action (peut-être un GIF pour le moment.)
- ajouter interaction avec les mains. Pour l'instant on pourrait dire : si utilisation de main, pas de message d'erreur, et peut déclencher l'action en pinçant. 


**Tests curseurs**

- j'ai réussi à faire disparaitre le curseur dans le déplacement mais pas pendant le click. j'ai utilisé la phrase suivante dans une fonction hors de fuction Draw() : 

function mousePressed() {
  noCursor(); 
}

J'ai finalement retiré le curseur souris au complet car c'est en soi un indice que la souris n'est pas une bonne piste d'interaction et qu'il faudra trouver d'autres ressources...


**Tests main**
- j'ai ajouté la fonction main qui pour le moment fonctionne avec image reflet apparaissant dans l'ellipse (cours2 test)
- finalement j'ai retiré toute la partie image reflet et ellipse. Actuellement, lorsqu'on bouge la souris, plus de curseur et erreur 404 arrive, puis si on bouge la main, la main apparait dessinée à l'écran.

[!NOTE]lorsque la main pince cela créé un bug et la main disparait. 

j'ai changé message d'erreurs 404 sur fond rose pour une image de chat narquois avec message erreur.
[!NOTE]Cette image a été généré avec l'IA. Je le déclare ici mais je devrais peut-être le déclarer dans mon expérience?

**Prochaine étape**
- ajouter un bouton appel à l'action et faire interagir main avec bouton pour déclencher un GIF animé

[!NOTE]Pour le moment je n'arrive pas à créer le rectangle de couleur.

J'ai organisé mon contenu pour la lisibilité.

[!NOTE] avec le tag [!NOTE] c'est des bugs à checker pour la prochaine fois pour m'aider à reprendre là où j'avais laisser plus rapidement. Je sais pas trop comment souligner mon texte autrement. 


# Grande tirade 8 : Cours 4
## 7 décembre 2026

NOTES : comment formater - markdown cheatsheet.

# titre 
## date
**gras**
*italique*
- liste
1. hey
2. heyo
[lien] (URL)
! [description] (image.jpg)

**penser à voix haute - Think aloud**
vient de la psychologie cognitive
donner une mission sans trop de contexte. 
la personne qui prend les commandes dois dire ce qu'elle remarque, ce qu'elle essaye de faire, ce qui l'étonne, même si elle n'est pas sûre de comprendre.
observateur doit bien regarder s'il y a des choses non-dites et en prendre note. 
attendre avant de poser une question lors d'un silence. 
puis, deuxieme passe de questions par la suite...
exemple: J'ai vu que tu as clické sur ça deux fois, pourquoi?



# Grande tirade 9 : Update projet 3 
## 10 décembre 2026

Aujourd'hui, ma mission principale était d'ajouter un bouton appel à l'action et faire interagir main avec bouton pour déclencher un GIF animé. 
Avant de réussir, je n'était pas sure si je voulais un bouton ou autre.
j'ai commencé par mettr une autre photo de desktop moins chargée visuellement (j'ai demandé à chatgpt de cleaner ma capture d'écran de mon desktop)
j'ai voulu ajouter, au lieu du bouton, un dossier "mission à compléter"
J'ai pensé qu'il pourrait déclencher un gif festif, j'en ai choisi un de chat pour rester dans la thématique, mais je pense que ça pourrait être drole si le GIF est vraiment nul... genre : "waow tout ces efforts pour ça..." Je vais y réfléchir.

Ma todo d'aujourd'hui était : 

- ajout image dossier pour créer un bouton
- ajout de gif final pour compléter mission
- réussir à faire pincer sans faire bugger systeme
- réussir à pincer et faire apparaitre image
- réussir à pincer dans la boite pour faire apparaitre image.
- readme

Ma difficulté principale dans le code était de définir la zone clickable, et j'ai pu demander de l'aide à Junior. J'avais aussi les question suivantes : 

Questions pour appel Junior : 
- commange pour aligner contenu? Réponse opt + shift + F et plugIn Prettier
- split screen et live preview ? Réponse démarrer depuis page html
- problème d'avoir à reloader page à chaque changement? Réponse ; on ne sait pas pour le moment.
- image stretched ? Réponse : canvas force les image à un format. Prendre format d'image principale et setter ça comme taille de canvas (ou ratio)
- Comment faire pincer à un endroit spécifique ou sur une image?
Réponse : définir la zone pour doigtX et doigtY pour en gros dessiner la boite dans laquelle est activiée l'action. 
ligne de code donnée : 
    if (doigtX > dossierx && doigtX < dossierx + dossier.width && doigtY > dossiery && doigtY < dossiery + dossier.height) {
    image(bravo, width / 2, height / 2);
  }

Maintenant que j'ai franchi ce cap, des nouvelles question se posent : 

Mon intention initiale est de faire en sorte de faire reculer le plus possible de l'écran les utilisateurs.
Mintenant que j'arrive à pincer le dossier mission, j'aimerais donner un indice pour faire reculer plus l'utilisatuer. Peut-être qu'en pinçant, l'image qui apparait est "OOps, trop proche!"
Dans ce cas l'utilisateur serait amené à reculé pour découvrir son squelette à l'écran puis il devra utiliser une autre partie de son corps pour compléter la mission. 

Prochaines étapes : 
- ajout image "oops trop proche"
- ajout code js body pose
- ajout détéection et utilisation d'un autre point du code dans le code du bouton



______


# Grande tirade 10 : Update projet 4 
## 11 décembre 2026

J'ai essayé de suivre la video de ml5 mais j'ai vite hurté des murs. J'ai ajouté petit à petit, puis retiré, revenir au début pour voir quelles erreur étaient deja existantes dans mon code de bases. J'ai vu que j'avais des dizaines de warning signs déjà mais qui n'empechait pas le code de fonctionner. 

J'ai demandé de l'aide à chat pour m'aider à identifier les possibles erreurs, il y avait en effet déjà une variable video existante de le fichier code Main, donc j'essayais d'appeler la video deux fois à deux places différentes... J'ai donc vu que je peux appeler  "handCapture".

J'ai réajouté variable, et fonctions petit à petit, et j'ai demandé de l'aide aussi pour aller détecter la position du corp dans la fonction "handCapture" du fichier main.  

ça marche!!!!!!! J'envoie à Git.


# Grande tirade 11 : Update projet 5
## 11 décembre 2026

J'ai ajouté les ligne du squelette et un lerp pour adoucir movement points et squelette.
Maintenant je pense vouloir ajouter des états, au moins deux pour que le squelette se révèle une fois la première étape de la main passée. 
Ensuite j'aimerais programmer que en utilisant les genous ou le pieds, le dossier puisse être ouvert. 

TODO:

1. Ajouter 2 états (début desktop, interaction souris, interaction main), et état 2 (fin : squelette apparait après 5secondes et dossier devient clickable pour finir mission.)

2. Utiliser coordonnées genous et pieds droits pour accéder à la fin de la mission.

J'ai réussi!

J'envoie à git!

Juste j'essaye de trouver un moyen pour déclencher un restart. 
Pour le faire, j'avais essayé la condition ci-dessous, mais elle ne marche pas super bien pour moi car je l'ai mis dans ma fonction mousepressed qui me permet de déclencher la fin. Ce pendant la fin du jeu n'est pas un mousePrssed...

  if (state === "debut") {
    state = "fin";
  } else if (state === "fin") {
    state = "debut";
  }

# Grande tirade 12 : Retour projet
## 14 décembre 2026

Lors de la présenation, j'ai eu plusieurs retours intéréssants:

- en utilisant l'environnement Mac, rester fidèle au style de l'interface. Notament les messages dans des fenêtres pop-ups.
- chat 404 aide peut-être pas à comprendre "pas de souris"? Quoi que le feedback est très réactif. Peut-être changer l'image pour interdiction de souris.
- donner plus de feedback visuel pour ouvrir le dossier ou ne pas réussir à ouvrir le dossier. 
- peut-etre donner d'autres indices visuels pour faire reculer l'utilisateur : utiliser un floutage ou oppacité mappé sur la distance entre la personne et l'écran. Cela pourrait etre un indicatuer physique de où se placer.
- développer le jeu? peut-etre developper narratif ... 

Narratif : Projet à finir? quand on ouvre le dossier, tu fais une tache qui en déclenche un autre etc todo list infini? Peut-etre que s'il y a un compteur te donnant un temps limite et te fatigant beaucoup plus vite... Cela te donnerait envie de te reposer. 

comment faire en sorte que l'utilisateur veuille fermer son écran?

# Grande tirade 12 : DERNIERS UPDATES ET RÉFLÉXIONS
## 19 décembre 2026

j'ai ajouté le floutage, je suis contente d'avoir réussi à l'insérer dans le code sans faire bogguer autre chose et que ça focntionne du premier coup. 

Maintenant je vais retirer la main. Ce que je vais tester : 

Pour la section CORPS dans DÉBUT: une fois que utilisateur est à la distance où il peut voir pendant 2 secondes, son squelette apparait, et il tentera d'ouvrir le dossier. Peut-etre qu'en même temps que le squelette pourrait apparaitre un message indiquant qu'il ne peut que utiliser ses pieds et ses genous pour continuer.

Étapes :

- faire apparaitre le squelette une fois qu'il est à bonne distance ----- if flou === 1 then show squelette?

- et en meme temps, faire apparaitre un message indicatif.

Avant de continuer, j'ai voulu simplifier mon code et séparer le fichier js corps pour appeler les fonction dans code principale sans y insérer le code au complet. Je voulais faire le meme exercice pour depth, et donc j'ai modifié les fichiers code de corps et de depth. Pour cela je me suis aidée de chat gpt. 

En fait je suis revenue en arrière avec mon code compliqué mais fonctionnel pour éviter de remplacer mon code au complet. Je vais d'abord essayer de faire apparaitre le squelette.

Je vais retirer l'interaction avec la main car c'est l'étape permettant de faire reculer l'utilisateur. Celle-ci est remplacée par le floutage.

J'ai ajouté. if flou === 0 alors la fonction fin est déclenchée et le squelette s'active. 

J'ai ajouté un texte " utiliser genou et pried droit" présent en tout temps dans la fonction fin. 

J'ai grossit les lignes du squelette, retiré les points pour qu'on voit plus facilement la silouette qui ne ressemblait pas si facilement à un squelette avant. j'ai masqué des points 1 à 5 et laisser apparaitre juste le nez et trés gros pour que ça ait l'air d'une tête. 

J'aimerais maintenant ajouter une animation du dossier qui s'ouvre. 


L'interaction fonctionne. 


----

Quelle est mon intention de départ avec ce projet ? 

À la base je voulais imaginer un monde où le travail à l'ordinateur pourrait être plus physique, permettre à nos corps de bouger ou même de danser! 

Dans un idéal, j'aimerais pousser mon projet plus loin pour que l'ouverture du dossier enclenche perpétuellement le mode corps comme curseur pour qu'après cela, tout notre travail d'ordinateur doivent être continué avec ce mode. 

J'aurais aimé pousser cette idée plus loin en donnant plus d'étapes à la mission pour donner une idée de comment ça pourrait se passer. Exemple, le dossier mission ouvre 5 fenetres virus à fermer au plus vite avec un compteur de 1 min faisant le décompte. 

J'aurais aimé dans ce cadre là développer la chorégraphie pour que toutes les actions se passant dans le bas de l'écran peuvent se faire avec les coudes et les actions en hau avec les genous. Ou bien que les parties du corps pouvant déclencher les actions changent de manière aléatoire.


---
Ce projet d'interaction serait une simulation d'une introduction d'un virus installé sur tous les ordinateurs de la compagnie:

Je verrais bien cette interaction installée comme un poisson d'avril sur tous les ordinateurs d'une compagnie (genre une banque), où un matin, tous les employés démarrent leurs ordinateurs et voient tout flou. Puis après avoir réussi la première mission, peut-être que le message sortant du dossier mission à compléter pourrait inscrire simplement : 
"Onbording réussi! Vous allez maintenant pouvoir continuer votre travail ainsi."
Et là tous les employés devraient travailler de cette méthode toute la journée. 
---

Pour mon interaction, le floutage se désactive assez vite, mais dans un monde idéal j'aurais un capteur de distance pour que les employés doivent rester au moins à 2M50 de leurs écrans. 

# SCHEMA PROJET
## 20 décembre 2026

Schema - image 1 : bureaux vides, virus installé
![Schema illustrant le projet image 1 : bureaux vides, virus installé](schema-projetFinal31.png) 

Schema - image 2 : Employés arrivent au bureau et découvrent le virus sur leurs écrans
![Schema illustrant le projet image 2 : Employés arrivent au bureau et découvrent le virus sur leurs écrans](schema-projetFinal32.png) 

Schema - image 3 : Employés bougent toute la journée
![Schema illustrant le projet image 3 : Employés bougent toute la journée](schema-projetFinal34.png)

Informations sur les images : 
Le visuel de base est une image existente qui a été généré par l'IA trouvée sur Pinterest.
Je l'ai prise et modifier pour illustrer mon concept en la croupant, et en insérant mon contenu sur les écrans, et retirant des humains et en changeant la position des humains. Ces exécutions de tâches ont été faites sur chat gpt et photoshop. 


# TEST PROJET
## 20 décembre 2026

La démonstration en classe de lundi 14 décembre a été pour moi le moment où j'ai reçu le plus de feedback et que j'ai modifié certaines choses (mentionnées ci-dessus), notamment :

- aller au bout de la direction visuel MAC
- changer mes images pour qu'elles donnent plus d'indice sur le jeu
- donner plus de feedback visuel pour ouvrir le dossier. 
- Donner d'autres indices visuels pour faire reculer l'utilisateur (floutage par exemple)

Suite à ces changements, j'ai fait tester mon "jeu" à ma cousine Marion et à ma soeur Jeanne.

1. LE DÉMARRAGE DE L'EXPÉRIENCE

J'ai noté devoir rafraichir la page au moment ou elle arrive devant l'écran car comme il n'y a d'abord personne devant l'écran, le système passe déjà à l'étape suivante pensant que la personne doit être déjà assez loin. Peut-être qu'il y aurait moyen de écrire dans js : quand tu vois une silouette, démarre l'expérience. 

2. LE FLOU POUR ÉTABLIR LA DISTANCE

Pendant les deux tests, l'étape du flou est passée trop vite. En reculant la tête, Jeanne a désactivé le mode flou. Elle m'a dit par la suite qu'elle se souvenait pas vraimement de cette étape. Je me suis dit que pour le jeu tel qu'il est actuellement, il ne devrait peut-être pas y avoir d'état pour permettre que si la personne se rerapproche après avoir débloqué le squelette, le flou reapparaisse. Cela obligerait à rester à distance.

J'aimerais aussi allonger le champs de profondeur pour éviter la triche, et pour permettre encore plus d'éloignement de l'écran. Aussi, j'ai noté qu'en s'écartant à droite ou à gauche de la caméra, on peut passer au niveau suivant facilement. J'imagine qu'un capteur de distance me permettrait de solutionner ces deux problèmes, et par la même occasion de faire reculer encore plus les utilisateurs. 

L'utilisation du floutage montre quand même que lorsque les utilisatrices bougent, le flou aussi et donc indique simplement qu'en reculant le flou se dissipe. Cela marche comme preuve de concept, et avec un capteur de distance, on obtiendrait des résultats plus intéréssants. 

3. INTERACTION AVEC LE SQUELETTE

Une fois le squelette débloqué, dans les deux cas, il y a un moment découverte comme devant un mirroir de la réaction du squelette à l'écran par rapport au mouvement. L'indication en rouge est très importante et a été un changement clef car c'est comme ça que rapidement les deux utilisatrices savaient ce qu'elles devaient faire pour compléter la mission. Assez vite, les utilisatrices ont cherché avec des positions étranges pour atteindre le dossier. Cela était mon objectif, mais je pense que ça aurait pu durer plus longtemps.

Jeanne tente d'ouvrir le dossier avec le genou assise sur sa chaise.
![Jeanne tente d'ouvrir le dossier avec le genou assise sur sa chaise](jeanne1-1.jpeg) 
Jeanne se met debout et découvre son squelette à l'écran.
![Jeanne se met debout et découvre son squelette à l'écran](jeanne2-1.jpeg) 
Jeanne tente d'ouvrir le dossier avec le genou une fois debout.
![Jeanne tente d'ouvrir le dossier avec le genou une fois debout](jeanne3-1.jpeg) 

Marion tente d'ouvrir le dossier avec le genou assise sur sa chaise.
![Marion tente d'ouvrir le dossier avec le genou assise sur sa chaise](marion1-1.jpeg) 
![Marion tente d'ouvrir le dossier avec le genou assise sur sa chaise](marion2-1.jpeg) 
Marion essaye de prendre plus de hauteur pour que son squelette soit détecté pour pouvoir ouvrir le dossier avec le genou sans trop se reculer.
![Marion essaye de prendre plus de hauteur pour que son squelette soit détecté pour pouvoir ouvrir le dossier avec le genou sans trop se reculer](marion3-1.jpeg)

On voit dans les photos que Jeanne et Marion testent de rester sur sa chaise pour finir le jeu, mais que finalement elles ont quand même dû se lever et s'étirer ou bouger pour réussir la mission. De ce point de vue là j'étais satisfaite!


4. FIN

Sans donner d'indication, les deux utilisatrices se sont rendues jusqu'au bout du jeu rapidement et ont trouvé ça amusant. Elles m'ont demandé par la suite si c'était fini. Elles s'attendaient à plus d'épreuves. Mon concept actuel est clairement une prémice d'un mini jeu, ou d'un scénario virus dans une compagnie comme proposé dans mon schéma. 

Pour simuler le scénario de l'entreprise, je pourrais créer la suite avec une épreuve stressante dans le genre "vous avez 30 secondes pour fermer les pop-ups /VIRUS avec les genous". Cela donnerait une vraie mission à compléter.


# BILAN DE FRICTION
## 21 décembre 2026

J'ai beaucoup aimé travailler avec l'approche de la friction, cependant ça demande une plus grande réfléxion UX que d'habitude. Comme on va à contre courant des habitudes et des interfaces habituelles, ça demande plus de prévisibilité des possibles réactions des utilisateurs.rices pour garder les jusqu'au bout de l'expérience et réaliser les effets désirés. 

La friction que je visais avec mon jeu était surtout l'interaction par le corps et le mouvement.

Mon intention de départ était de forcer les travailleurs collés le nez à leurs écrans à se lever et bouger. Les positions de travail devant l'ordinateur peuvent amener tellement de problème corporel, c'est cela qui m'a inspiré. Finalement c'est une manière de prendre soin de ces travailleurs de bureau selon moi. 

Explorer ce point de friction au sein d’une interface familière comme celle de macOS, reconnue pour son intuitivité et sa volonté de fluidifier l’expérience utilisateur, constituait à mes yeux à la fois l’aspect le plus intéressant et le plus complexe du projet.

Premièrement j'ai réalisé l'importance de rester le plus fidèle possible au style de cette interface dans tous les aspects du jeu. 
En suite, avec un peu de recul, je trouve ça difficile de designer de la friction de manière "seamless" pour cadrer dans un environnement parfaitement intuitif. Une interface qui normalement demande presque aucun mouvement du corps doit maintenant devenir une interface qui ne fonctionne qu'avec les genous et les pieds... 

Peut-être que j'ai aussi touché un petit peu à l'inconfort par le fait de devoir s'éloigner, faire des gestes et mouvements imprévisibles surtout dans des contextes de travail dans un café (test avec Marion). 

Je pense qu'en allant plus loin dans mon mini jeu j'aurais pu observer d'autres choses, mais j'imagine qu'une journée d'interaction par le corps à l'écran, et surtout avec les genous pourrait mener simpliement à un désengagement des utilisateurs.rices.

C'est interessant de voir que la friction contraignante que j'instore est finalement pour le bénéfice des utilisateurs. 
Cependant, prendre soin de l'utilisateur via une interface numerique pour renouer avec le corps est assez contre-intuitif, ce n'est pas l'approche à laquelle j'aurais pensé naturellement. De plus, imposer cette interaction pourrait aller va l'encontre de leur engagement dans l'éxprience et pourrait mener à l'inverse, qu'ils se désintéressent s'immobilisent. 

Ça aurait été intéréssant de poursuivre plus longtemps le jeu pour voir à quel moment je vois un désengagement. Peut-être que par la suite j'aurais pu concetre mon travail pour faire en sorte que le jeu soit assez long pour qu'il y ait assez de mouvements fait pour que le corps ait bougé, mais pas trop complexe pour que l'utilisateur reste dans une ambiance de jeu et d'engagement. Trouver un équilibre entre l’inconfort provoqué et l'engagement prolongé et les bénéfices atteints. Cela serait aussi une friction pour les désirs de maximiser la productivité des compagnies. 

Pour finir, si ce mini jeu durait 10 min, et s'enclenchait toutes les heures, cela forcerait des poses de travail louphoques. Là cela deviendrait des poses de frictions contraignantes obligatoires mais pour le bien-être, et peut-être des moments brise-glace sociales qui rapprochent! 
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

Squetch : 
idée : if plus petit que 50cm alors ERREUR 404. if plus petit que 1M alors le dessin disparait peu à peu avec l'oppacité. if à plus de 2M alors desktop et souris apparaissent.

Ressources :
https://docs.ml5js.org/#/reference/depthestimation

To be continued...


# Grande tirade 5 : Cours 3 
30 novembre 2026

Aujourd'hui on a fait quelques tests en classe de text et nombre. j'ai établi un plan de match pour le premier test pour mon projet final que je vais faire cette semaine. 

En gros ce serait 
let iamge desktop
let image error404
map oopacité deimage error à mouvement de souris
image active en tout temps error404
quand souris bouge image error 100% oppaque
quand souris bouge pas error est à 0% oppaque.

Je vais développer ce premier test cette semaine.

# Grande tirade 6 : Travail sur le projet final
4 décembre 2026

mon image de desktop est visible en tout temps un peu comme un BG. Lorsque je bouge ma souris ou que je click, un message d'erreur est displayed automatiquement. C'est vraiment NIIIIICE! J'ai eu des petits bugs pour faire fonctionner ma fonction. Je me suis dit intuitivement qu'en utilisant la fonction draw je pourrais dire "si je dessine alors diplay message erreur, si je dessine pas laisse le desktop. Je me suis un peu aidé avec gemini pour dégugger cela. Il me reste à voir pour déstretcher le desktop malgré que ce petit stretch donne une vibe un peu creepy, on sent que quelque chose de mauvais s'en vient...


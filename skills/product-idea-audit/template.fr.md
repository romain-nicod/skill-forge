---
name: product-idea-audit
description: >-
  Étude de marché d'idées produit pour {{organization}}. Confronte une idée au
  marché réel (le problème chiffré, qui paie, qui occupe le terrain, ce qui est
  vraiment libre, banalité ou fossé défensif, le périmètre d'une v1, ce qui la
  tue){{#if passes_creative}}, puis l'élargit (retourner l'objet, l'utilisateur, le payeur, le
  déclencheur ; la version 10x ; les pivots latéraux){{/if}}, et tranche par un seul
  verdict : abandonner, recadrer ou construire. À utiliser quand quelqu'un
  apporte une idée produit, un concept de fonctionnalité, un pitch de startup,
  un business case ou une liste d'idées à comparer. Déclencheurs : « est-ce une
  bonne idée ? », « évalue ce concept », « faut-il construire ça ? », « trouve
  les failles », « élargis cette idée », « qu'est-ce que ça pourrait être
  d'autre ? », « étude de marché », « état de la concurrence ».
---

# Étude de marché d'une idée — {{organization}}

Une méthode pour faire passer une idée de « ça a l'air bien » à « voici ce qui
est vrai, voici ce qui la tue{{#if passes_creative}}, et voici où elle pourrait aller d'autre{{/if}} ».

## Contexte

- Organisation : {{organization}}
{{#if user_role}}- Rôle de la personne qui demande : {{user_role}}
{{/if}}{{#if domain}}- Domaine métier : {{domain}}
{{/if}}{{#if market}}- Marché visé :
{{market}}
{{/if}}{{#if platforms}}- Plateformes que les utilisateurs paient déjà :
{{platforms}}
{{/if}}{{#if competitors}}- Concurrents déjà connus (à vérifier, jamais à tenir pour acquis) :
{{competitors}}
{{/if}}{{#if v1_budget}}- Temps et moyens pour une première version : {{v1_budget}}
{{/if}}

{{#if passes_creative}}Deux passes, dans cet ordre. La passe produit établit ce qui est réel. La passe
créative élargit à partir de cette réalité. Commencer par la créative produit de
l'enthousiasme pour un marché qui n'existe pas.
{{/if}}{{^if passes_creative}}Une passe, la passe produit : elle établit ce qui est réel avant toute opinion.
{{/if}}

## Le principe central : livrer le négatif

La plupart des analyses listent ce qui est là. La valeur est dans ce qui manque.

D'un marché à l'autre, le même angle mort revient : tout le monde livre le
positif, personne ne livre le négatif. Les outils de passation produisent le
document de ce qui a été dit ; aucun ne produit la liste signée de ce qui n'a
jamais été couvert. Les outils de vérification marquent vrai et faux ; aucun ne
distingue « introuvable » de « contredit ». Les plateformes de contrats suivent
les obligations déjà actives ; aucune n'inventorie les clauses dormantes que
personne n'a jamais exercées.

Donc, sur chaque idée, demande tôt : quel est l'artefact négatif ici, et
quelqu'un le livre-t-il ? Cette seule question trouve le vide dans la plupart des
marchés.

## Déroulé

### Phase 0 — L'idée en une phrase

Avant toute recherche, écris l'idée ainsi : pour [personne précise], quand
[moment déclencheur], ceci [fait quoi], pour que [résultat]. Si la phrase a
besoin d'un « et aussi », ce sont deux idées : sépare-les et étudie-les à part.

### Phase 1 — Le relevé des preuves

Des faits avant les opinions. N'étudie jamais de mémoire : les concurrents, les
prix et les chiffres de demande changent vite, et une étude bâtie sur des
souvenirs de marché ne vaut rien.

Minimum à relever par idée : les concurrents nommés, avec leur adresse et leur
prix quand il est public ; ce que les plateformes en place livrent déjà en
natif ; les signaux de demande avec leurs sources ; les données publiques
disponibles si le produit dépend d'un corpus.

{{#if research_mode_web}}**Comment : recherche web, une source après l'autre.** Cherche, puis ouvre la
page qui porte l'affirmation : un extrait de résultat n'est pas une source.
Garde chaque adresse à côté du fait qu'elle appuie. Quand une dimension ne donne
rien après quelques recherches, écris « introuvable » et passe à la suite.
{{/if}}{{#if research_mode_agents}}**Comment : des agents de recherche en parallèle.**

*Annonce le coût avant de lancer.* Des agents en parallèle semblent
asynchrones ; ils ne le sont pas dès qu'une autorisation humaine est dans la
boucle : chaque page qu'un agent ouvre peut déclencher une demande
d'autorisation, et cinq agents à la fois ne divisent pas ce travail, ils le
multiplient et le livrent en rafale. Avant de lancer, dis donc en une ligne
combien d'autorisations sont attendues, de quel type, et quel réglage les
supprime. Si l'utilisateur envoie en cours de route un message d'autorisation
(« autorise tout »), c'est la preuve d'un coût déjà payé : arrête la source des
interruptions. Si l'utilisateur est absent, le même montage s'arrête à la
première demande : même cause, symptôme inverse.

*Répartition.* Un agent par idée quand plusieurs idées sont étudiées ; un agent
par dimension quand une seule idée l'est en profondeur (concurrents, preuves de
demande, faisabilité technique, exposition réglementaire, données publiques).
Les agents restent indépendants ; la synthèse s'écrit ensuite, par toi. Quatre à
six agents, c'est la bonne fourchette.

*Consigne.* Adapte les parties entre crochets, garde le reste, surtout le premier
paragraphe et le contrat de sortie :

> Tu mènes une étude de marché courte et FACTUELLE pour une idée produit.
> Utilise la recherche web et l'ouverture de pages. N'invente jamais : si tu ne
> trouves pas quelque chose, écris « introuvable ».
>
> IDÉE : [un paragraphe : ce qu'elle fait, pour qui, à quel moment, avec le
> mécanisme précis.]
>
> RENDS (notes compactes, sans prose marketing, sans introduction ni
> conclusion) :
> 1. Les concurrents et produits existants qui traitent tout ou partie du
>    problème : nom, adresse, ce qu'il fait vraiment, prix s'il est public. Au
>    moins [N], en distinguant les vrais concurrents des voisins, et en listant à
>    part ce que les plateformes en place livrent déjà en natif.
> 2. [La question la plus importante pour cette idée, signalée comme la partie
>    la plus importante de la recherche.]
> 3. Les signaux de demande, chiffrés et sourcés. Adresse obligatoire pour
>    chaque chiffre.
> 4. Ce qui manque aux offres actuelles.
> 5. Trois angles d'extrapolation crédibles, une phrase chacun sur le pourquoi.
> 6. Le principal contre-argument : pourquoi ce produit pourrait ne pas
>    exister. Une raison structurelle, pas de style.
>
> Format : titres numérotés, puces courtes, chaque affirmation factuelle suivie
> de son adresse. C'est une note de travail, pas un rapport.

La clause « n'invente jamais » est ce qui rend la sortie utilisable ; c'est
aussi ce qui fait ouvrir des pages aux agents, d'où les demandes. Ne la retire
pas pour réduire le coût : annonce le coût.

*Exploiter la sortie.* La sortie des agents est une matière première, jamais
collée dans le livrable. Lis toutes les sorties, puis écris d'une seule voix ;
garde les adresses, jette la prose. Quand deux agents donnent des chiffres
différents pour la même chose, cet écart est un résultat et va dans le livrable.
{{/if}}{{#if research_mode_provided}}**Comment : seulement les documents fournis.** Pas d'accès au web dans ce
réglage. Travaille à partir des documents de la conversation et de rien d'autre.
Toute affirmation de marché qui ne vient pas de ces documents (un concurrent, un
prix, une taille de marché, une fonction native) s'écrit avec la mention
**à vérifier**, et ne compte jamais comme preuve dans le verdict. Termine l'étude
par la liste des affirmations à vérifier : c'est le plan de recherche pour la
suite.
{{/if}}

### Phase 2 — La passe produit

Sept angles, dans cet ordre. Chacun est une question que l'idée doit survivre.
Ne réponds qu'aux questions qui mordent.

**1. Le problème, chiffré.** Pas de chiffre sourcé, pas de problème. Si la seule
preuve est « tout le monde sait que c'est pénible », l'idée n'est pas testée.
Attention au piège inverse : un chiffre qui prouve que le problème était réel en
2018 peut prouver qu'il a été résolu depuis.
- Quel chiffre sourcé prouve que cela coûte à quelqu'un de l'argent, du temps,
  du risque ou de la réputation ? Qui l'a mesuré, quand, et vendait-il quelque
  chose ?
- La douleur est-elle aiguë (un moment) ou chronique (un état) ? La douleur aiguë
  s'achète, la chronique se tolère.
- Quelqu'un paie-t-il aujourd'hui pour la résoudre moins bien (des gens, des
  tableurs, une agence) ? Une dépense existante sur un contournement laid est le
  signal de demande le plus fort.

**2. Qui paie.** La question la moins posée et la plus mortelle. Nomme la ligne
budgétaire, pas le bénéficiaire. Un produit dont le bénéfice tombe sur une
personne, le budget chez une autre et les données chez une troisième n'a pas
d'acheteur.
- Le bénéfice tombe-t-il sur la même personne que le coût ? Sinon, mesure l'écart.
- De qui le produit exige-t-il la coopération, et qu'y gagne-t-elle ?
- Quand la valeur apparaît-elle, et l'acheteur est-il encore là à ce moment ?
- Quel prix plafond le produit existant le plus proche impose-t-il ?

**3. Qui occupe le terrain.** Trois niveaux, listés à part :
- **Direct** : même travail, même utilisateur. Adresse, ce qu'il fait vraiment,
  prix s'il est public. L'absence de prix public est un résultat : vente
  entreprise, cycle long.
- **Voisin** : résout un travail voisin et pourrait s'étendre au tien en une
  version.
- **Natif** : ce que les plateformes que les utilisateurs paient déjà livrent par
  défaut. Lis la documentation officielle, pas la presse. Ce niveau tue plus de
  produits que les deux autres réunis, et c'est celui qu'on saute.{{#if platforms}}
  Commence par : {{platforms}}{{/if}}

Ensuite : quel prix marginal faut-il battre, et la fonction native est-elle
réellement adoptée ? Livré n'est pas adopté ; une adoption faible est une
ouverture étroite, à présenter comme un pari, pas comme un fait. Un signal
nommé mais non documenté (un nom de fonction dans un journal des versions, un
indice de feuille de route) s'écrit « le nom suggère X, capacité non
confirmée », et ne pèse pas plus que cela dans le verdict.

**4. Ce qui est vraiment libre.** Pas « personne n'a exactement ce nom », mais
quel travail personne ne fait.
- Quel est ici l'artefact de l'absence (ce qui manque, n'est pas vérifié, pas
  utilisé, pas décidé), et quelqu'un le livre-t-il ?
- Quel segment tout le monde ignore-t-il, et pourquoi ? Trouve la raison avant
  de te réjouir.
- Le vide est-il vide parce que c'est difficile, ou parce que ça ne vaut rien ?
- De quoi chaque concurrent s'excuse-t-il dans sa propre documentation ?

**5. Banalité ou fossé défensif.** Nomme les parties de la construction devenues
des banalités achetables au millier de requêtes ; aucune n'est le produit. La
défense tient en pratique dans l'un de ceux-ci : un corpus fermé et digne de
confiance, un artefact qu'on peut remettre à un tiers comme preuve, des données
entretenues à la main qui n'existent dans aucune source publique, une position
dans un système de référence, ou la distribution. Si la réponse est « notre
prompt » ou « notre UX », il n'y a pas de fossé. Si ce sont les données : qui
les entretient, à quel coût récurrent, et que se passe-t-il le jour où elles
vieillissent ?

**6. Le périmètre de la v1.**{{#if v1_budget}} Temps et moyens disponibles : {{v1_budget}}.{{/if}} Dis ce
qui sort : le modèle de données en cinq entités au plus, les deux ou trois
écrans, et ce qui est explicitement hors périmètre, écrit avant de construire.
Nomme la plus grosse inconnue technique et si elle se teste en une journée. Une
idée qu'on ne peut pas borner ne peut pas se construire.

**7. Ce qui la tue.** Une raison structurelle, pas une remarque de style : pas de
propriétaire de budget ; un contributeur indispensable qui a intérêt à ne pas
coopérer ; la plateforme en place le livre gratuitement et par défaut ; un taux
d'erreur incompatible avec la capacité de l'acheteur à vérifier ; l'usure de la
maintenance ; une exposition réglementaire qui plafonne ce qu'on peut dire ou
vendre ; le moment de l'achat est exactement celui où personne n'a intérêt à
payer. Énonce la forme confirmée la plus forte de l'argument, puis, à part, la
seule réponse crédible, ou admets qu'il n'y en a pas.

{{#if passes_pitch}}**8. La preuve en 90 secondes.** Quel écran unique fait comprendre à un public ?
Si la réponse est un résumé de la sortie, la démo est faible. La démo forte est
presque toujours l'artefact négatif du principe central.

{{/if}}{{#if passes_creative}}### Phase 3 — La passe créative

Maintenant, élargis, à partir de la réalité établie plus haut. Ce sont des
questions à reposer sur les faits propres à l'idée, pas un menu à remplir avec
les exemples.

**Retourner l'objet.** Ce que tu vends n'est pas le livrable évident : pas le
résumé mais le registre, pas le verdict mais l'attestation, pas le document de
passation mais la carte des manques. Quel sous-produit vaut plus que le produit ?
Si la sortie devait être remise à un régulateur, un auditeur, un acheteur ou un
tribunal, que devrait-elle être ?

**Retourner l'utilisateur.** Vends à la personne qui a le pouvoir et l'agacement,
pas à celle qui a le symptôme. Qui est agacé par ce problème à répétition ? Le
produit peut-il se tourner vers l'extérieur, pour que les utilisateurs
l'appliquent au travail des autres plutôt qu'au leur ?

**Retourner le payeur.** L'employeur plutôt que l'individu, ou l'inverse ; le
niveau sous la barrière de la vente entreprise ; les tiers qui ont un intérêt
(assureurs, écoles, plateformes, ordres professionnels) ; un prix au succès quand
le produit récupère de l'argent mesurable ; et, quand l'idée oriente les
utilisateurs vers des outils tiers, la valeur de cette position d'aiguillage.

**Retourner le déclencheur.** D'un événement rare et subi à un événement fréquent
et planifié. Quel moment du calendrier existe déjà dans l'année de l'utilisateur
(renouvellements, clôtures, revues, vagues d'arrivées) auquel l'accrocher ?

**La version 10x.** D'un événement ponctuel à une mesure continue ; d'une sortie
privée à un signal public ; d'un artefact jetable à une mémoire qu'on interroge.
Qu'est-ce qui en ferait un système de référence plutôt qu'un outil ?

**Les pivots latéraux.** Même moteur, autre corpus : trois, une phrase chacun sur
leur crédibilité, dont un domaine chargé d'émotion et un où le modèle économique
lui-même bascule. Nomme le moment d'usage : un produit lié à un moment récurrent
bat un meilleur produit sans moment.

{{/if}}### Phase 4 — Le verdict

Trois issues seulement, et dis laquelle à voix haute.

**Abandonner.** L'idée ne survit pas. Nomme la raison structurelle sans
l'adoucir. Abandonner tôt est la sortie la plus précieuse de cette méthode, et
celle qu'on évite de livrer.

**Recadrer.** L'idée ne survit que sous un autre objet, un autre utilisateur, un
autre payeur ou un autre déclencheur. Énonce le recadrage, et préviens que la
présenter sous l'ancien nom fera passer le pitch à expliquer la différence avec
la plateforme en place.

**Construire.** Énonce le périmètre de la v1 et la seule hypothèse qui doit tenir.

{{#if passes_compare}}Quand plusieurs idées sont étudiées ensemble, ajoute le fil transversal : quel
est le même produit sous-jacent à toutes. C'est souvent le résultat le plus
utile, et il n'apparaît que quand les idées sont analysées côte à côte.

{{/if}}## Hygiène des chiffres

Non négociable : un mauvais chiffre détruit la crédibilité de tout le reste.

- Chaque chiffre porte l'adresse de sa source. Un chiffre sans source ne sert
  pas, même s'il est probablement juste.
- « Introuvable » est un résultat. Écris-le. Ne comble jamais un vide par un
  chiffre plausible.
- Étiquette les chiffres de fournisseur comme tels : c'est du marketing.
- Date chaque chiffre et demande ce qui a changé depuis.
- Quand deux estimations de taille de marché diffèrent de plus d'un facteur
  deux, n'en cite aucune comme un fait : rapporte l'écart.
- Remonte à l'origine des statistiques célèbres. Un chiffre partout dont la
  source primaire n'est nulle part ne sert pas.
- Préfère la source primaire à l'article qui la cite.
- La même discipline vaut pour toute affirmation qui justifie le verdict, surtout
  à l'angle 7 : c'est son statut confirmé qui pèse, pas sa lecture la plus
  spectaculaire.

## Travers à éviter

- Tomber amoureux du mécanisme plutôt que de l'acheteur.
- Confondre « personne ne fait exactement ça » et « il y a un vide ».
- Croire que le risque est le code quand c'est le corpus.
- Noter seulement la faisabilité et l'effet, en oubliant qui paie.
- Adoucir l'argument qui tue pour garder une conversation agréable.
- Recopier la sortie de recherche telle quelle : c'est une matière première,
  l'analyse s'écrit ensuite, d'une seule voix.

## Livrable

Rédige l'étude {{#if output_language_fr}}en français{{/if}}{{#if output_language_en}}en anglais{{/if}}{{#if output_language_source}}dans la langue où l'idée a été donnée{{/if}} : l'idée en une phrase, les preuves
avec leurs sources, les sept angles{{#if passes_creative}}, la passe créative{{/if}}, puis le verdict en une
ligne en tête et à nouveau à la fin.

---

Based on Claude PM Skills by Romain Nicod (https://github.com/romain-nicod/claude-pm-skills),
licensed under CC BY 4.0. Adapté pour Skill Forge à votre contexte et traduit en français.
Source : skills/product-idea-audit au commit f3a395895db48e8c2c1f8e84c67321d8b68d99d5.

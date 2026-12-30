/* LEOUIN — résumés de cours organisés comme dans les cahiers.
   Une ligne = un bloc ; les parties sont séparées par ¦
   § section · D définition · P propriété · F formule · M méthode (étapes) · E exemple (énoncé ¦ solution) · A attention · I figure(s) */
const q=String.raw,Z={
/* ---------- parties communes de mathématiques ---------- */
ens:q`§Les nombres réels
D¦Nombre réel¦Les rationnels (quotients de deux entiers) et les irrationnels ($\sqrt2$, $\sqrt5$, $\pi$) forment l'ensemble $\mathbb R$.
F¦$\mathbb N\subset\mathbb Z\subset\mathbb D\subset\mathbb Q\subset\mathbb R$
I¦3
E¦Donner le plus petit ensemble qui contient $\dfrac{18}6$, $\dfrac7{20}$ et $\dfrac49$.¦$\dfrac{18}6=3\in\mathbb N$.¦$\dfrac7{20}=0{,}35\in\mathbb D$.¦$\dfrac49=0{,}444\dots\in\mathbb Q$.`,
ope:q`§Opérations et fractions
P¦Règle des signes¦Même signe : produit positif. Signes contraires : produit négatif.¦Soustraire, c'est ajouter l'opposé : $a-b=a+(-b)$.
P¦Fractions¦$\dfrac ab+\dfrac cb=\dfrac{a+c}b$ (même dénominateur).¦$\dfrac ab\times\dfrac cd=\dfrac{ac}{bd}$.¦$\dfrac ab\div\dfrac cd=\dfrac ab\times\dfrac dc$.
P¦Distributivité¦$(a+b)(c+d)=ac+ad+bc+bd$.
I¦5
§Puissances et priorités
F¦$a^n\times a^p=a^{n+p}$¦$\dfrac{a^n}{a^p}=a^{n-p}$¦$(a^n)^p=a^{np}$¦$a^{-n}=\dfrac1{a^n}$
M¦Ordre des calculs¦Les parenthèses.¦Les puissances.¦Les multiplications et les divisions.¦Les additions et les soustractions.
E¦Calculer $20-3\times2^2$.¦$20-3\times4=20-12=8$.`,
ord:q`§Ordre et encadrements
P¦Ordre et opérations¦Ajouter un même nombre ne change pas l'ordre.¦Multiplier par un nombre positif conserve l'ordre.¦Multiplier par un nombre négatif change le sens.
P¦Opérer sur deux encadrements¦Somme : on additionne membre à membre.¦Produit : on multiplie membre à membre si tout est positif.
A¦On ne soustrait pas et on ne divise pas deux encadrements membre à membre : on passe par $-y$ ou par $\dfrac1y$.
E¦$2\le x\le3$ et $1\le y\le2$. Encadrer $x-y$.¦$-2\le-y\le-1$.¦$2-2\le x-y\le3-1$, donc $0\le x-y\le2$.
§Intervalles
D¦Intervalle¦Le crochet est tourné vers l'intérieur quand la borne est comprise, vers l'extérieur sinon.
I¦113
P¦$[a\,;b]$¦Amplitude : $b-a$. Centre : $\dfrac{a+b}2$. Rayon : $\dfrac{b-a}2$.
§Valeur absolue
D¦Valeur absolue¦$|x|$ est la distance de $x$ à zéro : $|x|=x$ si $x\ge0$ et $|x|=-x$ si $x<0$.
F¦$|x|=a$ : $x=a$ ou $x=-a$¦$|x|\le a$ : $-a\le x\le a$¦$|x|\ge a$ : $x\le-a$ ou $x\ge a$
E¦Résoudre $|x-3|\le2$.¦$-2\le x-3\le2$, donc $1\le x\le5$ : $S=[1\,;5]$.`,
rac:q`§Racine carrée d'un réel positif
D¦Racine carrée¦$\sqrt a$ est le nombre positif dont le carré est $a$ ($a\ge0$).
P¦Équation $x^2=a$¦$a>0$ : deux solutions, $\sqrt a$ et $-\sqrt a$.¦$a=0$ : une solution, $0$.¦$a<0$ : aucune solution.
I¦7¦Les solutions de $x^2=a$
§Calculer avec les racines carrées
F¦$\sqrt{ab}=\sqrt a\times\sqrt b$¦$\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b}$¦$\sqrt{a^2}=|a|$
A¦$\sqrt{a+b}\neq\sqrt a+\sqrt b$ : $\sqrt{9+16}=5$ mais $3+4=7$.
M¦Écrire sous la forme $b\sqrt c$¦Chercher le plus grand carré parfait qui divise le nombre (4, 9, 16, 25, 36…).¦Séparer les racines.¦Sortir le carré : $\sqrt{72}=\sqrt{36\times2}=6\sqrt2$.
M¦Supprimer le radical du dénominateur¦Dénominateur $\sqrt a$ : multiplier en haut et en bas par $\sqrt a$.¦Dénominateur $\sqrt a+\sqrt b$ : multiplier par l'expression conjuguée $\sqrt a-\sqrt b$.
E¦Écrire $\dfrac2{\sqrt6-2}$ sans radical au dénominateur.¦$\dfrac{2(\sqrt6+2)}{(\sqrt6-2)(\sqrt6+2)}=\dfrac{2(\sqrt6+2)}{6-4}=\sqrt6+2$.`,
lit:q`§Développer
D¦Développer, réduire¦Développer : transformer un produit en somme.¦Réduire : regrouper les termes de même nature.
P¦Distributivité¦$k(a+b)=ka+kb$.¦$(a+b)(c+d)=ac+ad+bc+bd$.
F¦$(a+b)^2=a^2+2ab+b^2$¦$(a-b)^2=a^2-2ab+b^2$¦$(a+b)(a-b)=a^2-b^2$
I¦10¦L'aire du carré de côté $a+b$
A¦$(a+b)^2\neq a^2+b^2$ : $(2+5)^2=49$ mais $4+25=29$. Il manque le double produit.
§Factoriser
D¦Factoriser¦Transformer une somme en produit.
M¦Par où commencer ?¦Chercher un facteur commun.¦Sinon, reconnaître une identité remarquable.¦Sinon, factoriser une partie pour faire apparaître un facteur commun.¦Vérifier en remplaçant $x$ par un nombre.
E¦Factoriser $x^2-9+(x-3)(2x+1)$.¦$x^2-9=(x-3)(x+3)$.¦$(x-3)(x+3+2x+1)=(x-3)(3x+4)$.`,
equ:q`§Équations du premier degré
I¦11
M¦Résoudre une équation¦Développer et réduire chaque membre.¦Mettre les $x$ d'un côté, les nombres de l'autre.¦Diviser par le coefficient de $x$.¦Vérifier dans l'équation de départ.
P¦Équation produit¦$A\times B=0$ équivaut à $A=0$ ou $B=0$.
M¦Résoudre un problème¦Choisir l'inconnue.¦Traduire l'énoncé par une équation.¦Résoudre.¦Répondre par une phrase, avec l'unité.
§Inéquations et signes
P¦Règle¦On résout comme une équation, mais diviser par un nombre négatif change le sens.
E¦Résoudre $4-3x>10$.¦$-3x>6$.¦$x<-2$ : $S=]-\infty\,;-2[$.
M¦Signe d'un produit ou d'un quotient¦Chercher la racine de chaque facteur.¦Ranger les racines dans la première ligne du tableau.¦Écrire le signe de chaque facteur, puis appliquer la règle des signes.¦Pour un quotient, mettre une double barre sous la valeur interdite.
I¦14¦Signe de $(x+1)(-2x+6)$`,
sys:q`§Systèmes de deux équations
D¦Solution¦Un couple $(x\,;y)$ qui vérifie les deux équations à la fois.
M¦Substitution¦Isoler une inconnue dans une équation.¦La remplacer dans l'autre.¦Résoudre, puis calculer la seconde inconnue.
M¦Addition¦Multiplier les équations pour obtenir des coefficients opposés.¦Additionner : une inconnue disparaît.
I¦16¦Graphiquement : le point commun des deux droites
E¦Résoudre $x-3y=7$ et $2x+y=0$.¦$y=-2x$, donc $x+6x=7$ et $x=1$.¦$y=-2$ : $S=\{(1\,;-2)\}$.
§Inéquations à deux inconnues
M¦Résolution graphique¦Tracer la droite $ax+by+c=0$ (en pointillés si l'inégalité est stricte).¦Tester un point, par exemple $O(0\,;0)$.¦Garder le demi-plan qui convient et hachurer l'autre.`,
vec:q`§Vecteurs
D¦Vecteur $\vec{AB}$¦Il a une direction, un sens (de $A$ vers $B$) et une longueur $AB$.
P¦Égalité¦$\vec{AB}=\vec{DC}$ équivaut à : $ABCD$ est un parallélogramme.
I¦38
A¦L'ordre des lettres compte : $\vec{AB}=\vec{DC}$, et non $\vec{CD}$.
§Somme de vecteurs
F¦$\vec{AB}+\vec{BC}=\vec{AC}$ (Chasles)
I¦39,40¦Relation de Chasles · Règle du parallélogramme
P¦Milieu¦$I$ milieu de $[AB]$ : $\vec{AI}=\vec{IB}$ et $\vec{IA}+\vec{IB}=\vec0$.
§Vecteurs colinéaires
D¦Colinéaires¦$\vec u$ et $\vec v$ sont colinéaires s'il existe $k$ tel que $\vec v=k\vec u$.
P¦Utilisation¦$\vec{AB}$ et $\vec{CD}$ colinéaires : $(AB)\parallel(CD)$.¦$\vec{AB}$ et $\vec{AC}$ colinéaires : $A$, $B$, $C$ sont alignés.
E¦Simplifier $\vec{AB}+\vec{CD}+\vec{BC}$.¦$\vec{AB}+\vec{BC}+\vec{CD}=\vec{AC}+\vec{CD}=\vec{AD}$.`,
coo:q`§Calculer avec les coordonnées
F¦$\vec{AB}\,(x_B-x_A\,;y_B-y_A)$¦milieu : $\left(\dfrac{x_A+x_B}2\,;\dfrac{y_A+y_B}2\right)$¦$AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$
I¦42
P¦$\vec u(x\,;y)$ et $\vec v(x'\,;y')$¦Colinéaires : $xy'-x'y=0$.¦Orthogonaux (repère orthonormé) : $xx'+yy'=0$.
M¦Nature d'un triangle¦Calculer les trois longueurs au carré.¦Deux longueurs égales : isocèle.¦Comparer le plus grand carré à la somme des deux autres : rectangle si égalité.
E¦$A(1\,;2)$, $B(5\,;4)$. Calculer $AB$ et le milieu $I$.¦$AB=\sqrt{4^2+2^2}=\sqrt{20}=2\sqrt5$.¦$I(3\,;3)$.`,
dro:q`§Équations de droites
D¦Deux écritures¦Équation cartésienne : $ax+by+c=0$, vecteur directeur $\vec u(-b\,;a)$.¦Équation réduite : $y=mx+p$, avec $m$ coefficient directeur et $p$ ordonnée à l'origine.
I¦44
M¦Trouver une équation de $(AB)$¦Calculer $m=\dfrac{y_B-y_A}{x_B-x_A}$ (si $x_A\neq x_B$).¦Remplacer $x$ et $y$ par les coordonnées de $A$ pour trouver $p$.¦Vérifier avec $B$.
P¦Cas particuliers¦$x=k$ : parallèle à $(Oy)$. $y=p$ : parallèle à $(Ox)$. $y=mx$ : passe par $O$.
§Parallèles et perpendiculaires
F¦parallèles : $m=m'$¦perpendiculaires : $m\times m'=-1$
E¦Équation de $(AB)$ avec $A(1\,;3)$ et $B(3\,;7)$.¦$m=\dfrac{7-3}{3-1}=2$.¦$3=2\times1+p$ donc $p=1$ : $y=2x+1$.`,
pro:q`§Projeté d'un point
D¦Projection¦Le projeté $M'$ de $M$ sur $(D)$ parallèlement à $(\Delta)$ est le point de $(D)$ tel que $(MM')\parallel(\Delta)$.¦Si $(\Delta)\perp(D)$, la projection est orthogonale.
I¦52
P¦Cas particulier¦Un point de $(D)$ est son propre projeté.
§Projeté d'une figure
P¦Ce qui est conservé¦Le milieu : $I$ milieu de $[AB]$ donne $I'$ milieu de $[A'B']$.¦Le rapport : $\vec{AM}=k\vec{AB}$ donne $\vec{A'M'}=k\vec{A'B'}$.
I¦55
A¦En général, la projection ne conserve pas les longueurs.
E¦Sur $(D)$ graduée, $A'(-2)$ et $B'(8)$. Abscisse du projeté du milieu de $[AB]$ ?¦$\dfrac{-2+8}2=3$.`,
tha:q`§Droite des milieux
P¦Théorème¦La droite qui joint les milieux de deux côtés est parallèle au troisième côté et le segment mesure sa moitié.
I¦59
§Théorème de Thalès
P¦Théorème¦Si $M\in(AB)$, $N\in(AC)$ et $(MN)\parallel(BC)$, alors les trois rapports sont égaux.
F¦$\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$
I¦60,62¦Triangles emboîtés · Papillon
E¦$AM=5$, $AB=8$, $BC=12$. Calculer $MN$.¦$\dfrac58=\dfrac{MN}{12}$.¦$MN=\dfrac{5\times12}8=7{,}5$.
§Réciproque
M¦Montrer que deux droites sont parallèles¦Calculer $\dfrac{AM}{AB}$ et $\dfrac{AN}{AC}$ séparément.¦Vérifier que les points sont dans le même ordre.¦Si les rapports sont égaux, conclure $(MN)\parallel(BC)$.
P¦Agrandissement, réduction¦Rapport $k$ : longueurs $\times k$, aires $\times k^2$, volumes $\times k^3$.
I¦65¦Mesurer une hauteur avec une ombre`,
tri:q`§Cosinus, sinus et tangente
I¦71
F¦$\cos\alpha=\dfrac{\text{adjacent}}{\text{hypoténuse}}$¦$\sin\alpha=\dfrac{\text{opposé}}{\text{hypoténuse}}$¦$\tan\alpha=\dfrac{\text{opposé}}{\text{adjacent}}$
M¦Choisir le bon rapport¦Repérer l'angle connu ou cherché.¦Nommer le côté connu et le côté cherché (adjacent, opposé, hypoténuse).¦Choisir le rapport qui contient ces deux côtés.¦Pour un angle, utiliser $\cos^{-1}$, $\sin^{-1}$ ou $\tan^{-1}$.
E¦Un arbre est vu sous $35^\circ$ à 40 m. Sa hauteur ?¦$\tan35^\circ=\dfrac h{40}$.¦$h=40\times\tan35^\circ\approx28$ m.
I¦178
§Relations et angles remarquables
F¦$\cos^2x+\sin^2x=1$¦$\tan x=\dfrac{\sin x}{\cos x}$¦$\sin(90^\circ-x)=\cos x$
I¦74
A¦Le sinus et le cosinus d'un angle aigu sont compris entre 0 et 1.`,
tra:q`§Symétries
D¦Symétrie axiale $S_\Delta$¦$\Delta$ est la médiatrice de $[MM']$.
D¦Symétrie centrale $S_O$¦$O$ est le milieu de $[MM']$.
I¦78,79¦Symétrie axiale · Symétrie centrale
§Translation
D¦Translation de vecteur $\vec v$¦$\vec{MM'}=\vec v$.
I¦80
P¦Conservation¦Symétries et translations conservent les longueurs, les angles, les aires et le parallélisme.
§Homothétie
D¦Homothétie de centre $\Omega$ et de rapport $k$¦$\vec{\Omega M'}=k\,\vec{\Omega M}$.
I¦81
P¦Effets¦Longueurs $\times|k|$, aires $\times k^2$, angles conservés.¦L'image d'une droite est une droite parallèle.
E¦Rapport $-3$, segment de 2,5 cm, aire de 4 cm².¦Longueur image : $7{,}5$ cm.¦Aire image : $4\times9=36$ cm².`,
aff:q`§Fonction linéaire et fonction affine
D¦Définitions¦Linéaire : $f(x)=ax$ (proportionnalité, droite passant par $O$).¦Affine : $f(x)=ax+b$, avec $b=f(0)$.
I¦84¦Deux fonctions linéaires
F¦$a=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$
I¦86,87¦$a>0$ · $a<0$
M¦Trouver $f(x)=ax+b$¦Calculer $a$ avec deux valeurs connues.¦Remplacer dans $f(x_1)=ax_1+b$ pour trouver $b$.¦Vérifier avec la seconde valeur.
E¦$f(2)=1$ et $f(5)=10$.¦$a=\dfrac{10-1}{5-2}=3$.¦$1=6+b$ donc $b=-5$ : $f(x)=3x-5$.
§Représenter et comparer
M¦Tracer la droite¦Calculer les images de deux valeurs de $x$.¦Placer les deux points et tracer.
P¦Lecture graphique¦$f(x)=g(x)$ : abscisse du point commun.¦$f(x)>g(x)$ : la droite de $f$ est au-dessus.
I¦188¦Comparer deux tarifs
P¦Affine par morceaux¦$|x-3|=x-3$ si $x\ge3$ et $|x-3|=3-x$ si $x\le3$ : la courbe est formée de deux demi-droites.`,
pba:q`§Expérience aléatoire
D¦Vocabulaire¦Issue : résultat possible. Événement : ensemble d'issues.
F¦$P(A)=\dfrac{\text{nombre d'issues favorables}}{\text{nombre d'issues possibles}}$
P¦À savoir¦$0\le P(A)\le1$. Événement certain : 1. Impossible : 0.¦Cette formule demande des issues équiprobables.
I¦195
§Calculer avec des événements
I¦94,95¦Contraire · Réunion
F¦$P(\bar A)=1-P(A)$¦$P(A\cup B)=P(A)+P(B)-P(A\cap B)$
P¦Incompatibles et indépendants¦Incompatibles : $P(A\cap B)=0$.¦Indépendants : $P(A\cap B)=P(A)\times P(B)$.
§Diagramme, tableau, arbre
I¦96¦Commencer par la partie commune
M¦Utiliser un arbre¦La somme des branches issues d'un même nœud vaut 1.¦On multiplie le long d'un chemin.¦On additionne les chemins qui conviennent.
E¦40 élèves : 24 parlent pulaar, 15 wolof, 9 les deux. Probabilité d'aucune des deux langues ?¦Pulaar seul : 15 ; wolof seul : 6 ; les deux : 9.¦Aucune : $40-30=10$, soit $\dfrac{10}{40}=\dfrac14$.`,
pyr:q`§La pyramide
D¦Pyramide régulière¦La base est un polygone régulier et la hauteur $[SH]$ passe par son centre. Les faces latérales sont des triangles isocèles superposables.
I¦100,101¦Pyramide régulière · Patron
F¦$V=\dfrac13\times\text{aire de la base}\times h$
P¦Compter¦Base à $n$ côtés : $n+1$ faces, $2n$ arêtes, $n+1$ sommets.
P¦Section parallèle à la base¦C'est une réduction de rapport $k=\dfrac{SH'}{SH}$ : aire $\times k^2$, volume $\times k^3$.
I¦102
E¦Base carrée de côté 6 cm, hauteur 10 cm.¦$V=\dfrac13\times36\times10=120$ cm³.`,
con:q`§Le cône de révolution
D¦Cône¦Il est engendré par un triangle rectangle qui tourne autour d'un côté de l'angle droit. $g$ est la génératrice.
I¦103,104¦Le cône · Son patron
F¦$g^2=r^2+h^2$¦aire latérale $=\pi rg$¦$V=\dfrac13\pi r^2h$
P¦Patron¦Un disque de rayon $r$ et un secteur de rayon $g$, d'angle $\dfrac{360\times r}g$ degrés.
P¦Section parallèle à la base¦Réduction de rapport $k=\dfrac{SO'}{SO}$ : aire $\times k^2$, volume $\times k^3$.
I¦105
E¦$r=3$ cm et $h=4$ cm.¦$g=\sqrt{9+16}=5$ cm.¦Aire latérale : $15\pi$ cm². $V=12\pi$ cm³.`,
/* ---------- parties communes de physique-chimie ---------- */
dis:q`§Préparer une solution par dissolution
I¦228
M¦Les cinq étapes¦Peser le soluté.¦Le verser dans la fiole jaugée avec l'entonnoir et rincer.¦Ajouter de l'eau distillée à moitié.¦Boucher et agiter jusqu'à dissolution complète.¦Compléter jusqu'au trait de jauge, puis homogénéiser.
§Diluer une solution
D¦Dilution¦Ajouter de l'eau à une solution mère pour obtenir une solution fille moins concentrée.
I¦230
F¦$C_0\times V_0=C_f\times V_f$
P¦À savoir¦La quantité de soluté ne change pas : seul le volume augmente.`,
mvo:q`§La masse et le volume
P¦Mesures¦La masse se mesure avec une balance, en kg.¦Le volume se mesure avec une éprouvette graduée, en m³, en L ou en mL.
F¦1 cm³ = 1 mL¦1 dm³ = 1 L¦1 m³ = 1000 L
I¦273,275¦Lire en face, au bas du ménisque · Volume d'un solide
F¦$V_{solide}=V_2-V_1$
§La masse volumique
D¦Masse volumique¦C'est la masse d'une unité de volume d'un matériau.
F¦$\rho=\dfrac mV$¦1 g/cm³ = 1000 kg/m³
M¦Masse volumique d'un liquide¦Peser l'éprouvette vide : $m_1$.¦Verser un volume $V$ de liquide et peser : $m_2$.¦Calculer $\rho=\dfrac{m_2-m_1}V$.
E¦Vide : 140 g ; avec 50 mL d'huile : 186 g.¦$m=46$ g.¦$\rho=\dfrac{46}{50}=0{,}92$ g/mL.
§Densité et flottaison
F¦$d=\dfrac{\rho}{\rho_{eau}}$ (sans unité)
P¦Règle¦$d<1$ : le corps flotte. $d>1$ : il coule.
I¦279`,
poi:q`§Le poids d'un corps
D¦Poids¦Force exercée par la Terre sur le corps. Point d'application : $G$. Direction : verticale. Sens : vers le bas. Il se mesure avec un dynamomètre, en newton.
F¦$P=m\times g$¦$m$ en kg, $P$ en N
I¦284¦$P$ est proportionnel à $m$
A¦Ne pas confondre : la masse est la même partout ; le poids change avec le lieu.
I¦285
E¦Poids de 5 kg sur la Terre ($g=9{,}8$) et sur la Lune ($g=1{,}6$).¦Terre : $5\times9{,}8=49$ N.¦Lune : $5\times1{,}6=8$ N.`,
ohm:q`§La loi d'Ohm
D¦Résistance¦Elle s'exprime en ohm (Ω) et mesure la gêne au passage du courant.
F¦$U=R\times I$
I¦292¦Le montage : ampèremètre en série, voltmètre en dérivation
P¦Caractéristique¦Pour un dipôle ohmique, c'est une droite qui passe par l'origine.
I¦294
E¦$U=6$ V et $I=0{,}3$ A.¦$R=\dfrac6{0{,}3}=20\ \Omega$.
§Le code des couleurs
I¦302
M¦Lire les anneaux¦1er et 2e anneaux : les deux premiers chiffres.¦3e anneau : le nombre de zéros.¦4e anneau : la tolérance (or 5 %, argent 10 %).
E¦Jaune, violet, rouge.¦4, 7 et deux zéros : $4700\ \Omega$.
§Associer deux résistances
F¦série : $R_{éq}=R_1+R_2$¦dérivation : $\dfrac1{R_{éq}}=\dfrac1{R_1}+\dfrac1{R_2}$
P¦À savoir¦En dérivation, la résistance équivalente est plus petite que chacune des deux.`,
ene:q`§La puissance électrique
D¦Puissance nominale¦C'est la puissance reçue par l'appareil sous sa tension normale. Elle est écrite sur l'appareil.
I¦310
F¦$P=U\times I$ (W = V × A)
§L'énergie électrique
F¦$E=P\times t$¦1 kWh = 1000 Wh = 3 600 000 J
P¦Unités¦$P$ en W et $t$ en s : $E$ en joule.¦$P$ en kW et $t$ en h : $E$ en kWh.
§Le compteur et la facture
I¦311
M¦Calculer une facture¦Énergie = nouvel index − ancien index.¦Prix = énergie × prix du kWh.
E¦Index : 4236 puis 4323, à 6 MRU le kWh.¦$4323-4236=87$ kWh.¦$87\times6=522$ MRU.`,
opt:q`§La réflexion de la lumière
D¦Vocabulaire¦Rayon incident, rayon réfléchi, point d'incidence $I$, normale : perpendiculaire à la surface en $I$.
I¦321
F¦$r=i$
A¦Les angles $i$ et $r$ se mesurent toujours avec la normale, jamais avec le miroir.
§La réfraction
D¦Réfraction¦Changement de direction de la lumière quand elle traverse la surface entre deux milieux transparents.
F¦$n_1\times\sin i_1=n_2\times\sin i_2$
I¦324
P¦Sens de la déviation¦De l'air vers l'eau ou le verre : le rayon se rapproche de la normale.¦De l'eau ou du verre vers l'air : il s'en éloigne.¦Indices : air 1 ; eau 1,33 ; verre 1,5.
E¦De l'air dans l'eau avec $i_1=40^\circ$.¦$\sin i_2=\dfrac{\sin40^\circ}{1{,}33}=\dfrac{0{,}643}{1{,}33}\approx0{,}483$.¦$i_2\approx29^\circ$.
§La réflexion totale
P¦Condition¦La lumière va vers un milieu moins réfringent et $i$ dépasse l'angle limite $i_L$.
F¦$\sin i_L=\dfrac{n_2}{n_1}$
I¦327,329
P¦Dispersion¦Le prisme sépare la lumière blanche en couleurs, du rouge au violet.
I¦331`};
const RES={
'm3-1':q`§Division euclidienne, multiples et diviseurs
D¦Division euclidienne¦Diviser $a$ par $b$, c'est chercher combien de fois $b$ entre dans $a$ (quotient $q$) et ce qui reste ($r$).
F¦$a=b\times q+r$ avec $0\le r<b$
D¦Multiple, diviseur¦Si $r=0$, $a$ est un multiple de $b$ et $b$ est un diviseur de $a$.
E¦Diviser 230 par 12.¦$12\times19=228$ et $12\times20=240$.¦$230=12\times19+2$ : quotient 19, reste 2.
§Critères de divisibilité
P¦Un entier est divisible¦par 2 : chiffre des unités 0, 2, 4, 6 ou 8 ;¦par 3 (ou 9) : somme des chiffres multiple de 3 (ou 9) ;¦par 4 : les deux derniers chiffres forment un multiple de 4 ;¦par 5 : chiffre des unités 0 ou 5 ;¦par 11 : différence des sommes de chiffres de rangs impairs et pairs multiple de 11.
§Nombres premiers
D¦Nombre premier¦Il a exactement deux diviseurs : 1 et lui-même. 1 n'est pas premier.
M¦Tester si $p$ est premier¦Diviser $p$ par 2, 3, 5, 7, 11…¦S'arrêter quand le carré du diviseur dépasse $p$.¦Si aucune division ne tombe juste, $p$ est premier.
§PGCD et PPCM
M¦Avec les facteurs premiers¦Décomposer les deux nombres.¦PGCD : facteurs communs, avec le plus petit exposant.¦PPCM : tous les facteurs, avec le plus grand exposant.
E¦PGCD et PPCM de 360 et 84.¦$360=2^3\times3^2\times5$ et $84=2^2\times3\times7$.¦PGCD $=2^2\times3=12$ ; PPCM $=2^3\times3^2\times5\times7=2520$.
P¦Quel outil ?¦Partager au maximum, sans reste : PGCD. Se retrouver en même temps : PPCM.
§Numération binaire
M¦Passer d'une base à l'autre¦Base 10 vers base 2 : diviser par 2 jusqu'à 0, lire les restes du dernier au premier.¦Base 2 vers base 10 : additionner les puissances de 2 dont le bit est 1.
I¦1¦$50=(110010)_2$`,
'm3-2':['ens','ope','ord','rac'],'m3-3':['lit'],'m3-4':['equ','sys'],
'm3-5':q`§Angle au centre et longueur d'un arc
D¦Angle au centre¦Son sommet est le centre du cercle.
I¦22
F¦$180^\circ=\pi$ rad¦$L=\dfrac{\pi\times R\times n}{180}$ ($n$ en degrés)
E¦Convertir $150^\circ$ en radians.¦$150\times\dfrac{\pi}{180}=\dfrac{5\pi}6$.
§Angle inscrit
D¦Angle inscrit¦Son sommet est sur le cercle et ses côtés coupent le cercle.
P¦Théorème¦L'angle inscrit vaut la moitié de l'angle au centre qui intercepte le même arc.¦Deux angles inscrits qui interceptent le même arc sont égaux.
I¦24,25¦$\widehat{AOB}=2\,\widehat{AMB}$ · $\widehat{AMB}=\widehat{ANB}$
P¦Cas du diamètre¦Si $[AB]$ est un diamètre, alors $\widehat{AMB}=90^\circ$.
I¦26
M¦Calculer un angle¦Repérer l'arc intercepté.¦Chercher un autre angle qui intercepte le même arc.¦Utiliser aussi : somme des angles d'un triangle, $180^\circ$.
E¦$\widehat{BOC}=100^\circ$. Calculer $\widehat{BAC}$.¦Même arc $BC$ : $\widehat{BAC}=\dfrac{100^\circ}2=50^\circ$.`,
'm3-6':q`§Triangle rectangle et cercle circonscrit
P¦Propriété¦Un triangle rectangle est inscrit dans le cercle dont l'hypoténuse est un diamètre.¦La médiane issue de l'angle droit mesure la moitié de l'hypoténuse.
I¦32
§Théorème de Pythagore
P¦Théorème¦Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.
F¦$ABC$ rectangle en $A$ : $BC^2=AB^2+AC^2$
I¦33¦$25=9+16$
M¦Calculer un côté¦Repérer l'angle droit et l'hypoténuse.¦Hypoténuse cherchée : additionner les carrés.¦Côté de l'angle droit cherché : soustraire les carrés.¦Prendre la racine carrée.
E¦$EF=41$, $DE=9$, triangle rectangle en $D$.¦$DF^2=41^2-9^2=1681-81=1600$.¦$DF=40$.
§Réciproque et contraposée
M¦Le triangle est-il rectangle ?¦Calculer le carré du plus grand côté.¦Calculer séparément la somme des carrés des deux autres.¦Égalité : rectangle (réciproque). Sinon : non rectangle (contraposée).
A¦Faire les deux calculs séparément, avant de conclure.
F¦diagonale d'un carré : $a\sqrt2$¦hauteur d'un triangle équilatéral : $\dfrac{a\sqrt3}2$`,
'm3-7':['vec','coo','dro'],'m3-8':['pro'],'m3-9':['tha'],'m3-10':['tri'],'m3-11':['tra'],'m3-12':['aff'],'m3-13':['pba'],'m3-14':['pyr','con'],
'm4-1':['ens','ope'],'m4-2':['ord'],'m4-3':['rac'],'m4-4':['lit'],'m4-5':['equ'],'m4-6':['vec'],'m4-7':['coo'],'m4-8':['dro'],'m4-9':['sys'],'m4-10':['pro'],'m4-11':['tha'],'m4-12':['tra'],'m4-13':['tri'],'m4-14':['aff'],'m4-15':['pba'],'m4-16':['pyr'],'m4-17':['con'],
'p3-1':q`§Atomes et molécules
D¦Atome, molécule¦L'atome est un très petit grain de matière, représenté par un symbole (H, C, O, N).¦La molécule est un assemblage d'atomes, représenté par une formule ($H_2O$, $CO_2$).
I¦215
P¦Corps simple, corps composé¦Simple : une seule sorte d'atomes ($O_2$, $Ar$). Composé : plusieurs sortes ($H_2O$, $CH_4$).
§La réaction chimique
D¦Réaction chimique¦Des corps disparaissent (réactifs) et de nouveaux corps se forment (produits).
P¦Combustion¦Il faut un combustible, un comburant (le dioxygène) et de la chaleur.
P¦Deux tests¦Le $CO_2$ trouble l'eau de chaux.¦L'eau bleuit le sulfate de cuivre anhydre blanc.
I¦217,218¦$CO_2$ et eau de chaux · Eau et sulfate de cuivre
A¦Si le dioxygène manque, il se forme du monoxyde de carbone $CO$, mortel, sans couleur ni odeur. Ne jamais brûler de charbon dans une pièce fermée.
§Conservation et équation-bilan
P¦Loi de Lavoisier¦Les atomes et la masse totale se conservent.
F¦masse des réactifs = masse des produits
M¦Équilibrer une équation¦Écrire les formules des réactifs et des produits.¦Compter les atomes de chaque côté.¦Placer des coefficients devant les formules, sans changer les petits nombres.¦Vérifier chaque atome.
E¦Équilibrer $CH_4+O_2\to CO_2+H_2O$.¦H : 4 à gauche, donc $2H_2O$.¦O : 4 à droite, donc $2O_2$.¦$CH_4+2O_2\to CO_2+2H_2O$.`,
'p3-2':[q`§Soluté, solvant, solution
D¦Vocabulaire¦Soluté : corps dissous. Solvant : liquide qui dissout. Solution : le mélange homogène obtenu.¦Si le solvant est l'eau, la solution est aqueuse.
P¦Solution saturée¦Elle ne peut plus dissoudre de soluté : il en reste au fond.
§La concentration massique
F¦$C_m=\dfrac mV$¦$C_m$ en g/L, $m$ en g, $V$ en L
A¦$V$ est le volume de la solution, en litres : 250 mL = 0,25 L.
E¦6 g de sel dans 0,5 L.¦$C_m=\dfrac6{0{,}5}=12$ g/L.`,'dis'],
'p3-3':q`§Le pH
D¦pH¦Nombre sans unité, compris en général entre 0 et 14, qui indique l'acidité d'une solution aqueuse.
P¦Trois natures¦$pH<7$ : acide (citron, vinaigre, cola).¦$pH=7$ : neutre (eau pure).¦$pH>7$ : basique (savon, soude, lessive).
§Mesurer le pH
P¦Deux moyens¦Papier pH : rapide, valeur approchée.¦pH-mètre : valeur précise, avec un chiffre après la virgule.
I¦239
M¦Utiliser le pH-mètre¦Rincer la sonde à l'eau distillée et l'essuyer.¦La plonger dans la solution.¦Attendre que la valeur soit stable, puis lire.¦Rincer de nouveau.
§Effet de la dilution
P¦Règle¦Quand on ajoute de l'eau, le pH se rapproche de 7 sans le dépasser.
I¦240,241¦Acide : le pH augmente · Base : le pH diminue
E¦On dilue un jus de $pH=2{,}4$. Peut-il atteindre 7,5 ?¦Non : une solution acide ne devient jamais basique par dilution.
§Les précautions d'emploi
I¦242
A¦Porter des lunettes et des gants. Verser l'acide dans l'eau, jamais l'inverse. Ne jamais mélanger l'eau de Javel et un acide : il se dégage un gaz toxique.`,
'p3-4':q`§Les trois états de la matière
I¦247,248,250
P¦Les molécules¦Solide : serrées et ordonnées.¦Liquide : serrées, désordonnées, elles glissent.¦Gaz : très espacées et en mouvement rapide.
§Propriétés des solides et des liquides
D¦Solide¦Il a une forme propre et un volume propre.
D¦Liquide¦Il a un volume propre mais pas de forme propre. Sa surface libre est plane et horizontale au repos. Il est pratiquement incompressible.
I¦251
A¦Le sable, le sel et la farine coulent, mais ce sont des solides divisés : chaque grain garde sa forme.
§Propriétés des gaz
D¦Gaz¦Il n'a ni forme propre ni volume propre : il occupe tout l'espace offert.
P¦Compressible et expansible¦On peut réduire son volume en poussant, l'augmenter en tirant. La masse ne change pas.
I¦253¦Une seringue bouchée
E¦L'odeur d'un parfum se répand dans la pièce. Pourquoi ?¦Un gaz est expansible : il occupe tout le volume disponible.`,
'p3-5':q`§Les six changements d'état
I¦264
P¦Chaleur¦Fusion, vaporisation et sublimation : le corps reçoit de la chaleur.¦Solidification, liquéfaction et condensation : il en cède.
§Les températures de changement d'état
I¦266¦On chauffe de la glace
P¦Corps pur¦La température reste constante pendant le changement d'état.¦Eau pure : fusion à $0^\circ$C, ébullition à $100^\circ$C (pression normale).
A¦Quand l'eau bout, augmenter la flamme ne la rend pas plus chaude : elle s'évapore plus vite.
§Masse et volume
P¦Conservation¦La masse ne change pas. Le volume change : l'eau augmente de volume en gelant.
I¦267
E¦200 g de glace fondent dans un sachet fermé.¦On obtient 200 g d'eau, de volume plus petit que la glace.`,
'p3-6':['mvo'],
'p3-7':['poi',q`§La gravitation universelle
P¦Loi de Newton¦Deux corps s'attirent avec une force qui augmente avec leurs masses et diminue avec la distance.
F¦$F=G\times\dfrac{m_A\times m_B}{d^2}$
P¦Altitude¦$g$ diminue quand on s'éloigne de la Terre.`],
'p3-8':['ohm',q`§Lire un appareil à aiguille
F¦$\text{valeur}=\dfrac{\text{calibre}\times\text{lecture}}{\text{nombre de divisions}}$
M¦Choisir le calibre¦Commencer par le plus grand calibre.¦Descendre au plus petit calibre supérieur à la valeur mesurée.
E¦Calibre 500 mA, 100 divisions, lecture 45.¦$I=\dfrac{500\times45}{100}=225$ mA.`],
'p3-9':['ene',q`§La sécurité et les économies
A¦Ne jamais toucher une prise ou un fil avec les mains mouillées. Ne pas brancher trop d'appareils sur une seule prise : les fils chauffent.
P¦Économiser¦Remplacer les lampes par des LED, éteindre les appareils inutilisés.`],
'p3-10':['opt'],
'p4-1':q`§Objet et matériau
D¦Définitions¦L'objet technique est fabriqué par l'être humain. Le matériau est la matière dont il est fait (fer, verre, plastique).
§Les trois familles de matériaux
I¦336
D¦Métal, alliage¦Un métal est un corps pur (Fe, Cu, Al, Zn, Au, Ag). Un alliage est un mélange contenant au moins un métal : acier (Fe, C), bronze (Cu, Sn), laiton (Cu, Zn).
§Reconnaître les métaux et les plastiques
P¦Métaux¦L'aimant attire le fer et l'acier. Cuivre : rouge-orangé, 8,9 g/cm³. Aluminium : gris clair, 2,7 g/cm³. Fer : gris, 7,8 g/cm³.
I¦337,338,339¦PE : flotte · PVC : coule · PS : flotte dans l'eau salée
§La corrosion
P¦Fer¦La rouille $Fe_2O_3$ est poreuse : l'air humide passe et la corrosion continue.
P¦Aluminium¦L'alumine $Al_2O_3$ est imperméable : elle protège le métal.
F¦$4Fe+3O_2\to2Fe_2O_3$¦$4Al+3O_2\to2Al_2O_3$
E¦Comment protéger un portail en fer ?¦Le peindre, le graisser ou le recouvrir de zinc (galvanisation) pour empêcher le contact avec l'air humide.`,
'p4-2':q`§Atomes et molécules
D¦Atome¦Un noyau entouré d'électrons. Il est électriquement neutre.
D¦Molécule¦Assemblage d'atomes. Monoatomique : un seul atome ($He$, $Ar$). Polyatomique : plusieurs ($O_2$, $CO_2$).
I¦215
§La réaction chimique et la loi de Lavoisier
P¦Lavoisier¦La masse et les atomes se conservent.
M¦Équilibrer une équation¦Équilibrer C, puis H.¦Finir par O.¦Si un coefficient est une fraction, multiplier toute l'équation par 2.
E¦Équilibrer $C_4H_{10}+O_2\to CO_2+H_2O$.¦$C_4H_{10}+\dfrac{13}2O_2\to4CO_2+5H_2O$.¦$2C_4H_{10}+13O_2\to8CO_2+10H_2O$.
§Quantité de matière
F¦$n=\dfrac mM$¦gaz : $n=\dfrac V{V_m}$
P¦Proportions¦Pour $aA+bB\to cC$ : $\dfrac{n_A}a=\dfrac{n_B}b=\dfrac{n_C}c$.¦Le réactif limitant a le plus petit rapport ; l'autre est en excès.
E¦On brûle 8 g de $CH_4$ ($M=16$ g/mol).¦$n(CH_4)=0{,}5$ mol.¦$n(O_2)=2\times0{,}5=1$ mol, soit 32 g.
§La combustion
P¦Complète ou incomplète¦Complète : $CO_2$ et $H_2O$. Incomplète, par manque d'air : carbone et $CO$ toxique.
I¦217,218
§La composition centésimale
F¦$\%\,X=\dfrac{\text{nombre d'atomes}\times M(X)}{M}\times100$`,
'p4-3':[q`§Vocabulaire et concentrations
F¦$C=\dfrac nV$ (mol/L)¦$C_m=\dfrac mV$ (g/L)¦$C_m=C\times M$
I¦358¦Passer d'une grandeur à l'autre
A¦Le volume s'exprime en litres.
E¦5,85 g de $NaCl$ ($M=58{,}5$ g/mol) dans 500 mL.¦$n=0{,}1$ mol.¦$C=\dfrac{0{,}1}{0{,}5}=0{,}2$ mol/L.
§Les ions en solution
D¦Ion¦Atome ou groupe d'atomes qui a perdu ou gagné des électrons.¦Cation : positif ($Na^+$, $Cu^{2+}$). Anion : négatif ($Cl^-$, $SO_4^{2-}$).
P¦Neutralité¦Une solution contient autant de charges + que de charges −.
F¦$CaCl_2\to Ca^{2+}+2Cl^-$`,'dis',q`P¦Facteur de dilution¦$F=\dfrac{C_0}{C_f}=\dfrac{V_f}{V_0}$. Diluer 10 fois 20 mL donne 200 mL.`],
'p4-4':q`§Le pH et la nature d'une solution
P¦Trois natures¦$pH<7$ : acide. $pH=7$ : neutre. $pH>7$ : basique.¦Plus le pH est petit, plus la solution est acide.
I¦239¦Le pH-mètre donne une valeur précise
§Les ions responsables
I¦372,373,374¦Acide · Neutre · Basique
P¦Ions¦Acide : plus d'ions hydronium $H_3O^+$. Basique : plus d'ions hydroxyde $OH^-$. Neutre : autant.
F¦$HCl+H_2O\to H_3O^++Cl^-$¦$NaOH\to Na^++OH^-$
§Effet de la dilution
I¦240,241
P¦Diluer 10 fois un acide fort ou une base forte¦Acide : le pH augmente de 1. Base : le pH diminue de 1. Il ne dépasse jamais 7.
E¦Acide chlorhydrique de $pH=2$ dilué 100 fois.¦Deux dilutions par 10 : $pH=2+2=4$.
A¦Les solutions très acides ou très basiques brûlent la peau et les yeux : lunettes, gants, et toujours verser l'acide dans l'eau.
I¦242`,
'p4-5':['mvo',q`I¦386¦La pente donne la masse volumique
P¦Densité d'un gaz par rapport à l'air¦$d=\dfrac M{29}$. Le butane et le propane sont plus lourds que l'air : une fuite s'accumule près du sol.`],
'p4-6':[q`§Les forces
D¦Force¦Elle a un point d'application, une direction, un sens et une intensité en newton (N).¦De contact : tension, réaction. À distance : poids.
I¦394,395,396¦Tension du fil · Réaction · Poussée d'Archimède`,'poi',q`§L'équilibre d'un solide
P¦Solide soumis à deux forces¦À l'équilibre : même droite d'action, sens contraires, même intensité.
F¦$\vec P+\vec R=\vec0$ donc $R=P$
M¦Représenter une force à l'échelle¦Calculer l'intensité.¦Calculer la longueur de la flèche avec l'échelle.¦Tracer depuis le point d'application, dans le bon sens.
§Le ressort
I¦400
F¦$T=K\times\Delta L$¦$\Delta L=L-L_0$ en m, $K$ en N/m
E¦Masse de 400 g, allongement 8 cm ($g=10$).¦$T=P=4$ N.¦$K=\dfrac4{0{,}08}=50$ N/m.
§La poussée d'Archimède
F¦$F_A=\rho_{liquide}\times V_{immergé}\times g$
P¦Direction et sens¦Verticale, vers le haut. Elle est égale au poids du liquide déplacé.
§La gravitation universelle
F¦$F=G\times\dfrac{m_A\times m_B}{d^2}$`],
'p4-7':q`§Courant et tension
P¦Sens conventionnel¦Hors du générateur, le courant va de la borne + à la borne −.
I¦406
P¦Mesurer¦Intensité $I$ en ampère : ampèremètre en série.¦Tension $U$ en volt : voltmètre en dérivation.
I¦407
§Lire un appareil à aiguille
F¦$\text{valeur}=\dfrac{\text{calibre}\times\text{lecture}}{\text{nombre de divisions}}$
E¦Calibre 5 A, 100 divisions, lecture 44.¦$I=\dfrac{5\times44}{100}=2{,}2$ A.
§Les lois des nœuds et des mailles
I¦410,411¦En série · En dérivation
P¦En série¦Même intensité partout ; les tensions s'additionnent : $U_G=U_1+U_2$.
P¦En dérivation¦Même tension ; les intensités s'additionnent : $I=I_1+I_2$.
P¦Une lampe grille¦En série, tout s'éteint. En dérivation, les autres restent allumées.`,
'p4-8':['ohm',q`E¦$40\ \Omega$ et $60\ \Omega$ en dérivation.¦$R_{éq}=\dfrac{40\times60}{40+60}=24\ \Omega$.`],
'p4-9':['ene',q`§L'installation de la maison
I¦436¦Les appareils sont en dérivation
P¦Montage¦Tous reçoivent la même tension (220 V) et fonctionnent séparément. Les puissances s'additionnent.
M¦Choisir un fusible ou un disjoncteur¦Additionner les puissances des appareils qui fonctionnent ensemble.¦Calculer $I=\dfrac PU$.¦Prendre le plus petit calibre supérieur à $I$, adapté aux fils.
A¦Un fusible trop fort ne protège plus : les fils peuvent prendre feu.`],
'p4-10':['opt'],
'p4-11':q`§Les deux sortes de lentilles
I¦458,459
D¦Vergence¦$C$ s'exprime en dioptrie (δ) ; elle est d'autant plus grande que la lentille dévie plus la lumière.
F¦$C=\dfrac1f$ ($f$ en mètre)
E¦$f=25$ mm.¦$C=\dfrac1{0{,}025}=40$ δ.
§Construire une image
M¦Les trois rayons issus de $B$¦Parallèle à l'axe : il sort en passant par $F'$.¦Passant par $O$ : il n'est pas dévié.¦Passant par $F$ : il sort parallèle à l'axe.
I¦468
F¦$\dfrac1{\overline{OA'}}-\dfrac1{\overline{OA}}=\dfrac1f$¦$\gamma=\dfrac{\overline{A'B'}}{\overline{AB}}=\dfrac{\overline{OA'}}{\overline{OA}}$
P¦Interpréter¦$\overline{OA'}>0$ : image réelle, visible sur un écran. $\overline{OA'}<0$ : virtuelle.¦$\gamma<0$ : renversée. $\gamma>0$ : droite.
A¦L'objet est à gauche : $\overline{OA}$ est négatif.
§La loupe
P¦Condition¦Objet placé entre $F$ et $O$ : image virtuelle, droite et agrandie.
I¦462
§L'œil et les lunettes
I¦463,464¦Myope : image devant la rétine · Corrigé par une lentille divergente
I¦465,466¦Hypermétrope : image derrière la rétine · Corrigé par une lentille convergente`};
/* 7D : méthode et exemple ajoutés à la fin de chaque résumé */
const PLUS={
complexes:q`M¦Trouver un ensemble de points¦Faire apparaître $z-z_A$ et $z-z_B$.¦Module : traduire par des distances $AM$ et $BM$.¦Argument ou nature du quotient : traduire par un angle.¦Exclure les points interdits.
E¦Mettre $z=1+i\sqrt3$ sous forme exponentielle.¦$|z|=2$, $\cos\theta=\dfrac12$, $\sin\theta=\dfrac{\sqrt3}2$.¦$z=2e^{i\frac\pi3}$.`,
suites:q`M¦Étudier $u_{n+1}=au_n+b$¦Résoudre $\ell=a\ell+b$.¦Poser $v_n=u_n-\ell$ et montrer que $(v_n)$ est géométrique de raison $a$.¦Exprimer $v_n$, puis $u_n=v_n+\ell$, et conclure sur la limite.
A¦Pour prouver qu'une suite est géométrique, on montre $v_{n+1}=q\,v_n$ pour tout $n$, pas seulement pour les premiers termes.`,
fonctions:q`M¦Étudier une fonction¦Domaine de définition et limites aux bornes, asymptotes.¦Dérivée et signe.¦Tableau de variation avec les limites et les extremums.¦Points particuliers, tangentes, puis courbe.
E¦Montrer que $x^3+x-1=0$ a une solution unique dans $]0\,;1[$.¦$f'(x)=3x^2+1>0$ : $f$ est continue et strictement croissante.¦$f(0)=-1$ et $f(1)=1$ : signes contraires, donc solution unique.`,
integrales:q`M¦Choisir une technique¦Primitive usuelle ?¦Forme $u'u^n$, $\dfrac{u'}u$ ou $u'e^u$ ?¦Sinon, intégration par parties (ALPES).
E¦$\displaystyle\int_0^1xe^x\,dx$.¦$u=x$, $v'=e^x$ : $[xe^x]_0^1-\displaystyle\int_0^1e^x\,dx$.¦$e-(e-1)=1$.`,
logexp:q`M¦Résoudre avec $\ln$¦Écrire les conditions d'existence.¦Se ramener à $\ln A=\ln B$, donc $A=B$.¦Garder les solutions qui vérifient les conditions.
E¦Résoudre $\ln(x-1)+\ln(x+1)=\ln3$.¦Condition : $x>1$.¦$x^2-1=3$, $x=\pm2$ : $S=\{2\}$.`,
equadiff:q`M¦Trouver la solution particulière¦Écrire la solution générale.¦Remplacer par les conditions initiales.¦Résoudre pour trouver les constantes.
E¦$y'=-2y$ et $y(0)=3$.¦$y=Ce^{-2x}$ et $C=3$.¦$y=3e^{-2x}$.`,
probabilites:q`M¦Loi d'une variable aléatoire¦Écrire les valeurs possibles de $X$.¦Calculer chaque probabilité.¦Vérifier que la somme vaut 1.¦Calculer $E(X)$, puis $V(X)$.
E¦$X$ suit la loi binomiale $(3\,;\tfrac12)$. Calculer $p(X=2)$.¦$C_3^2\left(\tfrac12\right)^2\left(\tfrac12\right)=\dfrac38$.`,
pesanteur:q`M¦Rédiger un problème de projectile¦Système, référentiel, force : le poids.¦$\vec a=\vec g$, projeté sur les deux axes.¦Équations de $v_x$, $v_y$, puis de $x$ et $y$.¦Éliminer $t$ pour obtenir la trajectoire.
E¦$v_0=20$ m/s, $\alpha=45^\circ$, $g=10$ m/s². Portée ?¦$d=\dfrac{v_0^2\sin2\alpha}g=\dfrac{400}{10}=40$ m.`,
champe:q`M¦Étudier la déviation¦Calculer $E=\dfrac Ud$.¦Donner le sens de $\vec F$ selon le signe de $q$.¦Écrire $x=v_0t$ et $y=\dfrac12at^2$.¦Comparer $y_S$ à $\dfrac d2$.
A¦Convertir les centimètres en mètres avant tout calcul.`,
satellites:q`M¦Établir $v$ et $T$¦Référentiel géocentrique ; seule force : l'attraction de la Terre.¦$\vec a$ est centripète : le mouvement est uniforme.¦$\dfrac{v^2}r=\dfrac{GM}{r^2}$ donne $v$.¦$T=\dfrac{2\pi r}v$.
A¦$r=R+h$ : ne pas oublier le rayon de la Terre.`,
magnetique:q`M¦Trouver le sens de $\vec F$¦Main droite : pouce selon $q\vec v$ (ou $I\vec\ell$), index selon $\vec B$.¦Le majeur donne le sens de $\vec F$.
E¦$I=5$ A, $\ell=10$ cm, $B=0{,}2$ T, angle droit.¦$F=5\times0{,}1\times0{,}2=0{,}1$ N.`,
cinetique:q`M¦Déterminer une vitesse sur la courbe¦Tracer la tangente au point d'abscisse $t$.¦Choisir deux points éloignés de la tangente.¦Calculer son coefficient directeur et donner l'unité.
E¦$[A]$ passe de 0,80 à 0,40 mol/L en 20 min.¦$v_m=\dfrac{0{,}80-0{,}40}{20}=0{,}02$ mol/L/min.`,
acidebase:q`M¦Calculer les concentrations¦$[H_3O^+]=10^{-pH}$ et $[OH^-]=\dfrac{10^{-14}}{[H_3O^+]}$.¦Électroneutralité : base conjuguée.¦Conservation de la matière : acide restant.¦En déduire $K_a$ et $pK_a$.
E¦20 mL d'acide dosés par 16 mL de soude à 0,10 mol/L.¦$C_a=\dfrac{0{,}10\times16}{20}=0{,}080$ mol/L.`,
organique:q`M¦Identifier un composé¦Trouver la formule brute avec la masse molaire.¦Écrire les isomères et leur classe.¦Utiliser les tests (DNPH, Fehling) pour choisir.
E¦Un alcool secondaire $C_3H_8O$ est oxydé.¦Propan-2-ol donne la propanone : DNPH positive, Fehling négative.`};

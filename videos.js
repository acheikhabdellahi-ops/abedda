/* Vidéos de cours. Pour en ajouter une : déposer le fichier .mp4 dans le même dossier
   (moins de 25 Mo) et ajouter une ligne. f : fichier ; n : classe ; ch : chapitre ;
   t : durée ; v : 1 si la voix du professeur est dans la vidéo.                       */
const VIDEOS = [
  { f:"cours-7d-points-1", n:"7D", ch:"complexes", t:"3:28", v:1, fr:"Ensembles de points : cours en classe (1/2)", ar:"مجموعات النقط: درس في القسم (1/2)" },
  { f:"cours-7d-points-2", n:"7D", ch:"complexes", t:"3:28", v:1, fr:"Ensembles de points : cours en classe (2/2)", ar:"مجموعات النقط: درس في القسم (2/2)" },
  { f:"video-7d-ensembles-points", n:"7D", ch:"complexes", t:"3:08", fr:"Nombres complexes : ensembles de points", ar:"الأعداد المركبة: مجموعات النقط" },
  { f:"cours-7d-equation-degre3-voix", n:"7D", ch:"complexes", t:"10:53", v:1, fr:"Équation du 3e degré : explication du professeur", ar:"معادلة من الدرجة الثالثة: شرح الأستاذ" },
  { f:"video-7d-equation-degre3", n:"7D", ch:"complexes", t:"4:52", fr:"Équation du 3e degré dans ℂ", ar:"معادلة من الدرجة الثالثة في ℂ" },
  { f:"video-7d-projectile", n:"7D", ch:"pesanteur", t:"1:38", fr:"Mouvement d'un projectile", ar:"حركة قذيفة" },
  { f:"video-4as-systeme", n:"4AS", ch:"m4-9", t:"1:25", fr:"Résoudre un système de deux équations", ar:"حل نظمة معادلتين" },
  { f:"video-4as-thales", n:"4AS", ch:"m4-11", t:"1:30", fr:"Thalès : mesurer la hauteur d'un arbre", ar:"مبرهنة طاليس: قياس ارتفاع شجرة" },
  { f:"video-4as-masse-volumique", n:"4AS", ch:"p4-5", t:"1:13", fr:"Trouver la masse volumique d'un objet", ar:"تحديد الكتلة الحجمية لجسم" },
  { f:"video-4as-loi-ohm", n:"4AS", ch:"p4-8", t:"1:13", fr:"La loi d'Ohm", ar:"قانون أوم" },
  { f:"video-3as-pythagore", n:"3AS", ch:"m3-6", t:"1:28", fr:"Pythagore : le problème de l'échelle", ar:"مبرهنة فيثاغورس: مسألة السلم" },
  { f:"video-3as-fonction-affine", n:"3AS", ch:"m3-12", t:"1:29", fr:"Fonction affine : le prix d'un taxi", ar:"الدالة التآلفية: ثمن سيارة الأجرة" },
  { f:"video-3as-equilibrer", n:"3AS", ch:"p3-1", t:"1:30", fr:"Équilibrer une équation chimique", ar:"موازنة معادلة كيميائية" },
  { f:"video-3as-poids-masse", n:"3AS", ch:"p3-7", t:"1:22", fr:"Poids et masse : quelle différence ?", ar:"الوزن والكتلة: ما الفرق؟" }
];

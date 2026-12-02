/* All question content, categories, and the helpers that build them. */

/* ============================= DATA ============================= */
const CATEGORIES = [
  { id:'arith', name:'Arithmetic', name_fr:'Arithmétique', desc:'Numbers, powers, factors, remainders.', desc_fr:'Nombres, puissances, facteurs, restes.', color:'#7fb3d5',
    icon:'<svg viewBox="0 0 34 34" fill="none"><path d="M7 12h20M7 22h20M12 7v20M22 7v20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/></svg>' },
  { id:'alg', name:'Algebra', name_fr:'Algèbre', desc:'Equations, systems, factoring.', desc_fr:'Équations, systèmes, factorisation.', color:'#8fcb9b',
    icon:'<svg viewBox="0 0 34 34" fill="none"><path d="M8 25c3-14 6-14 9 0 3-14 6-14 9 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.85"/></svg>' },
  { id:'func', name:'Functions', name_fr:'Fonctions', desc:'Domain, range, composition, inverses.', desc_fr:'Domaine, image, composition, réciproques.', color:'#e8c468',
    icon:'<svg viewBox="0 0 34 34" fill="none"><path d="M6 24c4-16 10-16 12 0 2-10 6-14 10-8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.85"/></svg>' },
  { id:'geo', name:'Geometry & Space', name_fr:'Géométrie & Espace', desc:'Areas, volumes, 3D solids.', desc_fr:'Aires, volumes, solides en 3D.', color:'#e0975f',
    icon:'<svg viewBox="0 0 34 34" fill="none"><path d="M17 6l12 7v11l-12 7-12-7V13z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" opacity="0.85"/><path d="M5 13l12 7 12-7M17 20v11" stroke="currentColor" stroke-width="1.4" opacity="0.6"/></svg>' },
  { id:'trig', name:'Trigonometry', name_fr:'Trigonométrie', desc:'Angles, identities, the unit circle.', desc_fr:'Angles, identités, le cercle trigonométrique.', color:'#e0685f',
    icon:'<svg viewBox="0 0 34 34" fill="none"><circle cx="16" cy="16" r="10" stroke="currentColor" stroke-width="1.6" opacity="0.85"/><path d="M16 16L26 16M16 16L21 7" stroke="currentColor" stroke-width="1.4" opacity="0.7"/></svg>' },
  { id:'calc', name:'Calculus', name_fr:'Analyse', desc:'Derivatives, limits, integrals.', desc_fr:'Dérivées, limites, intégrales.', color:'#c99be0',
    icon:'<svg viewBox="0 0 34 34" fill="none"><path d="M6 26C10 26 10 8 16 8s6 18 12 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.85"/></svg>' },
  { id:'data', name:'Statistics & Probability', name_fr:'Statistiques & Probabilités', desc:'Mean, median, chance, and odds.', desc_fr:'Moyenne, médiane, hasard et chances.', color:'#e88ec4',
    icon:'<svg viewBox="0 0 34 34" fill="none"><path d="M7 24V16M14 24V10M21 24V18M28 24V6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/><path d="M4 27h26" stroke="currentColor" stroke-width="1.4" opacity="0.6"/></svg>' },
  { id:'seq', name:'Sequences & Series', name_fr:'Suites & Séries', desc:'Patterns, sums, and what comes next.', desc_fr:'Motifs, sommes, et ce qui vient ensuite.', color:'#5fb8b0',
    icon:'<svg viewBox="0 0 34 34" fill="none"><path d="M5 26L12 19L19 22L28 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.85"/><circle cx="5" cy="26" r="1.8" fill="currentColor"/><circle cx="12" cy="19" r="1.8" fill="currentColor"/><circle cx="19" cy="22" r="1.8" fill="currentColor"/><circle cx="28" cy="8" r="1.8" fill="currentColor"/></svg>' },
  { id:'linalg', name:'Linear Algebra', name_fr:'Algèbre Linéaire', desc:'Matrices, vectors, and eigenvalues.', desc_fr:'Matrices, vecteurs et valeurs propres.', color:'#7b8fd4',
    icon:'<svg viewBox="0 0 34 34" fill="none"><path d="M10 5 L6 5 L6 29 L10 29" stroke="currentColor" stroke-width="1.6" fill="none" opacity="0.85"/><path d="M24 5 L28 5 L28 29 L24 29" stroke="currentColor" stroke-width="1.6" fill="none" opacity="0.85"/><circle cx="13" cy="12" r="1.6" fill="currentColor"/><circle cx="21" cy="12" r="1.6" fill="currentColor"/><circle cx="13" cy="22" r="1.6" fill="currentColor"/><circle cx="21" cy="22" r="1.6" fill="currentColor"/></svg>' },
  { id:'complex', name:'Complex Numbers', name_fr:'Nombres Complexes', desc:'The imaginary axis and beyond.', desc_fr:"L'axe imaginaire et au-delà.", color:'#d17b9e',
    icon:'<svg viewBox="0 0 34 34" fill="none"><path d="M17 5V29M5 17H29" stroke="currentColor" stroke-width="1.4" opacity="0.6"/><circle cx="23" cy="10" r="2.2" fill="currentColor"/><path d="M17 17L23 10" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2" opacity="0.7"/></svg>' },
];

const Q = [];
// add(cat, level, enText, frText, options, correctIdx, solutionEn, solutionFr, optionsFr)
function add(cat, level, enText, frText, options, correct, solutionEn, solutionFr, optionsFr){
  Q.push({
    id: cat+'-'+level+'-'+(Q.filter(x=>x.cat===cat&&x.level===level).length+1),
    cat, level,
    q: enText, q_fr: frText,
    options, correct,
    options_fr: optionsFr || null,
    solution: solutionEn, solution_fr: solutionFr
  });
}

/* ---- Arithmetic ---- */
add('arith',1,'What is $47 + 89$?','Combien font $47 + 89$\u00A0?',['126','136','146','116'],1,
  ['$47+89 = 47 + 90 - 1$','$= 137 - 1 = 136$'],
  ['$47+89 = 47 + 90 - 1$','$= 137 - 1 = 136$']);
add('arith',1,'What is $12 \\times 8$?','Combien font $12 \\times 8$\u00A0?',['84','96','106','88'],1,
  ['Break it up: $12\\times8 = 10\\times8 + 2\\times8$','$= 80 + 16 = 96$'],
  ['Décomposons\u00A0: $12\\times8 = 10\\times8 + 2\\times8$','$= 80 + 16 = 96$']);
add('arith',2,'Compute $234 - 178$.','Calculez $234 - 178$.',['56','66','46','76'],0,
  ['$234 - 178 = 234 - 180 + 2$','$= 54 + 2 = 56$'],
  ['$234 - 178 = 234 - 180 + 2$','$= 54 + 2 = 56$']);
add('arith',2,'What is $15\\%$ of $240$?','Combien font $15\\%$ de $240$\u00A0?',['24','36','30','42'],1,
  ['$15\\% = \\frac{15}{100}$','$\\frac{15}{100}\\times 240 = 36$'],
  ['$15\\% = \\frac{15}{100}$','$\\frac{15}{100}\\times 240 = 36$']);
add('arith',3,'Evaluate $7^3$.','Calculez $7^3$.',['343','321','294','371'],0,
  ['$7^3 = 7\\times7\\times7$','$49\\times7 = 343$'],
  ['$7^3 = 7\\times7\\times7$','$49\\times7 = 343$']);
add('arith',3,'Simplify $\\frac{3}{4} + \\frac{5}{6}$.','Simplifiez $\\frac{3}{4} + \\frac{5}{6}$.',['$\\frac{19}{12}$','$\\frac{8}{10}$','$\\frac{3}{2}$','$\\frac{7}{12}$'],0,
  ['Common denominator is $12$: $\\frac{3}{4}=\\frac{9}{12}$, $\\frac{5}{6}=\\frac{10}{12}$','$\\frac{9}{12}+\\frac{10}{12} = \\frac{19}{12}$'],
  ['Le dénominateur commun est $12$\u00A0: $\\frac{3}{4}=\\frac{9}{12}$, $\\frac{5}{6}=\\frac{10}{12}$','$\\frac{9}{12}+\\frac{10}{12} = \\frac{19}{12}$']);
add('arith',4,'Find $\\gcd(84, 126)$.','Trouvez $\\gcd(84, 126)$.',['42','21','14','84'],0,
  ['$84 = 2^2\\cdot3\\cdot7$, $\\;126 = 2\\cdot3^2\\cdot7$','Common factors: $2\\cdot3\\cdot7 = 42$'],
  ['$84 = 2^2\\cdot3\\cdot7$, $\\;126 = 2\\cdot3^2\\cdot7$','Facteurs communs\u00A0: $2\\cdot3\\cdot7 = 42$']);
add('arith',4,'Compute $\\sqrt{225} - \\sqrt{144}$.','Calculez $\\sqrt{225} - \\sqrt{144}$.',['3','9','1','27'],0,
  ['$\\sqrt{225}=15$ and $\\sqrt{144}=12$','$15 - 12 = 3$'],
  ['$\\sqrt{225}=15$ et $\\sqrt{144}=12$','$15 - 12 = 3$']);
add('arith',5,'How many positive divisors does $360$ have?','Combien $360$ possède-t-il de diviseurs positifs\u00A0?',['24','20','16','30'],0,
  ['$360 = 2^3\\cdot3^2\\cdot5^1$','Number of divisors $=(3{+}1)(2{+}1)(1{+}1)=4\\cdot3\\cdot2=24$'],
  ['$360 = 2^3\\cdot3^2\\cdot5^1$','Nombre de diviseurs $=(3{+}1)(2{+}1)(1{+}1)=4\\cdot3\\cdot2=24$']);
add('arith',5,'What is the remainder when $2^{10}$ is divided by $7$?','Quel est le reste de la division de $2^{10}$ par $7$\u00A0?',['2','1','4','6'],0,
  ['$2^{10}=1024$','$1024 = 7\\times146 + 2$, so the remainder is $2$'],
  ['$2^{10}=1024$','$1024 = 7\\times146 + 2$, donc le reste est $2$']);

/* ---- Algebra ---- */
add('alg',1,'Solve for $x$: $x + 7 = 15$.','Résolvez $x + 7 = 15$.',['8','7','9','22'],0,
  ['Subtract $7$ from both sides','$x = 15 - 7 = 8$'],
  ['Soustrayez $7$ des deux côtés','$x = 15 - 7 = 8$']);
add('alg',1,'Simplify $3x + 5x$.','Simplifiez $3x + 5x$.',['$8x$','$15x$','$2x$','$8x^2$'],0,
  ['Combine like terms: coefficients add','$3x+5x=(3{+}5)x = 8x$'],
  ['Regroupez les termes semblables\u00A0: les coefficients s\'additionnent','$3x+5x=(3{+}5)x = 8x$']);
add('alg',2,'Solve for $x$: $2x - 4 = 10$.','Résolvez $2x - 4 = 10$.',['7','3','6','14'],0,
  ['Add $4$: $2x = 14$','Divide by $2$: $x = 7$'],
  ['Ajoutez $4$\u00A0: $2x = 14$','Divisez par $2$\u00A0: $x = 7$']);
add('alg',2,'Expand $(x+3)(x+2)$.','Développez $(x+3)(x+2)$.',['$x^2+5x+6$','$x^2+6x+5$','$x^2+5x+5$','$x^2+x+6$'],0,
  ['Use FOIL: $x\\cdot x + x\\cdot2 + 3\\cdot x + 3\\cdot2$','$= x^2 + 2x + 3x + 6 = x^2+5x+6$'],
  ['Développez terme à terme\u00A0: $x\\cdot x + x\\cdot2 + 3\\cdot x + 3\\cdot2$','$= x^2 + 2x + 3x + 6 = x^2+5x+6$']);
add('alg',3,'Solve $x^2 - 5x + 6 = 0$.','Résolvez $x^2 - 5x + 6 = 0$.',['$x=2,3$','$x=-2,-3$','$x=1,6$','$x=2,-3$'],0,
  ['Factor: $(x-2)(x-3)=0$','So $x=2$ or $x=3$'],
  ['Factorisez\u00A0: $(x-2)(x-3)=0$','Donc $x=2$ ou $x=3$']);
add('alg',3,'Factor $x^2 - 9$.','Factorisez $x^2 - 9$.',['$(x-3)(x+3)$','$(x-9)(x+1)$','$(x-3)^2$','$(x+3)^2$'],0,
  ['This is a difference of squares: $a^2-b^2=(a-b)(a+b)$','With $a=x,\\;b=3$: $(x-3)(x+3)$'],
  ['C\'est une différence de carrés\u00A0: $a^2-b^2=(a-b)(a+b)$','Avec $a=x,\\;b=3$\u00A0: $(x-3)(x+3)$']);
add('alg',4,'Solve the system $x+y=10$, $x-y=2$.','Résolvez le système $x+y=10$, $x-y=2$.',['$x=6,\\ y=4$','$x=4,\\ y=6$','$x=8,\\ y=2$','$x=5,\\ y=5$'],0,
  ['Add the equations: $2x = 12 \\Rightarrow x=6$','Substitute back: $6+y=10 \\Rightarrow y=4$'],
  ['Additionnez les équations\u00A0: $2x = 12 \\Rightarrow x=6$','Remplacez\u00A0: $6+y=10 \\Rightarrow y=4$']);
add('alg',4,'Solve $2x^2+3x-2=0$.','Résolvez $2x^2+3x-2=0$.',['$x=\\frac12,\\,-2$','$x=1,\\,-2$','$x=\\frac12,\\,2$','$x=-\\frac12,\\,2$'],0,
  ['Discriminant: $3^2-4(2)(-2)=9+16=25$','$x=\\frac{-3\\pm5}{4}$ gives $x=\\frac12$ or $x=-2$'],
  ['Discriminant\u00A0: $3^2-4(2)(-2)=9+16=25$','$x=\\frac{-3\\pm5}{4}$ donne $x=\\frac12$ ou $x=-2$']);
add('alg',5,'Solve $\\log_2 x + \\log_2(x-2) = 3$.','Résolvez $\\log_2 x + \\log_2(x-2) = 3$.',['4','2','8','6'],0,
  ['Combine logs: $\\log_2[x(x-2)] = 3 \\Rightarrow x(x-2)=8$','$x^2-2x-8=0 \\Rightarrow (x-4)(x+2)=0$','$x=-2$ is rejected (log undefined), so $x=4$'],
  ['Regroupez les logarithmes\u00A0: $\\log_2[x(x-2)] = 3 \\Rightarrow x(x-2)=8$','$x^2-2x-8=0 \\Rightarrow (x-4)(x+2)=0$','$x=-2$ est rejeté (logarithme non défini), donc $x=4$']);
add('alg',5,'Solve $|2x - 1| < 5$.','Résolvez $|2x - 1| < 5$.',['$-2<x<3$','$-3<x<2$','$-5<x<5$','$0<x<3$'],0,
  ['This means $-5 < 2x-1 < 5$','Add $1$: $-4<2x<6$, divide by $2$: $-2<x<3$'],
  ['Cela signifie $-5 < 2x-1 < 5$','Ajoutez $1$\u00A0: $-4<2x<6$, divisez par $2$\u00A0: $-2<x<3$']);

/* ---- Functions ---- */
add('func',1,'If $f(x) = 2x + 3$, find $f(4)$.','Si $f(x) = 2x + 3$, trouvez $f(4)$.',['11','10','14','8'],0,
  ['Substitute $x=4$: $f(4)=2(4)+3$','$=8+3=11$'],
  ['Remplacez $x=4$\u00A0: $f(4)=2(4)+3$','$=8+3=11$']);
add('func',1,'Is $f(x) = x^2$ even, odd, or neither?','$f(x) = x^2$ est-elle paire, impaire, ou ni l\'une ni l\'autre\u00A0?',['Even','Odd','Neither','Both'],0,
  ['Check $f(-x)$: $f(-x)=(-x)^2=x^2=f(x)$','Since $f(-x)=f(x)$, it is even'],
  ['Vérifiez $f(-x)$\u00A0: $f(-x)=(-x)^2=x^2=f(x)$','Puisque $f(-x)=f(x)$, la fonction est paire'],
  ['Paire','Impaire','Ni l\'une ni l\'autre','Les deux']);
add('func',2,'Find the domain of $f(x) = \\frac{1}{x-3}$.','Trouvez le domaine de $f(x) = \\frac{1}{x-3}$.',['$x\\neq 3$','$x\\neq -3$','$x>3$','all reals'],0,
  ['The denominator cannot be zero','$x-3=0 \\Rightarrow x=3$ is excluded'],
  ['Le dénominateur ne peut pas être nul','$x-3=0 \\Rightarrow x=3$ est exclu'],
  ['$x\\neq 3$','$x\\neq -3$','$x>3$','tous les réels']);
add('func',2,'If $f(x)=x-1$ and $g(x)=x^2$, find $(g\\circ f)(3)$.','Si $f(x)=x-1$ et $g(x)=x^2$, trouvez $(g\\circ f)(3)$.',['4','9','2','6'],0,
  ['First $f(3) = 3-1 = 2$','Then $g(2) = 2^2 = 4$'],
  ['D\'abord $f(3) = 3-1 = 2$','Ensuite $g(2) = 2^2 = 4$']);
add('func',3,'Find the inverse of $f(x) = 3x - 2$.','Trouvez la fonction réciproque de $f(x) = 3x - 2$.',['$\\frac{x+2}{3}$','$\\frac{x-2}{3}$','$3x+2$','$\\frac{x}{3}+2$'],0,
  ['Let $y=3x-2$, swap $x,y$: $x=3y-2$','Solve for $y$: $y=\\frac{x+2}{3}$'],
  ['Posez $y=3x-2$, échangez $x$ et $y$\u00A0: $x=3y-2$','Résolvez pour $y$\u00A0: $y=\\frac{x+2}{3}$']);
add('func',3,'Find the range of $f(x) = -x^2 + 4$.','Trouvez l\'image de $f(x) = -x^2 + 4$.',['$y\\le 4$','$y\\ge 4$','all reals','$y\\le -4$'],0,
  ['This is a downward parabola with vertex at $(0,4)$','Maximum value is $4$, so range is $y\\le4$'],
  ['C\'est une parabole tournée vers le bas, de sommet $(0,4)$','La valeur maximale est $4$, donc l\'image est $y\\le4$'],
  ['$y\\le 4$','$y\\ge 4$','tous les réels','$y\\le -4$']);
add('func',4,'Find the vertical asymptote(s) of $f(x)=\\frac{x+1}{x^2-4}$.','Trouvez la ou les asymptote(s) verticale(s) de $f(x)=\\frac{x+1}{x^2-4}$.',['$x=2,\\,-2$','$x=-1$','$x=4,\\,-4$','$x=2$ only'],0,
  ['Vertical asymptotes occur where the denominator is $0$ (and numerator isn\'t)','$x^2-4=0 \\Rightarrow x=\\pm2$'],
  ['Les asymptotes verticales apparaissent là où le dénominateur vaut $0$ (et le numérateur non)','$x^2-4=0 \\Rightarrow x=\\pm2$'],
  ['$x=2,\\,-2$','$x=-1$','$x=4,\\,-4$','$x=2$ uniquement']);
add('func',4,'Find the domain of $f(x) = \\sqrt{x-2}$.','Trouvez le domaine de $f(x) = \\sqrt{x-2}$.',['$x\\ge 2$','$x>2$','$x\\le 2$','all reals'],0,
  ['The expression under the root must be $\\ge0$','$x-2\\ge0 \\Rightarrow x\\ge2$'],
  ['L\'expression sous la racine doit être $\\ge0$','$x-2\\ge0 \\Rightarrow x\\ge2$'],
  ['$x\\ge 2$','$x>2$','$x\\le 2$','tous les réels']);
add('func',5,'Given $f(x)=e^x$ and $g(x)=\\ln x$, evaluate $(f\\circ g)(5)$.','Sachant $f(x)=e^x$ et $g(x)=\\ln x$, calculez $(f\\circ g)(5)$.',['5','1','$e^5$','$\\ln 5$'],0,
  ['$(f\\circ g)(5) = f(\\ln 5) = e^{\\ln 5}$','Since $e^{\\ln x}=x$, this equals $5$'],
  ['$(f\\circ g)(5) = f(\\ln 5) = e^{\\ln 5}$','Puisque $e^{\\ln x}=x$, cela vaut $5$']);
add('func',5,'Find the horizontal asymptote of $f(x)=\\frac{3x^2+2}{x^2-5}$.','Trouvez l\'asymptote horizontale de $f(x)=\\frac{3x^2+2}{x^2-5}$.',['$y=3$','$y=0$','$y=2$','none'],0,
  ['Degrees of numerator and denominator match','The asymptote is the ratio of leading coefficients: $\\frac{3}{1}=3$'],
  ['Les degrés du numérateur et du dénominateur sont égaux','L\'asymptote est le rapport des coefficients dominants\u00A0: $\\frac{3}{1}=3$'],
  ['$y=3$','$y=0$','$y=2$','aucune']);

/* ---- Geometry & Space ---- */
add('geo',1,'Find the area of a rectangle with sides $5$ and $8$.','Trouvez l\'aire d\'un rectangle de côtés $5$ et $8$.',['40','13','45','35'],0,
  ['Area $= \\text{length}\\times\\text{width}$','$= 5\\times8 = 40$'],
  ['Aire $= \\text{longueur}\\times\\text{largeur}$','$= 5\\times8 = 40$']);
add('geo',1,'Find the perimeter of a square with side $6$.','Trouvez le périmètre d\'un carré de côté $6$.',['24','36','12','18'],0,
  ['Perimeter $= 4\\times\\text{side}$','$= 4\\times6 = 24$'],
  ['Périmètre $= 4\\times\\text{côté}$','$= 4\\times6 = 24$']);
add('geo',2,'Find the area of a circle with radius $7$.','Trouvez l\'aire d\'un cercle de rayon $7$.',['$49\\pi$','$14\\pi$','$7\\pi$','$98\\pi$'],0,
  ['Area $=\\pi r^2$','$=\\pi(7)^2 = 49\\pi$'],
  ['Aire $=\\pi r^2$','$=\\pi(7)^2 = 49\\pi$']);
add('geo',2,'Find the volume of a cube with side $4$.','Trouvez le volume d\'un cube de côté $4$.',['64','16','48','32'],0,
  ['Volume $= \\text{side}^3$','$= 4^3 = 64$'],
  ['Volume $= \\text{côté}^3$','$= 4^3 = 64$']);
add('geo',3,'A right triangle has legs $6$ and $8$. Find the hypotenuse.','Un triangle rectangle a des côtés de $6$ et $8$. Trouvez l\'hypoténuse.',['10','14','48','100'],0,
  ['Pythagorean theorem: $c=\\sqrt{a^2+b^2}$','$\\sqrt{36+64}=\\sqrt{100}=10$'],
  ['Théorème de Pythagore\u00A0: $c=\\sqrt{a^2+b^2}$','$\\sqrt{36+64}=\\sqrt{100}=10$']);
add('geo',3,'Find the volume of a cylinder with radius $3$ and height $10$.','Trouvez le volume d\'un cylindre de rayon $3$ et de hauteur $10$.',['$90\\pi$','$30\\pi$','$60\\pi$','$900\\pi$'],0,
  ['Volume $=\\pi r^2 h$','$=\\pi(9)(10)=90\\pi$'],
  ['Volume $=\\pi r^2 h$','$=\\pi(9)(10)=90\\pi$']);
add('geo',4,'Find the volume of a sphere with radius $3$.','Trouvez le volume d\'une sphère de rayon $3$.',['$36\\pi$','$12\\pi$','$27\\pi$','$108\\pi$'],0,
  ['Volume $=\\frac{4}{3}\\pi r^3$','$=\\frac{4}{3}\\pi(27)=36\\pi$'],
  ['Volume $=\\frac{4}{3}\\pi r^3$','$=\\frac{4}{3}\\pi(27)=36\\pi$']);
add('geo',4,'Find the surface area of a cube with edge $5$.','Trouvez l\'aire de la surface d\'un cube d\'arête $5$.',['150','125','100','75'],0,
  ['Surface area $=6\\times\\text{edge}^2$','$=6\\times25=150$'],
  ['Aire de la surface $=6\\times\\text{arête}^2$','$=6\\times25=150$']);
add('geo',5,'A cone has radius $5$ and height $12$. Find its total surface area.','Un cône a un rayon de $5$ et une hauteur de $12$. Trouvez son aire totale.',['$90\\pi$','$65\\pi$','$25\\pi$','$78\\pi$'],0,
  ['Slant height: $l=\\sqrt{5^2+12^2}=13$','Total SA $=\\pi r l+\\pi r^2 = 65\\pi+25\\pi=90\\pi$'],
  ['Apothème\u00A0: $l=\\sqrt{5^2+12^2}=13$','Aire totale $=\\pi r l+\\pi r^2 = 65\\pi+25\\pi=90\\pi$']);
add('geo',5,'Find the distance between $(1,2,3)$ and $(4,6,15)$ in space.','Trouvez la distance entre $(1,2,3)$ et $(4,6,15)$ dans l\'espace.',['13','14','12','15'],0,
  ['$d=\\sqrt{(4-1)^2+(6-2)^2+(15-3)^2}$','$=\\sqrt{9+16+144}=\\sqrt{169}=13$'],
  ['$d=\\sqrt{(4-1)^2+(6-2)^2+(15-3)^2}$','$=\\sqrt{9+16+144}=\\sqrt{169}=13$']);

/* ---- Trigonometry ---- */
add('trig',1,'What is $\\sin(30^\\circ)$?','Combien vaut $\\sin(30^\\circ)$\u00A0?',['$\\frac12$','$\\frac{\\sqrt2}{2}$','$\\frac{\\sqrt3}{2}$','$1$'],0,
  ['This is a standard angle value','$\\sin(30^\\circ)=\\frac12$'],
  ['C\'est une valeur d\'angle remarquable','$\\sin(30^\\circ)=\\frac12$']);
add('trig',1,'What is $\\cos(0^\\circ)$?','Combien vaut $\\cos(0^\\circ)$\u00A0?',['1','0','-1','$\\frac12$'],0,
  ['At $0^\\circ$ the point on the unit circle is $(1,0)$','So $\\cos(0^\\circ)=1$'],
  ['À $0^\\circ$, le point sur le cercle trigonométrique est $(1,0)$','Donc $\\cos(0^\\circ)=1$']);
add('trig',2,'What is $\\tan(45^\\circ)$?','Combien vaut $\\tan(45^\\circ)$\u00A0?',['1','0','undefined','$\\sqrt2$'],0,
  ['$\\tan(45^\\circ)=\\frac{\\sin45^\\circ}{\\cos45^\\circ}$','Both equal $\\frac{\\sqrt2}{2}$, so the ratio is $1$'],
  ['$\\tan(45^\\circ)=\\frac{\\sin45^\\circ}{\\cos45^\\circ}$','Les deux valent $\\frac{\\sqrt2}{2}$, donc le rapport est $1$'],
  ['1','0','indéfini','$\\sqrt2$']);
add('trig',2,'In a right triangle, the opposite side is $3$ and hypotenuse is $5$. Find $\\sin(\\theta)$.','Dans un triangle rectangle, le côté opposé vaut $3$ et l\'hypoténuse $5$. Trouvez $\\sin(\\theta)$.',['$\\frac35$','$\\frac45$','$\\frac34$','$\\frac53$'],0,
  ['$\\sin(\\theta)=\\frac{\\text{opposite}}{\\text{hypotenuse}}$','$=\\frac35$'],
  ['$\\sin(\\theta)=\\frac{\\text{opposé}}{\\text{hypoténuse}}$','$=\\frac35$']);
add('trig',3,'Convert $180^\\circ$ to radians.','Convertissez $180^\\circ$ en radians.',['$\\pi$','$2\\pi$','$\\frac{\\pi}{2}$','$\\pi/4$'],0,
  ['Use $\\text{radians} = \\text{degrees}\\times\\frac{\\pi}{180}$','$180\\times\\frac{\\pi}{180}=\\pi$'],
  ['Utilisez $\\text{radians} = \\text{degrés}\\times\\frac{\\pi}{180}$','$180\\times\\frac{\\pi}{180}=\\pi$']);
add('trig',3,'Find the exact value of $\\sin(60^\\circ)$.','Trouvez la valeur exacte de $\\sin(60^\\circ)$.',['$\\frac{\\sqrt3}{2}$','$\\frac12$','$\\frac{\\sqrt2}{2}$','1'],0,
  ['This is a standard unit-circle value','$\\sin(60^\\circ)=\\frac{\\sqrt3}{2}$'],
  ['C\'est une valeur remarquable du cercle trigonométrique','$\\sin(60^\\circ)=\\frac{\\sqrt3}{2}$']);
add('trig',4,'Solve $\\sin\\theta = 0.5$ for $\\theta \\in [0^\\circ, 360^\\circ)$.','Résolvez $\\sin\\theta = 0.5$ pour $\\theta \\in [0^\\circ, 360^\\circ)$.',['$30^\\circ, 150^\\circ$','$30^\\circ, 330^\\circ$','$60^\\circ, 120^\\circ$','$150^\\circ, 210^\\circ$'],0,
  ['Reference angle is $30^\\circ$','Sine is positive in QI and QII: $30^\\circ$ and $180^\\circ-30^\\circ=150^\\circ$'],
  ['L\'angle de référence est $30^\\circ$','Le sinus est positif dans les quadrants I et II\u00A0: $30^\\circ$ et $180^\\circ-30^\\circ=150^\\circ$']);
add('trig',4,'Simplify $\\sin^2(x) + \\cos^2(x)$.','Simplifiez $\\sin^2(x) + \\cos^2(x)$.',['1','0','2','$\\sin(2x)$'],0,
  ['This is the Pythagorean identity','It always equals $1$, for any $x$'],
  ['C\'est l\'identité de Pythagore','Elle vaut toujours $1$, quel que soit $x$']);
add('trig',5,'Given $\\sin x = \\frac35$, $\\cos x=\\frac45$, find $\\sin(2x)$.','Sachant $\\sin x = \\frac35$ et $\\cos x=\\frac45$, trouvez $\\sin(2x)$.',['$\\frac{24}{25}$','$\\frac{12}{25}$','$\\frac{7}{25}$','$\\frac{6}{5}$'],0,
  ['Double angle formula: $\\sin(2x) = 2\\sin x\\cos x$','$=2\\cdot\\frac35\\cdot\\frac45=\\frac{24}{25}$'],
  ['Formule de l\'angle double\u00A0: $\\sin(2x) = 2\\sin x\\cos x$','$=2\\cdot\\frac35\\cdot\\frac45=\\frac{24}{25}$']);
add('trig',5,'Solve $2\\cos^2 x - 1 = 0$ for $x \\in [0, 2\\pi)$.','Résolvez $2\\cos^2 x - 1 = 0$ pour $x \\in [0, 2\\pi)$.',['$\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}$','$\\frac{\\pi}{2},\\frac{3\\pi}{2}$','$0,\\pi$','$\\frac{\\pi}{3},\\frac{2\\pi}{3}$'],0,
  ['$\\cos^2x=\\frac12 \\Rightarrow \\cos x = \\pm\\frac{\\sqrt2}{2}$','This occurs at $\\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$'],
  ['$\\cos^2x=\\frac12 \\Rightarrow \\cos x = \\pm\\frac{\\sqrt2}{2}$','Cela se produit en $\\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$']);

/* ---- Calculus ---- */
add('calc',1,'Find the derivative of $f(x) = x^3$.','Trouvez la dérivée de $f(x) = x^3$.',['$3x^2$','$x^2$','$3x$','$x^3/3$'],0,
  ['Power rule: $\\frac{d}{dx}x^n = nx^{n-1}$','With $n=3$: $3x^2$'],
  ['Règle de la puissance\u00A0: $\\frac{d}{dx}x^n = nx^{n-1}$','Avec $n=3$\u00A0: $3x^2$']);
add('calc',1,'Find the derivative of $f(x) = 5x + 7$.','Trouvez la dérivée de $f(x) = 5x + 7$.',['5','7','$5x$','0'],0,
  ['The derivative of $5x$ is $5$','The derivative of a constant ($7$) is $0$, so the result is $5$'],
  ['La dérivée de $5x$ est $5$','La dérivée d\'une constante ($7$) est $0$, donc le résultat est $5$']);
add('calc',2,'Find the derivative of $f(x) = x^2 + 3x - 5$.','Trouvez la dérivée de $f(x) = x^2 + 3x - 5$.',['$2x+3$','$x+3$','$2x-3$','$2x+3x$'],0,
  ['Differentiate term by term','$\\frac{d}{dx}x^2=2x$, $\\frac{d}{dx}3x=3$, $\\frac{d}{dx}(-5)=0$'],
  ['Dérivez terme à terme','$\\frac{d}{dx}x^2=2x$, $\\frac{d}{dx}3x=3$, $\\frac{d}{dx}(-5)=0$']);
add('calc',2,'Evaluate $\\lim_{x\\to2}\\frac{x^2-4}{x-2}$.','Calculez $\\lim_{x\\to2}\\frac{x^2-4}{x-2}$.',['4','0','2','undefined'],0,
  ['Factor the numerator: $x^2-4=(x-2)(x+2)$','Cancel: $\\lim_{x\\to2}(x+2)=4$'],
  ['Factorisez le numérateur\u00A0: $x^2-4=(x-2)(x+2)$','Simplifiez\u00A0: $\\lim_{x\\to2}(x+2)=4$'],
  ['4','0','2','indéfini']);
add('calc',3,'Differentiate $f(x) = x^2\\sin(x)$.','Dérivez $f(x) = x^2\\sin(x)$.',['$2x\\sin x + x^2\\cos x$','$2x\\cos x$','$x^2\\cos x$','$2x\\sin x - x^2\\cos x$'],0,
  ['Use the product rule: $(uv)\'=u\'v+uv\'$','With $u=x^2,\\,v=\\sin x$: $2x\\sin x + x^2\\cos x$'],
  ['Utilisez la règle du produit\u00A0: $(uv)\'=u\'v+uv\'$','Avec $u=x^2,\\,v=\\sin x$\u00A0: $2x\\sin x + x^2\\cos x$']);
add('calc',3,'Evaluate $\\int 3x^2\\,dx$.','Calculez $\\int 3x^2\\,dx$.',['$x^3+C$','$3x^3+C$','$x^3/3+C$','$6x+C$'],0,
  ['Use the power rule for integration: $\\int x^n dx=\\frac{x^{n+1}}{n+1}+C$','$\\int3x^2dx = 3\\cdot\\frac{x^3}{3}+C=x^3+C$'],
  ['Utilisez la règle de puissance pour l\'intégration\u00A0: $\\int x^n dx=\\frac{x^{n+1}}{n+1}+C$','$\\int3x^2dx = 3\\cdot\\frac{x^3}{3}+C=x^3+C$']);
add('calc',4,'Differentiate $f(x) = (3x+1)^4$.','Dérivez $f(x) = (3x+1)^4$.',['$12(3x+1)^3$','$4(3x+1)^3$','$(3x+1)^3$','$12(3x+1)^4$'],0,
  ['Use the chain rule: $\\frac{d}{dx}u^4=4u^3\\cdot u\'$','With $u=3x+1,\\;u\'=3$: $4(3x+1)^3\\cdot3=12(3x+1)^3$'],
  ['Utilisez la règle de dérivation en chaîne\u00A0: $\\frac{d}{dx}u^4=4u^3\\cdot u\'$','Avec $u=3x+1,\\;u\'=3$\u00A0: $4(3x+1)^3\\cdot3=12(3x+1)^3$']);
add('calc',4,'Evaluate $\\int_0^2 (2x+1)\\,dx$.','Calculez $\\int_0^2 (2x+1)\\,dx$.',['6','4','8','10'],0,
  ['Antiderivative: $x^2+x$','Evaluate: $(4+2)-(0+0)=6$'],
  ['Primitive\u00A0: $x^2+x$','Évaluez\u00A0: $(4+2)-(0+0)=6$']);
add('calc',5,'Given $xy + y^2 = 10$, find $\\frac{dy}{dx}$ (implicit differentiation).','Sachant $xy + y^2 = 10$, trouvez $\\frac{dy}{dx}$ (dérivation implicite).',['$-\\frac{y}{x+2y}$','$\\frac{y}{x+2y}$','$-\\frac{x}{2y}$','$\\frac{-2y}{x}$'],0,
  ['Differentiate both sides: $y + xy\' + 2yy\' = 0$','Solve for $y\'$: $y\'(x+2y) = -y \\Rightarrow y\' = -\\frac{y}{x+2y}$'],
  ['Dérivez les deux côtés\u00A0: $y + xy\' + 2yy\' = 0$','Résolvez pour $y\'$\u00A0: $y\'(x+2y) = -y \\Rightarrow y\' = -\\frac{y}{x+2y}$']);
add('calc',5,'Evaluate $\\int x e^x\\,dx$.','Calculez $\\int x e^x\\,dx$.',['$e^x(x-1)+C$','$xe^x+C$','$e^x+C$','$\\frac{x^2}{2}e^x+C$'],0,
  ['Integration by parts: $u=x,\\,dv=e^xdx \\Rightarrow du=dx,\\,v=e^x$','$\\int xe^xdx = xe^x-\\int e^xdx = xe^x-e^x+C=e^x(x-1)+C$'],
  ['Intégration par parties\u00A0: $u=x,\\,dv=e^xdx \\Rightarrow du=dx,\\,v=e^x$','$\\int xe^xdx = xe^x-\\int e^xdx = xe^x-e^x+C=e^x(x-1)+C$']);

/* ---- Extra questions: Arithmetic ---- */
add('arith',1,'What is $9 \\times 7$?','Combien font $9 \\times 7$\u00A0?',['63','56','54','72'],0,
  ['Break it up: $9\\times7 = 9\\times(10-3)$','$=90-27=63$'],
  ['Décomposons\u00A0: $9\\times7 = 9\\times(10-3)$','$=90-27=63$']);
add('arith',2,'What is $18\\%$ of $150$?','Combien font $18\\%$ de $150$\u00A0?',['27','25','30','18'],0,
  ['$18\\% = \\frac{18}{100}$','$\\frac{18}{100}\\times150=27$'],
  ['$18\\% = \\frac{18}{100}$','$\\frac{18}{100}\\times150=27$']);
add('arith',3,'Simplify $\\frac{2}{5} \\times \\frac{15}{8}$.','Simplifiez $\\frac{2}{5} \\times \\frac{15}{8}$.',['$\\frac34$','$\\frac{17}{13}$','$\\frac23$','$\\frac{30}{8}$'],0,
  ['Multiply numerators and denominators: $\\frac{2\\times15}{5\\times8}=\\frac{30}{40}$','Simplify: $\\frac{30}{40}=\\frac34$'],
  ['Multipliez numérateurs et dénominateurs\u00A0: $\\frac{2\\times15}{5\\times8}=\\frac{30}{40}$','Simplifiez\u00A0: $\\frac{30}{40}=\\frac34$']);
add('arith',4,'Find $\\text{lcm}(6, 8)$.','Trouvez $\\text{ppcm}(6, 8)$.',['24','48','14','2'],0,
  ['$6=2\\times3$, $\\;8=2^3$','$\\text{lcm}=2^3\\times3=24$'],
  ['$6=2\\times3$, $\\;8=2^3$','$\\text{ppcm}=2^3\\times3=24$']);
add('arith',5,'What is $3^4 \\bmod 5$?','Combien vaut $3^4 \\bmod 5$\u00A0?',['1','3','4','0'],0,
  ['$3^4=81$','$81=16\\times5+1$, so the remainder is $1$'],
  ['$3^4=81$','$81=16\\times5+1$, donc le reste est $1$']);

/* ---- Extra questions: Algebra ---- */
add('alg',1,'Solve for $x$: $x - 4 = 9$.','Résolvez $x - 4 = 9$.',['13','5','-5','36'],0,
  ['Add $4$ to both sides','$x = 9+4 = 13$'],
  ['Ajoutez $4$ des deux côtés','$x = 9+4 = 13$']);
add('alg',2,'Simplify $4(x+2) - 3x$.','Simplifiez $4(x+2) - 3x$.',['$x+8$','$7x+2$','$x+2$','$4x+5$'],0,
  ['Distribute: $4x+8-3x$','Combine like terms: $x+8$'],
  ['Distribuez\u00A0: $4x+8-3x$','Regroupez les termes semblables\u00A0: $x+8$']);
add('alg',3,'Solve $x^2 = 49$.','Résolvez $x^2 = 49$.',['$x=\\pm7$','$x=7$','$x=49$','$x=\\pm24.5$'],0,
  ['Take the square root of both sides','$x=\\pm\\sqrt{49}=\\pm7$'],
  ['Prenez la racine carrée des deux côtés','$x=\\pm\\sqrt{49}=\\pm7$']);
add('alg',4,'Solve the system $2x+y=7$, $x-y=2$.','Résolvez le système $2x+y=7$, $x-y=2$.',['$x=3,\\ y=1$','$x=1,\\ y=3$','$x=2,\\ y=3$','$x=3,\\ y=-1$'],0,
  ['Add the equations: $3x=9 \\Rightarrow x=3$','Substitute: $3-y=2 \\Rightarrow y=1$'],
  ['Additionnez les équations\u00A0: $3x=9 \\Rightarrow x=3$','Remplacez\u00A0: $3-y=2 \\Rightarrow y=1$']);
add('alg',5,'Solve $3^{x} = 81$.','Résolvez $3^{x} = 81$.',['4','3','27','5'],0,
  ['Write $81$ as a power of $3$: $81=3^4$','So $x=4$'],
  ['Écrivez $81$ comme une puissance de $3$\u00A0: $81=3^4$','Donc $x=4$']);

/* ---- Extra questions: Functions ---- */
add('func',1,'If $f(x) = x - 5$, find $f(10)$.','Si $f(x) = x - 5$, trouvez $f(10)$.',['5','15','-5','50'],0,
  ['Substitute $x=10$: $f(10)=10-5$','$=5$'],
  ['Remplacez $x=10$\u00A0: $f(10)=10-5$','$=5$']);
add('func',2,'If $f(x) = 2x$ and $g(x) = x+3$, find $(f\\circ g)(2)$.','Si $f(x) = 2x$ et $g(x) = x+3$, trouvez $(f\\circ g)(2)$.',['10','7','5','4'],0,
  ['First $g(2)=2+3=5$','Then $f(5)=2\\times5=10$'],
  ['D\'abord $g(2)=2+3=5$','Ensuite $f(5)=2\\times5=10$']);
add('func',3,'Find the inverse of $f(x) = \\frac{x}{2} + 1$.','Trouvez la fonction réciproque de $f(x) = \\frac{x}{2} + 1$.',['$2x-2$','$2x+2$','$\\frac{x-1}{2}$','$\\frac{x}{2}-1$'],0,
  ['Let $y=\\frac{x}{2}+1$, swap $x,y$: $x=\\frac{y}{2}+1$','Solve for $y$: $y=2(x-1)=2x-2$'],
  ['Posez $y=\\frac{x}{2}+1$, échangez $x$ et $y$\u00A0: $x=\\frac{y}{2}+1$','Résolvez pour $y$\u00A0: $y=2(x-1)=2x-2$']);
add('func',4,'Find the domain of $f(x) = \\frac{1}{\\sqrt{x-4}}$.','Trouvez le domaine de $f(x) = \\frac{1}{\\sqrt{x-4}}$.',['$x>4$','$x\\ge4$','$x<4$','$x\\neq4$'],0,
  ['The expression under the root must be positive (it\'s in a denominator, so it can\'t be $0$ either)','$x-4>0 \\Rightarrow x>4$'],
  ['L\'expression sous la racine doit être strictement positive (elle est au dénominateur, donc ne peut pas être nulle)','$x-4>0 \\Rightarrow x>4$']);
add('func',5,'Given $f(x) = \\ln(x)$ and $g(x)=x^2$, find $(g\\circ f)(e)$.','Sachant $f(x) = \\ln(x)$ et $g(x)=x^2$, trouvez $(g\\circ f)(e)$.',['1','$e$','$e^2$','0'],0,
  ['First $f(e)=\\ln(e)=1$','Then $g(1)=1^2=1$'],
  ['D\'abord $f(e)=\\ln(e)=1$','Ensuite $g(1)=1^2=1$']);

/* ---- Extra questions: Geometry & Space ---- */
add('geo',1,'Find the area of a triangle with base $10$ and height $6$.','Trouvez l\'aire d\'un triangle de base $10$ et de hauteur $6$.',['30','60','16','20'],0,
  ['Area $= \\frac12\\times\\text{base}\\times\\text{height}$','$=\\frac12\\times10\\times6=30$'],
  ['Aire $= \\frac12\\times\\text{base}\\times\\text{hauteur}$','$=\\frac12\\times10\\times6=30$']);
add('geo',2,'Find the circumference of a circle with radius $5$ (use $\\pi$).','Trouvez la circonférence d\'un cercle de rayon $5$ (utilisez $\\pi$).',['$10\\pi$','$5\\pi$','$25\\pi$','$20\\pi$'],0,
  ['Circumference $=2\\pi r$','$=2\\pi(5)=10\\pi$'],
  ['Circonférence $=2\\pi r$','$=2\\pi(5)=10\\pi$']);
add('geo',3,'A rectangular prism has dimensions $3\\times4\\times5$. Find its volume.','Un pavé droit a pour dimensions $3\\times4\\times5$. Trouvez son volume.',['60','12','47','120'],0,
  ['Volume $= \\text{length}\\times\\text{width}\\times\\text{height}$','$=3\\times4\\times5=60$'],
  ['Volume $= \\text{longueur}\\times\\text{largeur}\\times\\text{hauteur}$','$=3\\times4\\times5=60$']);
add('geo',4,'Find the surface area of a sphere with radius $4$.','Trouvez l\'aire de la surface d\'une sphère de rayon $4$.',['$64\\pi$','$16\\pi$','$32\\pi$','$256\\pi$'],0,
  ['Surface area $=4\\pi r^2$','$=4\\pi(16)=64\\pi$'],
  ['Aire de la surface $=4\\pi r^2$','$=4\\pi(16)=64\\pi$']);
add('geo',5,'Find the volume of a square pyramid with base side $6$ and height $10$.','Trouvez le volume d\'une pyramide à base carrée de côté $6$ et de hauteur $10$.',['120','360','60','216'],0,
  ['Volume $=\\frac13\\times\\text{base area}\\times\\text{height}$','Base area $=6^2=36$, so $V=\\frac13\\times36\\times10=120$'],
  ['Volume $=\\frac13\\times\\text{aire de la base}\\times\\text{hauteur}$','Aire de la base $=6^2=36$, donc $V=\\frac13\\times36\\times10=120$']);

/* ---- Extra questions: Trigonometry ---- */
add('trig',1,'What is $\\sin(90^\\circ)$?','Combien vaut $\\sin(90^\\circ)$\u00A0?',['1','0','-1','$\\frac12$'],0,
  ['At $90^\\circ$ the point on the unit circle is $(0,1)$','So $\\sin(90^\\circ)=1$'],
  ['À $90^\\circ$, le point sur le cercle trigonométrique est $(0,1)$','Donc $\\sin(90^\\circ)=1$']);
add('trig',2,'In a right triangle, the adjacent side is $4$ and hypotenuse is $5$. Find $\\cos(\\theta)$.','Dans un triangle rectangle, le côté adjacent vaut $4$ et l\'hypoténuse $5$. Trouvez $\\cos(\\theta)$.',['$\\frac45$','$\\frac35$','$\\frac54$','$\\frac34$'],0,
  ['$\\cos(\\theta)=\\frac{\\text{adjacent}}{\\text{hypotenuse}}$','$=\\frac45$'],
  ['$\\cos(\\theta)=\\frac{\\text{adjacent}}{\\text{hypoténuse}}$','$=\\frac45$']);
add('trig',3,'Convert $\\frac{\\pi}{3}$ radians to degrees.','Convertissez $\\frac{\\pi}{3}$ radians en degrés.',['$60^\\circ$','$45^\\circ$','$90^\\circ$','$30^\\circ$'],0,
  ['Use $\\text{degrees}=\\text{radians}\\times\\frac{180}{\\pi}$','$\\frac{\\pi}{3}\\times\\frac{180}{\\pi}=60^\\circ$'],
  ['Utilisez $\\text{degrés}=\\text{radians}\\times\\frac{180}{\\pi}$','$\\frac{\\pi}{3}\\times\\frac{180}{\\pi}=60^\\circ$']);
add('trig',4,'Simplify $\\frac{\\sin(x)}{\\cos(x)}$.','Simplifiez $\\frac{\\sin(x)}{\\cos(x)}$.',['$\\tan(x)$','$\\cot(x)$','$1$','$\\sec(x)$'],0,
  ['This is the definition of tangent','$\\frac{\\sin(x)}{\\cos(x)}=\\tan(x)$'],
  ['C\'est la définition de la tangente','$\\frac{\\sin(x)}{\\cos(x)}=\\tan(x)$']);
add('trig',5,'Given $\\cos x = \\frac{1}{2}$ for $x$ in Quadrant I, find $\\cos(2x)$.','Sachant $\\cos x = \\frac{1}{2}$ pour $x$ dans le premier quadrant, trouvez $\\cos(2x)$.',['$-\\frac12$','$\\frac12$','$\\frac14$','$-1$'],0,
  ['Double angle formula: $\\cos(2x)=2\\cos^2x-1$','$=2\\left(\\frac12\\right)^2-1=2\\cdot\\frac14-1=-\\frac12$'],
  ['Formule de l\'angle double\u00A0: $\\cos(2x)=2\\cos^2x-1$','$=2\\left(\\frac12\\right)^2-1=2\\cdot\\frac14-1=-\\frac12$']);

/* ---- Extra questions: Calculus ---- */
add('calc',1,'Find the derivative of $f(x) = 7$.','Trouvez la dérivée de $f(x) = 7$.',['0','7','1','undefined'],0,
  ['A constant never changes as $x$ changes','So its derivative is $0$'],
  ['Une constante ne change jamais lorsque $x$ change','Donc sa dérivée est $0$']);
add('calc',2,'Find the derivative of $f(x) = 4x^3 - 2x$.','Trouvez la dérivée de $f(x) = 4x^3 - 2x$.',['$12x^2-2$','$4x^2-2$','$12x^2-2x$','$3x^2-2$'],0,
  ['Differentiate term by term: $\\frac{d}{dx}4x^3=12x^2$, $\\frac{d}{dx}2x=2$','$f\'(x)=12x^2-2$'],
  ['Dérivez terme à terme\u00A0: $\\frac{d}{dx}4x^3=12x^2$, $\\frac{d}{dx}2x=2$','$f\'(x)=12x^2-2$']);
add('calc',3,'Evaluate $\\int (4x^3 + 2x) \\, dx$.','Calculez $\\int (4x^3 + 2x) \\, dx$.',['$x^4+x^2+C$','$4x^4+2x^2+C$','$12x^2+2+C$','$x^4+x^2$'],0,
  ['Integrate term by term: $\\int4x^3dx=x^4$, $\\int2xdx=x^2$','Result: $x^4+x^2+C$'],
  ['Intégrez terme à terme\u00A0: $\\int4x^3dx=x^4$, $\\int2xdx=x^2$','Résultat\u00A0: $x^4+x^2+C$']);
add('calc',4,'Find the derivative of $f(x) = \\frac{x^2}{x+1}$ using the quotient rule.','Trouvez la dérivée de $f(x) = \\frac{x^2}{x+1}$ à l\'aide de la règle du quotient.',['$\\frac{x^2+2x}{(x+1)^2}$','$\\frac{2x}{1}$','$\\frac{2x(x+1)}{(x+1)^2}$','$\\frac{x^2}{(x+1)^2}$'],0,
  ['Quotient rule: $\\left(\\frac{u}{v}\\right)\'=\\frac{u\'v-uv\'}{v^2}$, with $u=x^2,\\,v=x+1$','$=\\frac{2x(x+1)-x^2(1)}{(x+1)^2}=\\frac{x^2+2x}{(x+1)^2}$'],
  ['Règle du quotient\u00A0: $\\left(\\frac{u}{v}\\right)\'=\\frac{u\'v-uv\'}{v^2}$, avec $u=x^2,\\,v=x+1$','$=\\frac{2x(x+1)-x^2(1)}{(x+1)^2}=\\frac{x^2+2x}{(x+1)^2}$']);
add('calc',5,'Evaluate $\\int_1^e \\frac{1}{x}\\,dx$.','Calculez $\\int_1^e \\frac{1}{x}\\,dx$.',['1','$e$','0','$e-1$'],0,
  ['Antiderivative of $\\frac1x$ is $\\ln|x|$','$\\ln(e)-\\ln(1)=1-0=1$'],
  ['Une primitive de $\\frac1x$ est $\\ln|x|$','$\\ln(e)-\\ln(1)=1-0=1$']);

/* ---- Statistics & Probability ---- */
add('data',1,'What is the mean of $4, 8, 6, 2$?','Quelle est la moyenne de $4, 8, 6, 2$\u00A0?',['5','6','4','20'],0,
  ['Add them up: $4+8+6+2=20$','Divide by how many numbers: $20\\div4=5$'],
  ['Additionnez-les\u00A0: $4+8+6+2=20$','Divisez par le nombre de valeurs\u00A0: $20\\div4=5$']);
add('data',1,'A coin is flipped once. What is the probability of getting heads?','On lance une pièce une fois. Quelle est la probabilité d\'obtenir face\u00A0?',['$\\frac12$','$\\frac14$','1','0'],0,
  ['There are 2 equally likely outcomes: heads or tails','$P(\\text{heads})=\\frac12$'],
  ['Il y a 2 résultats également probables\u00A0: face ou pile','$P(\\text{face})=\\frac12$']);
add('data',2,'Find the median of $3, 9, 5, 1, 7$.','Trouvez la médiane de $3, 9, 5, 1, 7$.',['5','3','7','9'],0,
  ['Sort the values: $1,3,5,7,9$','The middle value is $5$'],
  ['Classez les valeurs\u00A0: $1,3,5,7,9$','La valeur du milieu est $5$']);
add('data',2,'A standard die is rolled. What is the probability of rolling a $4$?','On lance un dé standard. Quelle est la probabilité d\'obtenir un $4$\u00A0?',['$\\frac16$','$\\frac14$','$\\frac13$','$\\frac12$'],0,
  ['A die has 6 equally likely outcomes','$P(4)=\\frac16$'],
  ['Un dé a 6 résultats également probables','$P(4)=\\frac16$']);
add('data',3,'Find the range of the data set $12, 7, 15, 3, 9$.','Trouvez l\'étendue de l\'ensemble de données $12, 7, 15, 3, 9$.',['12','15','3','9'],0,
  ['Range $=$ maximum $-$ minimum','$15-3=12$'],
  ['Étendue $=$ maximum $-$ minimum','$15-3=12$']);
add('data',3,'Two dice are rolled. What is the probability both show a $6$?','On lance deux dés. Quelle est la probabilité que les deux montrent un $6$\u00A0?',['$\\frac{1}{36}$','$\\frac{1}{12}$','$\\frac16$','$\\frac{2}{36}$'],0,
  ['The rolls are independent: multiply the probabilities','$\\frac16\\times\\frac16=\\frac{1}{36}$'],
  ['Les lancers sont indépendants\u00A0: multipliez les probabilités','$\\frac16\\times\\frac16=\\frac{1}{36}$']);
add('data',4,'A bag has $5$ red and $3$ blue marbles. Find $P(\\text{blue})$.','Un sac contient $5$ billes rouges et $3$ billes bleues. Trouvez $P(\\text{bleue})$.',['$\\frac38$','$\\frac35$','$\\frac58$','$\\frac13$'],0,
  ['Total marbles: $5+3=8$','$P(\\text{blue})=\\frac38$'],
  ['Total de billes\u00A0: $5+3=8$','$P(\\text{bleue})=\\frac38$']);
add('data',4,'Find the population variance of $2, 4, 6, 8$.','Trouvez la variance (population) de $2, 4, 6, 8$.',['5','4','20','2.5'],0,
  ['Mean $=\\frac{2+4+6+8}{4}=5$','Squared deviations: $9,1,1,9$; average $=\\frac{20}{4}=5$'],
  ['Moyenne $=\\frac{2+4+6+8}{4}=5$','Écarts au carré\u00A0: $9,1,1,9$\u00A0; moyenne $=\\frac{20}{4}=5$']);
add('data',5,'A jar has $4$ red and $6$ green candies. Two are drawn without replacement. Find $P(\\text{both red})$.','Un pot contient $4$ bonbons rouges et $6$ verts. On en tire deux sans remise. Trouvez $P(\\text{les deux rouges})$.',['$\\frac{2}{15}$','$\\frac{4}{10}$','$\\frac{1}{15}$','$\\frac{6}{15}$'],0,
  ['First draw: $P(\\text{red})=\\frac{4}{10}$','Second draw (one red gone): $P(\\text{red})=\\frac39$','Multiply: $\\frac{4}{10}\\times\\frac39=\\frac{12}{90}=\\frac{2}{15}$'],
  ['Premier tirage\u00A0: $P(\\text{rouge})=\\frac{4}{10}$','Second tirage (un rouge en moins)\u00A0: $P(\\text{rouge})=\\frac39$','Multipliez\u00A0: $\\frac{4}{10}\\times\\frac39=\\frac{12}{90}=\\frac{2}{15}$']);
add('data',5,'The probability it rains is $0.3$. Find the probability it does NOT rain on either of two independent days.','La probabilité qu\'il pleuve est $0.3$. Trouvez la probabilité qu\'il ne pleuve ni l\'un ni l\'autre de deux jours indépendants.',['0.49','0.7','0.09','0.51'],0,
  ['$P(\\text{no rain, one day})=1-0.3=0.7$','Independent days: $0.7\\times0.7=0.49$'],
  ['$P(\\text{pas de pluie, un jour})=1-0.3=0.7$','Jours indépendants\u00A0: $0.7\\times0.7=0.49$']);

/* ---- Sequences & Series ---- */
add('seq',1,'What is the next term: $2, 4, 6, 8, ?$','Quel est le terme suivant\u00A0: $2, 4, 6, 8, ?$',['10','9','12','11'],0,
  ['Each term increases by $2$','$8+2=10$'],
  ['Chaque terme augmente de $2$','$8+2=10$']);
add('seq',1,'What is the next term: $3, 6, 12, 24, ?$','Quel est le terme suivant\u00A0: $3, 6, 12, 24, ?$',['48','36','30','50'],0,
  ['Each term doubles the previous one','$24\\times2=48$'],
  ['Chaque terme est le double du précédent','$24\\times2=48$']);
add('seq',2,'Find the 10th term of the arithmetic sequence $5, 8, 11, 14, \\ldots$','Trouvez le 10e terme de la suite arithmétique $5, 8, 11, 14, \\ldots$',['32','35','29','41'],0,
  ['Common difference $d=3$','$a_{10}=a_1+9d=5+27=32$'],
  ['Raison $d=3$','$a_{10}=a_1+9d=5+27=32$']);
add('seq',2,'Find the 6th term of the geometric sequence $2, 6, 18, \\ldots$','Trouvez le 6e terme de la suite géométrique $2, 6, 18, \\ldots$',['486','162','1458','54'],0,
  ['Common ratio $r=3$','$a_6=a_1\\cdot r^5=2\\times243=486$'],
  ['Raison $r=3$','$a_6=a_1\\cdot r^5=2\\times243=486$']);
add('seq',3,'Find the sum of the first $10$ positive integers: $1+2+\\cdots+10$.','Trouvez la somme des 10 premiers entiers positifs\u00A0: $1+2+\\cdots+10$.',['55','50','45','100'],0,
  ['Use $\\frac{n(n+1)}{2}$ with $n=10$','$\\frac{10\\times11}{2}=55$'],
  ['Utilisez $\\frac{n(n+1)}{2}$ avec $n=10$','$\\frac{10\\times11}{2}=55$']);
add('seq',3,'Find the sum of the arithmetic series $2+5+8+\\cdots+29$.','Trouvez la somme de la série arithmétique $2+5+8+\\cdots+29$.',['155','150','145','160'],0,
  ['Number of terms: $\\frac{29-2}{3}+1=10$','Sum $=\\frac{n(a_1+a_n)}{2}=\\frac{10\\times31}{2}=155$'],
  ['Nombre de termes\u00A0: $\\frac{29-2}{3}+1=10$','Somme $=\\frac{n(a_1+a_n)}{2}=\\frac{10\\times31}{2}=155$']);
add('seq',4,'Find the sum of the infinite geometric series $1+\\frac12+\\frac14+\\frac18+\\cdots$','Trouvez la somme de la série géométrique infinie $1+\\frac12+\\frac14+\\frac18+\\cdots$',['2','1','4','$\\infty$'],0,
  ['Use $S=\\frac{a}{1-r}$ with $a=1,\\;r=\\frac12$','$S=\\frac{1}{1-\\frac12}=2$'],
  ['Utilisez $S=\\frac{a}{1-r}$ avec $a=1,\\;r=\\frac12$','$S=\\frac{1}{1-\\frac12}=2$']);
add('seq',4,'Find the general term $a_n$ of the arithmetic sequence with $a_1=4$ and $d=5$.','Trouvez le terme général $a_n$ de la suite arithmétique avec $a_1=4$ et $d=5$.',['$a_n=5n-1$','$a_n=4n+5$','$a_n=5n+4$','$a_n=4n-1$'],0,
  ['Formula: $a_n=a_1+(n-1)d$','$a_n=4+5(n-1)=5n-1$'],
  ['Formule\u00A0: $a_n=a_1+(n-1)d$','$a_n=4+5(n-1)=5n-1$']);
add('seq',5,'Find the sum of the first $20$ terms of the arithmetic sequence with $a_1=3$ and $d=4$.','Trouvez la somme des 20 premiers termes de la suite arithmétique avec $a_1=3$ et $d=4$.',['820','800','780','840'],0,
  ['$a_{20}=3+19\\times4=79$','$S_{20}=\\frac{20(3+79)}{2}=820$'],
  ['$a_{20}=3+19\\times4=79$','$S_{20}=\\frac{20(3+79)}{2}=820$']);
add('seq',5,'Express the repeating decimal $0.\\overline{3}$ (i.e. $0.333\\ldots$) as an infinite geometric series sum and find its value.','Exprimez le nombre décimal périodique $0.\\overline{3}$ (c\'est-à-dire $0.333\\ldots$) comme somme d\'une série géométrique infinie et trouvez sa valeur.',['$\\frac13$','$\\frac{3}{10}$','$\\frac19$','$\\frac{3}{100}$'],0,
  ['Write as a series: $0.3+0.03+0.003+\\cdots$, with $a=0.3,\\,r=0.1$','$S=\\frac{a}{1-r}=\\frac{0.3}{0.9}=\\frac13$'],
  ['Écrivez-le comme une série\u00A0: $0.3+0.03+0.003+\\cdots$, avec $a=0.3,\\,r=0.1$','$S=\\frac{a}{1-r}=\\frac{0.3}{0.9}=\\frac13$']);

/* ---- Level 6 · Expert additions to existing categories ---- */
add('arith',6,'How many trailing zeros does $100!$ end in?','Par combien de zéros $100!$ se termine-t-il\u00A0?',['24','20','25','19'],0,
  ['Count factors of 5: $\\lfloor 100/5\\rfloor + \\lfloor 100/25\\rfloor = 20+4$','$=24$ (factors of 2 are more plentiful, so 5s are the limit)'],
  ['Comptez les facteurs de 5\u00A0: $\\lfloor 100/5\\rfloor + \\lfloor 100/25\\rfloor = 20+4$','$=24$ (les facteurs de 2 sont plus nombreux, donc les 5 limitent le compte)']);
add('arith',6,'Find $7^{100} \\bmod 13$.','Trouvez $7^{100} \\bmod 13$.',['9','1','7','3'],0,
  ['By Fermat\'s little theorem, $7^{12}\\equiv1\\pmod{13}$, and $100=8\\times12+4$','So $7^{100}\\equiv7^4\\equiv 9\\pmod{13}$'],
  ['Par le petit théorème de Fermat, $7^{12}\\equiv1\\pmod{13}$, et $100=8\\times12+4$','Donc $7^{100}\\equiv7^4\\equiv 9\\pmod{13}$']);

add('alg',6,'The rational fraction $\\frac{X^2}{(X-1)(X-2)(X-3)}$ decomposes into simple elements as:','La fraction rationnelle $\\frac{X^2}{(X-1)(X-2)(X-3)}$ se décompose en éléments simples comme\u00A0:',['$\\frac{1}{2(X-1)}-\\frac{4}{X-2}+\\frac{9}{2(X-3)}$','$\\frac{1}{X-1}+\\frac{1}{X-2}-\\frac{1}{X-3}$','$\\frac{X}{(X-1)(X-2)}-\\frac{4}{X-3}$','$\\frac{1}{2(X-1)}+\\frac{4}{X-2}-\\frac{9}{2(X-3)}$'],0,
  ['Each factor gives one term: $\\frac{a}{X-1}+\\frac{b}{X-2}+\\frac{c}{X-3}$','Evaluating the numerator at each root gives $a=\\frac12,\\,b=-4,\\,c=\\frac92$'],
  ['Chaque facteur donne un terme\u00A0: $\\frac{a}{X-1}+\\frac{b}{X-2}+\\frac{c}{X-3}$','En évaluant le numérateur en chaque racine\u00A0: $a=\\frac12,\\,b=-4,\\,c=\\frac92$']);
add('alg',6,'Solve $3^x = 3^{x-1} + 18$.','Résolvez $3^x = 3^{x-1} + 18$.',['3','2','9','4'],0,
  ['Rewrite $3^{x-1}=\\frac{3^x}{3}$, so $3^x - \\frac{3^x}{3}=18$','$\\frac{2\\cdot3^x}{3}=18 \\Rightarrow 3^x=27 \\Rightarrow x=3$'],
  ['Réécrivez $3^{x-1}=\\frac{3^x}{3}$, donc $3^x - \\frac{3^x}{3}=18$','$\\frac{2\\cdot3^x}{3}=18 \\Rightarrow 3^x=27 \\Rightarrow x=3$']);

add('func',6,'Find the critical point of $f(x,y) = x^2+xy+\\frac12y^2-4x-3y$ and classify it.','Trouvez le point critique de $f(x,y) = x^2+xy+\\frac12y^2-4x-3y$ et classifiez-le.',['$(1,2)$, a minimum','$(1,2)$, a saddle point','$(2,1)$, a maximum','$(-1,2)$, a minimum'],0,
  ['Setting both partial derivatives to zero gives $(x,y)=(1,2)$','The Hessian is $\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$, positive definite, so it\'s a minimum'],
  ['En annulant les deux dérivées partielles\u00A0: $(x,y)=(1,2)$','La hessienne est $\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$, définie positive, donc c\'est un minimum']);
add('func',6,'Given $f(x,y)=\\frac{xy}{x^2+y^2}$ for $(x,y)\\neq(0,0)$, what is $\\lim_{(x,y)\\to(0,0)} f(x,y)$?','Sachant $f(x,y)=\\frac{xy}{x^2+y^2}$ pour $(x,y)\\neq(0,0)$, que vaut $\\lim_{(x,y)\\to(0,0)} f(x,y)$\u00A0?',['It does not exist','$0$','$1$','$\\frac12$'],0,
  ['Along $y=0$ the limit is $0$; along $y=x$, $f=\\frac{x^2}{2x^2}=\\frac12$','Different paths give different values, so the limit does not exist'],
  ['Le long de $y=0$, la limite est $0$\u00A0; le long de $y=x$, $f=\\frac{x^2}{2x^2}=\\frac12$','Des chemins différents donnent des valeurs différentes, donc la limite n\'existe pas']);

add('geo',6,'Find the volume of a regular tetrahedron with edge length $6$.','Trouvez le volume d\'un tétraèdre régulier d\'arête $6$.',['$18\\sqrt2$','$36\\sqrt2$','$18\\sqrt3$','$72$'],0,
  ['Volume $=\\frac{a^3}{6\\sqrt2}$ for edge length $a$','$=\\frac{216}{6\\sqrt2}=18\\sqrt2$'],
  ['Volume $=\\frac{a^3}{6\\sqrt2}$ pour une arête $a$','$=\\frac{216}{6\\sqrt2}=18\\sqrt2$']);
add('geo',6,'A regular hexagonal pyramid has base side $4$ and height $9$. Find its volume.','Une pyramide hexagonale régulière a un côté de base $4$ et une hauteur $9$. Trouvez son volume.',['$72\\sqrt3$','$96\\sqrt3$','$48\\sqrt3$','$216$'],0,
  ['Hexagon base area $=\\frac{3\\sqrt3}{2}s^2=\\frac{3\\sqrt3}{2}(16)=24\\sqrt3$','Volume $=\\frac13\\times24\\sqrt3\\times9=72\\sqrt3$'],
  ['Aire de la base hexagonale $=\\frac{3\\sqrt3}{2}s^2=\\frac{3\\sqrt3}{2}(16)=24\\sqrt3$','Volume $=\\frac13\\times24\\sqrt3\\times9=72\\sqrt3$']);

add('trig',6,'Solve $\\cos(3x) = \\cos(x)$ for $x \\in [0, 2\\pi)$.','Résolvez $\\cos(3x) = \\cos(x)$ pour $x \\in [0, 2\\pi)$.',['$0,\\frac{\\pi}{2},\\pi,\\frac{3\\pi}{2}$','$0,\\pi$','$\\frac{\\pi}{2},\\frac{3\\pi}{2}$','$0,\\frac{\\pi}{3},\\pi$'],0,
  ['$\\cos A=\\cos B \\iff A=\\pm B+2k\\pi$: here $3x=\\pm x+2k\\pi$','From $3x=x+2k\\pi$: $x=k\\pi$. From $3x=-x+2k\\pi$: $x=\\frac{k\\pi}{2}$. Combined on $[0,2\\pi)$: $0,\\frac{\\pi}{2},\\pi,\\frac{3\\pi}{2}$'],
  ['$\\cos A=\\cos B \\iff A=\\pm B+2k\\pi$\u00A0: ici $3x=\\pm x+2k\\pi$','De $3x=x+2k\\pi$\u00A0: $x=k\\pi$. De $3x=-x+2k\\pi$\u00A0: $x=\\frac{k\\pi}{2}$. Sur $[0,2\\pi)$\u00A0: $0,\\frac{\\pi}{2},\\pi,\\frac{3\\pi}{2}$']);
add('trig',6,'Express $\\sin(3x)$ in terms of $\\sin(x)$.','Exprimez $\\sin(3x)$ en fonction de $\\sin(x)$.',['$3\\sin x - 4\\sin^3 x$','$4\\sin x - 3\\sin^3 x$','$3\\sin x + 4\\sin^3 x$','$\\sin^3 x - 3\\sin x$'],0,
  ['Write $\\sin(3x)=\\sin(2x+x)=\\sin2x\\cos x+\\cos2x\\sin x$','Expanding with double-angle identities and simplifying gives $3\\sin x - 4\\sin^3x$'],
  ['Écrivez $\\sin(3x)=\\sin(2x+x)=\\sin2x\\cos x+\\cos2x\\sin x$','En développant avec les identités de l\'angle double\u00A0: $3\\sin x - 4\\sin^3x$']);

add('data',6,'A test correctly flags a disease 95% of the time, and incorrectly flags a healthy person 3% of the time. If 1% of people actually have the disease, find $P(\\text{disease} \\mid \\text{positive test})$.','Un test détecte correctement une maladie dans 95\\% des cas, et signale à tort une personne saine dans 3\\% des cas. Si 1\\% des gens ont réellement la maladie, trouvez $P(\\text{malade} \\mid \\text{test positif})$.',['$\\approx24.2\\%$','$95\\%$','$3\\%$','$\\approx76\\%$'],0,
  ['Bayes\' theorem: $P(D|+)=\\frac{P(+|D)P(D)}{P(+)}$','$P(+)=0.95(0.01)+0.03(0.99)=0.0392$, so $P(D|+)=\\frac{0.0095}{0.0392}\\approx24.2\\%$'],
  ['Théorème de Bayes\u00A0: $P(D|+)=\\frac{P(+|D)P(D)}{P(+)}$','$P(+)=0.95(0.01)+0.03(0.99)=0.0392$, donc $P(D|+)=\\frac{0.0095}{0.0392}\\approx24.2\\%$']);
add('data',6,'A hand of 5 cards is dealt from a standard 52-card deck. Find $P(\\text{exactly 2 aces})$.','On distribue une main de 5 cartes d\'un jeu de 52 cartes. Trouvez $P(\\text{exactement 2 as})$.',['$\\approx3.99\\%$','$\\approx7.7\\%$','$\\approx1.5\\%$','$\\approx15\\%$'],0,
  ['Choose 2 of the 4 aces and 3 of the remaining 48 cards: $\\binom{4}{2}\\binom{48}{3}$','Divide by all possible hands $\\binom{52}{5}$: $\\approx3.99\\%$'],
  ['Choisissez 2 des 4 as et 3 des 48 cartes restantes\u00A0: $\\binom{4}{2}\\binom{48}{3}$','Divisez par le nombre total de mains $\\binom{52}{5}$\u00A0: $\\approx3.99\\%$']);

add('calc',6,'Find the degree-3 Taylor expansion of $\\ln(1+e^x)$ at $x=0$.','Trouvez le développement de Taylor à l\'ordre 3 de $\\ln(1+e^x)$ en $x=0$.',['$\\ln2+\\frac{x}{2}+\\frac{x^2}{8}+o(x^3)$','$\\ln2-\\frac{x}{2}+\\frac{x^2}{8}+o(x^3)$','$\\ln2+\\frac{x}{2}-\\frac{x^2}{8}+o(x^3)$','$x+\\frac{x^2}{2}+o(x^3)$'],0,
  ['At $x=0$: $\\ln(1+e^0)=\\ln2$. The first derivative is $\\frac{e^x}{1+e^x}$, giving $\\frac12$ at $0$','Continuing the expansion gives $\\ln2+\\frac{x}{2}+\\frac{x^2}{8}+o(x^3)$ (the $x^3$ term vanishes)'],
  ['En $x=0$\u00A0: $\\ln(1+e^0)=\\ln2$. La dérivée première est $\\frac{e^x}{1+e^x}$, valant $\\frac12$ en $0$','En poursuivant le développement\u00A0: $\\ln2+\\frac{x}{2}+\\frac{x^2}{8}+o(x^3)$ (le terme en $x^3$ s\'annule)']);
add('calc',6,'Evaluate $\\int_0^1 \\sin(\\sqrt{t})\\,dt$.','Calculez $\\int_0^1 \\sin(\\sqrt{t})\\,dt$.',['$2\\sin1-2\\cos1$','$\\sin1-\\cos1$','$2\\cos1-2\\sin1$','$\\frac12\\sin1$'],0,
  ['Substitute $u=\\sqrt t$, so $t=u^2$, $dt=2u\\,du$: $\\int_0^1 2u\\sin(u)\\,du$','Integrate by parts: $[-2u\\cos u]_0^1+\\int_0^1 2\\cos u\\,du = 2\\sin1-2\\cos1$'],
  ['Substituez $u=\\sqrt t$, donc $t=u^2$, $dt=2u\\,du$\u00A0: $\\int_0^1 2u\\sin(u)\\,du$','Intégrez par parties\u00A0: $[-2u\\cos u]_0^1+\\int_0^1 2\\cos u\\,du = 2\\sin1-2\\cos1$']);

add('seq',6,'Evaluate $\\sum_{k=1}^{\\infty} \\frac{1}{k(k+2)}$.','Calculez $\\sum_{k=1}^{\\infty} \\frac{1}{k(k+2)}$.',['$\\frac34$','$1$','$\\frac12$','$\\frac23$'],0,
  ['Partial fractions: $\\frac{1}{k(k+2)}=\\frac12\\left(\\frac1k-\\frac{1}{k+2}\\right)$','The sum telescopes to $\\frac12\\left(1+\\frac12\\right)=\\frac34$'],
  ['Fractions partielles\u00A0: $\\frac{1}{k(k+2)}=\\frac12\\left(\\frac1k-\\frac{1}{k+2}\\right)$','La somme se télescope en $\\frac12\\left(1+\\frac12\\right)=\\frac34$']);
add('seq',6,'Find the radius of convergence of $\\sum \\frac{2^n}{3^n+n} x^n$.','Trouvez le rayon de convergence de $\\sum \\frac{2^n}{3^n+n} x^n$.',['$\\frac32$','$\\frac23$','$2$','$3$'],0,
  ['As $n\\to\\infty$, the ratio of coefficients approaches $\\left(\\frac23\\right)^n$ behavior','$R=\\lim\\frac{a_n}{a_{n+1}}=\\frac32$'],
  ['Quand $n\\to\\infty$, le rapport des coefficients se comporte comme $\\left(\\frac23\\right)^n$','$R=\\lim\\frac{a_n}{a_{n+1}}=\\frac32$']);

/* ---- Linear Algebra ---- */
add('linalg',1,'What are the dimensions of the matrix $\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$?','Quelles sont les dimensions de la matrice $\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$\u00A0?',['$2\\times3$','$3\\times2$','$2\\times2$','$6\\times1$'],0,
  ['Dimensions are given as rows $\\times$ columns','This matrix has $2$ rows and $3$ columns: $2\\times3$'],
  ['Les dimensions s\'expriment en lignes $\\times$ colonnes','Cette matrice a $2$ lignes et $3$ colonnes\u00A0: $2\\times3$']);
add('linalg',1,'Add the matrices: $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix} + \\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}$.','Additionnez les matrices\u00A0: $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix} + \\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}$.',['$\\begin{pmatrix}6&8\\\\10&12\\end{pmatrix}$','$\\begin{pmatrix}5&12\\\\21&32\\end{pmatrix}$','$\\begin{pmatrix}4&4\\\\4&4\\end{pmatrix}$','$\\begin{pmatrix}6&8\\\\10&11\\end{pmatrix}$'],0,
  ['Add matching positions one at a time','$1{+}5,\\,2{+}6,\\,3{+}7,\\,4{+}8 \\to \\begin{pmatrix}6&8\\\\10&12\\end{pmatrix}$'],
  ['Additionnez les positions correspondantes une à une','$1{+}5,\\,2{+}6,\\,3{+}7,\\,4{+}8 \\to \\begin{pmatrix}6&8\\\\10&12\\end{pmatrix}$']);
add('linalg',2,'Multiply $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$.','Multipliez $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$.',['$\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$','$\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$','$\\begin{pmatrix}2&4\\\\6&8\\end{pmatrix}$','$\\begin{pmatrix}1&3\\\\2&4\\end{pmatrix}$'],0,
  ['The second matrix is the identity matrix $I$','Multiplying any matrix by $I$ leaves it unchanged'],
  ['La seconde matrice est la matrice identité $I$','Multiplier n\'importe quelle matrice par $I$ la laisse inchangée']);
add('linalg',2,'What is $2\\times\\begin{pmatrix}1&-1\\\\0&3\\end{pmatrix}$?','Combien vaut $2\\times\\begin{pmatrix}1&-1\\\\0&3\\end{pmatrix}$\u00A0?',['$\\begin{pmatrix}2&-2\\\\0&6\\end{pmatrix}$','$\\begin{pmatrix}2&-1\\\\0&3\\end{pmatrix}$','$\\begin{pmatrix}3&1\\\\2&5\\end{pmatrix}$','$\\begin{pmatrix}1&-1\\\\0&6\\end{pmatrix}$'],0,
  ['Multiply every entry by the scalar $2$','$2(1),2(-1),2(0),2(3) \\to \\begin{pmatrix}2&-2\\\\0&6\\end{pmatrix}$'],
  ['Multipliez chaque élément par le scalaire $2$','$2(1),2(-1),2(0),2(3) \\to \\begin{pmatrix}2&-2\\\\0&6\\end{pmatrix}$']);
add('linalg',3,'Find the determinant of $\\begin{pmatrix}2&3\\\\1&4\\end{pmatrix}$.','Trouvez le déterminant de $\\begin{pmatrix}2&3\\\\1&4\\end{pmatrix}$.',['$5$','$11$','$8$','$-5$'],0,
  ['For $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$, determinant $=ad-bc$','$=2(4)-3(1)=8-3=5$'],
  ['Pour $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$, déterminant $=ad-bc$','$=2(4)-3(1)=8-3=5$']);
add('linalg',3,'Find the determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$. What does the result tell you?','Trouvez le déterminant de $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$. Que révèle ce résultat\u00A0?',['$0$ — the matrix is singular (not invertible)','$4$ — the matrix is invertible','$8$ — the matrix is invertible','$-4$ — the matrix is singular'],0,
  ['$ad-bc=1(4)-2(2)=4-4=0$','A determinant of $0$ means the matrix has no inverse'],
  ['$ad-bc=1(4)-2(2)=4-4=0$','Un déterminant nul signifie que la matrice n\'a pas d\'inverse']);
add('linalg',4,'Are the vectors $(1,0)$ and $(0,1)$ linearly independent in $\\mathbb{R}^2$?','Les vecteurs $(1,0)$ et $(0,1)$ sont-ils linéairement indépendants dans $\\mathbb{R}^2$\u00A0?',['Yes','No','Only if scaled equally','Cannot be determined'],0,
  ['Neither vector is a multiple of the other','No combination $a(1,0)+b(0,1)=(0,0)$ works unless $a=b=0$, so they\'re independent'],
  ['Aucun des deux vecteurs n\'est un multiple de l\'autre','Aucune combinaison $a(1,0)+b(0,1)=(0,0)$ ne marche sauf $a=b=0$, donc ils sont indépendants']);
add('linalg',4,'What is the dimension of $\\mathbb{R}^3$?','Quelle est la dimension de $\\mathbb{R}^3$\u00A0?',['$3$','$2$','$9$','$1$'],0,
  ['The dimension is the number of vectors in a basis','A standard basis like $(1,0,0),(0,1,0),(0,0,1)$ has $3$ vectors'],
  ['La dimension est le nombre de vecteurs dans une base','Une base standard comme $(1,0,0),(0,1,0),(0,0,1)$ compte $3$ vecteurs']);
add('linalg',5,'Find the eigenvalues of $\\begin{pmatrix}2&0\\\\0&5\\end{pmatrix}$.','Trouvez les valeurs propres de $\\begin{pmatrix}2&0\\\\0&5\\end{pmatrix}$.',['$2$ and $5$','$0$ and $7$','$10$','$2,0,5$'],0,
  ['For a diagonal matrix, the eigenvalues are just the diagonal entries','Here that\'s $2$ and $5$'],
  ['Pour une matrice diagonale, les valeurs propres sont simplement les éléments diagonaux','Ici, ce sont $2$ et $5$']);
add('linalg',5,'Find the characteristic polynomial of $\\begin{pmatrix}3&0\\\\0&-1\\end{pmatrix}$.','Trouvez le polynôme caractéristique de $\\begin{pmatrix}3&0\\\\0&-1\\end{pmatrix}$.',['$\\lambda^2-2\\lambda-3$','$\\lambda^2+2\\lambda-3$','$\\lambda^2-2\\lambda+3$','$\\lambda^2-4$'],0,
  ['Compute $\\det(\\lambda I - A)=(\\lambda-3)(\\lambda+1)$','Expanding gives $\\lambda^2-2\\lambda-3$'],
  ['Calculez $\\det(\\lambda I - A)=(\\lambda-3)(\\lambda+1)$','En développant\u00A0: $\\lambda^2-2\\lambda-3$']);
add('linalg',6,'Find the characteristic polynomial of $A=\\begin{pmatrix}1&0&2\\\\0&-1&0\\\\2&0&1\\end{pmatrix}$.','Trouvez le polynôme caractéristique de $A=\\begin{pmatrix}1&0&2\\\\0&-1&0\\\\2&0&1\\end{pmatrix}$.',['$(\\lambda-3)(\\lambda+1)^2$','$(\\lambda-3)^2(\\lambda+1)$','$(\\lambda-1)^2(\\lambda+3)$','$(\\lambda+3)(\\lambda-1)^2$'],0,
  ['Expanding $\\det(\\lambda I-A)$ along the middle row simplifies things, since it has only one nonzero entry off the diagonal pattern','This gives eigenvalues $\\lambda=3$ and $\\lambda=-1$ (double), so $(\\lambda-3)(\\lambda+1)^2$'],
  ['Développer $\\det(\\lambda I-A)$ selon la ligne du milieu simplifie le calcul, car elle n\'a qu\'un terme hors de la diagonale','On obtient les valeurs propres $\\lambda=3$ et $\\lambda=-1$ (double), donc $(\\lambda-3)(\\lambda+1)^2$']);
add('linalg',6,'Let $\\varphi(x,y,z)=(x+y+z,\\ x-2y,\\ x+7y+3z)$. Find $\\dim(\\ker\\varphi)$.','Soit $\\varphi(x,y,z)=(x+y+z,\\ x-2y,\\ x+7y+3z)$. Trouvez $\\dim(\\ker\\varphi)$.',['$1$','$0$','$2$','$3$'],0,
  ['Writing $\\varphi$ as a matrix, its determinant is $0$, so it isn\'t invertible and the rank is only $2$','By the rank-nullity theorem, $\\dim(\\ker\\varphi)=3-2=1$'],
  ['En écrivant $\\varphi$ sous forme matricielle, son déterminant est $0$, donc elle n\'est pas inversible et son rang vaut $2$','Par le théorème du rang\u00A0: $\\dim(\\ker\\varphi)=3-2=1$']);

/* ---- Complex Numbers ---- */
add('complex',1,'What is $i^2$?','Combien vaut $i^2$\u00A0?',['$-1$','$1$','$i$','$0$'],0,
  ['By definition, $i$ is the number such that $i^2=-1$'],
  ['Par définition, $i$ est le nombre tel que $i^2=-1$']);
add('complex',1,'Compute $(2+3i)+(1-i)$.','Calculez $(2+3i)+(1-i)$.',['$3+2i$','$1+4i$','$3+4i$','$2+2i$'],0,
  ['Add the real parts and the imaginary parts separately','$(2{+}1)+(3{-}1)i=3+2i$'],
  ['Additionnez les parties réelles et imaginaires séparément','$(2{+}1)+(3{-}1)i=3+2i$']);
add('complex',2,'Find the modulus of $z=3+4i$.','Trouvez le module de $z=3+4i$.',['$5$','$7$','$25$','$1$'],0,
  ['$|z|=\\sqrt{a^2+b^2}$ for $z=a+bi$','$=\\sqrt{9+16}=\\sqrt{25}=5$'],
  ['$|z|=\\sqrt{a^2+b^2}$ pour $z=a+bi$','$=\\sqrt{9+16}=\\sqrt{25}=5$']);
add('complex',2,'Find the conjugate of $z=2-5i$.','Trouvez le conjugué de $z=2-5i$.',['$2+5i$','$-2-5i$','$-2+5i$','$5-2i$'],0,
  ['The conjugate flips the sign of the imaginary part only'],
  ['Le conjugué inverse uniquement le signe de la partie imaginaire']);
add('complex',3,'Find the argument of $z=1+i$.','Trouvez l\'argument de $z=1+i$.',['$\\frac{\\pi}{4}$','$\\frac{\\pi}{2}$','$\\pi$','$\\frac{\\pi}{3}$'],0,
  ['$z=1+i$ lies at a 45° angle from the positive real axis','$\\arg(z)=\\frac{\\pi}{4}$'],
  ['$z=1+i$ se situe à un angle de 45° par rapport à l\'axe réel positif','$\\arg(z)=\\frac{\\pi}{4}$']);
add('complex',3,'Find $|z|$ for $z=3i$.','Trouvez $|z|$ pour $z=3i$.',['$3$','$9$','$0$','$3i$'],0,
  ['Write $z=0+3i$, so $|z|=\\sqrt{0^2+3^2}$','$=\\sqrt9=3$'],
  ['Écrivez $z=0+3i$, donc $|z|=\\sqrt{0^2+3^2}$','$=\\sqrt9=3$']);
add('complex',4,'Solve $z^2=-4$ in $\\mathbb{C}$.','Résolvez $z^2=-4$ dans $\\mathbb{C}$.',['$z=\\pm2i$','$z=\\pm2$','$z=\\pm4i$','$z=\\pm\\sqrt2 i$'],0,
  ['Write $-4=4i^2$, so $z^2=4i^2$','$z=\\pm2i$'],
  ['Écrivez $-4=4i^2$, donc $z^2=4i^2$','$z=\\pm2i$']);
add('complex',4,'What is $e^{i\\pi}$?','Combien vaut $e^{i\\pi}$\u00A0?',['$-1$','$1$','$i$','$0$'],0,
  ['Euler\'s formula: $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$','At $\\theta=\\pi$: $\\cos\\pi+i\\sin\\pi=-1+0=-1$'],
  ['Formule d\'Euler\u00A0: $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$','En $\\theta=\\pi$\u00A0: $\\cos\\pi+i\\sin\\pi=-1+0=-1$']);
add('complex',5,'Compute $(1+i)^4$.','Calculez $(1+i)^4$.',['$-4$','$4$','$4i$','$-4i$'],0,
  ['$1+i=\\sqrt2\\,e^{i\\pi/4}$, so $(1+i)^4=4\\,e^{i\\pi}$','$=4(-1)=-4$'],
  ['$1+i=\\sqrt2\\,e^{i\\pi/4}$, donc $(1+i)^4=4\\,e^{i\\pi}$','$=4(-1)=-4$']);
add('complex',5,'Given $z=2e^{i\\pi/3}$, find $z^3$.','Sachant $z=2e^{i\\pi/3}$, trouvez $z^3$.',['$8$','$8i$','$-8$','$6e^{i\\pi}$'],0,
  ['By De Moivre\'s theorem, $z^3=2^3e^{i\\pi}$','$=8(\\cos\\pi+i\\sin\\pi)=8(-1)=-8$'],
  ['Par le théorème de De Moivre, $z^3=2^3e^{i\\pi}$','$=8(\\cos\\pi+i\\sin\\pi)=8(-1)=-8$']);
add('complex',6,'Given $z=1$, $z\'=e^{i\\pi/2}$, and $z+z\'+z\'\'=0$, find $z\'\'$.','Sachant $z=1$, $z\'=e^{i\\pi/2}$, et $z+z\'+z\'\'=0$, trouvez $z\'\'$.',['$-\\sqrt2\\,e^{-3i\\pi/4}$','$\\sqrt2\\,e^{3i\\pi/4}$','$\\sqrt2\\,e^{-3i\\pi/4}$','$e^{-i\\pi/2}$'],2,
  ['$z\'=e^{i\\pi/2}=i$, so $z\'\'=-z-z\'=-1-i$','$-1-i$ has modulus $\\sqrt2$ and argument $-\\frac{3\\pi}{4}$, matching $\\sqrt2\\,e^{-3i\\pi/4}$'],
  ['$z\'=e^{i\\pi/2}=i$, donc $z\'\'=-z-z\'=-1-i$','$-1-i$ a pour module $\\sqrt2$ et argument $-\\frac{3\\pi}{4}$, ce qui correspond à $\\sqrt2\\,e^{-3i\\pi/4}$']);
add('complex',6,'Let $\\omega_0,\\ldots,\\omega_{n-1}$ be the $n$-th roots of unity (solutions of $z^n=1$), with $n\\ge2$. Find $\\omega_0+\\omega_1+\\cdots+\\omega_{n-1}$.','Soient $\\omega_0,\\ldots,\\omega_{n-1}$ les racines $n$-ièmes de l\'unité (solutions de $z^n=1$), avec $n\\ge2$. Trouvez $\\omega_0+\\omega_1+\\cdots+\\omega_{n-1}$.',['$0$','$1$','$n$','$(-1)^n$'],0,
  ['These roots are evenly spaced points around the unit circle','By symmetry (or the sum-of-roots formula for $z^n-1$), they always cancel out to $0$'],
  ['Ces racines sont des points également répartis sur le cercle unité','Par symétrie (ou la formule de la somme des racines de $z^n-1$), elles s\'annulent toujours pour donner $0$']);

/* ---- Deeper explanations for the Level 6 · Expert questions ---- */
function addDetail(id, en, fr){
  const q = Q.find(x=>x.id===id);
  if(q){ q.detail = en; q.detail_fr = fr; }
}

addDetail('arith-6-1',
  ['Trailing zeros come from factors of 10, and every 10 is really a 2 and a 5 multiplied together. In a number as large as $100!$, there are far more factors of 2 than factors of 5 — every even number contributes a 2, but only every fifth number contributes a 5 — so the count of trailing zeros is limited entirely by how many 5s you can find.',
   'To count them: multiples of 5 up to 100 give 20 numbers, each contributing at least one factor of 5. But multiples of 25 (like 25, 50, 75, 100) each secretly contain an extra factor of 5, since $25=5\\times5$. There are 4 of those. Multiples of 125 would add a third factor each, but 125 is bigger than 100, so the counting stops there.',
   'Adding it up: $20+4=24$ factors of 5, and therefore 24 trailing zeros.'],
  ['Les zéros terminaux viennent des facteurs de 10, et chaque 10 est en réalité un 2 et un 5 multipliés ensemble. Dans un nombre aussi grand que $100!$, il y a bien plus de facteurs de 2 que de facteurs de 5 — chaque nombre pair apporte un 2, mais seul un nombre sur cinq apporte un 5 — donc le nombre de zéros terminaux dépend uniquement du nombre de 5 que l\'on peut trouver.',
   'Pour les compter\u00A0: les multiples de 5 jusqu\'à 100 donnent 20 nombres, chacun apportant au moins un facteur de 5. Mais les multiples de 25 (comme 25, 50, 75, 100) contiennent chacun un facteur de 5 supplémentaire, puisque $25=5\\times5$. Il y en a 4. Les multiples de 125 ajouteraient un troisième facteur chacun, mais 125 dépasse 100, donc le comptage s\'arrête là.',
   'Au total\u00A0: $20+4=24$ facteurs de 5, donc 24 zéros terminaux.']);

addDetail('arith-6-2',
  ['Computing $7^{100}$ directly would give an astronomically large number, so instead we use a shortcut called Fermat\'s Little Theorem. It says that if $p$ is prime and $a$ isn\'t a multiple of $p$, then $a^{p-1}\\equiv1\\pmod p$. Here $p=13$ and $a=7$, so $7^{12}\\equiv1\\pmod{13}$.',
   'That means every block of 12 in the exponent just resets back to 1, so we only need to know how far into the next block of 12 we are. Dividing 100 by 12 gives 8 remainder 4 (since $8\\times12=96$), so $7^{100}\\equiv7^4\\pmod{13}$.',
   'Now it\'s a small calculation: $7^2=49\\equiv10\\pmod{13}$ (since $49-39=10$), then $7^4=(7^2)^2\\equiv10^2=100\\equiv9\\pmod{13}$ (since $100-91=9$). So the answer is $9$.'],
  ['Calculer $7^{100}$ directement donnerait un nombre astronomique, donc on utilise un raccourci\u00A0: le petit théorème de Fermat. Il dit que si $p$ est premier et que $a$ n\'est pas un multiple de $p$, alors $a^{p-1}\\equiv1\\pmod p$. Ici $p=13$ et $a=7$, donc $7^{12}\\equiv1\\pmod{13}$.',
   'Cela signifie que chaque bloc de 12 dans l\'exposant revient simplement à 1, donc il suffit de savoir où l\'on se trouve dans le bloc suivant. $100$ divisé par $12$ donne $8$ reste $4$ (puisque $8\\times12=96$), donc $7^{100}\\equiv7^4\\pmod{13}$.',
   'Il reste un petit calcul\u00A0: $7^2=49\\equiv10\\pmod{13}$ (car $49-39=10$), puis $7^4=(7^2)^2\\equiv10^2=100\\equiv9\\pmod{13}$ (car $100-91=9$). La réponse est donc $9$.']);

addDetail('alg-6-1',
  ['The idea behind partial fraction decomposition is to break a complicated fraction into a sum of simpler ones, each with just one factor in the denominator: we want constants $a,b,c$ such that $\\frac{X^2}{(X-1)(X-2)(X-3)}=\\frac{a}{X-1}+\\frac{b}{X-2}+\\frac{c}{X-3}$.',
   'There\'s a fast way to find each constant: multiply both sides by the matching factor, then plug in the value of $X$ that makes that factor zero. For $a$: multiply by $(X-1)$ and set $X=1$, leaving $a=\\frac{1^2}{(1-2)(1-3)}=\\frac12$. Do the same for $b$ at $X=2$: $b=\\frac{4}{(1)(-1)}=-4$. And for $c$ at $X=3$: $c=\\frac{9}{(2)(1)}=\\frac92$.',
   'So the decomposition is $\\frac{1}{2(X-1)}-\\frac{4}{X-2}+\\frac{9}{2(X-3)}$ — you can double-check it by picking any value of $X$ and confirming both forms give the same number.'],
  ['L\'idée derrière la décomposition en éléments simples est de séparer une fraction compliquée en une somme de fractions plus simples, chacune avec un seul facteur au dénominateur\u00A0: on cherche des constantes $a,b,c$ telles que $\\frac{X^2}{(X-1)(X-2)(X-3)}=\\frac{a}{X-1}+\\frac{b}{X-2}+\\frac{c}{X-3}$.',
   'Il existe une méthode rapide pour trouver chaque constante\u00A0: multipliez les deux côtés par le facteur correspondant, puis remplacez $X$ par la valeur qui annule ce facteur. Pour $a$\u00A0: multipliez par $(X-1)$ et posez $X=1$, ce qui donne $a=\\frac{1^2}{(1-2)(1-3)}=\\frac12$. Faites de même pour $b$ en $X=2$\u00A0: $b=\\frac{4}{(1)(-1)}=-4$. Et pour $c$ en $X=3$\u00A0: $c=\\frac{9}{(2)(1)}=\\frac92$.',
   'La décomposition est donc $\\frac{1}{2(X-1)}-\\frac{4}{X-2}+\\frac{9}{2(X-3)}$ — vous pouvez vérifier en choisissant n\'importe quelle valeur de $X$ et en confirmant que les deux formes donnent le même nombre.']);

addDetail('alg-6-2',
  ['The key move is noticing that $3^{x-1}$ and $3^x$ are related by a single factor of 3, since $3^x=3\\cdot3^{x-1}$. That lets us rewrite everything in terms of one unknown — call $3^{x-1}$ simply $y$. Then the equation becomes $3y=y+18$, since $3^x=3y$.',
   'Solving that simple linear equation: $3y-y=18$, so $2y=18$, giving $y=9$. That means $3^{x-1}=9=3^2$, so $x-1=2$, and $x=3$.',
   'Worth checking: $3^3=27$, and $3^{3-1}+18=9+18=27$. They match.'],
  ['L\'astuce est de remarquer que $3^{x-1}$ et $3^x$ ne diffèrent que d\'un facteur 3, puisque $3^x=3\\cdot3^{x-1}$. Cela permet de tout réécrire avec une seule inconnue\u00A0: appelons $3^{x-1}$ simplement $y$. L\'équation devient alors $3y=y+18$, puisque $3^x=3y$.',
   'En résolvant cette équation linéaire simple\u00A0: $3y-y=18$, donc $2y=18$, ce qui donne $y=9$. Cela signifie $3^{x-1}=9=3^2$, donc $x-1=2$, et $x=3$.',
   'Vérification\u00A0: $3^3=27$, et $3^{3-1}+18=9+18=27$. Cela correspond.']);

addDetail('func-6-1',
  ['For a function of two variables, a "critical point" is where the surface is momentarily flat in every direction — where both partial derivatives equal zero at once. The partial derivative with respect to $x$ is $2x+y-4$, and with respect to $y$ is $x+y-3$. Setting both to zero and solving together gives $x=1,\\,y=2$.',
   'Knowing where the flat point is doesn\'t say what kind of point it is — a valley (minimum), a peak (maximum), or a saddle (up in one direction, down in another). To tell which, we build the Hessian, a small table of second derivatives: here it\'s $\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$, with determinant $(2)(1)-(1)(1)=1$.',
   'The rule: if that determinant is positive AND the top-left entry is also positive, it\'s a minimum. Both hold here, so $(1,2)$ is a genuine minimum — the lowest point in its neighborhood.'],
  ['Pour une fonction à deux variables, un "point critique" est un endroit où la surface est momentanément plate dans toutes les directions — où les deux dérivées partielles s\'annulent en même temps. La dérivée partielle par rapport à $x$ est $2x+y-4$, et par rapport à $y$ est $x+y-3$. En annulant les deux et en résolvant ensemble\u00A0: $x=1,\\,y=2$.',
   'Savoir où se trouve le point plat ne dit pas quel type de point c\'est — une vallée (minimum), un sommet (maximum), ou un col (montant dans une direction, descendant dans l\'autre). Pour le savoir, on construit la hessienne, un petit tableau de dérivées secondes\u00A0: ici $\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$, de déterminant $(2)(1)-(1)(1)=1$.',
   'La règle\u00A0: si ce déterminant est positif ET que l\'élément en haut à gauche l\'est aussi, c\'est un minimum. Les deux conditions sont vérifiées ici, donc $(1,2)$ est un véritable minimum — le point le plus bas de son voisinage.']);

addDetail('func-6-2',
  ['When a limit involves two variables approaching a point together, it must give the SAME answer no matter which path is taken to get there — a much stricter requirement than a single-variable limit, and exactly what trips this one up.',
   'Approaching $(0,0)$ along the $x$-axis (setting $y=0$), the function is always $0$, so the limit along that path is $0$. But approaching along the diagonal line $y=x$ instead, the function becomes $\\frac{x^2}{2x^2}=\\frac12$ for every point on that line — so the limit along THAT path is $\\frac12$.',
   'Two different, equally valid paths give two different answers, so there\'s no single number the function is approaching — the limit simply doesn\'t exist. Always check more than one path before concluding a multivariable limit exists.'],
  ['Quand une limite implique deux variables s\'approchant ensemble d\'un point, elle doit donner LA MÊME réponse quel que soit le chemin emprunté — une exigence bien plus stricte qu\'une limite à une variable, et c\'est exactement ce qui pose problème ici.',
   'En s\'approchant de $(0,0)$ le long de l\'axe $x$ (avec $y=0$), la fonction vaut toujours $0$, donc la limite le long de ce chemin est $0$. Mais en s\'approchant le long de la droite $y=x$, la fonction devient $\\frac{x^2}{2x^2}=\\frac12$ en tout point de cette droite — donc la limite le long de CE chemin est $\\frac12$.',
   'Deux chemins différents, tout aussi valides, donnent deux réponses différentes\u00A0: il n\'y a donc pas un nombre unique dont la fonction s\'approche — la limite n\'existe tout simplement pas. Vérifiez toujours plusieurs chemins avant de conclure qu\'une limite à plusieurs variables existe.']);

addDetail('geo-6-1',
  ['A regular tetrahedron is a pyramid where all four faces are identical equilateral triangles — one of the five Platonic solids. Its volume in terms of edge length $a$ is given directly by $V=\\frac{a^3}{6\\sqrt2}$, a formula that comes from setting up coordinates for its four vertices and computing the volume with a determinant.',
   'Plugging in $a=6$: $V=\\frac{6^3}{6\\sqrt2}=\\frac{216}{6\\sqrt2}=\\frac{36}{\\sqrt2}$. Rationalizing the denominator (multiplying top and bottom by $\\sqrt2$) gives $\\frac{36\\sqrt2}{2}=18\\sqrt2$.',
   'As a sanity check, $18\\sqrt2\\approx25.5$ cubic units — reasonable, since a cube with the same edge length would have volume $216$, and a tetrahedron takes up a much smaller fraction of that surrounding space.'],
  ['Un tétraèdre régulier est une pyramide dont les quatre faces sont des triangles équilatéraux identiques — l\'un des cinq solides de Platon. Son volume en fonction de l\'arête $a$ est donné directement par $V=\\frac{a^3}{6\\sqrt2}$, une formule qui provient du placement de ses quatre sommets dans un repère et du calcul du volume par un déterminant.',
   'En remplaçant $a=6$\u00A0: $V=\\frac{6^3}{6\\sqrt2}=\\frac{216}{6\\sqrt2}=\\frac{36}{\\sqrt2}$. En rationalisant le dénominateur (en multipliant haut et bas par $\\sqrt2$)\u00A0: $\\frac{36\\sqrt2}{2}=18\\sqrt2$.',
   'Comme vérification\u00A0: $18\\sqrt2\\approx25.5$ unités cubes — raisonnable, puisqu\'un cube de même arête aurait un volume de $216$, et un tétraèdre occupe une bien plus petite fraction de cet espace.']);

addDetail('geo-6-2',
  ['A regular hexagon splits into 6 identical equilateral triangles, giving a clean area formula: $\\frac{3\\sqrt3}{2}s^2$ for side length $s$. With $s=4$: $\\frac{3\\sqrt3}{2}(16)=24\\sqrt3$.',
   'Once you have the base area, a pyramid\'s volume formula is the same regardless of the base\'s shape: $V=\\frac13\\times\\text{base area}\\times\\text{height}$. Here that\'s $\\frac13\\times24\\sqrt3\\times9$.',
   'Multiplying through: $\\frac13(24)(9)=72$, so the volume is $72\\sqrt3$ — roughly $124.7$ cubic units.'],
  ['Un hexagone régulier se divise en 6 triangles équilatéraux identiques, ce qui donne une formule d\'aire simple\u00A0: $\\frac{3\\sqrt3}{2}s^2$ pour un côté $s$. Avec $s=4$\u00A0: $\\frac{3\\sqrt3}{2}(16)=24\\sqrt3$.',
   'Une fois l\'aire de la base connue, la formule du volume d\'une pyramide reste la même quelle que soit la forme de la base\u00A0: $V=\\frac13\\times\\text{aire de la base}\\times\\text{hauteur}$. Ici\u00A0: $\\frac13\\times24\\sqrt3\\times9$.',
   'En multipliant\u00A0: $\\frac13(24)(9)=72$, donc le volume est $72\\sqrt3$ — environ $124.7$ unités cubes.']);

addDetail('trig-6-1',
  ['Whenever two cosines are equal, $\\cos A=\\cos B$, it means $A$ and $B$ either land on the exact same angle, or are mirror images across the x-axis — so the general rule is $A=\\pm B+2k\\pi$. Here $A=3x$ and $B=x$, giving two families of solutions to check.',
   'From the "+" case: $3x=x+2k\\pi$, so $2x=2k\\pi$, meaning $x=k\\pi$. From the "−" case: $3x=-x+2k\\pi$, so $4x=2k\\pi$, meaning $x=\\frac{k\\pi}{2}$.',
   'The second family (multiples of $\\frac{\\pi}{2}$) already contains every solution from the first, so we just list every multiple of $\\frac{\\pi}{2}$ inside $[0,2\\pi)$: $0,\\frac{\\pi}{2},\\pi,\\frac{3\\pi}{2}$.'],
  ['Quand deux cosinus sont égaux, $\\cos A=\\cos B$, cela signifie que $A$ et $B$ correspondent au même angle, ou sont des images miroir l\'une de l\'autre par rapport à l\'axe des x — la règle générale est donc $A=\\pm B+2k\\pi$. Ici $A=3x$ et $B=x$, ce qui donne deux familles de solutions à examiner.',
   'Depuis le cas "+"\u00A0: $3x=x+2k\\pi$, donc $2x=2k\\pi$, soit $x=k\\pi$. Depuis le cas "−"\u00A0: $3x=-x+2k\\pi$, donc $4x=2k\\pi$, soit $x=\\frac{k\\pi}{2}$.',
   'La seconde famille (multiples de $\\frac{\\pi}{2}$) contient déjà toutes les solutions de la première, donc on liste simplement tous les multiples de $\\frac{\\pi}{2}$ dans $[0,2\\pi)$\u00A0: $0,\\frac{\\pi}{2},\\pi,\\frac{3\\pi}{2}$.']);

addDetail('trig-6-2',
  ['Since $3x$ is just $2x+x$, we can build $\\sin(3x)$ from things we already know using the angle-addition formula: $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$. Setting $A=2x,\\,B=x$ gives $\\sin(3x)=\\sin(2x)\\cos(x)+\\cos(2x)\\sin(x)$.',
   'Now substitute the double-angle identities: $\\sin(2x)=2\\sin x\\cos x$ and $\\cos(2x)=1-2\\sin^2x$. That turns the expression into $2\\sin x\\cos^2x+(1-2\\sin^2x)\\sin x$, which simplifies to $2\\sin x\\cos^2x+\\sin x-2\\sin^3x$.',
   'The last step uses $\\cos^2x=1-\\sin^2x$ to remove cosine entirely: $2\\sin x(1-\\sin^2x)+\\sin x-2\\sin^3x=2\\sin x-2\\sin^3x+\\sin x-2\\sin^3x=3\\sin x-4\\sin^3x$. This kind of identity — expressing $\\sin(nx)$ purely in $\\sin(x)$ — comes up again later in complex numbers.'],
  ['Puisque $3x$ n\'est autre que $2x+x$, on peut construire $\\sin(3x)$ à partir de ce que l\'on connaît déjà grâce à la formule d\'addition\u00A0: $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$. En posant $A=2x,\\,B=x$\u00A0: $\\sin(3x)=\\sin(2x)\\cos(x)+\\cos(2x)\\sin(x)$.',
   'Substituez maintenant les identités de l\'angle double\u00A0: $\\sin(2x)=2\\sin x\\cos x$ et $\\cos(2x)=1-2\\sin^2x$. L\'expression devient $2\\sin x\\cos^2x+(1-2\\sin^2x)\\sin x$, qui se simplifie en $2\\sin x\\cos^2x+\\sin x-2\\sin^3x$.',
   'La dernière étape utilise $\\cos^2x=1-\\sin^2x$ pour éliminer complètement le cosinus\u00A0: $2\\sin x(1-\\sin^2x)+\\sin x-2\\sin^3x=3\\sin x-4\\sin^3x$. Ce type d\'identité — exprimer $\\sin(nx)$ uniquement avec $\\sin(x)$ — revient plus tard avec les nombres complexes.']);

addDetail('data-6-1',
  ['This is one of the most famous "gotcha" problems in probability, because the intuitive answer (95%, since that\'s the test\'s accuracy) is way off. The reason: the disease is rare — only 1% of people have it — so even a small false-positive rate ends up flagging far more healthy people than sick ones in absolute terms.',
   'Bayes\' theorem formalizes this: $P(D\\mid+)=\\frac{P(+\\mid D)P(D)}{P(+)}$. We know $P(+\\mid D)=0.95$ and $P(D)=0.01$. To get $P(+)$ — the overall chance of testing positive, sick or not — add both ways someone could test positive: truly sick and correctly flagged ($0.95\\times0.01=0.0095$), or healthy and incorrectly flagged ($0.03\\times0.99=0.0297$). Together: $0.0392$.',
   'Dividing: $\\frac{0.0095}{0.0392}\\approx24.2\\%$. In plain terms: even after a positive result, this person is still more likely than not to be healthy, purely because the disease is so rare to begin with — exactly why doctors often run a second, different test before treating.'],
  ['C\'est l\'un des problèmes "pièges" les plus célèbres en probabilité, car la réponse intuitive (95\\%, la précision du test) est très éloignée de la vérité. La raison\u00A0: la maladie est rare — seulement 1\\% des gens l\'ont — donc même un faible taux de faux positifs finit par signaler bien plus de personnes saines que malades en valeur absolue.',
   'Le théorème de Bayes formalise cela\u00A0: $P(D\\mid+)=\\frac{P(+\\mid D)P(D)}{P(+)}$. On sait $P(+\\mid D)=0.95$ et $P(D)=0.01$. Pour obtenir $P(+)$ — la probabilité globale d\'un test positif, malade ou non — on additionne les deux façons d\'être positif\u00A0: réellement malade et correctement détecté ($0.95\\times0.01=0.0095$), ou sain et détecté à tort ($0.03\\times0.99=0.0297$). Total\u00A0: $0.0392$.',
   'En divisant\u00A0: $\\frac{0.0095}{0.0392}\\approx24.2\\%$. En clair\u00A0: même après un résultat positif, cette personne reste plus probablement saine que malade, uniquement parce que la maladie est rare au départ — c\'est exactement pourquoi les médecins font souvent un second test différent avant de traiter.']);

addDetail('data-6-2',
  ['This is a combinatorics problem — we count how many ways things can happen rather than computing anything directly. The plan: (ways to get exactly 2 aces AND 3 non-aces) divided by (all possible 5-card hands).',
   'For the numerator: there are 4 aces total, and we want exactly 2 of them, which can happen in $\\binom{4}{2}=6$ ways. The other 3 cards come from the 48 non-ace cards, in $\\binom{48}{3}=17{,}296$ ways. Multiplying gives the favorable hands: $6\\times17{,}296=103{,}776$.',
   'The total number of 5-card hands from 52 cards is $\\binom{52}{5}=2{,}598{,}960$. Dividing: $\\frac{103{,}776}{2{,}598{,}960}\\approx3.99\\%$.'],
  ['C\'est un problème de combinatoire — on compte le nombre de façons dont les choses peuvent se produire plutôt que de calculer directement. Le plan\u00A0: (façons d\'avoir exactement 2 as ET 3 non-as) divisé par (toutes les mains de 5 cartes possibles).',
   'Pour le numérateur\u00A0: il y a 4 as au total, et on en veut exactement 2, ce qui peut arriver de $\\binom{4}{2}=6$ façons. Les 3 autres cartes viennent des 48 cartes non-as, en $\\binom{48}{3}=17{,}296$ façons. En multipliant\u00A0: $6\\times17{,}296=103{,}776$ mains favorables.',
   'Le nombre total de mains de 5 cartes parmi 52 est $\\binom{52}{5}=2{,}598{,}960$. En divisant\u00A0: $\\frac{103{,}776}{2{,}598{,}960}\\approx3.99\\%$.']);

addDetail('calc-6-1',
  ['A Taylor expansion approximates a function near a point using a polynomial — the more terms, the better the approximation. Building one starts by evaluating the function and its derivatives at that point (here, $x=0$).',
   'At $x=0$: $f(0)=\\ln(1+e^0)=\\ln2$. The first derivative is $f\'(x)=\\frac{e^x}{1+e^x}$ (chain rule), which at $x=0$ gives $\\frac12$. Continuing to the second derivative eventually gives $f\'\'(0)=\\frac14$, and the Taylor formula divides that by $2!=2$, contributing $\\frac{x^2}{8}$.',
   'Putting it together: $f(x)\\approx\\ln2+\\frac{x}{2}+\\frac{x^2}{8}+o(x^3)$ — the leftover error shrinks faster than $x^3$ as $x\\to0$. The $x^3$ term itself works out to exactly zero here, which is why it doesn\'t appear.'],
  ['Un développement de Taylor approxime une fonction près d\'un point à l\'aide d\'un polynôme — plus il y a de termes, meilleure est l\'approximation. On commence par évaluer la fonction et ses dérivées en ce point (ici, $x=0$).',
   'En $x=0$\u00A0: $f(0)=\\ln(1+e^0)=\\ln2$. La dérivée première est $f\'(x)=\\frac{e^x}{1+e^x}$ (règle de la chaîne), qui vaut $\\frac12$ en $x=0$. En poursuivant, la dérivée seconde donne $f\'\'(0)=\\frac14$, et la formule de Taylor divise cela par $2!=2$, apportant $\\frac{x^2}{8}$.',
   'Au final\u00A0: $f(x)\\approx\\ln2+\\frac{x}{2}+\\frac{x^2}{8}+o(x^3)$ — l\'erreur restante décroît plus vite que $x^3$ quand $x\\to0$. Le terme en $x^3$ vaut exactement zéro ici, d\'où son absence.']);

addDetail('calc-6-2',
  ['The square root inside the sine makes this integral awkward as written, so the standard move is substitution: let $u=\\sqrt t$, so $t=u^2$ and $dt=2u\\,du$. The integral becomes $\\int2u\\sin(u)\\,du$ — no more square roots, just a product of $u$ and $\\sin(u)$, a classic integration-by-parts setup.',
   'For integration by parts ($\\int f g\'=fg-\\int f\'g$), let $f=2u,\\,g\'=\\sin(u)$, so $f\'=2,\\,g=-\\cos(u)$. That gives $-2u\\cos(u)+\\int2\\cos(u)\\,du=-2u\\cos(u)+2\\sin(u)$.',
   'Switching back to the original bounds ($t=0\\to1$ means $u=0\\to1$) and evaluating: at $u=1$ that\'s $-2\\cos1+2\\sin1$; at $u=0$ both terms vanish. The final answer is $2\\sin1-2\\cos1$.'],
  ['La racine carrée à l\'intérieur du sinus rend cette intégrale peu maniable telle quelle, donc on utilise une substitution\u00A0: $u=\\sqrt t$, donc $t=u^2$ et $dt=2u\\,du$. L\'intégrale devient $\\int2u\\sin(u)\\,du$ — plus de racine carrée, juste un produit de $u$ et $\\sin(u)$, un cas classique d\'intégration par parties.',
   'Pour l\'intégration par parties ($\\int f g\'=fg-\\int f\'g$), posez $f=2u,\\,g\'=\\sin(u)$, donc $f\'=2,\\,g=-\\cos(u)$. Cela donne $-2u\\cos(u)+\\int2\\cos(u)\\,du=-2u\\cos(u)+2\\sin(u)$.',
   'En revenant aux bornes d\'origine ($t=0\\to1$ signifie $u=0\\to1$) et en évaluant\u00A0: en $u=1$, c\'est $-2\\cos1+2\\sin1$\u00A0; en $u=0$, les deux termes s\'annulent. La réponse finale est $2\\sin1-2\\cos1$.']);

addDetail('seq-6-1',
  ['A sum like $\\frac{1}{k(k+2)}$ doesn\'t obviously simplify, but it\'s a strong candidate for partial fractions, since $k(k+2)$ is a product of two simple factors. Splitting it gives $\\frac{1}{k(k+2)}=\\frac12\\left(\\frac1k-\\frac{1}{k+2}\\right)$.',
   'This is useful because adding up many terms of that split form makes most of them cancel — a telescoping sum. Writing out the first few terms: $\\frac12\\left[(1-\\frac13)+(\\frac12-\\frac14)+(\\frac13-\\frac15)+(\\frac14-\\frac16)+\\cdots\\right]$ — the $-\\frac13$ from the first term cancels the $+\\frac13$ from the third, and so on. Almost everything cancels except the first couple of positive terms.',
   'What survives as the sum goes to infinity is just $\\frac12\\left(1+\\frac12\\right)=\\frac34$. Telescoping is one of the few reliable ways to compute an infinite sum exactly rather than just approximating it.'],
  ['Une somme comme $\\frac{1}{k(k+2)}$ ne se simplifie pas de façon évidente, mais elle se prête bien aux fractions partielles, puisque $k(k+2)$ est un produit de deux facteurs simples. En la décomposant\u00A0: $\\frac{1}{k(k+2)}=\\frac12\\left(\\frac1k-\\frac{1}{k+2}\\right)$.',
   'C\'est utile car additionner de nombreux termes de cette forme fait s\'annuler presque tout — une somme télescopique. En écrivant les premiers termes\u00A0: $\\frac12\\left[(1-\\frac13)+(\\frac12-\\frac14)+(\\frac13-\\frac15)+(\\frac14-\\frac16)+\\cdots\\right]$ — le $-\\frac13$ du premier terme s\'annule avec le $+\\frac13$ du troisième, et ainsi de suite. Presque tout s\'annule sauf les deux premiers termes positifs.',
   'Ce qui subsiste quand la somme tend vers l\'infini est simplement $\\frac12\\left(1+\\frac12\\right)=\\frac34$. Le télescopage est l\'une des rares méthodes fiables pour calculer exactement une somme infinie plutôt que de l\'approximer.']);

addDetail('seq-6-2',
  ['The radius of convergence tells you how far from the center a power series\' $x$-values can go before it stops converging. One reliable method is the ratio test: $R$ equals the limit, as $n$ grows large, of $\\frac{a_n}{a_{n+1}}$.',
   'Here $a_n=\\frac{2^n}{3^n+n}$. As $n$ gets very large, the "$+n$" in the denominator becomes negligible next to $3^n$, so $a_n$ behaves essentially like $\\left(\\frac23\\right)^n$. Taking the ratio of consecutive terms of a pure geometric sequence like that gives exactly $\\frac32$ in the limit.',
   'So $R=\\frac32$ — this series converges for any $x$ with $|x|<\\frac32$, and diverges once $|x|$ exceeds that.'],
  ['Le rayon de convergence indique jusqu\'où les valeurs de $x$ peuvent s\'éloigner du centre avant qu\'une série entière cesse de converger. Une méthode fiable est le critère du rapport\u00A0: $R$ est égal à la limite, quand $n$ devient grand, de $\\frac{a_n}{a_{n+1}}$.',
   'Ici $a_n=\\frac{2^n}{3^n+n}$. Quand $n$ devient très grand, le "$+n$" au dénominateur devient négligeable devant $3^n$, donc $a_n$ se comporte essentiellement comme $\\left(\\frac23\\right)^n$. Le rapport de termes consécutifs d\'une telle suite géométrique donne exactement $\\frac32$ à la limite.',
   'Donc $R=\\frac32$ — cette série converge pour tout $x$ tel que $|x|<\\frac32$, et diverge dès que $|x|$ dépasse cette valeur.']);

addDetail('linalg-6-1',
  ['For a $3\\times3$ matrix, the characteristic polynomial comes from $\\det(\\lambda I-A)$, a computation that leaves a cubic in $\\lambda$. This particular matrix has a shortcut: its middle row and column are almost entirely zero except a single $-1$, making $-1$ an eigenvalue immediately obvious (the vector $(0,1,0)$ gets mapped straight to $-1$ times itself).',
   'That leaves a simpler $2\\times2$ problem hiding in the remaining corners (the entries involving $1$s and $2$s). That inner block has its own characteristic polynomial, with roots $3$ and $-1$.',
   'Combining everything: the eigenvalues are $\\{3,-1,-1\\}$, and multiplying out $(\\lambda-3)(\\lambda+1)(\\lambda+1)$ gives $(\\lambda-3)(\\lambda+1)^2$. Spotting structure in a matrix — rather than grinding through the full determinant formula — can save a lot of work.'],
  ['Pour une matrice $3\\times3$, le polynôme caractéristique vient de $\\det(\\lambda I-A)$, un calcul qui donne un polynôme de degré 3 en $\\lambda$. Cette matrice particulière offre un raccourci\u00A0: sa ligne et sa colonne du milieu sont presque entièrement nulles sauf un seul $-1$, ce qui rend $-1$ immédiatement évident comme valeur propre (le vecteur $(0,1,0)$ est envoyé directement sur $-1$ fois lui-même).',
   'Il reste alors un problème $2\\times2$ plus simple caché dans les coins restants (les termes impliquant des $1$ et des $2$). Ce bloc intérieur a son propre polynôme caractéristique, de racines $3$ et $-1$.',
   'En combinant tout\u00A0: les valeurs propres sont $\\{3,-1,-1\\}$, et en développant $(\\lambda-3)(\\lambda+1)(\\lambda+1)$ on obtient $(\\lambda-3)(\\lambda+1)^2$. Repérer la structure d\'une matrice — plutôt que de calculer le déterminant complet — permet souvent d\'économiser beaucoup de travail.']);

addDetail('linalg-6-2',
  ['The kernel of a linear map is the set of all inputs sent to zero, and its dimension tells you how much "information" the map destroys. A simple relationship connects it to everything else — the rank-nullity theorem: (dimension of the input space) $=$ (rank) $+$ (dimension of the kernel).',
   'Writing $\\varphi$ as a $3\\times3$ matrix using its coefficients and computing its determinant gives exactly $0$ — meaning the matrix is singular, so it can\'t have full rank $3$. Working out its actual rank (by checking which rows are combinations of others) gives rank $2$.',
   'Since the input space is $3$-dimensional ($\\mathbb{R}^3$) and the rank is $2$, rank-nullity gives $\\dim(\\ker\\varphi)=3-2=1$. Concretely: there\'s an entire line of input vectors, not just the zero vector, that $\\varphi$ crushes down to zero.'],
  ['Le noyau d\'une application linéaire est l\'ensemble des entrées envoyées sur zéro, et sa dimension indique combien d\'"information" l\'application détruit. Une relation simple relie tout cela — le théorème du rang\u00A0: (dimension de l\'espace de départ) $=$ (rang) $+$ (dimension du noyau).',
   'En écrivant $\\varphi$ comme une matrice $3\\times3$ à partir de ses coefficients et en calculant son déterminant, on obtient exactement $0$ — la matrice est donc singulière et ne peut pas avoir un rang complet de $3$. En calculant son rang réel (en vérifiant quelles lignes sont des combinaisons d\'autres), on trouve un rang de $2$.',
   'Puisque l\'espace de départ est de dimension $3$ ($\\mathbb{R}^3$) et le rang vaut $2$, le théorème du rang donne $\\dim(\\ker\\varphi)=3-2=1$. Concrètement\u00A0: il existe toute une droite de vecteurs, et pas seulement le vecteur nul, que $\\varphi$ écrase à zéro.']);

addDetail('complex-6-1',
  ['Since $z,z\',z\'\'$ are meant to add to zero, finding $z\'\'$ is just algebra once the other two are known: $z\'\'=-z-z\'$. Here $z=1$ and $z\'=e^{i\\pi/2}$, which in ordinary $a+bi$ form is simply $i$ (since $\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}=0+i$). So $z\'\'=-1-i$.',
   'To express $-1-i$ in exponential form, we need its modulus and argument. The modulus is straightforward: $|-1-i|=\\sqrt{(-1)^2+(-1)^2}=\\sqrt2$. The argument is trickier because $-1-i$ sits in the third quadrant (both parts negative) — its reference angle is $\\frac{\\pi}{4}$, but being in the third quadrant (and using the standard convention of keeping angles between $-\\pi$ and $\\pi$) makes the actual angle $-\\frac{3\\pi}{4}$.',
   'Putting it together: $z\'\'=\\sqrt2\\,e^{-3i\\pi/4}$. Complex-number problems like this reward staying organized — find the modulus and argument separately, and double-check by converting the final exponential form back to $a+bi$ form to confirm it matches where you started.'],
  ['Puisque $z,z\',z\'\'$ sont censés s\'additionner pour donner zéro, trouver $z\'\'$ n\'est qu\'un calcul algébrique une fois les deux autres connus\u00A0: $z\'\'=-z-z\'$. Ici $z=1$ et $z\'=e^{i\\pi/2}$, qui sous la forme $a+bi$ habituelle est simplement $i$ (puisque $\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}=0+i$). Donc $z\'\'=-1-i$.',
   'Pour exprimer $-1-i$ sous forme exponentielle, il faut son module et son argument. Le module est direct\u00A0: $|-1-i|=\\sqrt{(-1)^2+(-1)^2}=\\sqrt2$. L\'argument est plus délicat car $-1-i$ se situe dans le troisième quadrant (les deux parties négatives) — son angle de référence est $\\frac{\\pi}{4}$, mais étant dans le troisième quadrant (et en gardant la convention habituelle des angles entre $-\\pi$ et $\\pi$), l\'angle réel est $-\\frac{3\\pi}{4}$.',
   'En combinant tout\u00A0: $z\'\'=\\sqrt2\\,e^{-3i\\pi/4}$. Ce genre de problème récompense l\'organisation — trouvez le module et l\'argument séparément, et vérifiez en reconvertissant la forme exponentielle finale en forme $a+bi$ pour confirmer qu\'elle correspond au point de départ.']);

addDetail('complex-6-2',
  ['These roots are $n$ evenly-spaced points around the unit circle — think of them as the corners of a regular $n$-sided polygon centered at the origin. By symmetry alone, it\'s plausible they\'d cancel out: for every point, there\'s a balancing arrangement of others around the circle.',
   'A cleaner way to see it: these roots are exactly the solutions of $z^n-1=0$. For a polynomial $z^n+c_{n-1}z^{n-1}+\\cdots+c_0$, the sum of all its roots always equals $-c_{n-1}$ (the negative of the second-highest coefficient). Here, $z^n-1$ has no $z^{n-1}$ term at all, meaning that coefficient is $0$.',
   'So the sum of all $n$-th roots of unity is $-0=0$, for any $n\\ge2$. This result quietly underpins a lot of signal processing and Fourier analysis, where sums of roots of unity show up constantly.'],
  ['Ces racines sont $n$ points également espacés sur le cercle unité — on peut les voir comme les sommets d\'un polygone régulier à $n$ côtés centré à l\'origine. Par simple symétrie, il est plausible qu\'elles s\'annulent\u00A0: pour chaque point, il existe un arrangement équilibré des autres autour du cercle.',
   'Une façon plus rigoureuse de le voir\u00A0: ces racines sont exactement les solutions de $z^n-1=0$. Pour un polynôme $z^n+c_{n-1}z^{n-1}+\\cdots+c_0$, la somme de toutes ses racines vaut toujours $-c_{n-1}$ (l\'opposé du deuxième coefficient le plus élevé). Ici, $z^n-1$ n\'a aucun terme en $z^{n-1}$, donc ce coefficient vaut $0$.',
   'La somme de toutes les racines $n$-ièmes de l\'unité vaut donc $-0=0$, pour tout $n\\ge2$. Ce résultat sous-tend discrètement une grande partie du traitement du signal et de l\'analyse de Fourier, où les sommes de racines de l\'unité apparaissent constamment.']);

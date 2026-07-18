// ================= Pixel sprite engine =================
// Sprites are 16×16 grids drawn from strings — hand-placed, vanilla-inspired.
// '.' = transparent. Each sprite has its own palette.

const SPRITES = {
  // Diamond sword — transcribed from the vanilla texture: dark-teal outline and
  // crossguard (the guard is teal, not wood), bright highlight strand, wood handle
  sword: {
    pal: { a:'#0e3f36', W:'#a4fdf0', c:'#0a2a24', D:'#2bc7ac', E:'#33ebcb', f:'#156355', g:'#1e8a77', o:'#493615', h:'#684e1e', H:'#896727', k:'#2a1f0c' },
    rows: [
      '.............aaa',
      '............aWWc',
      '...........aWDWc',
      '..........aWDWc.',
      '.........aWDEc..',
      '........aWDEc...',
      '..aa...aEDEc....',
      '..afa.aEDEc.....',
      '...agcEgEc......',
      '...aggfEc.......',
      '....afac........',
      '...ohcaac.......',
      '..oHk.ccac......',
      'aahk....cc......',
      'afc.............',
      'ccc.............',
    ],
  },
  // Diamond pickaxe — transcribed from the vanilla texture: thin outlined arc
  // over the top, right limb sweeping far down, handle attached at the top-right
  pickaxe: {
    pal: { a:'#0e3f36', E:'#33ebcb', D:'#2bc7ac', d:'#27b29a', o:'#493615', h:'#684e1e', c:'#0a2a24', H:'#896727', k:'#2a1f0c' },
    rows: [
      '................',
      '................',
      '......aaaaa.....',
      '.....aEDddDaoh..',
      '......acccddHk..',
      '..........oDdc..',
      '.........ohkdDc.',
      '........oHk.cdc.',
      '.......ohk..cdc.',
      '......oHk...cDc.',
      '.....ohk....cEc.',
      '....oHk......c..',
      '...ohk..........',
      '..oHk...........',
      '..kk............',
      '................',
    ],
  },
  // Diamond helmet — transcribed from the vanilla texture
  helmet: {
    pal: { a:'#0e3f36', b:'#20c5b5', D:'#4aedd9', d:'#1aaaa7', c:'#0a2a24', F:'#a1fbe8', W:'#ffffff' },
    rows: [
      '................',
      '................',
      '................',
      '.....aaaaaa.....',
      '....abDDDDdc....',
      '...abFWFDDbdc...',
      '...aDFFDDbbbc...',
      '...aDDaaacdbc...',
      '...aDacccccbc...',
      '...aDacccccdc...',
      '...abccccccdc...',
      '....ac....cc....',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  // Diamond chestplate
  // Diamond chestplate — transcribed from the vanilla texture
  chestplate: {
    pal: { a:'#0e3f36', W:'#ffffff', F:'#a1fbe8', D:'#4aedd9', b:'#20c5b5', d:'#1aaaa7', c:'#0a2a24' },
    rows: [
      '................',
      '................',
      '.aaaaa....aaaaa.',
      '.aWFDa....aWFDa.',
      '.aFDDba..abFDDa.',
      '.aDDDFbaabDDDDa.',
      '.adbDWFFFDDDbda.',
      '.ccdFFFDDDDDdcc.',
      '...cFFDDDDDDc...',
      '...cDFDDDDDbc...',
      '...cDDDDDDDbc...',
      '...cbDDDDDbbc...',
      '...cdbbbbbbdc...',
      '....cdbbbbdc....',
      '.....cccccc.....',
      '................',
    ],
  },
  // Diamond leggings — transcribed from the vanilla texture
  leggings: {
    pal: { a:'#0e3f36', c:'#0a2a24', F:'#a1fbe8', W:'#ffffff', D:'#4aedd9', d:'#1aaaa7', b:'#20c5b5' },
    rows: [
      '................',
      '................',
      '....aaaaaaac....',
      '...aFWWFFDDdc...',
      '...aFFDDDDDbc...',
      '...aFDDbbDDbc...',
      '...aFDbccdDbc...',
      '...aDDc..cDbc...',
      '...aDbc..aDbc...',
      '...aDbc..aDbc...',
      '...abbc..cbbc...',
      '...abdc..cbdc...',
      '...cddc..cddc...',
      '...cccc..cccc...',
      '................',
      '................',
    ],
  },
  // Diamond boots — transcribed from the vanilla texture
  boots: {
    pal: { a:'#0e3f36', W:'#ffffff', F:'#a1fbe8', c:'#0a2a24', D:'#4aedd9', b:'#20c5b5', d:'#1aaaa7' },
    rows: [
      '................',
      '................',
      '................',
      '....aaa..aaa....',
      '...aWFc..aWFc...',
      '...aFFc..aFDc...',
      '...aFDc..aDDc...',
      '...aDDc..aDDc...',
      '...aDbc..aDDc...',
      '..aDDbc..abDbc..',
      '.aDDbdc..adbDbc.',
      '.abbdcc..ccbbdc.',
      '.accc......cccc.',
      '................',
      '................',
      '................',
    ],
  },
  // Bow — transcribed from the vanilla texture: stave arcs over the top-left,
  // gray wrapped grip on the limb, string running inside from tip to tip
  bow: {
    pal: { o:'#4a3616', H:'#8a6828', h:'#684e1e', k:'#2a1f0c', g:'#7a7a7a', S:'#a8a8a8', s:'#6a6a6a' },
    rows: [
      '................',
      '...........oooo.',
      '........oooHhhHk',
      '......ooHhHkkkk.',
      '.....oghkkk..s..',
      '....ogSg....s...',
      '...ogSg....s....',
      '...ohg....s.....',
      '..oHk....s......',
      '..ohk...s.......',
      '..oHk..s........',
      '.oHk..s.........',
      '.ohk.s..........',
      '.ohks...........',
      '.oHk............',
      '..k.............',
    ],
  },
  // Crossbow — transcribed from the vanilla standby texture: muzzle and iron
  // stirrup at the top-left, lath sweeping to the top-right and bottom-left,
  // string across the middle, stock butt at the bottom-right
  crossbow: {
    pal: { a:'#4d2e11', b:'#2a1a09', c:'#6d4218', G:'#979797', e:'#787878', F:'#90581f', g:'#5e5e5e', W:'#b5732f', i:'#3b240d', j:'#241608', l:'#482b10', m:'#36200b' },
    rows: [
      '............a...',
      '........aaabca..',
      '...Ge.aFFcccaa..',
      '..G..gWiiib.g...',
      '..e.aWij...g....',
      '...gFiaaj.e.....',
      '..aFiaacaG......',
      '..cljacaGaj.....',
      '.aFb.jaGacaj....',
      '.aFb..Gacacaj...',
      '.ac..e.jacacm...',
      '.bF.g...jacacj..',
      'acag.....jmcamj.',
      '.bb........jmacj',
      '............jcjj',
      '.............jj.',
    ],
  },
  // Trident — transcribed from the vanilla texture: silver-white prongs (they are
  // gray, not teal), prismarine only on the shaft
  trident: {
    pal: { G:'#969696', W:'#ffffff', w:'#d8d8d8', g:'#6b6b6b', s:'#2e5e50', P:'#589d8e', p:'#407969', k:'#1a5244' },
    rows: [
      '................',
      '.........GW.....',
      '........GWw.wW..',
      '.......GWw.wWG..',
      '.......Gw.wWG...',
      '.......gswWG.wW.',
      '.......sPsG.wWg.',
      '.......sppswWg..',
      '......kpkkggg...',
      '.....spk........',
      '....sPk.........',
      '...sPk..........',
      '..sPk...........',
      '.sPk............',
      'spk.............',
      'kk..............',
    ],
  },
  // Mace — transcribed from the vanilla texture: blue-gray head with a wind-swirl
  // highlight, and the breeze-rod haft in its real blue-purple tones
  mace: {
    pal: { a:'#424752', B:'#99a1ae', C:'#bfcee7', d:'#555c69', e:'#262b33', f:'#2e333b', G:'#7c8491', h:'#666c7a', i:'#506390', J:'#7a82c4', k:'#234269', L:'#b5a5ca' },
    rows: [
      '.........aa.....',
      '........aBCa.da.',
      '.......aBdBCefe.',
      '......aBdfGBCe..',
      '.....aBdaGBCade.',
      '.....ahGGGCaaade',
      '......ahGBaaefae',
      '.......ehaaefae.',
      '......iJefafae..',
      '.....iJk.efae...',
      '....iLk...ee....',
      '...iLk..........',
      '..iLk...........',
      'aaJk............',
      'ahe.............',
      'eee.............',
    ],
  },
  // Fishing rod — vanilla: outlined two-tone rod, line hanging straight from the
  // tip, red-capped white bobber at the end
  rod: {
    pal: { o:'#3a2a12', h:'#7a5230', H:'#a06f38', l:'#d8d4c6', r:'#c0392b', w:'#f0f0f0' },
    rows: [
      '................',
      '............Hh..',
      '...........Ho.l.',
      '..........Ho..l.',
      '.........Ho...l.',
      '........Ho....l.',
      '.......Ho.....l.',
      '......Ho......l.',
      '.....Ho.......l.',
      '....Ho........l.',
      '...Ho........rr.',
      '..Ho.........ww.',
      '.Ho.............',
      '................',
      '................',
      '................',
    ],
  },
  // Diamond axe — transcribed from the vanilla texture
  axe: {
    pal: { a:'#0e3f36', E:'#33ebcb', d:'#27b29a', D:'#2bc7ac', o:'#493615', h:'#684e1e', c:'#0a2a24', g:'#1e8a77', k:'#2a1f0c', H:'#896727' },
    rows: [
      '................',
      '.........aa.....',
      '........aEEa....',
      '.......aEdDa....',
      '......aEdddoh...',
      '......cEDdgdk...',
      '.......ccodgdc..',
      '........ohkddc..',
      '.......oHk.cc...',
      '......ohk.......',
      '.....ohk........',
      '....oHk.........',
      '...ohk..........',
      '..oHk...........',
      '..kk............',
      '................',
    ],
  },
  // Diamond shovel — transcribed from the vanilla texture
  shovel: {
    pal: { a:'#0e3f36', c:'#0a2a24', E:'#33ebcb', d:'#27b29a', D:'#2bc7ac', o:'#493615', H:'#896727', k:'#2a1f0c', h:'#684e1e' },
    rows: [
      '................',
      '................',
      '...........aac..',
      '..........aEEdc.',
      '.........aEDdEc.',
      '........aEDdDEc.',
      '.........odDEc..',
      '........oHkEc...',
      '.......oHk.c....',
      '......ohk.......',
      '.....oHk........',
      '....ohk.........',
      '..ooHk..........',
      '..oHk...........',
      '...kk...........',
      '................',
    ],
  },
  // Diamond hoe — transcribed from the vanilla texture
  hoe: {
    pal: { a:'#0e3f36', E:'#33ebcb', D:'#2bc7ac', c:'#0a2a24', d:'#27b29a', o:'#493615', h:'#684e1e', H:'#896727', k:'#2a1f0c' },
    rows: [
      '................',
      '.......aaa......',
      '......aEDDa.....',
      '.......ccdDaoh..',
      '.........cddHk..',
      '..........oDdc..',
      '.........ohkc...',
      '........oHk.....',
      '.......ohk......',
      '......oHk.......',
      '.....ohk........',
      '....oHk.........',
      '...ohk..........',
      '..oHk...........',
      '..kk............',
      '................',
    ],
  },
  // Shears — transcribed from the vanilla texture
  shears: {
    pal: { r:'#6f352b', G:'#a8a8a8', w:'#d5d5d5', g:'#707070', R:'#8b4336', p:'#a64f3f', q:'#5c2d1f', k:'#424242' },
    rows: [
      '................',
      '................',
      '........rGwwG...',
      '.......rgwwG.G..',
      '......rRGwG.Gw..',
      '.....rpGwG.Gww..',
      '....rpqgG.GwwG..',
      '....rpq..GwGgq..',
      '...rpq...gGrq...',
      '...rRq..rrrq....',
      '...GGrrrRRq.....',
      '..G..gRRqq......',
      '..g..kqq........',
      '...kk...........',
      '................',
      '................',
    ],
  },
  // Elytra — transcribed from the vanilla texture (wiki-exact colors, darkest
  // tone lifted slightly for dark slots)
  elytra: {
    pal: { a:'#4a4a4a', b:'#383838', c:'#747474', D:'#808099', E:'#9090b4', f:'#8d8d8d', G:'#706e8e', h:'#696969' },
    rows: [
      '................',
      '................',
      '....aaabbaaa....',
      '..aacDaaaaDcaa..',
      '.acDEEb..aEEDca.',
      '.aDffEb..aEffDb.',
      '.affDDb..aDDffb.',
      '.acDDGb..aGDDcb.',
      '.aDccGb..aGccDb.',
      '.ahcGGb..aGGcab.',
      '..ahGcb..bcGhb..',
      '..bhGhb..bhGhb..',
      '...bhb....bhb...',
      '...bb......bb...',
      '................',
      '................',
    ],
  },
  // Shield — transcribed from the wiki's 32×32 inventory render: angled 3D
  // shield with wood-grain front and gray metal rim. The artwork only fills the
  // left of the canvas, so crop to it and render larger to match other items.
  shield: {
    box: [3, 0, 20, 32],
    scale: 1.3,
    pal: {
      A:'#6e6f75', B:'#7b7c81', C:'#91939b', D:'#65502f', E:'#594424', F:'#4d3a1e',
      G:'#3a3b3e', H:'#5a5450', I:'#403016', J:'#44341b', K:'#3c2b13', L:'#5c5751',
      M:'#5c5651', N:'#303034', O:'#2c2d30', P:'#5b5c62', Q:'#5a5550', R:'#53555a',
    },
    rows: [
      '................................',
      '.......ABBCC....................',
      '.......BDBBBBBCC................',
      '.......BDDDDEBBBBBBCC...........',
      '.......BDFEEEDEDEEBBAG..........',
      '.......BDHIEFDFDFEDEBG..........',
      '.......BDIIFFEFDFEEJBG..........',
      '.......BDIKFFDFDFLLIB...........',
      '.......BDJEJJDJEFJKIB...........',
      '......BBDJDJDDFEFDKKB...........',
      '......BBDJDJEEFEJDJJB...........',
      '......BDDJDJEFFEJDJBB...........',
      '......BEDHIJEFFEJEJBB...........',
      '......AEEIKJEFEEFMIBN...........',
      '......AEJJDJEJEEFIIBO...........',
      '......AEJJDJFJEEFIKBO...........',
      '......AEJDDJFJEJJEJAO...........',
      '......ADJEEJEJEFFEJAO...........',
      '......ADHIJJEJEJEEJAO...........',
      '......ADIKFJEFEJMEJA............',
      '......ADJEFFEFEFMIIA............',
      '.....AADJEFEEJEFIKKA............',
      '.....AADJEFEEJEFEJJA............',
      '.....PDDFEJFJJEJEJAA............',
      '.....PDDQIJFJJEJEJAA............',
      '.....PDDIKJFJEEJEJPG............',
      '.....PEJJKJFJFFJMIPG............',
      '.....PPRJFJFJFFJIKPG............',
      '......PRRRRRJFFFFFPG............',
      '...........RRRRRRFPG............',
      '................RPPG............',
      '................................',
    ],
  },
  // Diamond spear — transcribed from the vanilla texture (added in 1.21.11):
  // diamond head top-right, wooden shaft, copper butt-cap
  spear: {
    pal: { a:'#0e3f36', W:'#a4fdf0', w:'#f2fffd', c:'#0a2a24', E:'#33ebcb', F:'#2bc7ac', g:'#1e8a77', o:'#493615', h:'#684e1e', k:'#2a1f0c', H:'#896727', L:'#67290b', M:'#ba5f34', N:'#411805', O:'#a34b22' },
    rows: [
      '.............aaa',
      '...........aaWwc',
      '.........aaEWwEc',
      '.......aaFWEwEc.',
      '.......aFEWwEgc.',
      '........aEwFgc..',
      '........oWFggc..',
      '.......ohkcgc...',
      '......oHk..cc...',
      '.....oHk........',
      '....oHk.........',
      '...oHk..........',
      '..LHk...........',
      '.LMN............',
      'LON.............',
      'ON..............',
    ],
  },
  // Enchanted book — transcribed from the vanilla texture: the book sits tilted
  // with a red ribbon down the cover, gold clasp pixels, and gray page edges
  // fanning out at the bottom-left
  book: {
    pal: {
      A:'#312104', B:'#522e10', C:'#654b17', D:'#6c1717', E:'#a42c2b', F:'#c51339',
      G:'#443310', H:'#543e13', I:'#9d1b37', J:'#44250a', K:'#5b5b5b', L:'#b7b7b7',
      M:'#d3a216', N:'#999999', O:'#1e1710', P:'#d6d6d6', Q:'#d4961a', R:'#892120', S:'#611414',
    },
    rows: [
      '................',
      '........AAA.....',
      '......AABCCA....',
      '....DDBCCCCCA...',
      '..AAEEFCGGCCCA..',
      'AABCHIFFCGGCCCA.',
      'ABCCCHIFFCGCCCJA',
      'AABCGCHIFECCJJK.',
      'AALBCGCHEMMJNLN.',
      'OBPLBCCCJMQLLNAJ',
      '.OBPLBJJNERNAJOO',
      '..OBPLNLLRRJOO..',
      '...OBPLNJRSO....',
      '....OBJJOS......',
      '.....OOO........',
      '................',
    ],
  },
  // Emerald — transcribed from the vanilla item texture
  emerald: {
    pal: { A:'#0b5c0b', B:'#dbffeb', C:'#41f384', D:'#17dd62', E:'#affdcd', F:'#00aa2c', G:'#063406', H:'#009529', I:'#82f6ad', J:'#007b18' },
    rows: [
      '................',
      '................',
      '......AAAA......',
      '.....ABCCDA.....',
      '....ABECCFDG....',
      '...ABEECCFFDG...',
      '...AEDDEEFHFG...',
      '...AEDDEIFJFG...',
      '...AEDDEIFJFG...',
      '...AEDDIIFJDG...',
      '...AEDDICJHDG...',
      '....AFHJJHIG....',
      '.....AFHJDG.....',
      '......GGGG......',
      '................',
      '................',
    ],
  },
  // Grass block — transcribed from the wiki's 32×32 isometric inventory render
  // (colors quantized; darkest right-face tones lifted slightly)
  grass: {
    pal: {
      A:'#3c643c', B:'#50783c', C:'#3c5028', D:'#50643c', E:'#507850', F:'#648c50',
      G:'#508c50', H:'#3c503c', I:'#283c28', J:'#2f2d18', K:'#1c331c', L:'#285028',
      M:'#42301c', N:'#2e1c1c', O:'#3c3c3c', P:'#283c14', Q:'#643c28', R:'#503c28',
      S:'#78503c', T:'#303030', U:'#505050',
    },
    rows: [
      '................................',
      '..............ABBA..............',
      '............BAACCBBA............',
      '..........DDEBAAAABBAB..........',
      '........FADFAADAABAGGBAA........',
      '......EDDDDAHAAABBEEABBBBB......',
      '....AEEBBAADHFAAEEAADBBEEAAB....',
      '..BHAEABBAABDDEGAAADBEEBBABAFD..',
      '..CIEBHAAAAEDAAAAABEAABABBADJK..',
      '..CIICAAAADAAEEAACCADABBAAJIJK..',
      '..LMICICAAABBHHBBAABEAAAJJKJKN..',
      '..MOICMCLLADAAAAAEDBABKKKJPNNJ..',
      '..QRMIMIICCCAABAAFAAKJKIJKNJNJ..',
      '..RRSMMMMCLCCIAACCKKNJNJNKTJNR..',
      '..SMQMQRMICLCICLJKJKNKNKNNTJJM..',
      '..RRRRQRRMMIMICIJKIKNNJNNJNJJM..',
      '..QRSURMMMMMRMLMKNNNMJJNJRRJMJ..',
      '..RRQQQRSMRMRQMRNTMRMNNRJMMJNM..',
      '..RQRRQRRSRRRQMRMJMMMJRMNMJRJJ..',
      '..RQSRMRMQMSRRRRMNMJJJJJMJJMOJ..',
      '..QRSSRMRRQQRQRSJJJRMJNJJRNMJN..',
      '..RMQQRSQRRQRRQQRJRMMNJNRRJNRR..',
      '..RQRQSRQMSRSRMQJJJJNRMNMMJJMM..',
      '..QRRRQSQOSSQSRRMMNRJRMTJJNJMM..',
      '..QRSRRQRRQQQQUQJMJRRJJJNRMJJN..',
      '....QQMRQRRRMQURJMJMMRMJRJJM....',
      '......RUMSMSRRRMMJMJJMNRMJ......',
      '........RQSRRSSSJNJJNJJM........',
      '..........QRRRQQJMNRJO..........',
      '............QQQQMJRM............',
      '..............RMMJ..............',
      '................................',
    ],
  },
  // Enchanting table — transcribed from the wiki's isometric block sprite:
  // floating open book on top, red cloth surface with cyan diamonds, obsidian
  // body (dark tones lifted slightly to read on dark slots)
  table: {
    pal: {
      A:'#a76e2d', B:'#ffd800', C:'#f4e9bf', D:'#dfd3a6', E:'#774e22', F:'#ffffff',
      G:'#c3fbf1', H:'#2ccdb1', I:'#6b002f', J:'#a2f6e7', K:'#4aedd1', L:'#7f0728',
      M:'#a22929', N:'#191424', O:'#221c36', P:'#332a4e', Q:'#120e1a', R:'#4a3568',
    },
    rows: [
      '.ABCD......DCBA.',
      '...AACD..CDAA...',
      '.....AADDAA.....',
      '.......EE.......',
      'FGGHIIIIIIIIHGGF',
      'GJJKILMMMMLIKJJG',
      'GJJKNIMMMMINKJJG',
      'HKKONNIMMINNOKKH',
      'NNOPOONIIQOOPOOO',
      'PONNOQPPOQNOQOQQ',
      'OQQNQQQOQQNNOQNP',
      'NOQQONQOQRRPOOOO',
      'QRRONOOOPROQOROQ',
      'PPOQQQNOOOQQQNPQ',
      'NPQQOQPQQOONQNNQ',
      'OQNONQOPONQQQQQQ',
    ],
  },
  // Anvil — transcribed from the wiki's isometric block sprite (grays lifted
  // to read on dark slots; black background treated as transparent)
  anvil: {
    pal: { A:'#6e6e6e', B:'#767676', C:'#828282', D:'#8e8e8e', E:'#9a9a9a', F:'#666666', H:'#848484' },
    rows: [
      'ABAABCDDCCCDEEDD',
      'FBBAACDDCBCDDEDD',
      'FABAABCDDBBCDCDC',
      'FFBFAABDCBADCDCB',
      'FFAFAAACAFADBCBA',
      'FFAFFAAAFFFABAAA',
      '....ABCCCABC....',
      '....BACBBAHD....',
      '....BABBBBDD....',
      '....CBABCCDD....',
      '....CCBCCCCD....',
      '...AABCCCBCCD...',
      '..FFFFFAAAFAAA..',
      '..AFAAAABBACBA..',
      '..BFBABBBCBCBC..',
      '..BABBCBCCCBCC..',
    ],
  },
};

function spriteSVG(name, size) {
  const s = SPRITES[name];
  if (!s) return '';
  const dim = s.rows.length; // grids are square: 16×16 or 32×32
  const box = s.box ?? [0, 0, dim, dim]; // optional crop to the artwork's bounds
  const px = Math.round(size * (s.scale ?? 1));
  let rects = '';
  s.rows.forEach((row, y) => {
    // run-length merge adjacent same-color pixels for smaller markup
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.' || !s.pal[ch]) { x++; continue; }
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w++;
      rects += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${s.pal[ch]}"/>`;
      x += w;
    }
  });
  return `<svg class="px item-svg" width="${px}" height="${px}" viewBox="${box.join(' ')}" aria-hidden="true">${rects}</svg>`;
}

// mount static sprites
document.querySelectorAll('[data-sprite]').forEach(el => {
  el.innerHTML = spriteSVG(el.dataset.sprite, Number(el.dataset.size ?? 84));
});
document.getElementById('bigBook').innerHTML = spriteSVG('book', 270);

// favicon: rebuilt from the isometric grass block sprite
{
  const g = SPRITES.grass;
  let rects = '';
  g.rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.' || !g.pal[ch]) { x++; continue; }
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w++;
      rects += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${g.pal[ch]}"/>`;
      x += w;
    }
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">${rects}</svg>`;
  document.querySelector('link[rel="icon"]').href = 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// ================= Theme toggle (pixel sun / moon) =================
const SUN_ICON = `<svg class="px" width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
  <rect x="7" y="0" width="2" height="3" fill="#f5d95c"/><rect x="7" y="13" width="2" height="3" fill="#f5d95c"/>
  <rect x="0" y="7" width="3" height="2" fill="#f5d95c"/><rect x="13" y="7" width="3" height="2" fill="#f5d95c"/>
  <rect x="2" y="2" width="2" height="2" fill="#deb12d"/><rect x="12" y="2" width="2" height="2" fill="#deb12d"/>
  <rect x="2" y="12" width="2" height="2" fill="#deb12d"/><rect x="12" y="12" width="2" height="2" fill="#deb12d"/>
  <rect x="5" y="5" width="6" height="6" fill="#f5d95c"/><rect x="5" y="5" width="3" height="3" fill="#fdf0a8"/>
</svg>`;
const MOON_ICON = `<svg class="px" width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
  <rect x="4" y="2" width="8" height="2" fill="#c9d4e8"/><rect x="2" y="4" width="6" height="2" fill="#c9d4e8"/>
  <rect x="2" y="6" width="5" height="4" fill="#aebad2"/><rect x="2" y="10" width="6" height="2" fill="#aebad2"/>
  <rect x="4" y="12" width="8" height="2" fill="#8f9cb8"/><rect x="10" y="10" width="3" height="2" fill="#8f9cb8"/>
  <rect x="12" y="5" width="2" height="2" fill="#e8eefb"/>
</svg>`;

const themeBtn = document.getElementById('themeToggle');
function paintThemeBtn() {
  const light = document.documentElement.classList.contains('light');
  themeBtn.innerHTML = light ? MOON_ICON : SUN_ICON;
  themeBtn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
}
themeBtn.addEventListener('click', () => {
  const light = document.documentElement.classList.toggle('light');
  localStorage.setItem('mc-theme', light ? 'light' : 'dark');
  paintThemeBtn();
});
paintThemeBtn();


const CFOP_CASES = [
  {
    "kind": "F2L",
    "label": "F2L 01",
    "name": "",
    "notation": "(U R U' R')",
    "alternative": "",
    "group": "easy inserts",
    "image": "assets/cfop_f2l/f2l-1-1.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 02",
    "name": "",
    "notation": "y (U' L' U L)",
    "alternative": "",
    "group": "easy inserts",
    "image": "assets/cfop_f2l/f2l-1-2.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 03",
    "name": "",
    "notation": "(R U R')",
    "alternative": "",
    "group": "easy inserts",
    "image": "assets/cfop_f2l/f2l-1-3.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 04",
    "name": "",
    "notation": "(F' U' F)",
    "alternative": "",
    "group": "easy inserts",
    "image": "assets/cfop_f2l/f2l-1-4.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 05",
    "name": "",
    "notation": "U' (R U R') (U2 R U' R')",
    "alternative": "",
    "group": "disconnected pairs",
    "image": "assets/cfop_f2l/f2l-2-1.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 06",
    "name": "",
    "notation": "y U (L' U' L) (U2 L' U L)",
    "alternative": "",
    "group": "disconnected pairs",
    "image": "assets/cfop_f2l/f2l-2-2.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 07",
    "name": "",
    "notation": "U' (R U2 R') (U2 R U' R')",
    "alternative": "",
    "group": "disconnected pairs",
    "image": "assets/cfop_f2l/f2l-2-3.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 08",
    "name": "",
    "notation": "y U (L' U2 L) (U2 L' U L)",
    "alternative": "",
    "group": "disconnected pairs",
    "image": "assets/cfop_f2l/f2l-2-4.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 09",
    "name": "",
    "notation": "U' (R U R') (U R U R')",
    "alternative": "",
    "group": "disconnected pairs",
    "image": "assets/cfop_f2l/f2l-2-5.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 10",
    "name": "",
    "notation": "U' (R U' R') (U F' U' F)",
    "alternative": "",
    "group": "disconnected pairs",
    "image": "assets/cfop_f2l/f2l-2-6.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 11",
    "name": "",
    "notation": "U (R U2 R') (U R U' R')",
    "alternative": "",
    "group": "disconnected pairs",
    "image": "assets/cfop_f2l/f2l-2-7.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 12",
    "name": "",
    "notation": "y U' (L' U2 L) (U' L' U L)",
    "alternative": "",
    "group": "disconnected pairs",
    "image": "assets/cfop_f2l/f2l-2-8.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 13",
    "name": "",
    "notation": "U2 (R U R') (U R U' R')",
    "alternative": "",
    "group": "disconnected pairs",
    "image": "assets/cfop_f2l/f2l-2-9.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 14",
    "name": "",
    "notation": "y U2 (L' U' L) (U' L' U L)",
    "alternative": "",
    "group": "disconnected pairs",
    "image": "assets/cfop_f2l/f2l-2-10.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 15",
    "name": "",
    "notation": "U' (R' F R F') (R U R')",
    "alternative": "",
    "group": "corner in slot",
    "image": "assets/cfop_f2l/f2l-3-1.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 16",
    "name": "",
    "notation": "U (R U' R' U') (F' U F)",
    "alternative": "",
    "group": "corner in slot",
    "image": "assets/cfop_f2l/f2l-3-2.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 17",
    "name": "",
    "notation": "(R U' R') (U R U' R')",
    "alternative": "",
    "group": "corner in slot",
    "image": "assets/cfop_f2l/f2l-3-3.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 18",
    "name": "",
    "notation": "y (L' U L) (U' L' U L)",
    "alternative": "",
    "group": "corner in slot",
    "image": "assets/cfop_f2l/f2l-3-4.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 19",
    "name": "",
    "notation": "(R U R' U') (R U R')",
    "alternative": "",
    "group": "corner in slot",
    "image": "assets/cfop_f2l/f2l-3-5.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 20",
    "name": "",
    "notation": "y (L' U' L U) (L' U' L)",
    "alternative": "",
    "group": "corner in slot",
    "image": "assets/cfop_f2l/f2l-3-6.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 21",
    "name": "",
    "notation": "(U R U' R')3",
    "alternative": "",
    "group": "edge in slot",
    "image": "assets/cfop_f2l/f2l-4-1.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 22",
    "name": "",
    "notation": "U' (R' F R F') (R U' R')",
    "alternative": "",
    "group": "edge in slot",
    "image": "assets/cfop_f2l/f2l-4-2.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 23",
    "name": "",
    "notation": "U' (R U' R') (U2 R U' R')",
    "alternative": "",
    "group": "edge in slot",
    "image": "assets/cfop_f2l/f2l-4-3.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 24",
    "name": "",
    "notation": "U' (R U R') (U F' U' F)",
    "alternative": "",
    "group": "edge in slot",
    "image": "assets/cfop_f2l/f2l-4-4.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 25",
    "name": "",
    "notation": "U (R U R') (U2 R U R')",
    "alternative": "",
    "group": "edge in slot",
    "image": "assets/cfop_f2l/f2l-4-5.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 26",
    "name": "",
    "notation": "U (F' U' F) (U' R U R')",
    "alternative": "",
    "group": "edge in slot",
    "image": "assets/cfop_f2l/f2l-4-6.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 27",
    "name": "",
    "notation": "R' U2 R2 U R2 U R",
    "alternative": "",
    "group": "connected pairs",
    "image": "assets/cfop_f2l/f2l-5-1.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 28",
    "name": "",
    "notation": "U' (R U2 R') (U F' U' F)",
    "alternative": "",
    "group": "connected pairs",
    "image": "assets/cfop_f2l/f2l-5-2.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 29",
    "name": "",
    "notation": "U' (R U' R') (U R U R')",
    "alternative": "",
    "group": "connected pairs",
    "image": "assets/cfop_f2l/f2l-5-3.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 30",
    "name": "",
    "notation": "y (U L' U L) (U' L' U' L)",
    "alternative": "",
    "group": "connected pairs",
    "image": "assets/cfop_f2l/f2l-5-4.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 31",
    "name": "",
    "notation": "R U R' U2 R U' R' (U R U' R')",
    "alternative": "",
    "group": "connected pairs",
    "image": "assets/cfop_f2l/f2l-5-5.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 32",
    "name": "",
    "notation": "(R U' R') (U2 F' U' F)",
    "alternative": "",
    "group": "connected pairs",
    "image": "assets/cfop_f2l/f2l-5-6.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 33",
    "name": "",
    "notation": "(R U2 R') U' R U R'",
    "alternative": "",
    "group": "connected pairs",
    "image": "assets/cfop_f2l/f2l-5-7.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 34",
    "name": "",
    "notation": "y (L' U2 L) (U L' U' L)",
    "alternative": "",
    "group": "connected pairs",
    "image": "assets/cfop_f2l/f2l-5-8.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 35",
    "name": "",
    "notation": "(U R U' R') U' (R U' R' U R U' R')",
    "alternative": "",
    "group": "connected pairs",
    "image": "assets/cfop_f2l/f2l-5-9.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 36",
    "name": "",
    "notation": "F (U R U' R') F' (R U' R')",
    "alternative": "",
    "group": "connected pairs",
    "image": "assets/cfop_f2l/f2l-5-10.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 37",
    "name": "",
    "notation": "(R U' R') U y' (R' U2 R) (U2 R' U R)",
    "alternative": "",
    "group": "pair in slot",
    "image": "assets/cfop_f2l/f2l-6-1.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 38",
    "name": "",
    "notation": "R U' R' (U' R U R') (U2 R U' R')",
    "alternative": "",
    "group": "pair in slot",
    "image": "assets/cfop_f2l/f2l-6-2.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 39",
    "name": "",
    "notation": "(R U' R') (U' R U' R') (U F' U' F)",
    "alternative": "",
    "group": "pair in slot",
    "image": "assets/cfop_f2l/f2l-6-3.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 40",
    "name": "",
    "notation": "(R U' R') (U R U2 R') (U R U' R')",
    "alternative": "",
    "group": "pair in slot",
    "image": "assets/cfop_f2l/f2l-6-4.png"
  },
  {
    "kind": "F2L",
    "label": "F2L 41",
    "name": "",
    "notation": "(R U' R') y U2 (L' U' L) (U' L' U L)",
    "alternative": "",
    "group": "pair in slot",
    "image": "assets/cfop_f2l/f2l-6-5.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 01",
    "name": "Runway",
    "notation": "R U2 (R2 F R F') U2 (R' F R F')",
    "alternative": "R U2 R' R' F R F' U2 R' F R F'",
    "group": "Dot Patterns",
    "image": "assets/cfop_oll/oll-7-1.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 02",
    "name": "Zamboni",
    "notation": "f (U R U' R') S' (U R U' R') F'",
    "alternative": "r U r' U2 r U2 R' U2 R U' r'",
    "group": "Dot Patterns",
    "image": "assets/cfop_oll/oll-7-2.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 03",
    "name": "Anti-Mouse",
    "notation": "(R' F2 R2 U2 R') F (R U2 R2 F2 R)",
    "alternative": "r' R2 U R' U r U2 r' U M'",
    "group": "Dot Patterns",
    "image": "assets/cfop_oll/oll-7-8.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 04",
    "name": "Mouse",
    "notation": "(R' F2 R2 U2 R') F' (R U2 R2 F2 R)",
    "alternative": "M U' r U2 r' U' R U' R' M'",
    "group": "Dot Patterns",
    "image": "assets/cfop_oll/oll-7-7.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 05",
    "name": "Lefty Square",
    "notation": "(r' U2 R) U R' U r",
    "alternative": "l' U2 L U L' U l",
    "group": "Block & Edge Setup",
    "image": "assets/cfop_oll/oll-3-2.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 06",
    "name": "Righty Square",
    "notation": "(r U2 R') U' R U' r'",
    "alternative": "",
    "group": "Block & Edge Setup",
    "image": "assets/cfop_oll/oll-3-1.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 07",
    "name": "Lightning",
    "notation": "r U R' U (R U2 r')",
    "alternative": "",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-1.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 08",
    "name": "Reverse Lightning",
    "notation": "R' F' (r U' r') F2 R",
    "alternative": "l' U' L U' L' U2 l",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-2.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 09",
    "name": "Kite",
    "notation": "(R U R' U') R' F (R2 U R' U') F'",
    "alternative": "",
    "group": "Fish & Awkward",
    "image": "assets/cfop_oll/oll-5-3.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 10",
    "name": "Anti-Kite",
    "notation": "R U R' U (R' F R F') R U2 R'",
    "alternative": "",
    "group": "Fish & Awkward",
    "image": "assets/cfop_oll/oll-5-4.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 11",
    "name": "Downstairs",
    "notation": "r' (R2 U R' U R U2 R') U M'",
    "alternative": "r U R' U R' F R F' R U2 r'",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-3.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 12",
    "name": "Upstairs",
    "notation": "r (R2 U' R U' R' U2 R) U' M",
    "alternative": "M' R' U' R U' R' U2 R U' R r'",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-4.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 13",
    "name": "Gun",
    "notation": "(F U R U') R2 F' R (U R U' R')",
    "alternative": "",
    "group": "Line & L Shapes",
    "image": "assets/cfop_oll/oll-6-7.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 14",
    "name": "Anti-Gun",
    "notation": "R' F (R U R') F' R (F U' F')",
    "alternative": "",
    "group": "Line & L Shapes",
    "image": "assets/cfop_oll/oll-6-8.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 15",
    "name": "Squeegee",
    "notation": "r U r' (R U R' U') r U' r'",
    "alternative": "l' U' l L' U' L U l' U l",
    "group": "Line & L Shapes",
    "image": "assets/cfop_oll/oll-6-6.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 16",
    "name": "Anti-Squeegee",
    "notation": "R' F' R (L' U' L U) R' F R",
    "alternative": "r U r' R U R' U' r U' r'",
    "group": "Line & L Shapes",
    "image": "assets/cfop_oll/oll-6-5.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 17",
    "name": "Slash",
    "notation": "(F R' F' R) U S' (R U' R') S",
    "alternative": "F R' F' R2 r' U R U' R' U' M'",
    "group": "Dot Patterns",
    "image": "assets/cfop_oll/oll-7-3.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 18",
    "name": "Crown",
    "notation": "(r U R' U R U2 r') (r' U' R U' R' U2 r)",
    "alternative": "",
    "group": "Dot Patterns",
    "image": "assets/cfop_oll/oll-7-6.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 19",
    "name": "Bunny",
    "notation": "S' (R U R') S U' (R' F R F')",
    "alternative": "r' R U R U R' U' M' R' F R F'",
    "group": "Dot Patterns",
    "image": "assets/cfop_oll/oll-7-5.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 20",
    "name": "Checkers",
    "notation": "S R' U' (R U) (R U) R U' R' S'",
    "alternative": "r U R' U' M2 U R U' R' U' M'",
    "group": "Dot Patterns",
    "image": "assets/cfop_oll/oll-7-4.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 21",
    "name": "H Shape",
    "notation": "R U R' U (R U' R' U) R U2 R'",
    "alternative": "R U2 R' U' R U R' U' R U' R'",
    "group": "Cross Solved",
    "image": "assets/cfop_oll/oll-1-3.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 22",
    "name": "Pi Shape",
    "notation": "R U2 (R2 U') (R2 U') R2 U2 R",
    "alternative": "",
    "group": "Cross Solved",
    "image": "assets/cfop_oll/oll-1-4.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 23",
    "name": "U Shape",
    "notation": "R2 D (R' U2 R) D' (R' U2 R')",
    "alternative": "R2 D' R U2 R' D R U2 R",
    "group": "Cross Solved",
    "image": "assets/cfop_oll/oll-1-7.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 24",
    "name": "T Shape",
    "notation": "(R U R) D (R' U' R) D' R2",
    "alternative": "r U R' U' r' F R F'",
    "group": "Cross Solved",
    "image": "assets/cfop_oll/oll-1-5.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 25",
    "name": "L Shape",
    "notation": "R2 D' (R U' R') D (R U R)",
    "alternative": "F' r U R' U' r' F R",
    "group": "Cross Solved",
    "image": "assets/cfop_oll/oll-1-6.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 26",
    "name": "Anti-Sune",
    "notation": "(R U2 R') U' R U' R'",
    "alternative": "",
    "group": "Cross Solved",
    "image": "assets/cfop_oll/oll-1-2.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 27",
    "name": "Sune",
    "notation": "R U R' U (R U2 R')",
    "alternative": "",
    "group": "Cross Solved",
    "image": "assets/cfop_oll/oll-1-1.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 28",
    "name": "Stealth",
    "notation": "(r U R' U') M (U R U' R')",
    "alternative": "r U R' U' r' R U R U' R'",
    "group": "Block & Edge Setup",
    "image": "assets/cfop_oll/oll-3-3.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 29",
    "name": "Spotted Chameleon",
    "notation": "r2 D' (r U r') D r2 U' (r' U' r)",
    "alternative": "R U R' U' R U' R' F' U' F R U R'",
    "group": "Fish & Awkward",
    "image": "assets/cfop_oll/oll-5-5.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 30",
    "name": "Anti-Spotted Chameleon",
    "notation": "F U (R U2 R' U') (R U2 R' U') F'",
    "alternative": "",
    "group": "Fish & Awkward",
    "image": "assets/cfop_oll/oll-5-6.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 31",
    "name": "Couch",
    "notation": "R' U' F (U R U' R') F' R",
    "alternative": "",
    "group": "Small Patterns",
    "image": "assets/cfop_oll/oll-2-5.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 32",
    "name": "Anti-Couch",
    "notation": "S (R U R' U') (R' F R f')",
    "alternative": "L U F' U' L' U L F L'",
    "group": "Small Patterns",
    "image": "assets/cfop_oll/oll-2-6.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 33",
    "name": "Tying Shoelaces",
    "notation": "(R U R' U') (R' F R F')",
    "alternative": "",
    "group": "Small Patterns",
    "image": "assets/cfop_oll/oll-2-2.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 34",
    "name": "City",
    "notation": "f R f' U' r' U' R U M'",
    "alternative": "R U R2 U' R' F R U R U' F'",
    "group": "Small Patterns",
    "image": "assets/cfop_oll/oll-2-8.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 35",
    "name": "Fish Salad",
    "notation": "R U2 R2' (F R F' R) U2 R'",
    "alternative": "R U2 R' R' F R F' R U2 R'",
    "group": "Fish & Awkward",
    "image": "assets/cfop_oll/oll-5-2.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 36",
    "name": "Anti-Moustache",
    "notation": "(L' U' L U') L' U L U (r U' r' F)",
    "alternative": "L' U' L U' L' U L U L F' L' F",
    "group": "Small Patterns",
    "image": "assets/cfop_oll/oll-2-10.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 37",
    "name": "Mounted Fish",
    "notation": "(F R' F' R) (U R U' R')",
    "alternative": "",
    "group": "Fish & Awkward",
    "image": "assets/cfop_oll/oll-5-1.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 38",
    "name": "Moustache",
    "notation": "(R U R' U) R U' R' U' (R' F R F')",
    "alternative": "",
    "group": "Small Patterns",
    "image": "assets/cfop_oll/oll-2-9.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 39",
    "name": "Fung",
    "notation": "f' (r U r' U') (r' F r S)",
    "alternative": "L F' L' U' L U F U' L'",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-6.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 40",
    "name": "Anti-Fung",
    "notation": "(f R' F' R) (U R U' R') S'",
    "alternative": "R' F R U R' U' F' U R",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-5.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 41",
    "name": "Dalmatian",
    "notation": "(R U R' U R U2 R') F (R U R' U') F'",
    "alternative": "",
    "group": "Fish & Awkward",
    "image": "assets/cfop_oll/oll-5-7.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 42",
    "name": "Anti-Dalmatian",
    "notation": "F (R U R' U') F' R U2 (R2 U') (R2 U') R2 U2 R",
    "alternative": "R' U' R U' R' U2 R F R U R' U' F'",
    "group": "Fish & Awkward",
    "image": "assets/cfop_oll/oll-5-8.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 43",
    "name": "Anti-P Shape",
    "notation": "R' (U' F' U F) R",
    "alternative": "F' U' L' U L F",
    "group": "Small Patterns",
    "image": "assets/cfop_oll/oll-2-4.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 44",
    "name": "P Shape",
    "notation": "F (U R U' R') F'",
    "alternative": "",
    "group": "Small Patterns",
    "image": "assets/cfop_oll/oll-2-3.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 45",
    "name": "Suit Up",
    "notation": "F (R U R' U') F'",
    "alternative": "",
    "group": "Small Patterns",
    "image": "assets/cfop_oll/oll-2-1.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 46",
    "name": "Seeing Headlights",
    "notation": "R' U' (R' F R F') U R",
    "alternative": "",
    "group": "Small Patterns",
    "image": "assets/cfop_oll/oll-2-7.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 47",
    "name": "Anti-Breakneck",
    "notation": "(F R' F' R) U2 (R U' R' U) R U2 R'",
    "alternative": "R' U' R' F R F' R' F R F' U R",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-8.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 48",
    "name": "Breakneck",
    "notation": "F (R U R' U') (R U R' U') F'",
    "alternative": "",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-7.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 49",
    "name": "Right Back Squeezy",
    "notation": "r U' (r2' U) (r2 U) r2' U' r",
    "alternative": "r U' r2 U r2 U r2 U' r",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-11.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 50",
    "name": "Right Front Squeezy",
    "notation": "r' U (r2 U') (r2' U') r2 U r'",
    "alternative": "r' U r2 U' r2 U' r2 U r'",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-12.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 51",
    "name": "Bottlecap",
    "notation": "F (U R U' R') (U R U' R') F'",
    "alternative": "",
    "group": "Line & L Shapes",
    "image": "assets/cfop_oll/oll-6-1.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 52",
    "name": "Rice Cooker",
    "notation": "R' (F' U' F U') R U R' U R",
    "alternative": "R U R' U R U' B U' B' R'",
    "group": "Line & L Shapes",
    "image": "assets/cfop_oll/oll-6-2.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 53",
    "name": "Frying Pan",
    "notation": "r' U' R U' (R' U R U') R' U2 r",
    "alternative": "l' U2 L U L' U' L U L' U l",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-9.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 54",
    "name": "Anti-Frying Pan",
    "notation": "r U R' U (R U' R' U) R U2 r'",
    "alternative": "(r U2 R' U') R U R' U' R U' r'",
    "group": "Lightning & Hooks",
    "image": "assets/cfop_oll/oll-4-10.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 55",
    "name": "Freeway",
    "notation": "R' F (R U R U') R2 F' (R2 U' R') U (R U R')",
    "alternative": "",
    "group": "Line & L Shapes",
    "image": "assets/cfop_oll/oll-6-4.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 56",
    "name": "Dead Man",
    "notation": "r U r' (U R U' R') (U R U' R') r U' r'",
    "alternative": "",
    "group": "Line & L Shapes",
    "image": "assets/cfop_oll/oll-6-3.png"
  },
  {
    "kind": "OLL",
    "label": "OLL 57",
    "name": "Mummy",
    "notation": "(R U R' U') M' (U R U' r')",
    "alternative": "",
    "group": "Block & Edge Setup",
    "image": "assets/cfop_oll/oll-3-4.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Ua",
    "name": "Ua Perm",
    "notation": "(R U R' U) R' U' (R2 U' R') U R' U R",
    "alternative": "M2 U M U2 M' U M2",
    "group": "Edges Only",
    "image": "assets/cfop_pll/pll-1-1.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Ub",
    "name": "Ub Perm",
    "notation": "R' U R' U' (R' U') R' U (R U R2)",
    "alternative": "M2 U' M U2 M' U' M2",
    "group": "Edges Only",
    "image": "assets/cfop_pll/pll-1-2.png"
  },
  {
    "kind": "PLL",
    "label": "PLL H",
    "name": "H Perm",
    "notation": "M2 U' (M2 U2 M2) U' M2",
    "alternative": "",
    "group": "Edges Only",
    "image": "assets/cfop_pll/pll-1-3.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Z",
    "name": "Z Perm",
    "notation": "M' U' (M2 U') (M2 U') M' U2 M2",
    "alternative": "M' U M2 U M2 U M' U2 M2",
    "group": "Edges Only",
    "image": "assets/cfop_pll/pll-1-4.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Aa",
    "name": "Aa Perm",
    "notation": "x (R' U R') D2 (R U' R') D2 R2 x'",
    "alternative": "x L2 D2 L' U' L D2 L' U L'",
    "group": "Corners Only",
    "image": "assets/cfop_pll/pll-2-1.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Ab",
    "name": "Ab Perm",
    "notation": "x R2 D2 (R U R') D2 (R U' R) x'",
    "alternative": "x' L2 D2 L U L' D2 L U' L",
    "group": "Corners Only",
    "image": "assets/cfop_pll/pll-2-2.png"
  },
  {
    "kind": "PLL",
    "label": "PLL E",
    "name": "E Perm",
    "notation": "x' (R U' R') D (R U R') D' (R U R') D (R U' R') D' x",
    "alternative": "x' L' U L D' L' U' L D L' U' L D' L' U L D",
    "group": "Corners Only",
    "image": "assets/cfop_pll/pll-2-3.png"
  },
  {
    "kind": "PLL",
    "label": "PLL T",
    "name": "T Perm",
    "notation": "(R U R' U') R' F (R2 U' R') U' (R U R' F')",
    "alternative": "",
    "group": "Adjacent Swap",
    "image": "assets/cfop_pll/pll-3-1.png"
  },
  {
    "kind": "PLL",
    "label": "PLL F",
    "name": "F Perm",
    "notation": "R' U' F' (R U R' U') R' F (R2 U' R') U' (R U R') U R",
    "alternative": "",
    "group": "Adjacent Swap",
    "image": "assets/cfop_pll/pll-3-2.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Jb",
    "name": "Jb Perm",
    "notation": "R U R' F' (R U R' U') R' F (R2 U' R')",
    "alternative": "",
    "group": "Adjacent Swap",
    "image": "assets/cfop_pll/pll-3-3.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Ja",
    "name": "Ja Perm",
    "notation": "x R2 (F R F' R) U2 (r' U r) U2 x'",
    "alternative": "x R2 F R F' R U2 r' U r U2",
    "group": "Adjacent Swap",
    "image": "assets/cfop_pll/pll-3-4.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Ra",
    "name": "Ra Perm",
    "notation": "(R U' R' U') R U R D (R' U' R D') R' U2 R'",
    "alternative": "",
    "group": "Adjacent Swap",
    "image": "assets/cfop_pll/pll-3-5.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Rb",
    "name": "Rb Perm",
    "notation": "(R' U2 R U2) R' F (R U R' U') R' F' R2",
    "alternative": "R2 F R U R U' R' F' R U2 R' U2 R",
    "group": "Adjacent Swap",
    "image": "assets/cfop_pll/pll-3-6.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Y",
    "name": "Y Perm",
    "notation": "F (R U' R' U') R U R' F' (R U R' U') R' F R F'",
    "alternative": "",
    "group": "Diagonal Swap",
    "image": "assets/cfop_pll/pll-4-1.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Na",
    "name": "Na Perm",
    "notation": "(R U R' U) R U R' F' (R U R' U') R' F (R2 U' R') U2 R U' R'",
    "alternative": "",
    "group": "Diagonal Swap",
    "image": "assets/cfop_pll/pll-4-2.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Nb",
    "name": "Nb Perm",
    "notation": "(R' U R U') R' (F' U' F) R U (R' U' R U') f R f'",
    "alternative": "R' (U R U' R') F' U' F R U R' F R' F' R U' R",
    "group": "Diagonal Swap",
    "image": "assets/cfop_pll/pll-4-3.png"
  },
  {
    "kind": "PLL",
    "label": "PLL V",
    "name": "V Perm",
    "notation": "(R' U R' U') R D' R' D R' (U D' R2 U' R2 D R2)",
    "alternative": "",
    "group": "Diagonal Swap",
    "image": "assets/cfop_pll/pll-4-4.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Ga",
    "name": "Ga Perm",
    "notation": "R2 (U R' U R') U' R U' R2 (D U') R' U R D'",
    "alternative": "R2 U R' U R' U' R U' R2 (U' D) R' U R D'",
    "group": "G Perms",
    "image": "assets/cfop_pll/pll-5-1.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Gb",
    "name": "Gb Perm",
    "notation": "D R' U' R (U D') R2 U R' U (R U' R U') R2",
    "alternative": "R' U' R (U D') R2 U R' U R U' R U' R2 D",
    "group": "G Perms",
    "image": "assets/cfop_pll/pll-5-2.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Gc",
    "name": "Gc Perm",
    "notation": "D R2 (U' R U' R) U R' U R2 (D' U) R U' R'",
    "alternative": "R2 U' R U' R U R' U R2 (U D') R U' R' D",
    "group": "G Perms",
    "image": "assets/cfop_pll/pll-5-3.png"
  },
  {
    "kind": "PLL",
    "label": "PLL Gd",
    "name": "Gd Perm",
    "notation": "R U R' (U' D) R2 U' R U' (R' U R' U) R2 D'",
    "alternative": "",
    "group": "G Perms",
    "image": "assets/cfop_pll/pll-5-4.png"
  }
];

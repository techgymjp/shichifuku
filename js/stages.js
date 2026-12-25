// tools/make-stages.js が書き出したファイル。par は強化なしの最短手数（ソルバーで検証済み）。
(function (root) {
  const STAGES = [
    {"map":[".pTp","...T",".pT.","...."],"gods":["daikoku"],"par":1,"base":40},
    {"map":["..pp",".p..","T..p","T.p."],"gods":["daikoku"],"par":2,"base":40,"tip":"walk"},
    {"map":["pp..",".p..","p..W","fW.W"],"gods":["daikoku","ebisu"],"par":2,"base":40},
    {"map":["f..m.",".m...",".m.ma","TmT.."],"gods":["daikoku","ebisu"],"par":2,"base":35,"tip":"chain"},
    {"map":["hhTa.","T..m.",".....",".T.pT","T.m.."],"gods":["daikoku","ebisu","hotei"],"par":3,"base":35},
    {"map":[".m.ee",".p...","..TT.",".T..e",".TTe."],"gods":["daikoku","hotei","jurojin"],"par":3,"base":35},
    {"map":["W...T","T....",".ff..","Wf.W.","i.eW."],"gods":["ebisu","jurojin","fukurokuju"],"par":3,"base":30},
    {"map":[".h...","....T",".haT.","h.p..","fm.mT"],"gods":["daikoku","benzaiten","hotei","fukurokuju"],"par":4,"base":30},
    {"map":["...hs",".svh.",".s..T","TT..T","....T"],"gods":["ebisu","hotei","bishamon"],"par":3,"base":30},
    {"map":["s..hB",".h.T.","..h..","...p.","..Tm."],"gods":["daikoku","hotei","bishamon"],"par":3,"base":30,"tip":"ghost"},
    {"map":["uaau.","..WT.","...f.",".Wm..",".W.mf"],"gods":["daikoku","ebisu","benzaiten","jurojin"],"par":4,"base":25},
    {"map":[".f.f.","..e.h","T.h.h",".Th.T",".B.sT"],"gods":["ebisu","hotei","fukurokuju","bishamon"],"par":4,"base":25},
    {"map":["..T...","Tv..mm","..m.mT","T.effa",".T...."],"gods":["daikoku","ebisu","hotei","jurojin","bishamon"],"par":5,"base":25},
    {"map":["i...W.",".is.a.","s..upW","W.fm.W",".Bf.p."],"gods":["daikoku","benzaiten","fukurokuju","jurojin","bishamon"],"par":5,"base":25},
    {"map":["ffp.T.","ff...T","Tv.am.","..Baaf","...B.."],"gods":["daikoku","ebisu","benzaiten","hotei","bishamon"],"par":5,"base":20},
    {"map":[".a..u","..mWa","Wu.mf","...m.","aWa..",".f.hW"],"gods":["daikoku","ebisu","hotei","fukurokuju","benzaiten"],"par":5,"base":20},
    {"map":["Tf..u",".ef..","i.mTa","s...T","TB.m.","..af."],"gods":["daikoku","ebisu","benzaiten","jurojin","fukurokuju","bishamon"],"par":5,"base":20},
    {"map":[".W...f","ffW...","f....W","hvfmWp",".W.fa.","s.sW.."],"gods":["daikoku","ebisu","hotei","jurojin","benzaiten","bishamon"],"par":6,"base":20},
    {"map":["..f..f","ThhT..","h..B..","T..p.m","...imm",".aTTfT"],"gods":["daikoku","ebisu","hotei","fukurokuju","benzaiten","bishamon"],"par":6,"base":15},
    {"map":["...ff.","fWpf..",".We.mf","WW.mWf",".h....","..e.i."],"gods":["daikoku","jurojin","ebisu","hotei","benzaiten","fukurokuju","bishamon"],"par":6,"base":15},
    {"map":["T..T.h","...ehh","Ts.u..",".B...T","Baa.m.","..mT.a"],"gods":["daikoku","jurojin","ebisu","hotei","benzaiten","fukurokuju","bishamon"],"par":6,"base":15},
    {"map":[".Wm.ma","f.W.mf","..fW..","Wss.e.","..u..h","..T..."],"gods":["daikoku","jurojin","ebisu","hotei","benzaiten","fukurokuju","bishamon"],"par":7,"base":10},
    {"map":["...fua","p.TuT.","....T.",".amaa.","Bf..T.","B...vs"],"gods":["daikoku","jurojin","ebisu","hotei","benzaiten","fukurokuju","bishamon"],"par":7,"base":10},
    {"map":["...WTT","pmfB.v","m.WB..",".mf...","fua.iB","..uTh."],"gods":["daikoku","jurojin","ebisu","hotei","benzaiten","fukurokuju","bishamon"],"par":7,"base":5}
  ];
  if (typeof module !== 'undefined') module.exports = STAGES; else root.STAGES = STAGES;
})(typeof window !== 'undefined' ? window : globalThis);

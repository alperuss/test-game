/* The house of the day: the same one for everybody, without a server. Day 0 is 1 January 2026, a Thursday.
   LIST and NAMES are made by tools/daily-make.js; the list holds whole weeks, so that Monday stays easy when it starts again.
   A line: floors with the solution (old tenants in capitals, '.' empty, '#' no flat); l lift, a air shaft, b thick floor, y who
   stays outside; fewest drags; number of the name. The solution is in the file: whoever looks it up has only cheated himself. */
const Daily = (function () {
  'use strict';
  const NAMES = 'Kırık cam,Son dakika golü,Uzatma dakikaları,Penaltı,Patlak top,Krampon,Tatlı uyku,Beş dakika daha,Kalın perde,Yorgan altı,Kulak tıkacı,Üç yastık,Hamsi tava,Açık pencere,Kılçık,Bol limon,Beyaz çarşaf,Kırk mandal,Çamaşır ipi,Lavanta,Tek çorap,Dokuz can,Mırıltı,Boş mama kabı,Yumak,Kapı önü kedisi,Kırık tel,Bozuk akort,Uzun hava,İnce saz,Bir türkü daha,Halay,Kırmızı mendil,Topuk sesi,Pullu şal,Altın terlik,Köstekli saat,Eski toprak,Radyo cızırtısı,Bizim zamanımızda,Nane şekeri,Sardunya,Taşan saksı,Su faturası,Yedi saksı,Begonvil,Perdeli ayak,Küçük göl,Sarı gaga,Nilüferli,Saçaklı kilim,Uçan halı,Kök boya,Pat pat,Boşboğaz,Bir daha söyle,Yeşil tüy,Ay çekirdeği,Gömülü kemik,Sallanan kuyruk,Dikkat köpek var,Islak burun,Kayıp emzik,Çıngırak,Pışpış,Sallanan beşik,Kedi ile tava,Tavaya bakan kedi,Kedinin payı,Kokulu çarşaf,Balık ile sabun,Rüyada gol,Kaçan uyku,Zorla konser,Türkülü yastık,Gümbür gümbür,Dede ile golcü,Topuklu ninni,Tavan sallanır,Bitmeyen düğün,Sabaha kadar,Şıpır şıpır,Damla hesabı,Islak halı,Yumuşak iniş,Golcü papağan,Papağan havası,Kuş söyler teyze oynar,Balıkçı köpeği,Bir kokla bin havla,Havlayan ninni,Tüylü ninni,Beşik havası,Islak kedi,Kurumayan çamaşır,Cızırdayan damla,Halıda halay,Kedi köpek gibi,Topu kim kaptı,Biri ağlar biri güler,Kuş yuvası,Uykusuzlar,Parmak ucunda,Çarşafta pati izi,Bozuk asansör,Dört kişilik asansör,Asansör aynası,Zemin kata basma,Kapıyı tutar mısın,Beton yorgan,Sağlam zemin,Kalın taban,Yarım metre beton,Dipsiz kuyu,Dedikodu bacası,Kulaktan kulağa,Mutfak penceresi,Kapıda kalan,Bir kişi fazla,Dolu ev,Park bankı,Nefes nefese,Yüz basamak,Bulutlara yakın,Kaçıncı kattayız,Kiralık daire,Yankılı oda,Eşyasız daire,Huzur,Güler yüz,İyi geceler,Komşu hatırı,Ödenmemiş aidat,Çay demledim,Sabır taşı,Bir tabak börek,Ödünç merdiven,Ödünç şeker,Merdiven boşluğu,Çifte kilit,Ev alma komşu al,Yönetici kim,Yanlış zil,Misafir terliği,Dolu ayakkabılık,Posta kutusu,Merdiven lambası,Hoş geldiniz,Güle güle oturun,Kapı paspası,Yedek anahtar,Altın günü,Taşınma günü,Eski koltuk,Gıcırdayan kapı,Kömürlük,Akan çatı,Balkon sefası,Mahalle bakkalı,Kısık sesle,Lütfen kapıyı çekin,Uzaktan akraba,Geçmiş olsun,Kolay gelsin,Tencere kapak,Sessiz sakin,Selam sabah,Duvarın kulağı'.split(',');
  const LIST = `
dmW/gw#/gom b01 7 80
c#/fs/md/mD  6 127
Hc/Dm/pd/hf  6 66
#kS/cgs/fpd l0 7 72
kK/g#/dm  4 77
#f/kw/dM  4 79
xm#/Fss/gMm  6 88
#c/kf/pd/Dp  6 85
#c/dm/gf/pd/dP b21 8 124
dm/Km/pd/gg  7 76
hk#/wpd/Wgg  7 83
c/c/f/l/l  5 69
s#/mm/kS  4 74
#.#/wmE/okk l0 5 108
sss/#w#/moW  6 82
#P/Dm/pw/wo/os b20 7 102
wX/of/md/md  7 95
mdD/sc./dFp  6 68
ff/lC/lf  5 70
ks#/Gmm  4 71
mds/Mdk l1 5 105
kc/pd/#f/mD  6 126
Cdm/cg#/fhh  7 96
#s/sK/dp/gw/so b30 8 101
m#/kw/go/Dm/Pd  7 121
f/f/l/S/k  4 123
#kc/mdF  4 67
mWk#/soss b02 6 110
#cx/hCg/wfF  6 97
kw#/pWd/goP  6 87
w.Dm/ogdm a1 6 116
Dm/cs/pd/fg  7 73
ss/m#/Md  4 125
w#/.l/Fw  3 94
mm/ks/kM  5 0
#Kw/.pd/Hgg  5 84
xC#/gcl/Ffw  6 93
md/wP/og/sg  7 81
x#/FW/wo/ox/dm  7 89
Ks/gk  3 75
#k/cK/cg/fg  6 36
sss/#k#/kpD  6 86
#k#/sdm/Sdm l0 6 107
#ww/koo/dmE  7 92
#m/dm/dm/gW/ho  8 78
css/mD#/fpd  7 11
sk#/Mgm  4 8
mwm#/Soss b02 6 112
c#/cm/cm/fk l0yd 7 119
mdh/Dph/ggw l1 8 104
kh/pd/#f/dp  7 33
p#/mD/kw/go/pD  7 100
#s/cX/cs/md/fg  8 90
f/L/m/k  3 19
swk/Mom b02 5 109
md#/Wpd/oDp  6 47
mdD/c.#/fPd  5 22
#kH/hpd/wgG  6 44
wm/ox/wG/of  7 58
dm/Pw/wo/os  7 55
ss/K#/km  4 30
mw/ko/Dm  5 5
#k/lg/wL/wg  6 41
sK#/wpD/opp  6 2
#k#/sgs/.pD  5 38
#kw/Wmo/oeM b01 6 111
wkc/owc/gOf a0 8 113
#Md/mmg  4 27
l/w/S/k/k  4 122
Xf/Fw/dm/dm  6 13
mDd/.P#/sgs  5 35
#mD/fdp/wgg l0 7 106
c#/fs/sk/Dp/Pd b10 7 24
cx#/cFh/fgw  7 52
#kk#/Dddm  5 32
f/f/l/l/w  5 16
wf/ow/#O/ll a0 6 115
s#/ss/kw/gO  6 49
#c/kc/kF/dm/pd  8 21
#k#/fpd/lgg l0 7 57
cdm/fg#/Shh  7 10
c#/mD/f.  3 29
mk#/sss b01 5 7
sks/mDm  5 4
kw/ko/Pd/Dp  6 46
#C/ff/wk/Dp  5 43
k#/gf/gf/Lw  6 18
#lk/dwp/gPg  7 54
#c/mc/kf  5 15
k./Dm/gk  4 40
#x/wG/of/Ff  5 60
hmd/hdP/wgg l0 8 51
mdm/#p#/sgP  6 26
dM/ls/ws/pd  7 34
#w/ko/gs/pd/dP b11 8 1
f/l/S/k  3 12
#kW/mdo  4 48
Ks#/gks/gPd  6 37
f#/fL/fw/lo  6 45
ws/ok/#g/sg  7 9
#kx/fgF/wgg  7 98
ck#/fpd/.gg b10 7 23
dm/g#/g.  4 31
s#/kC/kf  4 6
mm/sk/Sk  5 28
ddms/GpDk l2 6 56
Dmd/ws#/oss  7 42
wf/ok/Sk/dp  7 3
k#/gH/gl/hw/mE  7 99
ff/kS  3 14
#wm#/soss b02 6 133
#./Dm/pd/gg  5 39
#k#/dpf/Gpf  6 144
ldm/wgf/wgF l0 8 20
cck#/ffdm l1yd 7 118
ws/ox/wF/og  7 59
#s/mm/mD  4 155
km#/sss b00 5 0
#kc/dpc/pdf b11 8 25
wf/ol/Fw  5 130
W#/md/sw/sO/dp  7 166
c#/cs/fk/dp  7 141
#w/ko/Gw/go/dm  8 152
#.c/dMf  3 163
dm/Gh/#h/Mw  5 53
k#/pd/Hg/.g  5 50
hx#/wgC/wFf  6 61
#k/sg/dp/Pd  6 138
Kmd/ws#/omD  6 149
#k/sg/Dp/sw/so b20 8 160
Km#/kss  4 135
sK/k#/gs  4 146
#Mw#/mmos l1 5 157
k#/dm/pd/gg  7 132
#kh/dpH/ggw  7 143
#w/ko/dm/pd  7 154
scW/kcs/dmf a1 8 114
md/kg/gg b00 6 129
#s/md/S.  3 165
fc/lX/lG/lf  6 103
#mm/WMk/osk  6 140
kf#/pWd/gwg  7 151
p#/md/Dp/kh/dM  7 162
ck#/cgs/fpd l0 8 137
f/l/l/M/k  4 148
#sk/mmG  4 159
ks/pd/#./dp b01 6 134
c#/cs/ck/fg yo 7 120
#xc/wgf/XFw  6 145
Ddm/cp#/fgs b00 7 156
wk#/opD/mDg  6 131
km/Dm  3 167
#s/mm/Fk  4 142
mmDk/ssgG  6 153
#w/so/kS/pd/pD  7 128
md/sK/dp/gg  7 164
wws/oo#/mmm b10 8 139
w#/os/md/Sg/dp  8 150
s/s/k/g  4 161
W#/kf/hW/hw  5 136
kCk#/dfdm  6 147
md/mg/kG  5 158
ks/pd/#f/dp  7 72
w#/ok/dp/dm b21 7 80
#x/wG/of/md/md  8 127
m#/ss/Dm  4 102
wf/ok/Fk  5 82
#k#/dpK/gpg b11 6 77
#k/fL/fg/lg  6 69
cmd/FwW/moo a0 7 116
k#/gs/pd/Dp/Dp  7 124
#ss/wdm/oGm l0 7 108
#s/sk/Fk  4 71
sk#/Mdm  4 74
f#/wW/Md/dp  5 79
kc#/Kfk/gdP  6 66
#Hk/hdp/wGg  6 83
dm/cH/pd/fg  7 96
#w/ko/Gw/ko/dm  8 121
#m/ss/Mk  4 126
wLf#/olff b02 6 94
pdm/SP#/kpd l0 6 105
s#/kC/gc/gf  6 68
ws/ox/#F/sg  6 88
mdm/#g#/shs  7 101
#w/Wo/ow/ko/pd  8 85
f/f/l/M/k  4 123
mD/w#/o.  3 81
#ws#/moWm  5 73
#k#/fpd/Flg b11 6 110
#s/ss/md/Dp/gg  8 87
#m/mk/cg/fg b10yo 7 117
m#/xw/fo/Gw/Go  7 90
kmD/gmg l0 5 107
#s/sk/Sg  4 76
dm/Ws/os  5 11
wk/og/dp/Pd b10 7 112
ss#/wkS/Opd  6 125
#md/lWg/wDp  6 78
hcw/kWo/Gof a1 7 113
#md/mDg  4 36
#m/ss/kS  4 0
#sk/.Dp/sgg  6 75
kEm/gf#/glL  6 63
#w#/kow/dmo l1 7 104
x#/gf/gl/Fw  6 95
w#/o./dm/Dm/pd  7 100
c/c/f/k  4 67
m#/ss/Fk  4 8
kWkw/podO b02 6 109
fw/So/xw/Xo  6 89
#w#/kok/dmd  7 47
ck#/fpd/pgg b10 8 1
#h/dm/gW/hw/Me  7 65
f/k/g/g/g  5 122
Lf/m#/kf  4 70
hx#/hgh/wFF  6 58
#cf/Dcm/pfd b02 7 86
dmw/dmo/dmS a1 8 115
ws/ok/dp/pD b10 7 111
ck#/Sgs/fpd l0 7 22
#c.#/dfMd  4 33
Dm/gl/gw  5 44
Emm/#k#/sgs  6 62
dPm/gW#/pdf  6 55
#wk/dop/gWg  7 5
wm/ox/#f/mG  6 30
sw/ko/gs/pd b11 8 41
Ks#/kmm  4 27
#m/ck/Fg  4 2
f#/ff/wK/ok a0 6 114
mmd/SDp/kgg l0 7 38
s#/Sk/md/md/dp  8 35
sw/ko/dm/dM  7 49
kwm/go#/sss b10 8 10
.#/Md/kg  3 32
f/l/S/k/k  4 19
#c#/ccl/Ffw  6 93
#f/xW/Fo/gl  5 16
#kf/dpW/ggw  7 13
hmD/wmd/kmd a0 8 84
#w/so/Dm/ws/pd  8 46
m/m/k/g  4 29
#m/dm/Gw/go  6 43
fk#/lpd/lpD l0 7 57
w#/o./wS/ok  5 7
#kf/dpl/pDw l1 7 18
hk/wg/dp/gg b10 8 52
#c/dm/Dm/wc/of  8 24
#kk/mdd  5 4
#m/ss/Sk  4 26
md/fg/wG  5 40
hch/kf#/pDd  7 21
xk#/Fgh/ggw  7 98
skK/#g#/mdm  6 1
#c/dM/pd/hc/hf  8 54
Ks/k#/dm  4 34
#sC/mmf  4 15
mkw#/Ssos b01 6 48
Dm/gs/pd/gg  7 37
#k#/sgs/Dpp  6 9
#kl/dpw/ggw l1 8 45
k#/gf/gl/hl/Me  8 64
m#/ss/mD  4 31
mD/mg/mh  5 51
k#/dm/kk/Pd  6 56
x#/gh/gh/Fw/gw  8 60
#k/cg/fg/wg yd 7 119
kw/ko/Pd/dp b20 7 42
#kc/dpf/ggw l1 8 12
#mK/ssk  4 6
KfW/gkk  4 3
dm/Gk/#g/mg  6 28
dmh/dmw/dmS a1 8 53
hwh/ko#/pDd  7 50
xk#/ggc/Fgf  7 97
md/Sc/md/kf  7 23
#ml#/sFss  5 20
#f/kf/Gl  4 17
ww#/oMd/ddp  7 133
mwm/#o#/sss b11 7 144
mdWw/mdgo a1 7 39
#k#/sgs/dpd  7 155
fk#/lpd/wgg l0 8 14
sk#/Mkm  4 130
s#/mm/dM  4 166
kf/gw/Hw  5 141
#s/Md/sg/dp/gg  8 152
x#/gc/gf/Fw  6 59
#s/sk/cg/fg b10 7 25
c#/dm/fk/Pd/pD  7 163
f/L/s/s/k  4 138
.#/dM/gc/gf  5 149
fmD/kmd l0 5 160
kW#/pdf/dPw l1 6 135
#wm/wOk/omg a0 7 146
scs/kf#/pdd b11 8 157
Kw/ko/dm/pd  7 132
#cs/mfM  4 143
#mk#/ssKs  5 154
#x/lg/wg/wF  6 61
#wk/dWp/gog  7 129
fw/ko/gS/gf  7 165
cdm/gFw/Fgo a0 7 140
k#/pd/gC/sf/sf b20 8 151
ss#/dMm l1 4 162
dM/kc/#f/kk  6 137
#wM#/somm l0 5 148
kh#/phD/Gwg  6 159
#pc/dmc/pDf  7 134
#x/mf/mG/ww/Oo  7 145
dwm/go#/dEm  7 99
#sK/mm.  3 156
fk/lG/lg  5 131
c#/fc/kF/pd  6 167
swW/#o#/mmD  5 142
s#/md/sg/mD/dp  8 153
ck#/fpd/lgg l0 8 103
cmm/md#/Fgs  7 128
Kf/ll  3 164
c#/cw/fo  5 139
ww/Oo/fM/kk a0 6 150
#k/md/dp/gg/gK  8 161
#wk/dop/Pdg b11 7 136
#w/mo/kS/gm  6 147
dmm/GSw/.so  6 158
#f/kl/kM  4 69
md/s#/dM  4 80
cc/Ff/#k/kg  6 127
x#/Ff/gf/gl  6 88
#k#/dpc/ggf l1 7 108
#ww/koo/pdd  8 85
ws/oK/md/dp  7 72
#mk#/kMgk  5 126
m#/ss/Sk  4 74
wws#/oomm b02 7 110
#h/xh/gw/gw/Fw  8 83
wk#/odm/Edm  7 92
k#/gs/pd/pD  6 102
#cm/Kfk/gMd l0 6 105
md#/Mgm  4 77
mm/Fk/sg  5 71
sdM/sk#/kpd l0 7 107
mw/wo/Ow/ko  7 82
k#/Lw/pd/gg/wg b30 8 94
#w/ko/dm/dm  7 79
wC#/ock/mfd  7 66
dm/G#/.s  3 101
f/L/s/k/g  4 124
dxm/gF#/gg.  6 90
p#/md/Wg/og/dp  8 121
kc/pd/#c/kf  7 68
#c/fS/kf/pd/gg b10 8 76
kwc/Woc/ogf a0 8 116
ss/Fk  3 0
mdD/#g#/shs  6 96
#k#/hgw/Hgw  6 84
md#/Dpl/ggw l1 7 104
wm/ox/#g/mF  6 95
md/mD/sw/so  7 73
#ks/sgs/dpd b12 8 112
ss/sk/Mk  5 11
#k/ck/fG  4 67
m#/dm/Gw/go  6 81
#cp/mcd/dfP  7 87
#.#/dmk/Dmg l1 5 106
Wk#/dph/ggw  7 78
cks/dp#/fss b11 8 109
m#/mD/kk  4 125
sCk#/Mfkm  5 22
#w/mo/wM/oS  5 47
smwd/ssOg a0 7 113
dm/gc/pD/gf  7 86
c#/fx/lg/lC/lf  8 97
kw#/pod/gwg b11 8 100
#km/sgS  4 75
mm#/dMs l1 4 33
wsk/oMm b02 5 111
`.trim().split('\n');
  /* What is new in it for somebody who has not come that far in the streets: the late things first. */
  const NEWS = {
    spare: 'Herkese yer yok. Bu gece biri dışarıda kalacak.', e: 'Defne müzikle uyur. Gürültü istemez.', shaft: 'Aydınlık iki yana da taşır: gürültü iner, koku çıkar.',
    x: 'Karabaş balık kokusu alınca havlar.', p: 'Paşa gürültü duyunca şarkı söyler.', h: 'Bekir’in halıları gürültüyü yutar.', slab: 'Kalın betondan ne ses geçer ne koku.',
    o: 'Vakvak’ın tepesine su damlamalı.', w: 'Nermin Hanım’ın suyu bir alt kata damlar.', g: 'Hüsnü Dede gürültü olmadan uyuyamaz.', d: 'Şükran Teyze müziği duydu mu oynar. Ayak sesi alta iner.',
    lift: 'Asansörün öbür yanına müzik geçmez.', m: 'Selim çalınca bütün kat dinler.', c: 'Tekir balık kokusu olmayan evde oturmaz.'
  };
  const SAY = [
    ['Pazartesi. Yormayan bir ev seçtim.', 'Pazartesi. Isınma turu, küçük bir ev.', 'Pazartesi. Hafta başında kolay gelsin.'],
    ['Salı sallanır derler. Bakalım kim sallıyor.', 'Salı. Dünkünden biraz çetin.', 'Salı. Şimdi biraz ciddileşelim.'],
    ['Çarşamba. Haftanın ortası, işler karışıyor.', 'Çarşamba. Çayını al, öyle başla.', 'Çarşamba. Kolay görünür, değildir.'],
    ['Perşembe. Gelişi çarşambadan belliydi.', 'Perşembe. Bugün komşular nazlı.', 'Perşembe. Acele eden iki kere taşır.'],
    ['Cuma. Hafta biter, komşu derdi bitmez.', 'Cuma. Herkes evde, herkes şikâyetçi.', 'Cuma. Bunu ilk seferde çözene bravo.'],
    ['Cumartesi. Vaktin var, bu ev de vakit ister.', 'Cumartesi. Zor ev, güzel uyku.', 'Cumartesi. Önce bak, sonra taşı.'],
    ['Pazar. Haftanın en zor evi. Çayını koy.', 'Pazar. Bunu çözen binaya yönetici olur.', 'Pazar. Takılırsan bekçi kapıda.']
  ];
  const mod = (a, n) => ((a % n) + n) % n;
  /** 0 Monday .. 6 Sunday */
  const weekday = (day) => mod(day + 3, 7);
  /** Number of the day on the player's own calendar. Counted in UTC, so that no day is lost when the clocks change. */
  const today = (date) => { const d = date || new Date(); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 86400000); };

  function has(level, what) {
    return what === 'spare' ? !!level.spare : what === 'shaft' || what === 'lift' ? level[what] !== undefined : what === 'slab' ? !!level.slabs : (level.who + level.rows.join('')).includes(what);
  }
  /** The house of a day. reached: number of the last house in the streets the player has come to; what he knows from there is
      not introduced again. met: what houses of earlier days have introduced to him. Without both everything counts as new. */
  function level(day, reached, met) {
    const [plan, extra, par, name] = LIST[mod(day, LIST.length)].split(' '), rows = plan.split('/'), v = { name: NAMES[+name], rows: rows.map((r) => r.replace(/[a-z]/g, '.').toLowerCase()) };
    extra.replace(/l(\d)|a(\d)|b(\d)(\d)|y(\w)/g, (all, lift, shaft, r, c, out) => { if (lift) v.lift = +lift; if (shaft) v.shaft = +shaft; if (r) v.slabs = [[+r, +c]]; if (out) { v.spare = 1; v.who = out; } });
    v.who = [...plan.replace(/[^a-z]/g, '') + (v.who || '')].sort().join(''); v.sol = plan.replace(/\//g, '').replace(/#/g, '.').toLowerCase(); v.par = +par;
    const first = (what) => LEVELS.findIndex((q) => q.card === what) + 1, card = Object.keys(NEWS).find((k) => has(v, k) && !(met || []).includes(k) && first(k) > (reached || 0) && (reached || first(k) > 10));
    const lines = SAY[weekday(day)]; v.say = card ? NEWS[card] : lines[mod(Math.floor((day + 3) / 7), lines.length)]; if (card) v.card = card;
    return v;
  }
  return { level, today, weekday, count: LIST.length };
})();

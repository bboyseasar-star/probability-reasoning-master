const id=4,title='確率で比べて説明しよう',goal='数え方を根拠に、どちらが起こりやすいか説明しよう。',courses=['総合練習','くじとゲームの確率','発展練習'],types=['結果のまとめ方','くじの順番','印のある札','ゲームの公平さ','じゃんけん'];
function compare(text,l,r,a,n,b,m,why,bad1,bad2,exp,h1,h2){
 let result=a*m>b*n?'前者':a*m<b*n?'後者':'同じ',labels=['前者','後者','同じ'];
 let v=q(text+' 前者「'+l+'」と後者「'+r+'」の起こりやすさを比べよう。',[prob(a,n,'前者「'+l+'」の確率'),prob(b,m,'後者「'+r+'」の確率'),choice('起こりやすいのは？',result,...labels.filter(x=>x!==result)),choice('根拠になる考え方',why,bad1,bad2)],`${exp} 前者は${n}通り中${a}通り、後者は${m}通り中${b}通り。${result==='同じ'?'確率は等しい。':result+'の方が起こりやすい。'}`,h1,h2);
 v.predict=true;return v
}
function lottery(n,k){
 let base=`${n}本中${k}本が当たり。Ａ、Ｂの順に１本ずつ戻さずに引く。結果を見る前に考える。`,v=compare(base,'Ａが当たる','Ｂが当たる',k*(n-1),n*(n-1),k*(n-1),n*(n-1),'当たりの番号を決め、もう１人の候補を数える','残りの本数だけで判断する','必ず１人だけが当たると考える',`当たる人のくじは${k}通り、相手のくじは${n-1}通り。順番を逆にしても変わらない。`,'同じ当たりにも番号を付けよう。','Ｂが当たり１番を引いた場合、Ａが引けるのは何本？');
 v.extra=`Ａが当たったと分かった後は、残り${n-1}本のうち当たり${k-1}本。Ｂの確率は ${rat(k-1,n-1)} になる。`;return v
}
function rps(f=0,x=2,y=3){
 const hands=n=>paths(['グ','チ','パ'],n),wins=s=>{let a=new Set(s);if(a.size!==2)return 0;let winner=[...a].find(h=>a.has({グ:'チ',チ:'パ',パ:'グ'}[h]));return count([...s],v=>v===winner)};
 const event=s=>[wins(s)===0,wins(s)>0,wins(s)===1][f];
 return compare('全員が独立にグー・チョキ・パーを同じ確率で出す。'+['あいこになる','勝敗が決まる','１人だけ勝つ'][f]+'場合を考える。',x+'人',y+'人',count(hands(x),event),3**x,count(hands(y),event),3**y,'人を区別し、出た手の種類と人数を調べる','手の種類だけで各場合を等確率とする','人数が増えるたびに、あいこの確率は必ず増えるとする',y===4?'４人のあいこは全員同じ３通りと３種類すべてが出る３×６×２通り。３人では３＋６通り。':f===2?'３人で１人だけ勝つのは、勝つ人３通りと勝つ手３通り。２人は異なる手で決まる。':'２人のあいこは３通り。３人では全員同じ３通りと全員違う６通り。','全員同じ手のほかに、あいこになるのは？','手を出す人を区別して、すべての組を数えよう。')
}
function standard(){
 let n=int(4,6),k=int(1,n-1),a=int(1,4),b=int(1,Math.min(4,6-a)),back=draw()<.5,pool=pairs(seq(a+b)).filter(([x,y])=>back||x!==y),same=count(pool,([x,y])=>x<=a&&y<=a),diff=count(pool,([x,y])=>(x<=a)!==(y<=a)),t=int(2,11),u=int(t+1,12),face=pick(['表','裏']),c=int(2,3),tokens=draw()<.4,j=int(0,2),gap=draw()<.4;
 if(gap){t=int(0,4);u=int(t+1,5)}
 let fn=([x,y])=>gap?Math.abs(x-y):x+y,w=gap?'差（大きい目から小さい目を引く）が':'和が';
 return [tokens?compare('星・月・花が１枚ずつある。よく混ぜ、毎回戻して混ぜながら２回引く。','２回とも星','星と月が１回ずつ',1,9,2,9,'星と月はどちらが先でもよい','星が先のときだけを数える','同じ印は続けて出ない','星月と月星の２通りがある。','２回目にも同じ札を引けるよ。','１回目が月なら？'):
 compare(`硬貨を${c}枚投げる。`,'すべて'+face,face+'が１枚だけ',1,2**c,c,2**c,'どの硬貨が条件に合うか区別する','表の枚数の種類を等確率とする','表と裏が必ず交互に出るとする','１枚だけのときは、その１枚の位置を選べる。','それぞれに番号を付けよう。','指定の面を出す１枚を決めよう。'),
 lottery(n,k),
 compare(`星${a}枚と月${b}枚を混ぜて１枚引き、${back?'戻して混ぜ':'戻さず'}もう１枚引く。`,'２枚とも星','星と月が１枚ずつ',same,pool.length,diff,pool.length,'各札を区別し、星月と月星を両方数える','印が２種類なので２回の結果も２通りだけとする','異なる印は星月の順だけ数える',`星星は${a}×${a-(back?0:1)}通り。星月と月星は合わせて２×${a}×${b}通り。`,'印が同じ札にも番号を付けよう。','２回目に引ける枚数を確かめよう。'),
 compare('赤と青のさいころを振り、次の条件でそれぞれ勝ちとする。それ以外は引き分け。',w+t,w+u,count(dice,p=>fn(p)===t),36,count(dice,p=>fn(p)===u),36,'赤と青を区別して各条件に合う組を数える','値の種類を等確率として比べる','値が大きい方ほど出やすいと考える','赤の目を１から順に決め、条件に合う青の目を数える。','表をかき、赤の目を固定しよう。','赤と青の両方が１〜６に入る組だけを数えよう。'),(draw()<.5?rps(j):rps(j,3,2))]}
function sheet(p){
 if(p===2)return challenge();
 let n=int(4,5),k=int(1,n-1),options=[...'①②③④⑤'].slice(0,n),parents=mix(options).slice(0,2),all=pairs(options).filter(([a,b])=>a!==b).map(t=>t.join('')),base=`くじ${n}本のうち${options.slice(0,k).join('、')}が当たり。Ａ、Ｂの順に１本ずつ戻さずに引く。結果を見る前に考える。`,low=draw()<.5,d=int(0,1),rule=`ＡとＢがさいころを１個ずつ振る。${d?'差が１以内なら':'同じ目なら'}引き分け、それ以外は${low?'小さい':'大きい'}目の人が勝つ。`,
 mark=(x,y)=>Math.abs(x-y)<=d?'引':(x<y)===low?'Ａ':'Ｂ',data=dice.map(([x,y])=>''+x+y+mark(x,y)),h=count(data,s=>s.endsWith('引')),v=lottery(n,k);
 v.fields.shift();v.fields[0].label='Ｂが当たる確率';v.text=base+'Ａが当たる確率は '+rat(k,n)+'。Ｂの確率を求め、前者（Ａ）と後者（Ｂ）を比べよう。';
 return [q(base+'Ａが当たる確率は？',[prob(k,n,'Ａが当たる確率')],`全${n}本のうち当たりは${k}本。`,'先に引くのは誰？','最初はすべてのくじがあるね。'),
 q(base+'Ｂが引けるくじの枝を補おう。',[],'Ａが引いた番号を除き、残りをすべてつなぐ。','戻すかどうかに注目。','各枝の先に残るのは'+(n-1)+'本。',{kind:'tree',parents,options,labels:['Ａ','Ｂ'],correct:all.filter(s=>parents.includes(s[0])),fixed:all.filter(s=>!parents.includes(s[0]))}),v,
 q(rule+'表に勝者か引き分けを記入しよう。',[],`引き分けは${h}通り。Ａ勝ちとＢ勝ちはそれぞれ${(36-h)/2}通り。`,'行がＡ、列がＢだよ。','引き分けのマスを先に決めよう。',{kind:'game',correct:data}),
 q(rule+'「結果は３種類だから勝負がつく確率は 2/3 」という予想を検証しよう。',[num('ＡとＢの目の組は全部で何通り？',36),num('引き分けになる目の組は何通り？',h),prob(36-h,36,'勝負がつく確率'),choice('勝負がつく確率の予想は正しい？','誤り','正しい'),choice('表から読み取れる根拠は？','引き分けのマスは全体の３分の１ではない','結果の名前が３種類ある','２人の勝つ確率が違う')],`36通りのうち引き分けは${h}通り。残る${36-h}通りで勝負がつく。３種類は等確率ではない。`,'結果の名前とマスの数を分けて考えよう。','引き分けをすべて除こう。',null,table([['Ａ＼Ｂ',...seq(6)],...seq(6).map(x=>[x,...seq(6).map(y=>mark(x,y))])]))]}
function challenge(){
 let names=mix([...'ＡＢＣＤ']),n=int(3,6),r=int(2,4),vs=[...'ＡＢＣＤＥＦ'].slice(0,n),steps=paths(['表','裏'],r),end=s=>(s.length+count([...s],x=>x==='裏'))%n,goal=pick(steps.map(end)),ok=count(steps,s=>end(s)===goal),a=int(2,6),sum=pick([a,14-a]),target=rat(a-1,36),opts=mix(seq(11).map(i=>i+1).filter(s=>Math.abs(7-s)!==7-a)).slice(0,2),iso=draw()<.5,offset=int(0,5),vertices=[...'ＡＢＣＤＥＦ'],fixed=vertices[offset],dist=(x,y)=>Math.min(Math.abs(x-y),6-Math.abs(x-y)),other=[0,1,2,3,4,5].filter(x=>x!==offset),good=pairs(other).filter(([x,y])=>x<y&&new Set([dist(x,y),dist(offset,x),dist(offset,y)]).size<=(iso?2:1)).map(([x,y])=>vertices[x]+vertices[y]);
 return [q('Ａ、Ｂ、Ｃ、Ｄの札を無作為に並べる。'+names[0]+'と'+names[1]+'が隣り合う確率は？',[prob(12,24,names[0]+'と'+names[1]+'が隣り合う確率')],'全24通り。隣り合う位置３通り×左右２通り×残り２通り。','隣り合う２枚をひとまとめにしよう。','まとめた２枚の順番も変えられるよ。'),
 q('２つのさいころの和について確率が '+target+' になる和を選び、その和になる目の組の数も答えよう。',[choice('２つの目の和はいくつ？',String(sum),...opts.map(String)),num('選んだ和になる目の組は何通り？',a-1)],`36通りのうち${a-1}通りになるのは選択肢の中では和が${sum}の場合。`,'分母が36なら分子は？','赤の目を固定して青を調べよう。'),
 q(`正${n}角形の頂点を${vs.join('→')}→Ａの順に進む。Ａから硬貨を${r}回投げ、表で１辺、裏で２辺進む。最後に${vs[goal]}にいる確率は？`,[prob(ok,steps.length,'最後に頂点'+vs[goal]+'にいる確率')],`１周は${n}辺。条件に合うのは${steps.filter(s=>end(s)===goal).join('、')}。全${steps.length}通り。`,'裏の回数に注目しよう。','１周分より短くなるまで、１周分ずつ引こう。',null,polygon(vs,true)),
 q(`正六角形ＡＢＣＤＥＦの${fixed}以外から２頂点を無作為に同時に選ぶ。${fixed}と合わせて${iso?'二等辺三角形（正三角形を含む）':'正三角形'}になる確率は？`,[prob(good.length,10,(iso?'二等辺三角形':'正三角形')+'になる確率')],`全10組。条件に合うのは${good.join('、')}。`,'頂点の間隔で辺の長さを比べよう。','２点の間を短い方に何辺進むか調べよう。',null,polygon(vertices,false)),rps(0,3,4)]}
function polygon(names,arrow){
 const point=(i,r)=>[120+r*Math.sin(2*Math.PI*i/names.length),120-r*Math.cos(2*Math.PI*i/names.length)];
 return '<svg viewBox="0 0 240 240" width="230" style="display:block;margin:auto;max-width:100%"><polygon fill="#edf5ff" stroke="#4060b0" stroke-width="2" points="'+names.map((_,i)=>point(i,82).join(',')).join(' ')+'"/>'+names.map((v,i)=>{let [x,y]=point(i,102);return `<text x="${x}" y="${y+6}" text-anchor="middle">${v}</text>`}).join('')+(arrow?'<text x="120" y="133" text-anchor="middle" font-size="42">↻</text>':'')+'</svg>'}


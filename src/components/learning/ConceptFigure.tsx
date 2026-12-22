import { useId, type ReactNode } from 'react';
import type { ConceptId } from '@/data/concepts';

type Point = [number, number];
const blue = '#44dcff', gold = '#ffc45e', lilac = '#c4a4ff', white = '#f1f5f9', muted = '#94a3b8', red = '#fb8b99';
const page = '#091425';

function label(x: number, y: number, content: ReactNode, color = white, size = 13) {
  return <text x={x} y={y} fill={color} fontSize={size} fontWeight={600}
    textAnchor="middle" dominantBaseline="central" paintOrder="stroke" stroke={page} strokeWidth={3} strokeLinejoin="round">{content}</text>;
}

function line([x, y]: Point, [a, b]: Point, color = muted, dashed = false, width = 2) {
  return <line x1={x} y1={y} x2={a} y2={b} stroke={color} strokeWidth={width}
    strokeDasharray={dashed ? '5 5' : undefined} strokeLinecap="round" />;
}

function arrow(from: Point, to: Point, color = blue) {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  return <g>
    {line(from, [to[0] - 7 * Math.cos(angle), to[1] - 7 * Math.sin(angle)], color, false, 3)}
    <path transform={`translate(${to}) rotate(${angle * 180 / Math.PI})`} d="M0 0 L-12 -5 L-10 0 L-12 5Z" fill={color}/>
  </g>;
}

function dot([cx, cy]: Point, fill = white, r = 4) {
  return <circle cx={cx} cy={cy} r={r} fill={fill} stroke={page} strokeWidth={1.5}/>;
}

function polygon(points: Point[], color = blue, dashed = false) {
  return <polygon points={points.join(' ')} stroke={color} strokeWidth={1.5}
    strokeDasharray={dashed ? '5 4' : undefined} fill={color} fillOpacity={dashed ? 0.045 : 0.14}/>;
}

function plane(x: number, y: number, unit: number) {
  const p = (a: number, b: number): Point => [x + a * unit, y - b * unit];
  const grid = <>
    {Array.from({ length: 2 * Math.ceil(320 / unit) + 1 }, (_, i) => {
      const k = i - Math.ceil(320 / unit);
      const color = k === 0 ? '#607793' : '#21364e';
      return <g key={k}>
        {line([x + k * unit, 0], [x + k * unit, 212], color, false, 1)}
        {line([0, y + k * unit], [320, y + k * unit], color, false, 1)}
      </g>;
    })}
  </>;
  return { p, grid, origin: p(0, 0) };
}

function walk(s: number, home = false) {
  const { p, grid, origin } = plane(home ? 40 : 74, home ? 168 : 146, home ? 36 : 39);
  const x = home ? (s === 2 ? 4 : 2) : (s ? 4 : 2);
  const y = home ? 1 : [1, 3, -1][s];
  const turn = p(x, home ? 1 : 0);
  const end = home ? p(1.5 * x, 3) : p(x, y);
  const first = home && !s;
  return <>{grid}
    {first && <>{line(origin, p(2, 0), muted, true)}{line(p(2, 0), turn, muted, true)}
      {label(76, 186, '向右 2', blue)}{label(144, 150, '向上 1', blue)}
      {label(112, 112, '(2, 1)', blue, 16)}{label(26, 147, '起点', muted, 11)}</>}
    {home && s === 2 && <>{line(origin, p(3,3), muted, true)}{label(148, 43, '(3, 3)', muted)}</>}
    {!first && <>{arrow(origin, end, lilac)}{arrow(turn, end, gold)}
      {label(end[0], end[1] - 16, home ? (s === 1 ? '(3, 3)' : '(6, 3)') : `(${x}, ${y})`, lilac, 15)}</>}
    {arrow(origin, turn)}{dot(origin)}
    {first && label(227, 53, '向量', blue, 21)}
    {first && label(227, 78, '一次有方向的移动', muted)}
  </>;
}

function area(s: number, dissect = false) {
  const { grid, p, origin } = plane(79, 181, 50);
  const a = p(2, 1), b = p(1, 2), far = p(3, 3);
  if (!dissect && s === 2) return <>{grid}{arrow(origin, p(4, 2), gold)}{arrow(origin, a)}{dot(origin)}
    {label(162, 52, '面积为 0', gold, 17)}{label(218, 144, '同一条直线', muted)}</>;
  return <>{grid}
    {dissect && <>
      {polygon([origin, p(3, 0), far, p(0, 3)], muted, true)}
      {s > 0 && <>
        {polygon([origin, p(2, 0), a], gold)}{polygon([a, p(3, 1), far], gold)}
        {polygon([origin, p(0, 2), b], gold)}{polygon([b, p(1, 3), far], gold)}
        {polygon([p(0, 2), p(0, 3), p(1, 3), b], lilac)}
        {polygon([p(2, 0), a, p(3, 1), p(3, 0)], lilac)}
        {label(104,56,'1',lilac)}{label(204,156,'1',lilac)}
        {label(146,165,'1',gold)}{label(215,97,'1',gold)}
        {label(95,116,'1',gold)}{label(164,46,'1',gold)}
      </>}
    </>}
    <polygon points={[origin,a,far,b].join(' ')} fill={blue} fillOpacity=".23"/>
    {line(a, far, !dissect && s===1 ? blue : gold, true)}{line(b, far, !dissect && s===1 ? gold : blue, true)}
    {arrow(origin, !dissect && s === 1 ? b : a)}{arrow(origin, !dissect && s === 1 ? a : b, gold)}
    {dot(origin)}{dot(far, muted, 3)}
    {label(154,106,dissect && s !== 2 ? '?' : '3',white,19)}
    {dissect ? <>{label(154, 195,'3 格', muted)}{label(46,106,'3 格',muted)}</> :
      <>{label(89, 62, '(1, 2)', s ? blue : gold)}{label(221,145,'(2, 1)',s ? gold : blue)}
        {label(269,47,s ? '−3' : '+3',s ? gold : blue, 21)}
        {label(269,69,s ? '顺时针' : '逆时针',muted,12)}</>}
  </>;
}

function permutation(s: number) {
  const order = [[1,2,3],[2,1,3],[2,3,1]][s];
  const colors = [blue, gold, lilac];
  const x = (i: number) => 80 + i * 80;
  return <>
    {order.map((n,i) => <g key={n}>
      {line([x(i),48],[x(n-1),139],colors[n-1],false,3)}
      {label(x(i),30,n,colors[n-1],19)}{label(x(i),155,i+1,colors[i],19)}
    </g>)}
    {label(29,30,'现在',muted)}{label(29,155,'原位',muted)}{label(160,190,`${s} 个交点`,white,15)}
  </>;
}

function squares(id: ConceptId, s: number) {
  const blocks = id === '2.5';
  const cofactor = id === '1.5';
  const data = blocks ? (s === 2 ? [[1,4],[2,5],[3,6]] : [[1,2,3],[4,5,6]]) :
    cofactor ? [[2,3,0],[1,4,5],[6,7,8]] : [[1,2,3],[4,5,6],[7,8,9]];
  const picks = [[0,1,2],[1,0,2],[0,0,2]][s];
  return <>
    {data.map((row, i) => row.map((n,j) => {
      const x = 160 + 55*(j-(row.length-1)/2), y = 88 + 47*(i-(data.length-1)/2);
      const selected = cofactor ? i===0 && j===s : j===picks[i];
      const color = blocks ? (s===0 ? white : (s===2 ? i : j)===2 ? gold : blue)
        : cofactor ? selected ? gold : i===0 || j===s ? '#74859a' : blue
        : selected ? s===2 && j===0 ? red : blue : '#74859a';
      return <g key={i*3+j}>
        <rect x={x-23} y={y-19} width="46" height="38" rx="5" stroke={color} strokeOpacity=".65" fill={color} fillOpacity=".12"/>
        {label(x,y,n,color,17)}
      </g>;
    }))}
    {cofactor && <>{line([71,52],[249,52], gold, true, 1.5)}
      {line([119+55*s,12],[119+55*s,164],gold,true,1.5)}</>}
    {blocks && s===1 && line([187.5,31],[187.5,144],gold)}
    {blocks && s===2 && line([94,111],[226,111],gold)}
    {label(160,187, blocks ? ['2 行 × 3 列','左边两列，右边一列','3 行 × 2 列'][s]
      : cofactor ? ['+2 × 蓝框余子式','−3 × 蓝框余子式','0 × 蓝框余子式'][s]
      : ['1 × 5 × 9','−2 × 4 × 9','第 1 列重复'][s], !blocks && !cofactor && s===2 ? red : white, 15)}
  </>;
}

function baseHeight(s: number, cramer = false) {
  const { grid, p, origin } = plane(48, 181, 37);
  const u = p(cramer ? 2 : 3, 0), v = cramer ? p(0,2) : p(s===1 ? 3 : 0,s===2 ? 4 : 2);
  const b = p(4,1);
  const edge = cramer && s ? b : u;
  const far: Point = [edge[0] + v[0] - origin[0], edge[1] + v[1] - origin[1]];
  return <>{grid}
    {cramer && s===2 ? <>
      {arrow(origin, u)}{arrow(u, p(4,0))}{arrow(p(4,0), b, gold)}{arrow(origin, b, lilac)}
      {label(122,198,'蓝边 × 2',blue)}{label(238,163,'黄边 × ½',gold)}
      {label(196,123,'(4, 1)',lilac)}
    </> : <>
      {polygon([origin,edge,far,v])}{arrow(origin, edge, cramer && s ? lilac : blue)}{arrow(origin,v,gold)}
      {label((origin[0]+far[0])/2, (origin[1]+far[1])/2,cramer ? (s ? 8 : 4) : (s===2 ? 12 : 6),white,18)}
      {cramer ? <>{label(24,144,'2',gold)}{label((origin[0]+edge[0])/2,198, s?'4':'2',blue)}
        {s===1 && line(edge,p(4,0),muted,true)}</> :
        <>{line(p(3,0),p(3,s===2?4:2),white,true,1.4)}{label(193,s===2?105:144,s===2?'高 4':'高 2')}
          {label(103,197,'底 3',blue)}</>}
    </>}{dot(origin)}
  </>;
}

function equations(id: ConceptId, s: number) {
  if (id === '2.1' && s===2) return <>
    {['x','y','常数'].map((t,i) => <g key={t}>
      {label(145+57*i,40,t,muted)}{label(145+57*i,85,[1,1,3][i],blue,20)}
      {label(145+57*i,133,[1,0,1][i],gold,20)}
    </g>)}
    {line([230,62],[230,155])}
    <path d="M118 60h-9v98h9 M283 60h9v98h-9" stroke={white} fill="none" strokeWidth="2"/>
    {label(53,85,'x + y = 3',blue,14)}{label(53,133,'x = 1',gold,14)}
    {label(200,187,'增广矩阵')}
  </>;
  const {grid,p,origin} = plane(80,166,40);
  const system = id==='3.3';
  const horizontal = id==='3.1' && s===1;
  const parallel = system && s===1;
  const same = system && s===2;
  const solo = (id==='2.1' && !s) || id==='4.5';
  return <>{grid}
    {line(p(-.9,3.9),p(3.9,-.9),blue,horizontal,2.6)}
    {horizontal && line(p(-1.5,2),p(5,2),blue,false,2.6)}
    {id==='3.1' && s===2 && <>
      {line(p(-1.5,2),p(5,2),muted,true)}
      {label(226,74,'原来的 y = 2',muted,12)}
    </>}
    {!solo && (parallel ? line(p(1,4),p(5.75,-.75),gold,false,2.6) : same ?
      line(p(-.9,3.9),p(3.9,-.9),gold,true,3) : line(p(1,-.8),p(1,3.7),gold,false,2.6))}
    {label(48,100,horizontal?'y = 2':'x + y = 3',blue)}
    {!solo && label(234,38,parallel?'x + y = 5':same?'2x + 2y = 6':'x = 1',gold)}
    {dot(origin,muted,3)}{label(68,181,'0',muted)}{label(299,181,'x',muted)}{label(66,16,'y',muted)}
    {!parallel && <>
      {line(p(0,2),p(1,2),muted,true,1)}{line(p(1,0),p(1,2),muted,true,1)}
      {label(65,85,'2',muted,11)}{label(120,181,'1',muted,11)}
      {dot(p(1,2))}{label(151,69,'(1, 2)')}
      {same && <>{dot(p(0,3))}{dot(p(2,1))}{dot(p(3,0))}</>}
    </>}
    {id==='4.5' && s>0 && <>
      {arrow(p(1,2),p(2,1),gold)}{dot(p(2,1))}{label(194,113,'(2, 1)',gold)}
      {s===2 && <>{arrow(p(1,2),p(-.5,3.5),gold)}{arrow(p(2,1),p(3.5,-.5),gold)}</>}
    </>}
  </>;
}

function transform(s: number, eigen = false) {
  const {grid,p,origin} = plane(110,165,36);
  const start = eigen ? [p(2,0),p(0,3),p(2,2)][s] : p(2,1);
  const end = eigen ? [p(4,0),start,p(4,2)][s] : [start,p(4,1),p(-1,4)][s];
  const previous = !eigen && s===2 ? p(4,1) : start;
  return <>{grid}
    {line(origin,previous,muted,true,2.5)}{arrow(origin,end)}
    {dot(origin)}{previous!==end && dot(previous,gold)}
    {label(198,23,eigen ? ['长度 × 2','长度 × 1','方向改变'][s] : ['原始位置','横向 × 2','逆时针 90°'][s],white,15)}
    {previous!==end && label(previous[0],previous[1]+18,'原位置',gold,12)}
    {label(end[0]+(end[1]<50?-32:4),end[1]+(end[1]<50?0:-17),eigen ?
      ['(4, 0)','(0, 3)','(4, 2)'][s] : ['(2, 1)','(4, 1)','(−1, 4)'][s],blue,14)}
  </>;
}

function dimensions(s: number, inverse = false) {
  const {grid,p,origin} = plane(60,166,36);
  const width = inverse ? (s===0 ? 6 : 3) : (s===2 ? 0 : 4);
  const height = inverse ? (s===2 ? 0 : 3) : (s===0 ? 3 : 0);
  return <>{grid}
    {!!height && polygon([origin,p(width,0),p(width,height),p(0,height)])}
    {inverse && <>
      {polygon([origin,p(3,0),p(3,3),p(0,3)],muted,true)}
      {!s && <>{dot(p(2,3),blue,4)}{dot(p(2,1),gold,4)}
        {line(p(2,3),p(4,3),blue,true)}{line(p(2,1),p(4,1),gold,true)}</>}
    </>}
    {Array.from({length:5},(_,i) => <g key={i}>
      {line(p(i*width/4,0),p(i*width/4,height),blue,false,1)}
      {Array.from({length:4},(_,j) => <g key={j}>{dot(p(i*width/4,j*height/3),blue,2.7)}</g>)}
    </g>)}
    {inverse ? <>
      {!height && line(p(2,0),p(2,3),muted,true)}
      {dot(p(width*2/3,height),blue,6)}{dot(p(width*2/3,height/3),gold,6)}
      {label(153,28,['横向长度 × 2','回到原位','两个点重合'][s],white,15)}
    </> : <>
      {s!==2 && arrow(origin,p(4,0))}
      {s!==2 && arrow(origin,s===0?p(0,3):p(2,0),gold)}
      {dot(origin,white,5)}{label(259,84,`秩 = ${2-s}`,white,17)}
    </>}
  </>;
}

function combinations(id: ConceptId, s: number) {
  const {grid,p,origin} = plane(65,171,43);
  const basis = id==='4.4';
  const u = p(basis ? 1 : 3,0), v = p(basis && s===2 ? 1 : 0, basis ? 1 : 2);
  const target = p(3,2);
  if (basis && !s) return <>{grid}{line(p(-1,0),p(5,0),blue,true)}
    {arrow(origin,p(3,0))}{arrow(origin,p(-1,0),gold)}{dot(origin)}{label(160,83,'沿同一条线来回走')}</>;
  const span = id==='4.2';
  const keepPurple = basis || (span ? s===1 : s!==1);
  const route = span && s===2;
  return <>{grid}
    {basis ? <>
      {line(origin,s===1?p(3,0):p(1,0),blue,true)}{line(s===1?p(3,0):p(1,0),target,gold,true)}
      {dot(s===1?p(3,1):p(2,1),gold)}
      {label(220,41,s===1?'3 份蓝 + 2 份黄':'1 份蓝 + 2 份黄')}
    </> : (!span || s>0) && <>{line(u,target,muted,true)}{line(v,target,muted,true)}</>}
    {keepPurple && arrow(origin,target,lilac)}
    {arrow(origin,u)}
    {id==='4.3' && s===2 ? arrow(target,v,blue) : arrow(route ? u : origin, route ? target : v,gold)}
    {dot(origin)}{(basis || !span || s>0) && dot(target)}
    {label(158,193,basis ? '同一个终点' : span ? ['两支独立','第三支可以拼出','终点没变'][s] :
      ['三支箭头','蓝、黄独立','紫减蓝得到黄'][s],muted)}
  </>;
}

function projection(s: number) {
  const {grid,p,origin} = plane(143,150,43);
  const x = [2,0,-2][s];
  return <>{grid}
    {line(p(x,2),p(x,0),gold,true)}{arrow(origin,p(3,0))}{arrow(origin,p(x,2),gold)}
    {s!==1 && line(origin,p(x,0),lilac,false,4)}
    {dot(origin)}{dot(p(x,0),lilac,4.5)}
    {label(150,27,['内积为 6','内积为 0','内积为 −6'][s],white,16)}
    {label(143+x*21,175,`投影为 ${x}`,lilac)}
  </>;
}

function diagonal(s: number) {
  const {grid,p,origin} = plane(85,155,38);
  const a = p(2,0), b=p(0,2), x=p(3,1), y=p(1,3), end=p(4,4);
  if (s===2) return <>
    {label(160,30,'新坐标下的矩阵',white,15)}
    <path d="M111 53H98V156H111 M209 53H222V156H209" stroke={white} strokeWidth="2" fill="none"/>
    {label(130,80,2,blue,22)}{label(190,80,0,muted,22)}
    {label(130,129,0,muted,22)}{label(190,129,1,gold,22)}
    {label(160,182,'蓝方向 × 2，黄方向 × 1')}
  </>;
  return <>{grid}
    {polygon([origin,a,p(2,2),b],muted,true)}
    {polygon([origin,x,end,y])}
    {s===0 ? <>{arrow(origin,x)}{arrow(origin,y,gold)}</> :
      <>{arrow(origin,p(3,3))}{dot(p(1.5,1.5),blue,5)}{arrow(origin,p(-1.25,1.25),gold)}
        {label(47,84,'× 1',gold)}{label(218,40,'× 2',blue)}</>}
    {dot(origin)}
  </>;
}

function contours(s: number, quadratic: boolean) {
  const circle = quadratic ? s===0 : s===2;
  const axes = quadratic ? s===2 : s>0;
  const angle = quadratic ? -45 : -32;
  const radius = circle ? 78 : 104;
  const short = circle ? radius : quadratic ? radius/Math.sqrt(3) : 52;
  return <>
    {line([22,106],[298,106],'#42536a')}{line([160,12],[160,200],'#42536a')}
    {!quadratic && <circle cx="160" cy="106" r="52" fill="none" stroke={muted} strokeDasharray="4 4"/>}
    <g transform={`translate(160 106) rotate(${angle})`}>
      {(quadratic ? [1,.67,.34] : [1]).map(r =>
        <ellipse key={r} rx={radius*r} ry={short*r} stroke={blue} strokeWidth={1.8} fill={blue} fillOpacity=".085" />)}
      {axes && <>{line([-radius,0],[radius,0],blue,true)}{line([0,-short],[0,short],gold,true)}
        {arrow([0,0],[radius,0])}{arrow([0,0],[0,-short],gold)}</>}
    </g>
    {dot([160,106])}
    {quadratic && <>{label(49,27,['圆形','椭圆','新轴 v'][s],s===2 ? gold:white)}
      {s===2 && label(261,32,'新轴 u',blue)}</>}
    {!quadratic && <>{label(53,25,s ? (s===1?'× 1':'× 1.5') : '原来的圆',s ? gold:muted)}
      {s>0 && label(266,37,s===1?'× 2':'× 1.5',blue)}</>}
  </>;
}

function completeSquare(s: number) {
  return <>
    {[[78,23,108,108,blue,'x²'],[186,23,55,108,gold,'xy'],[78,131,108,55,gold,'xy'],[186,131,55,55,lilac,'y²']].map(([x,y,w,h,color,t],i) =>
      <g key={i}>
        <rect x={x} y={y} width={w} height={h} fill={String(color)} stroke={String(color)} fillOpacity={i===3 && s!==1?0:.19}
          strokeDasharray={i===3 && s!==1?'4 4':undefined}/>
        {label(+x + +w/2,+y + +h/2,i===3 ? ['?','y²','−y²'][s] : t, String(color),17)}
      </g>)}
    {label(57,77,'x',blue)}{label(57,158,'y',gold)}
    {label(132,198,'x',blue)}{label(213,198,'y',gold)}
  </>;
}

function sections(s: number) {
  return <>{[0,1].map(i=>{
    const cx = i ? 235 : 85, color = i ? gold : blue, sign = i ? 1-s : 1;
    return <g key={i}>
      {label(cx,22,i ? '沿 y 轴看' : '沿 x 轴看',color)}
      {line([cx-66,110],[cx+66,110],muted,false,1)}
      {line([cx,43],[cx,175],muted,false,1)}
      <path d={`M ${cx-56} ${110-60*sign} Q ${cx} ${110+60*sign} ${cx+56} ${110-60*sign}`}
        fill="none" stroke={color} strokeWidth={3}/>
      {dot([cx,110])}{label(cx,191,sign===1?'上升':sign===0?'平坦':'下降',color)}
    </g>;
  })}</>;
}

function scene(id: ConceptId, s: number) {
  switch (id) {
    case 'home': return walk(s,true);
    case '1.1': return area(s);
    case 'area-proof': return area(s,true);
    case '1.2': return permutation(s);
    case '1.3': case '1.5': case '2.5': return squares(id,s);
    case '1.4': return baseHeight(s);
    case '2.1': case '3.1': case '3.3': case '4.5': return equations(id,s);
    case '2.2': return transform(s);
    case '2.3': return dimensions(s,true);
    case '2.4': return baseHeight(s,true);
    case '3.2': return dimensions(s);
    case '4.1': return walk(s);
    case '4.2': case '4.3': case '4.4': return combinations(id,s);
    case '5.1': return projection(s);
    case '5.2': return transform(s,true);
    case '5.3': return diagonal(s);
    case '5.4': case '5.5': return contours(s,id==='5.5');
    case '5.6': return completeSquare(s);
    case '5.7': return sections(s);
    default: return id satisfies never;
  }
}

export function ConceptFigure({ id, index, description }: { id: ConceptId; index: number; description: string }) {
  const title = useId();
  return (
    <svg viewBox="0 0 320 212" role="img" aria-labelledby={title}
      className="mx-auto block w-full max-w-[380px] overflow-hidden rounded-xl bg-[#091425]">
      <title id={title}>{description}</title>
      <g key={index} className="motion-safe:animate-[pageEnter_220ms_ease-out]">{scene(id,index)}</g>
    </svg>
  );
}

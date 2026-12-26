/* JHS LS5 Pag-unawa stimuli v4.2.1. Original classroom facsimiles, never live messages.
   Draw in the common 320-unit coordinate space used by SVG and the study PDF. */
globalThis.ls5Figures = (() => {
  const figures=new Map();
  const navy='#153456', teal='#076963', rust='#9C3827', gold='#FFCF60', white='#FFFFFF',
        sky='#E5F2FC', mint='#DDF4EC', cream='#FFF2CE', ink='#172E42', slate='#54667B';
  const add=(n,height,description,draw)=>figures.set('LS5-JHS-'+String(n).padStart(3,'0'),{width:320,height,description,draw});
  // Approximate Arial advances also leave room for the PDF's Helvetica.
  function wrap(value,size,bold){
    const span=s=>[...s].reduce((sum,c)=>sum+(' ilI.,:;!\'|'.includes(c)?.29:'ftjr()/-'.includes(c)?.37:'MWmw%@'.includes(c)?.91:/[A-Z]/.test(c)?.7:bold?.6:.55),0)*size;
    const rows=[''];
    for(const word of value.split(' ')){
      const next=(rows.at(-1)+' '+word).trim();
      if(span(next)>248)rows.push(word);
      else rows[rows.length-1]=next;
    }
    return rows;
  }
  function banner(g,title,c){
    g.box(0,0,320,36,c);
    g.label(title,11,24,15,true,white);
    g.label('HALIMBAWA',235,23,12,true,gold);
  }
  const sea='#80C9E5', blue='#146196', stone='#526782', earth='#915435',leaf='#458336';
  const pts=s=>s.split(' ').map(p=>p.split(',').map(Number));
  function diagram(n,title,alt,caption,draw,h=165){
    const rows=caption?wrap(caption,15,false):[];
    add(n,h+44+rows.length*20,['Halimbawa',title,alt,caption].filter(Boolean).join('. '),g=>{
      banner(g,title,navy);
      g.box(0,36,320,h,sky);
      const box=(x,y,w,d,c)=>g.box(x,y+36,w,d,c);
      const txt=(s,x,y,size=15,c=ink,b=true)=>g.label(s,x,y+36,size,b,c);
      const path=(p,c=ink,w=2,fill)=>g.path((typeof p==='string'?pts(p):p).map(([x,y])=>[x,y+36]),fill?{fill,closed:true}:{stroke:c,weight:w});
      const poly=(p,c)=>path(p,null,0,c);
      const oval=(x,y,a,b,c,s)=>g.path(Array.from({length:36},(_,i)=>[x+a*Math.cos(i*Math.PI/18),y+36+b*Math.sin(i*Math.PI/18)]),{...(c?{fill:c}:{}),...(s?{stroke:s,weight:2}:{}),closed:true});
      const disc=(x,y,r,c)=>oval(x,y,r,r,c);
      const arrow=(x,y,u,v,c=navy,w=3)=>{
        const t=Math.atan2(v-y,u-x),a=Math.cos(t),b=Math.sin(t),k=w+6;
        path([[x,y],[u-k*a/2,v-k*b/2]],c,w);
        poly([[u,v],[u-k*a+k*b*.65,v-k*b-k*a*.65],[u-k*a-k*b*.65,v-k*b+k*a*.65]],c);
      };
      draw({box,txt,path,poly,oval,disc,arrow});
      rows.forEach((s,i)=>g.label(s,12,h+55+i*20,15,false,ink));
    });
  }
  function table(n,title,heads,rows,foot=''){
    const h=38*(rows.length+1)+6;
    diagram(n,title,[heads,...rows].map(r=>r.join(', ')).join('. '),foot,({box,txt})=>{
      [heads,...rows].forEach(([a,b],i)=>{
        box(0,3+i*38,320,37,i?(i%2?white:sky):teal);
        txt(a,10,27+i*38,15,i?ink:white,!i);txt(b,169,27+i*38,15,i?ink:white,!i);
      });
    },h);
  }


  // Short extracts and inert forms. Halimbawa names, dates and amounts are fictional.
  function sheet(n,title,lines,chat=false){
    const data=lines.split('|').map(line=>{
      const [label,...body]=line.split('~');
      return {label,rows:wrap(body.join(' '),16,false)};
    });
    const height=data.reduce((h,r)=>h+41+r.rows.length*20,42);
    add(n,height,'Halimbawa '+title+'. '+lines.replaceAll('~',': ').replaceAll('|','. '),g=>{
      banner(g,title,chat?teal:navy);
      g.box(0,36,320,height-36,chat?sky:cream);
      let y=42;
      data.forEach(({label,rows},i)=>{
        const x=chat?(i%2?30:7):7;
        const h=35+20*rows.length;
        g.box(x,y,chat?283:306,h,i%2&&chat?mint:white);
        g.box(x,y,4,h,i%2?rust:teal);
        g.label(label,x+13,y+19,14,true,i%2?rust:teal);
        rows.forEach((s,j)=>g.label(s,x+13,y+40+j*20,16,false,ink));
        y+=h+6;
      });
    });
  }
  const chat=(n,title,lines)=>sheet(n,title,lines,true);
  function chart(n,title,a,b,rows,foot){
    table(n,title,[a,b],rows.split('|').map(s=>s.split('~')),foot);
  }
  function person({box,disc,poly,path},x,y,dir,shirt,hair,down=false){
    const points=a=>a.map(([u,v])=>[x+dir*u,y+v]);
    poly(points([[-30,72],[-28,39],[-10,27],[10,27],[27,41],[30,72]]),shirt);
    box(x-8,y+14,16,19,'#C88152');
    disc(x,y,23,'#EBAC76');
    poly(points([[19,-4],[28,7],[16,9]]),'#EBAC76');
    poly(points([[-22,10],[-26,-9],[-17,-23],[6,-27],[22,-15],[15,-8],[-10,-12],[-16,8]]),hair);
    disc(x+dir*12,y+(down?7:0),2.7,ink);
    path(points([[10,14],[17,14]]),ink,1.6);
  }

  function landscape(g,x,y,w,h,coast=false){
    const {box,disc,poly,path}=g;
    box(x,y,w,h,coast?cream:sky);
    disc(x+w*.73,y+h*.25,h*.13,coast?rust:gold);
    const points=p=>p.map(([u,v])=>[x+w*u,y+h*v]);
    if(coast){
      box(x,y+h*.48,w,h*.52,blue);
      for(let i=0;i<4;i++)path(points([[.05+i*.18,.86],[.13+i*.18,.82],[.19+i*.18,.86]]),white,2);
      poly(points([[.15,.62],[.57,.62],[.47,.73],[.25,.73]]),earth);
      poly(points([[.34,.24],[.34,.59],[.55,.59]]),white);
    }else{
      poly(points([[0,.65],[.32,.13],[.68,.65],[.85,.39],[1,.72],[1,1],[0,1]]),teal);
      poly(points([[0,.72],[.47,.54],[1,.83],[1,1],[0,1]]),leaf);
      path(points([[.48,.63],[.68,.74],[.41,.87],[.5,.97]]),cream,4);
    }
  }
  function dancer(g,x,y,c,pose=1){
    g.disc(x,y-35,11,ink);g.disc(x,y-32,9,'#E9A675');
    g.path([[x-11,y+17],[x-19,y+39],[x-26,y+39]],ink,6);
    g.path([[x+6,y+17],[x+12,y+40],[x+20,y+40]],ink,6);
    g.path([[x-32,y-10-15*pose],[x-21,y-6],[x,y-15],[x+22,y-8],[x+33,y-10+15*pose]],c,7);
    g.poly([[x-9,y-20],[x+9,y-20],[x+21,y+22],[x-21,y+22]],c);
    g.box(x-13,y,26,5,gold);
  }
  function stage(g,x,y,w){
    g.box(x,y,w,110,navy);g.box(x,y+95,w,15,earth);
    for(const dx of [x,x+w-11])g.box(dx,y,11,95,rust);
    dancer(g,x+w/2,y+52,teal);
  }
  function screen(g,x,y,w,h){
    g.box(x,y,w,h,ink);g.box(x+5,y+5,w-10,h-20,white);
    g.box(x+w/2-12,y+h-9,24,3,white);
  }
  function warning(g,x,y){
    g.poly([[x,y],[x-21,y+37],[x+21,y+37]],gold);
    g.box(x-2,y+11,4,13,ink);g.disc(x,y+30,2.5,ink);
  }
  function sound(g,y,beat=false){
    g.box(10,y,300,42,navy);
    for(let i=0;i<58;i++){
      const h=beat?(i%8<3?29:6):3+Math.abs(Math.sin(i*.33)*Math.cos(i*.78))*33;
      g.box(16+i*5,y+21-h/2,3,h,sea);
    }
  }
  function water(g,flood){
    g.box(0,0,320,65,sky);
    for(const x of [15,132,230]){
      g.box(x,27,66,48,cream);g.box(x+15,42,14,33,earth);g.box(x+37,39,19,15,teal);
      g.poly([[x-8,28],[x+32,2],[x+74,28]],rust);
    }
    g.box(0,58,320,66,blue);
    for(let i=0;i<6;i++){
      const x=10+i*52,y=68+i%3*17;
      g.path([[x,y],[x+12,y+4],[x+26,y]],white,2);
      if(!flood){
        g.box(x,y+9,27,12,white);g.box(x+9,y+9,8,12,rust);g.box(x+27,y+12,6,6,navy);
      }
    }
  }
  sheet(1,'Ulat ng komunidad','Kabuhayan~Maraming pamilya ang walang matatag na trabaho.|Tinig ng residente~May mga linggong wala kaming makuhang trabaho.');
  chat(2,'Puna sa gawa ni Ella','Kaklase~May mali pa sa ginawa mo.|Ella, sa isip~Nagagalit ako sa puna niya.');
  chart(3,'Trabaho ni Leo','Linggo','Pasok','Una~Umaga|Ikalawa~Gabi|Ikatlo~Umaga','Hangad ni Leo na makatapos ng ALS.');
  sheet(4,'Tala sa tanggapan','Pakay~Maghain ng reklamo|Pasya ng kawani~Hindi tinanggap ang reklamo dahil sa katayuan sa buhay ng nagrereklamo.');
  diagram(10,'Mula sa palengke','Isang nakatatandang kapitbahay ang may dalawang mabigat na bag.','Nahihirapan siyang dalhin ang mga pinamili.',g=>{
    person(g,158,35,1,teal,'#778494');
    g.path('145,99 141,147 128,147',ink,10);g.path('169,99 179,147 192,147',ink,10);
    for(const d of [-1,1]){
      const x=158+51*d;
      g.path([[158+17*d,76],[x,98]],'#C88152',10);
      g.path([[x-15,121],[x,96],[x+15,121]],earth,4);
      g.disc(x+9,117,9,leaf);g.disc(x-7,117,9,rust);
      g.box(x-23,119,46,33,gold);
    }
    g.box(0,152,320,5,stone);
  },157);
  chart(11,'Sa pamilihan','Produkto','Kalagayan','Mula sa ibang bansa~Mura|Gawang lokal~Apektado ang benta');
  chat(13,'Bagong mensahe','Di-kilalang numero~Ipadala rito ang iyong OTP para maibalik ang account mo.');
  chat(14,'Usapan sa bahay','Magulang~Itabi muna ang cellphone habang kumakain.|Anak~Pero may hinihintay akong mensahe mula sa klase.');
  chat(15,'Usapan sa barkada','Barkada~Noel, manigarilyo ka rin.|Noel, sa isip~Ayoko talagang manigarilyo.');
  sheet(16,'Plano ng pamilya','Gawain~Sabayang pagbasa ng maikling kuwento|Makakasama~Batang nagsisimula pa lamang matutong bumasa');
  diagram(17,'Proyekto sa patubig','Isang daluyan ng tubig ang may mga sangay patungo sa mga taniman.','Tulong ng pamahalaan sa mga magsasaka para sa patubig.',g=>{
    g.box(0,0,320,130,'#B5D890');g.box(0,9,320,20,blue);
    for(let x=20;x<320;x+=80){
      g.box(x,28,12,95,blue);g.arrow(x+6,32,x+6,67,white,2);
      for(let y=52;y<125;y+=30)g.path([[x+42,y],[x+35,y-11],[x+42,y],[x+50,y-14],[x+42,y],[x+42,y-19]],teal,3);
    }
  },130);
  diagram(18,'Pabatid sa barangay','Dalawang magkahiwalay na basurahan na walang etiketa.','Ayon sa ordinansa, dapat paghiwa-hiwalayin ang basura.',g=>{
    g.box(0,0,320,125,cream);
    for(const x of [50,190]){
      g.poly([[x,33],[x+80,33],[x+71,110],[x+9,110]],teal);g.box(x-5,21,90,10,navy);g.box(x+26,13,28,9,navy);
      g.box(x+12,53,56,28,white);g.txt('?',x+35,74,19);
    }
  },125);
  diagram(19,'Paalala ng nakatatanda','Helmet na pangmotorsiklo.','“Isuot mo ang helmet kapag sasakay ka sa motorsiklo.”',g=>{
    g.oval(145,67,62,55,teal);g.poly('149,45 209,45 220,77 156,77',navy);
    g.poly('158,51 204,51 211,70 168,70',sea);g.poly('130,83 213,82 207,110 133,110',teal);g.disc(140,57,7,gold);
  },129);
  sheet(21,'AmBisyon Natin 2040','Talakayan sa klase~Hangad natin ang matatag at maginhawang buhay.|Paksa~Edukasyon at kinabukasan');
  diagram(22,'Pagbaha sa pamayanan','Mga bahay na napaliligiran ng tubig.','Nais ng pamilya na tumulong sa mga nasalanta ng baha.',g=>water(g,true),124);
  chart(24,'Tala ng aplikasyon','Sinuri','Resulta','Kwalipikasyon~Pasado|Aplikasyon~Tinanggihan','Kasarian lamang ang dahilan ng pagtanggi.');
  chat(25,'Lolo at apo','Lolo~Mas gusto kong magkaharap tayong mag-usap.|Apo~Sa chat po ako madalas makipag-usap.');
  diagram(27,'Dalawang likhang biswal','A. Bulaklak na iginuhit sa pamamagitan ng mga linya. B. Bulaklak na binuo mula sa makukulay na hugis.','',g=>{
    for(const x of [82,238]){
      const line=x===82;
      g.box(x-75,7,150,110,line?white:navy);
      g.path([[x,63],[x,111]],line?ink:mint,3);
      g.oval(x+14,96,14,6,line?white:leaf, line?ink:null);
      for(let i=0;i<8;i++){
        const t=i*Math.PI/4;
        g.disc(x+24*Math.cos(t),51+24*Math.sin(t),13,line?white:i%2?gold:'#F08B64');
        if(line)g.oval(x+24*Math.cos(t),51+24*Math.sin(t),13,13,null,ink);
      }
      g.oval(x,51,13,13,line?white:cream,line?ink:null);
    }
    g.txt('A',76,139);g.txt('B',232,139);
  },149);
  diagram(28,'Balak ng mga magsasaka','Mula sa lokal na sakahan patungo sa pamilihan sa ibang bansa.','Nais nilang magbenta sa ibang bansa.',g=>{
    landscape(g,7,9,115,84);g.arrow(130,55,189,55);g.box(202,32,104,61,cream);
    g.box(210,54,36,39,earth);g.box(259,53,34,26,blue);
    for(let i=0;i<6;i++)g.box(200+i*18,18,18,24,i%2?white:rust);
    g.txt('Sakahan',30,118);g.txt('Ibang bansa',209,118);
  },132);
  chart(29,'Kasanayan ni Mika','Mahusay na','Nais matutuhan','Pagguhit~Digital design');
  chat(30,'Pribadong chat','Kaibigan~Faye, ibigay mo sa akin ang password mo.|Kaibigan~Sige na, kaibigan mo naman ako.');
  diagram(31,'Sining mula sa Asya','Pagganap sa entablado at larawang digital sa isang screen.','Mga halimbawang guhit lamang.',g=>{
    stage(g,7,9,147);screen(g,166,9,148,110);landscape(g,171,14,138,90,true);
    g.txt('Tradisyonal na',24,142);g.txt('pagtatanghal',31,161);g.txt('Digital na sining',180,142);
  },173);
  chat(34,'Kumalat sa chat','Mensahe~May paratang daw laban sa kaibigan mo.|Kalakip~Walang ipinakitang ebidensiya.');
  sheet(35,'Balitang binasa ni Marco','Ulat sa kawalan ng trabaho~May mga residenteng naghahanap ng trabaho ngunit hindi pa nakatatanggap ng alok.');
  chart(36,'Iisang computer','Humihiling','Oras na nais','Mag-aaral A~Alas dos|Mag-aaral B~Alas dos');
  diagram(37,'Museo sa cellphone','Sa cellphone ay nakabukas ang virtual na eksibit ng museo. May larawan ng bundok, bangka at pindutang Susunod.','',g=>{
    screen(g,70,5,180,190);g.txt('MUSEO',84,32,15,teal);g.txt('Virtual na eksibit',84,54);
    landscape(g,84,64,74,70);landscape(g,162,64,74,70,true);
    g.box(84,144,152,29,teal);g.txt('Susunod',125,164,15,white);
  },200);
  diagram(39,'Kasuotan sa pagtatanghal','Makulay na kasuotan. Inilaan ang blangkong bahagi para sa simbolong pangkultura.','Hindi tinukoy ang anyo ng simbolong pangkultura.',g=>{
    g.poly('114,12 143,7 160,26 177,7 206,12 244,54 215,72 198,50 207,141 113,141 122,50 105,72 76,54',teal);
    for(let y of [117,130])g.box(113,y,94,8,y===117?gold:rust);
    g.box(134,41,52,52,cream);g.txt('?',154,75,23);g.path('188,68 217,90 229,90',ink,2);g.txt('Simbolo',232,95,15);
  },153);
  chat(40,'Dalawang pagdiriwang','Pamilya A~Nagsasalo kami sa hapag.|Pamilya B~Nagkukuwento kami tungkol sa aming mga ninuno.');

  diagram(41,'Sa silid-aralan','Kamay ng kaklase na kumukuha ng panulat sa mesa.','Nakita mong kumuha ng panulat ang kaklase mo mula sa mesa.',g=>{
    g.box(0,65,320,71,earth);g.box(30,73,110,57,white);
    for(let y=83;y<124;y+=9)g.box(38,y,93,1,sea);
    g.path('298,24 244,51 208,70','#C88152',32);
    g.path('299,24 265,42',teal,39);g.path('153,98 237,35',navy,9);
    g.poly('150,94 157,101 141,107',gold);
    g.path('222,73 205,55 193,66 200,78','#EBAC76',12);
  },136);
  diagram(44,'Pagkatapos ng baha','Binaha ang lugar na pinagkakakitaan ng pamilya.','Nawalan ng kabuhayan ang isang pamilya dahil sa baha.',g=>water(g,true),124);
  diagram(45,'Proyekto ng kompositor','Magkasabay na tunog ng katutubong instrumento at elektronikong tunog.','Pinagsama sa iisang komposisyon.',g=>{
    g.txt('Katutubong instrumento',12,21);sound(g,29);
    g.txt('Elektronikong tunog',12,94);sound(g,102,true);
  },154);
  diagram(47,'Daan sa barangay','Madilim ang bahagi ng daan sa ilalim ng sirang ilaw.','Sira ang isang ilaw sa daanan.',g=>{
    g.box(0,0,320,158,navy);g.box(0,110,320,48,stone);
    for(let x of [32,149,265]){
      g.path([[x,117],[x,22],[x+27,22],[x+27,34]],white,4);
      if(x!==149)g.poly([[x+22,36],[x+32,36],[x+55,139],[x-6,139]],cream);
      g.box(x+15,32,24,9,x===149?slate:gold);
    }
    g.txt('Sira',159,65,15,white);
  },158);
  diagram(49,'Estero sa barangay','Mga bote at basurang nakalutang sa estero sa tabi ng mga bahay.','',g=>water(g,false),124);
  sheet(50,'Iskolarship sa bayan','Pabatid~Bukas ang aplikasyon para sa iskolarship.|Tala ng tanggapan~Kaunti pa ang nag-aaplay. Marami ang hindi alam kung paano magsisimula.');
  sheet(51,'Buod ng sarbey','Gastusin ng pamilya~Malaking bahagi ng kita ng pamilya ang napupunta sa transportasyon.|Halimbawang sagot~Malaki ang nagagastos namin sa pamasahe.');
  sheet(53,'Ulat ng residente','Paksa~Iniulat na paglabag sa karapatan ng isang residente|Pangalan at tirahan~[Hindi ipinapakita]');
  sheet(55,'Balita sa kalakalan','Bagong kasunduan~Mababawasan ang ilang hadlang sa pagluluwas ng mga produkto sa ibang bansa.');
  diagram(56,'Dalawang pamayanan','Mga bundok at daan sa unang tanawin. Baybayin at bangka sa ikalawa.','',g=>{
    landscape(g,7,7,150,110);landscape(g,163,7,150,110,true);
    g.txt('Kabundukan',30,139);g.txt('Baybayin',202,139);
  },151);
  sheet(57,'Pulong ng barangay','AmBisyon Natin 2040~Paano natin susuriin ang ambag ng ating barangay?|Datos na gagamitin~_______________________');
  chat(58,'Sa klase','Mag-aaral~Nagkamali ako sa sagot ko.|Mag-aaral~Ngayon ay inaasar nila ako dahil doon.');
  chat(59,'Usapan sa online group','Kasapi A~Sa Sabado na lang ang pulong.|Kasapi B~Hindi ako sang-ayon. Linggo ang napag-usapan natin.');
  sheet(60,'Mga mungkahi sa trapiko','Panukala A~Baguhin ang ruta ng mga sasakyan.|Panukala B~Baguhin ang oras ng paghahatid ng mga produkto.');
  diagram(61,'Pasya ng klase','Mula sa talakayan tungkol sa basura, nagpasya ang klase na magsagawa ng waste audit.','',g=>{
    g.box(6,8,126,92,white);g.box(185,8,129,92,mint);g.arrow(139,54,178,54);
    g.txt('Talakayan',30,42);g.txt('sa basura',31,65);
    g.txt('Magsagawa ng',195,42);g.txt('waste audit',206,65);
  },108);
  diagram(62,'Gawa ng lokal na artist','Tatlong kuwadro ng animasyon ng pagsikat ng araw at isang hanay para sa pag-edit ng tunog.','',g=>{
    g.txt('Animasyon',10,21);
    for(let i=0;i<3;i++){
      const x=10+i*102;g.box(x,28,96,70,navy);g.disc(x+48,81-15*i,14,gold);g.box(x,79,96,19,blue);
    }
    g.txt('Pag-edit ng tunog',10,121);sound(g,128);
  },178);
  chat(63,'Pagkatapos ng talakayan','Kaklase~Hindi nila ako isinama sa talakayan dahil sa lugar na pinagmulan ko.');
  diagram(67,'SWOT ni Rica','Apat na blangkong larangan para sa lakas, kahinaan, pagkakataon at banta.','Pangarap ni Rica na magnegosyo.',g=>{
    ['Lakas','Kahinaan','Pagkakataon','Banta'].forEach((s,i)=>{
      const x=6+i%2*157,y=6+Math.floor(i/2)*65;
      g.box(x,y,150,59,white);g.txt(s,x+10,y+24);g.box(x+10,y+45,129,1,slate);
    });
  },136);
  sheet(68,'Ulat sa paaralan','Paksa~Naiulat na pang-aabuso sa isang mag-aaral|Mga personal na detalye~[Hindi ipinapakita]');
  chart(72,'Proyekto ng pamilya','Gawain','Iskedyul','Pulong ng pamilya~Sabado, umaga|Trabaho ng kasapi~Sabado, umaga','Hindi makadadalo ang isang kasapi.');
  chart(73,'Maikling kurso ni Ben','Pondo','Halaga','Hawak ni Ben~PHP 800|Bayad sa kurso~PHP 1,200');
  chat(74,'Usapan ng magkakapatid','Kapatid A~Ikaw muna ang magbantay kay Nanay habang may sakit siya.|Kapatid B~Bakit ako na naman? May pasok din ako.');
  sheet(76,'Pabatid sa mga pabrika','Tulong sa pagsasanay~May subsidiya para sa pagsasanay ng mga manggagawa sa sektor ng pagmamanupaktura.');
  diagram(77,'Pagsasanay ni Paulo','Nakatayo si Paulo sa harap ng klase habang nagsasanay magsalita.','',g=>{
    g.box(22,7,276,95,earth);g.box(28,12,264,84,teal);g.txt('Talumpati',49,49,19,white);
    person(g,209,46,-1,blue,ink);g.box(157,90,103,45,earth);
    for(let x of [43,111,186,268]){g.disc(x,124,19,ink);g.oval(x,154,34,17,stone)}
  },175);
  sheet(79,'Post sa social media','Balita~May bago raw iskedyul ng klase sa susunod na linggo.|Ibahagi ang post?~Hindi pa naibabahagi');
  chat(80,'Tala ni Gio','Napansin ko~Kapag kulang ako sa tulog, madali akong mainis.');
  chat(81,'Usapan sa pamilya','Kapamilya~Mahalaga ang desisyong ito. Nalilito ako at hindi ko alam kung alin ang pipiliin.');
  chat(84,'Bago mag-upload','Kaibigan~Puwede ko bang i-upload ang litrato mo sa klase?|Larawan~Hindi pa naipapaskil');
  diagram(85,'Personal na plano','Blangkong larangan para sa obstacle at solusyon.','',g=>{
    for(let i=0;i<2;i++){
      g.box(8+155*i,8,149,92,white);g.txt(i?'Solusyon':'Obstacle',41+155*i,41);
      g.box(21+155*i,78,119,1,stone);
    }
  },108);
  chat(86,'Kuwento ng kaklase','Mag-aaral~Tinutukso ako dahil hindi raw bagay sa kasarian ko ang hilig ko.');
  diagram(87,'Awit sa entablado','Lumang awit na itinanghal ng kabataan sa bagong paraan.','Isang lumang awit ang itinanghal ng kabataan sa bagong paraan.',g=>{
    stage(g,20,5,280);dancer(g,86,57,rust,-1);dancer(g,234,57,blue,-1);
    for(let x of [50,123,193,266]){g.oval(x,37,6,4,gold);g.box(x+4,16,2,22,gold);g.box(x+5,16,9,3,gold)}
  },120);
  chart(88,'Balak ni Liza','Kasanayan','Layunin','Pananahi~Pagkakakitaan');
  chat(94,'Pribadong mensahe','Kaibigan~Bumagsak ako sa pagsusulit. Nag-aalala ako sa mangyayari.');
  chat(95,'Mensahe sa klase','Mag-aaral~Nahihirapan akong makakita. Kailangan ko ng mas malaking teksto para makabasa.');
  diagram(97,'Proyektong video','Plano ng grupo na gumamit ng larawan at musika para sa video.','Mga materyal na nais gamitin ng grupo.',g=>{
    g.txt('Larawan',12,25);landscape(g,113,6,196,74,true);
    g.txt('Musika',12,104);sound(g,112);
  },162);
  chat(99,'Magkaibang salaysay','Unang panig~Naibalik ko na ang hiniram kong gamit kahapon.|Ikalawang panig~Wala pa akong natatanggap na gamit mula sa iyo.');
  sheet(100,'Paanyaya ng ALS','Pagbabahagi ng kultura~Magkita-kita tayo sa learning center para sa palitan ng kuwento tungkol sa ating mga tradisyon.');
  sheet(101,'Post sa social media','Nilalaman~[Hindi ipinapakita ang mapanirang paglalarawan ng isang pangkat pangkultura.]|Tala~Mali ang paglalarawan sa post.');
  diagram(102,'Bagong kalsada','Bagong daan mula sa bayan patungo sa mga sakahan. Walang nakasaad na gastos o oras.','',g=>{
    g.box(0,0,320,154,mint);g.path('13,110 138,110 189,49 307,49',stone,23);
    g.path('13,110 138,110 189,49 307,49',white,2);
    for(let x of [13,63,113]){
      g.box(x,58,35,30,cream);g.poly([[x-5,58],[x+18,36],[x+40,58]],rust);g.box(x+11,70,11,18,earth);
    }
    for(let x=200;x<311;x+=17)g.box(x,73,11,51,leaf);
    g.txt('Bayan',45,27);g.txt('Mga sakahan',203,145);g.txt('Bagong kalsada',180,26);
  },154);
  diagram(104,'Taunang pista ng ani','Mga mananayaw sa pista at mga tangkay ng palay.','Taun-taon itong isinasayaw tuwing pista ng ani.',g=>{
    g.box(0,0,320,120,cream);
    for(let x of [14,38,282,306]){
      g.path([[x,111],[x,53]],leaf,3);
      for(let j=0;j<4;j++)g.oval(x+(j%2?4:-4),54+j*9,5,7,'#CE8510');
    }
    for(let x of [88,160,232])dancer(g,x,63,x===160?rust:teal,x===160?1:-1);
  },120);
  chart(105,'Panayam sa trabaho','Panayam ni Amir','Resulta','Una~Hindi natanggap|Ikalawa~Hindi natanggap|Ikatlo~Hindi natanggap');
  diagram(107,'Dalawang pagtatanghal','Entablado at screen na may markang LIVE.','',g=>{
    stage(g,6,12,147);screen(g,162,6,152,132);stage(g,167,11,142);g.box(172,14,47,20,rust);g.txt('LIVE',181,29,13,white);
    g.txt('Tradisyonal',37,158);g.txt('Livestream',198,158);
  },170);
  diagram(108,'Pagkalat ng pekeng balita','Iisang pekeng balita ang naipasa sa maraming bansa.','',g=>{
    g.box(9,33,106,66,white);g.txt('Pekeng',31,59);g.txt('balita',36,80);
    for(let i=0;i<3;i++){g.arrow(119,66,201,22+44*i,navy,2);g.box(208,5+44*i,104,35,teal);g.txt('Bansa '+('ABC'[i]),229,28+44*i,15,white)}
  },136);
  chart(109,'Mithiin ni Jun','Trabaho','Panahon','Mekaniko~Sa loob ng 2 taon');
  sheet(110,'Pista sa barangay','Sama-sama tayo!~Ipagdiriwang sa ating barangay ang iba’t ibang tradisyon ng mga residente.');
  chat(111,'Pagkatapos ng trabaho','Empleyado~Lagi akong pinag-o-overtime nang walang pahinga.|Empleyado~Natatakot akong mapahiya kung tatanggi ako.');
  chat(113,'Mensahe ng kakilala','Kahapon~Sumali ka sa online na sugal.|Ngayon~Sige na, tumaya ka na rin.');
  chat(115,'Sa klase','Kaklase~Hindi ako sasali sa gawaing panrelihiyon dahil iba ang paniniwala ko.');
  sheet(117,'Pabatid ng bayan','Bagong programa~Magbubukas ang bayan ng pagsasanay sa mga kasanayang kailangan sa trabaho.');
  chat(118,'Mensahe ng kaklase','Kaklase~Nawalan ako ng trabaho. Nalulungkot ako sa nangyari.');
  return figures;
})();

// Retain the illustration (or text-only stimulus) used by pre-update snapshots.
((figures)=>{
  function register(id,height,stimulus,description,draw){
    const old=figures.get(id);
    figures.set(id,{width:320,height,description,previous:{stimulus,figure:old},draw:g=>draw(g,old)});
  }
  register('LS5-JHS-027',193,"","Halimbawang eksibit ng mga mag-aaral sa Maynila. A — bulaklak na iginuhit sa pamamagitan ng mga linya. B — bulaklak na binuo mula sa makukulay na hugis sa madilim na likuran.",(g,old)=>{
    old.draw({...g, label:(value,...args)=>g.label(value==="Dalawang likhang biswal"?"Eksibit sa Maynila":value,...args)});
  });
  register('LS5-JHS-090',242,"","Halimbawang eksibit sa Cebu. Gumawa si Nilo ng limbag ng isang dahon. Sa pahintulot niya, gumamit si Lira ng parehong hugis ng dahon nang apat na beses sa isang digital na disenyo.",(g)=>{
    g.box(0,0,320,242,"#eff6fa");
    g.box(0,0,320,32,"#153456");
    g.label("Cebu • Halimbawang eksibit",10,22,15,true,"#ffffff");
    g.box(9,44,145,121,"#fff5db");
    g.box(165,44,145,121,"#153456");
    const leaf=(x,y,scale,fill)=>{
      const at=(a,b)=>[x+scale*a,y+scale*b];
      const edge=sign=>Array.from({length:21},(_,i)=>{
        const t=i/20;
        return at(sign*88*t*(1-t),-70*t*(1-t)-77*t*t);
      });
      g.path([...edge(-1),...edge(1).reverse()],{closed:true,fill});
      for(const [a,b,c,d] of [[0,0,0,-64],[0,-22,-14,-38],[0,-22,14,-38],[0,-40,-10,-51],[0,-40,10,-51]])
        g.path([at(a,b),at(c,d)],{stroke:"#ffffff",weight:2.5*scale});
    };
    leaf(82,150,1.2,"#30534f");
    leaf(208,100,0.65,"#d45b35");
    leaf(266,100,0.65,"#10856f");
    leaf(208,156,0.65,"#10856f");
    leaf(266,156,0.65,"#d45b35");
    g.label("Limbag ni Nilo",25,184,14,true,"#153456");
    g.label("Digital ni Lira",189,184,14,true,"#153456");
    g.label("Pinahintulutan ni Nilo si Lira na gamitin",14,211,14,false,"#153456");
    g.label("ang disenyo ng dahon.",14,229,14,false,"#153456");
  });
})(globalThis.ls5Figures);

// JHS LS5 • Original simulated classroom records and artwork
(function(){
 const figures=globalThis.ls5Figures,ink='#153452',teal='#086657',mint='#d6f0e7',white='#ffffff',rust='#964320'
 const descriptions={
  "124": "Tala ni Isa. Lunes, binago ang gawain nang walang abiso, nainis at napasigaw. Martes, maagang ibinalita ang pagbabago, kalmado at nagtanong. Miyerkules, biglang binago ang gawain, nainis at umalis.",
  "130": "Sa unang pagsubok, tama ang 6 sa 10 sukat ni Ben sa loob ng 15 minuto. Sa ikalawa, 8 sa 10 sa loob ng 18 minuto. Sa ikatlo, 9 sa 10 sa loob ng 20 minuto. Magkasinghirap ang mga gawain.",
  "139": "Sa 12 pamilyang kasali sa pagsasanay, 5 ang nakabuo ng wastong badyet nang walang gabay sa simula at 9 sa wakas. Parehong 12 pamilya ang sinuri. Walo ang dumalo sa lahat ng sesyon.",
  "147": "Para sa balitaan ng pamilya, si Lolo ay puwede sa tawag sa telepono tuwing 6–7 n.g. at walang internet. Si Aya ay puwede sa tawag o video tuwing 6:30–8 n.g. Pareho silang nais makapag-usap nang sabay.",
  "149": "Halimbawang pasilidad para sa mga mag-aaral. Silid A, ₱6,000 bawat buwan at 30 mag-aaral bawat gabi. Silid B, ₱8,000 bawat buwan at 45 mag-aaral bawat gabi. Badyet na ₱7,000 bawat buwan at kailangan ng puwesto para sa 28 bawat gabi.",
  "152": "Sa isang kathang sitio, ang gastos sa bawat ₱100 na kita ay ₱30 sa pagkain, ₱20 sa upa, ₱40 sa tubig na inihahatid at ₱10 sa iba pang gastos.",
  "154": "Kathang eksibit sa Maynila. Nauna ang guhit ni Ina na bangkang may tatsulok na layag at dalawang guhit sa katawan. Sa pahintulot ni Ina, gumawa si Olan ng palamuti na may parehong bangka na pabaligtad ang direksiyon at may mga alon sa ibaba.",
  "158": "Sa halimbawang kasunduan ng dalawang bansa, ang benta ng mga lokal na pagawaan sa ibang bansa ay mula ₱2 milyon naging ₱3 milyon. Ang regular na manggagawa ay mula 80 naging 65. Walang ibang datos sa dahilan ng pagbabago."
}
 function add(n,height,title,paint){
 figures.set('LS5-JHS-'+n,{width:320,height,description:descriptions[n],draw(g){
 const B=(x,y,w,h,c=white)=>g.box(x,y,w,h,c)
 const T=(s,x,y,z=15,b=false,c=ink)=>g.label(s,x,y,z,b,c)
 const F=(pts,fill)=>g.path(pts,{fill,closed:true})
 B(0,0,320,height,'#e8f3fa');B(0,0,320,35,ink);T(title,10,23,16,true,white);T('HALIMBAWA',228,22,12,true,'#ffdc83')
 const table=(y,cols,rows,h=36)=>rows.forEach((row,i)=>row.forEach((v,j)=>{
 B(cols[j],y+i*h,cols[j+1]-cols[j]-2,h-2,i?white:mint)
 v.split('/').forEach((s,l)=>T(s,cols[j]+6,y+i*h+(v.includes('/')?h/2-4+l*18:h/2+5),14.5,!i,i?ink:teal))
 }))
 paint(B,T,F,table)
 }})
 }
 add(124,242,'Tala ni Isa',(B,T,F,R)=>{
 R(43,[6,92,201,316],[['Araw','Pagbabago','Tugon'],['Lunes','Walang/abiso','Nainis at/napasigaw'],['Martes','Maagang/abiso','Kalmado at/nagtanong'],['Miyerkules','Biglaan','Nainis at/umalis']],48)
 })
 add(130,224,'Pagsukat ni Ben',(B,T,F,R)=>{
 T('Magkasinghirap ang mga gawain.',12,60)
 R(73,[7,113,213,315],[['Pagsubok','Tama sa 10','Minuto'],['Una','6','15'],['Ikalawa','8','18'],['Ikatlo','9','20']])
 })
 add(139,237,'Badyet ng pamilya',(B,T,F,R)=>{
 T('Parehong 12 pamilya ang sinuri.',12,59)
 T('Nakabuo ng wastong badyet',12,89,16,true)
 T('nang walang gabay',12,109,16,true)
 R(121,[8,161,314],[['Sa simula','Sa wakas'],['5 pamilya','9 na pamilya']])
 T('8 ang dumalo sa lahat ng sesyon.',12,218)
 })
 add(147,232,'Usapan ng pamilya',(B,T,F,R)=>{
 T('Nais nilang mag-usap nang sabay.',11,59)
 R(72,[7,69,204,315],[['Kasapi','Oras sa gabi','Paraan'],['Lolo','6:00 – 7:00','Tawag lang'],['Aya','6:30 – 8:00','Tawag o/video']],42)
 T('Walang internet si Lolo.',12,218)
 })
 add(149,221,'Silid para sa pag-aaral',(B,T,F,R)=>{
 T('Badyet: ₱7,000 bawat buwan',12,59,16,true)
 T('Kailangan: 28 puwesto bawat gabi',12,83)
 R(95,[8,82,197,314],[['Silid','Buwanang/upa','Puwesto/bawat gabi'],['A','₱6,000','30'],['B','₱8,000','45']],40)
 })
 add(152,244,'Gastos ng pamilya',(B,T)=>{
 T('Sa bawat ₱100 na kita sa sitio',12,61,16,true)
 B(8,74,304,162)
 ;[['Pagkain',30],['Upa',20],['Tubig',40],['Iba pa',10]].forEach(([s,v],i)=>{
 let y=82+i*38;T(s,16,y+18);B(89,y,4.2*v,25,teal);T('₱'+v,96+4.2*v,y+18,15,true)
 })
 B(87,78,2,150,ink)
 })
 add(154,251,'Eksibit sa Maynila',(B,T,F)=>{
 T('1  Guhit ni Ina',18,63,15,true);T('2  Likha ni Olan',171,63,15,true)
 for(let i=0;i<2;i++){
 const x=82+156*i;B(x-73,75,144,126)
 const shape=(p,c)=>F(p.map(([u,v])=>[x+(i?-u:u),v]),c)
 shape([[-58,151],[57,151],[38,177],[-39,177]],ink)
 B(x+(i?14:-17),85,3,66,ink)
 shape([[-10,87],[43,145],[-10,145]],rust)
 for(let j=0;j<2;j++)B(x-29,159+7*j,58,3,white)
 if(i)for(let k=0;k<4;k++){let a=x-62+31*k;F([[a,191],[a+15,182],[a+31,191],[a+31,196],[a+15,187],[a,196]],teal)}
 }
 T('May pahintulot ni Ina ang paggamit',11,222)
 T('ni Olan ng naunang guhit.',11,241)
 })
 add(158,249,'Kalakalan ng 2 bansa',(B,T,F,R)=>{
 T('Bago at matapos ang kasunduan',12,61,15,true)
 R(73,[6,125,220,316],[['Sukatan','Bago','Matapos'],['Benta sa labas/ng bansa','₱2 milyon','₱3 milyon'],['Regular na/manggagawa','80','65']],46)
 T('Walang tala tungkol sa sanhi.',12,233)
 })
})();
// Approved mobile and report illustrations. Saved trials retain their original context.
((figures)=>{
  figures.set('LS5-JHS-139', {
    width:320, height:201, description:"Sa simula, 5 sa 12 pamilya ang nakagawa ng wastong badyet nang walang gabay. Sa wakas, 9 sa parehong 12 pamilya ang nakagawa nito. Walo ang dumalo sa lahat ng sesyon.",
    previous:{stimulus:"Sa 12 pamilyang kasali sa pagsasanay, 5 ang nakabuo ng wastong badyet nang walang gabay sa simula at 9 sa wakas. Parehong 12 pamilya ang sinuri. Walo ang dumalo sa lahat ng sesyon.",figure:figures.get('LS5-JHS-139')},
    draw({box,label,path}) {
      box(0.0,0.0,320.0,201.0,'#ffffff');
      box(0.0,0.0,320.0,35.0,'#143653');
      label("Pagsasanay sa paggawa ng badyet",12.0,24,17,true,'#ffffff');
      label("Nakagawa ng wastong badyet",12.0,59,16,true,'#143653');
      label("nang walang gabay",12.0,80,16,true,'#143653');
      box(10.0,91.0,145.0,66.0,'#edf5fa');
      box(164.0,91.0,146.0,66.0,'#edf5fa');
      label("Sa simula",49.0,112,15,false,'#143653');
      label("Sa wakas",204.44,112,15,false,'#143653');
      label("5 sa 12",45.25,143,22,true,'#143653');
      label("9 sa 12",200.25,143,22,true,'#143653');
      label("Parehong 12 pamilya ang sinuri.",10.0,176,15,false,'#143653');
      label("8 ang dumalo sa lahat ng sesyon.",10.0,195,15,false,'#143653');
    }
  });
})(globalThis.ls5Figures);

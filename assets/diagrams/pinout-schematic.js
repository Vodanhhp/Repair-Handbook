/* Bộ vẽ sơ đồ chân (SVG) dùng chung cho mọi model sơ đồ chân.
   Dữ liệu đầu vào: model.pins = [{title, kind:'power'|'control'|'connector', items:[[code,type,desc,side?]]}]
   Không tự sinh thêm chân: chỉ vẽ đúng các item có trong dữ liệu.
   SVG chỉ được dựng khi người dùng bấm "Xem sơ đồ" (lazy). */
(function(){
  /* Màu chỉ dùng để phân loại dây theo chuẩn yêu cầu. */
  var COL={ac:'#b3261e',motor:'#1b6e35',ctrl:'#1f5fa8',comm:'#6b3fa0',dc:'#b4621a',gnd:'#3f4a52',nc:'#9aa0a6'};
  var T={
    ac:{c:COL.ac,side:'L',icon:'ac',bus:'Nguồn AC vào'},
    motor:{c:COL.motor,side:'R',icon:'motor',bus:'Motor 3~'},
    dc:{c:COL.dc,side:'L',icon:'dc'},
    brake:{c:COL.dc,side:'L',icon:'res'},
    pe:{c:COL.gnd,side:'L',icon:'pe',bus:'Đất bảo vệ PE'},
    pwr:{c:COL.ctrl,side:'L',icon:'pwr'},
    gnd:{c:COL.gnd,side:'L',icon:'gnd'},
    di:{c:COL.ctrl,side:'L',icon:'di'},
    ai:{c:COL.ctrl,side:'L',icon:'ai'},
    pulsein:{c:COL.ctrl,side:'L',icon:'pulse'},
    sto:{c:COL.ctrl,side:'L',icon:'sto'},
    relay:{c:COL.ctrl,side:'R',icon:'relay'},
    do:{c:COL.ctrl,side:'R',icon:'do'},
    ao:{c:COL.ctrl,side:'R',icon:'ao'},
    pulse:{c:COL.ctrl,side:'R',icon:'pulse'},
    enc:{c:COL.ctrl,side:'R',icon:'pulse'},
    comm:{c:COL.comm,side:'R',icon:'comm'},
    nc:{c:COL.nc,side:'L',icon:'nc'}
  };
  var TYPE_LABEL={ac:'Mạch lực AC',motor:'Ngõ ra motor',dc:'DC bus / phanh',brake:'Điện trở hãm',pe:'Đất PE',pwr:'Nguồn điều khiển',gnd:'Chung / 0V',di:'Ngõ vào số',ai:'Ngõ vào analog',pulsein:'Ngõ vào xung',sto:'An toàn STO',relay:'Tiếp điểm relay',do:'Ngõ ra số / transistor',ao:'Ngõ ra analog',pulse:'Ngõ ra xung',enc:'Encoder',comm:'Truyền thông',nc:'Không dùng'};
  var W=1660, XL=600, XR=1060, ROW=46, HEAD=32, STROKE=1.2, WIRE=2.0;
  var BLACK='#1a1a1a';

  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  function tinfo(t){return T[t]||T.di;}
  function wrap(s,max){s=String(s||'');var words=s.split(' '),lines=[],cur='';for(var i=0;i<words.length;i++){var w=words[i];if(!cur){cur=w;}else if((cur+' '+w).length<=max){cur+=' '+w;}else{lines.push(cur);cur=w;}}if(cur)lines.push(cur);if(lines.length>2){lines=lines.slice(0,2);lines[1]=lines[1].slice(0,Math.max(4,max-1))+'…';}return lines;}
  function text(x,y,str,cls,anchor,color,size,bold){return '<text x="'+x+'" y="'+y+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(color?' fill="'+color+'"':'')+(size?' font-size="'+size+'"':'')+(bold?' font-weight="700"':'')+' class="'+(cls||'')+'">'+esc(str)+'</text>';}
  function line(x1,y1,x2,y2,color,w,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(color||BLACK)+'" stroke-width="'+(w||STROKE)+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+' stroke-linecap="round"/>';}

  function icon(type,x,y,color){
    var g='<g transform="translate('+x+' '+y+')" fill="none" stroke="'+color+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">';
    switch(type){
      case 'ac': g+='<circle r="14"/><path d="M-8 0 Q-4 -7 0 0 T 8 0"/>';break;
      case 'motor': g+='<circle r="16"/><text x="0" y="2" text-anchor="middle" font-size="15" font-weight="700" fill="'+color+'" stroke="none">M</text><text x="0" y="14" text-anchor="middle" font-size="9" font-weight="700" fill="'+color+'" stroke="none">3~</text>';break;
      case 'dc': g+='<rect x="-16" y="-10" width="32" height="20" rx="3"/><text x="0" y="4" text-anchor="middle" font-size="10" font-weight="700" fill="'+color+'" stroke="none">DC</text>';break;
      case 'res': g+='<rect x="-18" y="-11" width="36" height="22" rx="3" stroke-opacity=".4"/><path d="M-15 0 h2 l3 -7 l4 14 l4 -14 l4 14 l4 -14 l3 7 h2"/>';break;
      case 'pe': g+='<path d="M0 -12 v7"/><path d="M-13 3 h26"/><path d="M-9 8 h18"/><path d="M-4 13 h8"/>';break;
      case 'gnd': g+='<path d="M-13 0 h26"/><path d="M0 0 v-8"/><path d="M-8 6 h16" stroke-opacity=".7"/><path d="M-4 11 h8" stroke-opacity=".7"/>';break;
      case 'pwr': g+='<circle r="13"/><path d="M-6 0 h12 M0 -6 v12"/>';break;
      case 'di': g+='<circle cx="-10" cy="0" r="2.5"/><circle cx="5" cy="0" r="2.5"/><path d="M-7 0 L1 -10"/><path d="M5 0 h7"/>';break;
      case 'do': g+='<circle r="13"/><path d="M-5 -8 v16"/><path d="M-5 -2 L4 -8 v-3"/><path d="M-5 2 L4 8 v3"/>';break;
      case 'relay': g+='<rect x="-16" y="-10" width="16" height="20" rx="3"/><path d="M0 0 h6"/><path d="M6 0 L14 -8"/><circle cx="15" cy="0" r="2"/>';break;
      case 'ai': g+='<path d="M-14 -11 L4 0 L-14 11 Z"/><path d="M-9 -3 q3 -4 6 0 t 6 0" stroke-width="1.4"/><path d="M4 0 h8"/>';break;
      case 'ao': g+='<path d="M-4 -11 L14 0 L-4 11 Z"/><path d="M14 0 h6"/><path d="M17 -3 l3 3 l-3 3"/>';break;
      case 'pulse': g+='<path d="M-16 5 h5 v-10 h7 v10 h7 v-10 h7 v10 h5"/>';break;
      case 'sto': g+='<path d="M0 -15 L13 -10 V1 Q13 11 0 16 Q-13 11 -13 1 V-10 Z"/><text x="0" y="3" text-anchor="middle" font-size="8" font-weight="700" fill="'+color+'" stroke="none">STO</text>';break;
      case 'comm': g+='<rect x="-16" y="-10" width="32" height="20" rx="3"/><path d="M-10 -3 h18 M4 -7 l3 4 l-3 4"/><path d="M10 4 h-18 M-4 0 l-3 4 l3 4"/>';break;
      case 'nc': g+='<circle r="11" stroke-dasharray="3 3"/><path d="M-7 -7 L7 7"/>';break;
      default: g+='<circle r="11"/><path d="M-6 0 h12"/>';
    }
    return g+'</g>';
  }

  function buildBlocks(model){
    var blocks=[],secs=model.pins||[];
    for(var si=0;si<secs.length;si++){
      var sec=secs[si],items=sec.items||[],L=[],R=[];
      for(var ii=0;ii<items.length;ii++){
        var it=items[ii],ti=tinfo(it[1]),side=it[3]||ti.side;
        var pin={code:it[0],type:it[1],desc:it[2],side:side,color:ti.c,icon:ti.icon,bus:ti.bus};
        if(side==='L') L.push(pin); else R.push(pin);
      }
      blocks.push({title:sec.title||'',left:L,right:R});
    }
    return blocks;
  }

  function shortCode(name,max){var s=String(name||'U1');if(s.length>max)s=s.slice(0,max-1)+'…';return s;}

  function drawSide(pins,side,topY){
    if(!pins.length) return '';
    var s='';
    var edge=side==='L'?XL:XR;
    var outer=side==='L'?250:1410;
    var symX=side==='L'?228:1432;
    var labelX=side==='L'?206:1454;
    var anchor=side==='L'?'end':'start';
    var busX=side==='L'?286:1374;
    var groups={};
    for(var i=0;i<pins.length;i++){
      var p=pins[i], y=topY+i*ROW+ROW/2;
      if(p.bus){
        s+=line(edge,y,busX,y,p.color,WIRE);
        if(!groups[p.bus]) groups[p.bus]={y1:y,y2:y,color:p.color,icon:p.icon,type:p.type};
        groups[p.bus].y1=Math.min(groups[p.bus].y1,y); groups[p.bus].y2=Math.max(groups[p.bus].y2,y);
      } else {
        s+=line(edge,y,outer,y,p.color,WIRE);
        s+=icon(p.icon,symX,y,p.color);
        var lines=wrap(String(p.desc||''),24);
        for(var li=0;li<lines.length;li++){
          s+=text(labelX,y+(lines.length===1?4:(-4+li*15)),lines[li],'p-label',anchor,BLACK,13,false);
        }
      }
      s+='<circle cx="'+edge+'" cy="'+y+'" r="6" fill="#ffffff" stroke="'+p.color+'" stroke-width="1.8"/>';
      s+=text(side==='L'?(edge+12):(edge-12),y+4,p.code,'p-code',side==='L'?'start':'end',BLACK,13,true);
    }
    for(var k in groups){
      if(!groups.hasOwnProperty(k)) continue;
      var g=groups[k], ym=(g.y1+g.y2)/2;
      s+=line(busX,g.y1,busX,g.y2,g.color,WIRE);
      s+=line(busX,ym,outer,ym,g.color,WIRE);
      s+=icon(g.icon,symX,ym,g.color);
      s+=text(labelX,ym-2,k,'p-label',anchor,BLACK,13,true);
      if(g.type==='ac') s+=text(labelX,ym+14,'1/3 pha tùy model','p-tiny',anchor,'#555',11,false);
      if(g.type==='motor') s+=text(labelX,ym+14,'U / V / W','p-tiny',anchor,'#555',11,false);
    }
    return s;
  }

  function renderSvg(model){
    var blocks=buildBlocks(model);
    var blockTop=120;
    var yy=blockTop+60;
    for(var i=0;i<blocks.length;i++){
      var b=blocks[i];
      b.headerH=b.title?HEAD:0;
      b.bodyH=Math.max(b.left.length*ROW,b.right.length*ROW,ROW);
      b.y=yy;
      yy+=b.headerH+b.bodyH+14;
    }
    var blockBottom=yy+6, H=blockBottom+150;
    var s='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="So do chan '+esc(model.name||'')+'">';
    /* defs + styles */
    s+='<defs><style>text{font-family:"Segoe UI",Arial,"DejaVu Sans",sans-serif;fill:'+BLACK+'}.p-title{font-size:26px;font-weight:700}.p-sub{font-size:14px;fill:#444}.p-block{font-size:15px;font-weight:700}.p-code{font-size:13px;font-weight:700}.p-label{font-size:13px}.p-sec{font-size:13px;font-weight:700;letter-spacing:.6px}.p-legend{font-size:12px}.p-tiny{font-size:11px;fill:#555}.p-info{font-size:12px}.p-info b{font-weight:700}</style></defs>';
    /* white background */
    s+='<rect width="'+W+'" height="'+H+'" fill="#ffffff"/>';
    /* outer frame */
    s+='<rect x="12" y="12" width="'+(W-24)+'" height="'+(H-24)+'" fill="none" stroke="'+BLACK+'" stroke-width="'+STROKE+'"/>';
    /* title top-left */
    s+=text(30,46,shortCode(model.name||'So do chan',46),'p-title','start',BLACK,26,true);
    s+=text(30,68,shortCode((model.scope||'')+'  ·  Sơ đồ mạch điện',92),'p-sub','start','#444',14,false);
    if(model.manual) s+=text(30,86,'Manual: '+shortCode(model.manual||'-',62),'p-sub','start','#666',12,false);
    /* top-right info box */
    var ix=W-300, iy=20, iw=270, ih=124;
    s+=line(ix,iy,ix+iw,iy,BLACK,STROKE);
    s+=line(ix+iw,iy,ix+iw,iy+ih,BLACK,STROKE);
    s+=line(ix+iw,iy+ih,ix,iy+ih,BLACK,STROKE);
    s+=line(ix,iy+ih,ix,iy,BLACK,STROKE);
    var iy2=iy+20;
    s+=text(ix+10,iy2,'Model: '+shortCode(model.name||'',34),'p-info','start',BLACK,12,true); iy2+=18;
    s+=text(ix+10,iy2,'Nguồn: '+shortCode(model.manual||'-',28),'p-info','start',BLACK,12,false); iy2+=18;
    s+=text(ix+10,iy2,'Ký hiệu: IEC','p-info','start',BLACK,12,false); iy2+=18;
    var vtxt = (model.verified!==false)?'Đã đối chiếu manual':'Chưa xác minh đầy đủ';
    s+=text(ix+10,iy2,vtxt,'p-info','start',BLACK,12,true); iy2+=18;
    s+=text(ix+10,iy2,'Trang 1/1','p-info','start',BLACK,12,false);
    /* verified badge */
    if(model.verified!==false){
      s+='<rect x="'+(ix+iw-118)+'" y="'+(iy+ih-22)+'" width="108" height="16" rx="8" fill="#eaf5ee" stroke="#1b6e35"/>';
      s+=text(ix+iw-64,iy+ih-10,'Đã đối chiếu','p-tiny','middle','#1b6e35',10,true);
    }
    /* U1 block */
    var ubx=XL, uby=blockTop, ubw=XR-XL, ubh=blockBottom-blockTop;
    s+=line(ubx,uby,ubx+ubw,uby,BLACK,STROKE);
    s+=line(ubx+ubw,uby,ubx+ubw,uby+ubh,BLACK,STROKE);
    s+=line(ubx+ubw,uby+ubh,ubx,uby+ubh,BLACK,STROKE);
    s+=line(ubx,uby+ubh,ubx,uby,BLACK,STROKE);
    s+=text((XL+XR)/2,uby+22,'U1','p-block','middle',BLACK,15,true);
    s+=text((XL+XR)/2,uby+40,shortCode(model.name||'',40),'p-tiny','middle','#444',11,false);
    s+=line(XL+14,uby+48,XR-14,uby+48,BLACK,STROKE);
    /* sections */
    var y=uby+60;
    for(var bi=0;bi<blocks.length;bi++){
      var b=blocks[bi];
      if(b.title){
        s+=text(XL+16,y+13,b.title.toUpperCase(),'p-sec','start',BLACK,13,true);
        s+=line(XL+16,y+18,XR-16,y+18,BLACK,STROKE);
        y+=HEAD;
      }
      s+=drawSide(b.left,'L',y); s+=drawSide(b.right,'R',y);
      y+=b.bodyH+14;
    }
    /* bottom legend + note */
    var ly=blockBottom+30;
    s+=line(30,ly-18,W-30,ly-18,BLACK,STROKE);
    var legend=[['ac','AC'],['motor','Motor'],['ctrl','Điều khiển'],['comm','Truyền thông'],['dc','DC/phanh'],['gnd','Đất/PE'],['nc','Không dùng']];
    var lx=34;
    for(var li=0;li<legend.length;li++){
      var col=COL[legend[li][0]];
      s+='<circle cx="'+lx+'" cy="'+ly+'" r="5" fill="'+col+'"/>';
      s+=text(lx+10,ly+4,legend[li][1],'p-legend','start',BLACK,12,false);
      lx+=legend[li][1].length*8.6+34;
    }
    s+=text(34,ly+26,'Chân là vòng tròn tại mép khối U1. Màu dây = loại tín hiệu. Nội dung chi tiết xem tab Bảng.','p-tiny','start','#555',11,false);
    if(model.warning){ var wlines=wrap('LƯU Ý: '+model.warning,150); for(var wi=0;wi<wlines.length;wi++){ s+=text(34,ly+44+wi*14,wlines[wi],'p-tiny','start','#b3261e',11,true); } }
    s+=text(34,H-14,'Chỉ vẽ đúng các chân có trong bảng dữ liệu. Đối chiếu manual đúng model/revision trước khi đấu dây.','p-tiny','start','#555',10,false);
    s+='</svg>';
    return s;
  }

  /* ---- Overlay (lazy) ---- */
  var __models={};
  var __seq=0;
  function storeModel(m){var id='pm'+(++__seq);__models[id]=m;return id;}

  var overlay=null, ovScale=1, ovTx=0, ovTy=0, ovDragging=false, ovLastX=0, ovLastY=0;
  var ovW=W, ovH=1000;
  var pinchLastDist=0, pinchScale=1;

  function ensureOverlay(){
    if(overlay) return overlay;
    overlay=document.createElement('div');
    overlay.id='pinoutOverlay';
    overlay.className='pinout-overlay';
    overlay.hidden=true;
    overlay.innerHTML=
      '<div class="pinout-overlay-bar">'+
        '<button type="button" class="pinout-ov-btn" data-ov="close">Đóng</button>'+
        '<button type="button" class="pinout-ov-btn" data-ov="zin">+</button>'+
        '<button type="button" class="pinout-ov-btn" data-ov="zout">−</button>'+
        '<button type="button" class="pinout-ov-btn" data-ov="reset">Về giữa</button>'+
        '<span class="pinout-ov-hint">Cuộn+Ctrl để zoom · kéo để di chuyển · Esc đóng</span>'+
      '</div>'+
      '<div class="pinout-overlay-stage"><div class="pinout-overlay-content"></div></div>';
    document.body.appendChild(overlay);
    var stage=overlay.querySelector('.pinout-overlay-stage');
    var content=overlay.querySelector('.pinout-overlay-content');
    function apply(){ content.style.transform='translate('+ovTx+'px,'+ovTy+'px) scale('+ovScale+')'; content.style.transformOrigin='0 0'; }
    function fit(){
      var sw=stage.clientWidth||overlay.clientWidth||window.innerWidth||1;
      var sh=stage.clientHeight||overlay.clientHeight||window.innerHeight||1;
      var s=Math.min(sw/ovW, sh/ovH, 1);
      ovScale=s; ovTx=(sw-ovW*s)/2; ovTy=(sh-ovH*s)/2; apply();
    }
    function reset(){ fit(); }
    function zoomBy(delta,cx,cy){
      var ns=Math.min(8,Math.max(0.1,ovScale*(1+delta)));
      var rect=stage.getBoundingClientRect();
      var x=(cx==null?stage.clientWidth/2:cx-rect.left);
      var y=(cy==null?stage.clientHeight/2:cy-rect.top);
      ovTx=x-(x-ovTx)*(ns/ovScale);
      ovTy=y-(y-ovTy)*(ns/ovScale);
      ovScale=ns; apply();
    }
    overlay.querySelector('[data-ov="close"]').addEventListener('click',closeOverlay);
    overlay.querySelector('[data-ov="zin"]').addEventListener('click',function(){zoomBy(0.25);});
    overlay.querySelector('[data-ov="zout"]').addEventListener('click',function(){zoomBy(-0.2);});
    overlay.querySelector('[data-ov="reset"]').addEventListener('click',reset);
    /* mouse drag */
    stage.addEventListener('mousedown',function(e){ ovDragging=true; ovLastX=e.clientX; ovLastY=e.clientY; stage.style.cursor='grabbing'; });
    window.addEventListener('mousemove',function(e){ if(!ovDragging||overlay.hidden) return; ovTx+=e.clientX-ovLastX; ovTy+=e.clientY-ovLastY; ovLastX=e.clientX; ovLastY=e.clientY; apply(); });
    window.addEventListener('mouseup',function(){ ovDragging=false; if(stage) stage.style.cursor='grab'; });
    /* wheel */
    stage.addEventListener('wheel',function(e){ e.preventDefault(); if(e.ctrlKey||e.metaKey){ zoomBy(e.deltaY<0?0.15:-0.15,e.clientX,e.clientY); } else { ovTx-=e.deltaX; ovTy-=e.deltaY; apply(); } },{passive:false});
    /* touch */
    function dist(t){var dx=t[0].clientX-t[1].clientX,dy=t[0].clientY-t[1].clientY;return Math.hypot(dx,dy);}
    stage.addEventListener('touchstart',function(e){ e.preventDefault(); if(e.touches.length===1){ ovDragging=true; ovLastX=e.touches[0].clientX; ovLastY=e.touches[0].clientY; } else if(e.touches.length===2){ ovDragging=false; pinchLastDist=dist(e.touches); pinchScale=ovScale; } },{passive:false});
    stage.addEventListener('touchmove',function(e){ e.preventDefault(); if(e.touches.length===1 && ovDragging){ ovTx+=e.touches[0].clientX-ovLastX; ovTy+=e.touches[0].clientY-ovLastY; ovLastX=e.touches[0].clientX; ovLastY=e.touches[0].clientY; apply(); } else if(e.touches.length===2){ var d=dist(e.touches); var ratio=d/pinchLastDist; var ns=Math.min(8,Math.max(0.1,ovScale*ratio)); var mx=(e.touches[0].clientX+e.touches[1].clientX)/2; var my=(e.touches[0].clientY+e.touches[1].clientY)/2; var rect=stage.getBoundingClientRect(); var x=mx-rect.left, y=my-rect.top; ovTx=x-(x-ovTx)*(ns/ovScale); ovTy=y-(y-ovTy)*(ns/ovScale); ovScale=ns; pinchLastDist=d; apply(); } },{passive:false});
    stage.addEventListener('touchend',function(e){ if(e.touches.length===0) ovDragging=false; if(e.touches.length===1){ ovDragging=true; ovLastX=e.touches[0].clientX; ovLastY=e.touches[0].clientY; } },{passive:false});
    overlay._apply=apply; overlay._reset=reset;
    return overlay;
  }
  function openOverlay(model){
    ensureOverlay();
    var content=overlay.querySelector('.pinout-overlay-content');
    content.innerHTML=renderSvg(model);
    var svg=content.querySelector('svg');
    if(svg){ ovW=parseFloat(svg.getAttribute('width'))||W; ovH=parseFloat(svg.getAttribute('height'))||1000; }
    overlay.hidden=false;
    overlay._reset();
    if(window.requestAnimationFrame) requestAnimationFrame(function(){ if(overlay && !overlay.hidden) overlay._reset(); });
    document.body.style.overflow='hidden';
  }
  function closeOverlay(){
    if(!overlay) return;
    overlay.hidden=true;
    var content=overlay.querySelector('.pinout-overlay-content');
    if(content) content.innerHTML='';
    document.body.style.overflow='';
  }
  /* store reset hook */
  /* expose close */
  window.__closePinoutOverlay=closeOverlay;

  /* keyboard */
  document.addEventListener('keydown',function(e){
    if(!overlay||overlay.hidden) return;
    if(e.key==='Escape'){ closeOverlay(); e.preventDefault(); }
    else if(e.key==='+'||e.key==='='){ overlay.querySelector('[data-ov="zin"]').click(); e.preventDefault(); }
    else if(e.key==='-'){ overlay.querySelector('[data-ov="zout"]').click(); e.preventDefault(); }
    else if(e.key==='0'){ overlay.querySelector('[data-ov="reset"]').click(); e.preventDefault(); }
  });

  function renderTable(model){
    var html='';
    (model.pins||[]).forEach(function(sec){
      html+='<div class="pin-section"><h3>'+esc(sec.title)+'</h3><div class="pin-table">';
      (sec.items||[]).forEach(function(it){
        var ti=tinfo(it[1]);
        html+='<div class="pin-row"><div class="pin-code"><span class="pin-dot" style="background:'+ti.c+'"></span>'+esc(it[0])+'<span class="pin-type">'+esc(TYPE_LABEL[it[1]]||it[1])+'</span></div><div class="pin-desc">'+esc(it[2])+'</div></div>';
      });
      html+='</div></div>';
    });
    return html;
  }

  function render(model){
    var mid=storeModel(model);
    var head='<div class="pinout-head"><h2>'+esc(model.name)+' · Sơ đồ chân</h2><p class="meta">'+esc(model.scope||'')+'</p></div>';
    var openBtn='<div class="pinout-openrow"><button type="button" class="btn primary" data-pinout-open="'+mid+'">Xem sơ đồ</button><span class="pinout-openhint">Mở sơ đồ toàn màn hình (zoom/kéo)</span></div>';
    var tabs='<div class="pinout-tabs" role="tablist"><button type="button" class="pinout-tab active" data-pinout-tab="schematic">Sơ đồ</button><button type="button" class="pinout-tab" data-pinout-tab="table">Bảng</button></div>';
    var paneSvg='<div class="pinout-pane" data-pinout-pane="schematic"><div class="pinout-placeholder">Bấm <b>Xem sơ đồ</b> để mở sơ đồ mạch điện toàn màn hình. SVG chỉ được dựng khi bấm.</div></div>';
    var src='<div class="pin-source"><b>Manual đối chiếu:</b> '+esc(model.manual||'');
    if(model.source) src+='<br><b>Nguồn xác minh từng chân:</b> '+esc(model.source);
    src+='<br><a class="btn primary" href="'+esc(model.url||'#')+'" target="_blank" rel="noopener">Mở manual / tài liệu hãng ↗</a></div>';
    var paneTbl='<div class="pinout-pane" data-pinout-pane="table" hidden>'+renderTable(model)+'</div>';
    var warn='<div class="pin-warning">'+(model.note?'<b>Ghi chú:</b> '+esc(model.note)+'<br>':'')+'<b>Lưu ý:</b> '+esc(model.warning||'Đây là sơ đồ chú thích chân để tra cứu, không phải bản vẽ vị trí vật lý của mọi frame. Kiểm tra đúng mã máy, suffix, revision và sơ đồ gốc trước khi đấu dây.')+'</div>';
    return '<section class="panel pinout-compact pinout-wrap">'+head+openBtn+tabs+paneSvg+paneTbl+src+warn+'</section>';
  }

  /* click handlers */
  document.addEventListener('click',function(e){
    var ob=e.target&&e.target.closest?e.target.closest('[data-pinout-open]'):null;
    if(ob){ var mid=ob.getAttribute('data-pinout-open'); if(__models[mid]) openOverlay(__models[mid]); return; }
    var btn=e.target&&e.target.closest?e.target.closest('[data-pinout-tab]'):null;
    if(!btn) return;
    var wrap=btn.closest('.pinout-wrap'); if(!wrap) return;
    var tab=btn.getAttribute('data-pinout-tab');
    wrap.querySelectorAll('[data-pinout-tab]').forEach(function(b){ b.classList.toggle('active',b.getAttribute('data-pinout-tab')===tab); });
    wrap.querySelectorAll('[data-pinout-pane]').forEach(function(p){ p.hidden=p.getAttribute('data-pinout-pane')!==tab; });
  });

  window.PinoutSchematic={render:render,renderSvg:renderSvg,renderTable:renderTable,types:TYPE_LABEL};

  var __pinoutCss=
    '.pinout-wrap{max-width:100%}\n'+
    '.pinout-head h2{margin:0 0 4px;font-size:20px}\n'+
    '.pinout-head .meta{margin:0 0 10px;font-size:13px;color:var(--m,#9fb3c2)}\n'+
    '.pinout-openrow{display:flex;align-items:center;gap:10px;margin:6px 0 12px;flex-wrap:wrap}\n'+
    '.pinout-openhint{font-size:12px;color:var(--m,#9fb3c2)}\n'+
    '.pinout-tabs{display:flex;gap:8px;margin:10px 0 12px}\n'+
    '.pinout-tab{border:1px solid var(--line,#405060);background:rgba(120,145,165,.08);color:var(--text,#eaf0f5);border-radius:999px;padding:7px 16px;font-size:13px;cursor:pointer}\n'+
    '.pinout-tab.active{background:#1d2d3a;border-color:#6fb7e8;color:#e8f0f6}\n'+
    '.pinout-placeholder{padding:18px;border:1px dashed var(--line,#405060);border-radius:9px;color:var(--m,#9fb3c2);font-size:13px;background:#0a1218}\n'+
    '.pinout-svg-scroll{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;border:1px solid var(--line,#405060);border-radius:9px;background:#fff;max-width:100%}\n'+
    '.pinout-svg-scroll svg{display:block;min-width:760px;height:auto}\n'+
    '.pinout-svg-hint{font-size:12px;color:var(--m,#9fb3c2);margin:6px 0 0}\n'+
    '.pinout-pane[hidden]{display:none}\n'+
    '.pinout-overlay{position:fixed;inset:0;z-index:9999;background:#ffffff;display:flex;flex-direction:column}\n'+
    '.pinout-overlay[hidden]{display:none}\n'+
    '.pinout-overlay-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid #ccc;background:#f5f5f5;flex-wrap:wrap}\n'+
    '.pinout-ov-btn{border:1px solid #999;background:#fff;border-radius:6px;padding:6px 12px;font-size:14px;cursor:pointer}\n'+
    '.pinout-ov-btn:hover{background:#e8e8e8}\n'+
    '.pinout-ov-hint{font-size:12px;color:#555;margin-left:auto}\n'+
    '.pinout-overlay-stage{flex:1;overflow:hidden;position:relative;cursor:grab;touch-action:none;background:#fff}\n'+
    '.pinout-overlay-content{position:absolute;top:0;left:0;will-change:transform}\n'+
    '.pinout-overlay-content svg{display:block}\n';
  function __injectPinoutCss(){ if(!document||!document.head) return; if(document.getElementById('pinoutSchematicCss')) return; var st=document.createElement('style'); st.id='pinoutSchematicCss'; st.textContent=__pinoutCss; document.head.appendChild(st); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',__injectPinoutCss); else __injectPinoutCss();
})();

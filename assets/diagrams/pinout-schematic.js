/* Bộ vẽ sơ đồ mạch điện (SVG) dùng chung cho mọi model sơ đồ chân.
   Dữ liệu đầu vào: model.pins = [{title, kind:'power'|'control'|'connector', items:[[code,type,desc,side?]]}]
   Không tự sinh thêm chân: chỉ vẽ đúng các item có trong dữ liệu. */
(function(){
  var C={ac:'#e6b75c',motor:'#7fd0a6',ctrl:'#6fb7e8',comm:'#b79bea',dc:'#e08f7a',gnd:'#9fb3c2',nc:'#5f7382'};
  var T={
    ac:{c:C.ac,side:'L',icon:'ac',bus:'Nguồn AC vào'},
    motor:{c:C.motor,side:'R',icon:'motor',bus:'Motor 3~'},
    dc:{c:C.dc,side:'L',icon:'dc'},
    brake:{c:C.dc,side:'L',icon:'res'},
    pe:{c:C.gnd,side:'L',icon:'pe',bus:'Đất bảo vệ PE'},
    pwr:{c:C.ctrl,side:'L',icon:'pwr'},
    gnd:{c:C.gnd,side:'L',icon:'gnd'},
    di:{c:C.ctrl,side:'L',icon:'di'},
    ai:{c:C.ctrl,side:'L',icon:'ai'},
    pulsein:{c:C.ctrl,side:'L',icon:'pulse'},
    sto:{c:C.ctrl,side:'L',icon:'sto'},
    relay:{c:C.ctrl,side:'R',icon:'relay'},
    do:{c:C.ctrl,side:'R',icon:'do'},
    ao:{c:C.ctrl,side:'R',icon:'ao'},
    pulse:{c:C.ctrl,side:'R',icon:'pulse'},
    enc:{c:C.ctrl,side:'R',icon:'pulse'},
    comm:{c:C.comm,side:'R',icon:'comm'},
    nc:{c:C.nc,side:'L',icon:'nc'}
  };
  var TYPE_LABEL={ac:'Mạch lực AC',motor:'Ngõ ra motor',dc:'DC bus / phanh',brake:'Điện trở hãm',pe:'Đất PE',pwr:'Nguồn điều khiển',gnd:'Chung / 0V',di:'Ngõ vào số',ai:'Ngõ vào analog',pulsein:'Ngõ vào xung',sto:'An toàn STO',relay:'Tiếp điểm relay',do:'Ngõ ra số / transistor',ao:'Ngõ ra analog',pulse:'Ngõ ra xung',enc:'Encoder',comm:'Truyền thông',nc:'Không dùng'};
  var W=1660, XL=600, XR=1060, ROW=46, HEAD=34, GID='pinoutBg';

  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  function tinfo(t){return T[t]||T.di;}
  function shortLabel(desc){
    var s=String(desc||'').replace(/\s+/g,' ').trim();
    var i=s.search(/[;(]/); if(i>2) s=s.slice(0,i);
    s=s.replace(/[.,:\s]+$/,'');
    if(s.length>38){ s=s.slice(0,36).replace(/\s+\S*$/,'')+'…'; }
    return s;
  }
  function wrap(s,max){
    s=String(s||''); var words=s.split(' '),lines=[],cur='';
    for(var i=0;i<words.length;i++){
      var w=words[i]; if(!cur){cur=w;} else if((cur+' '+w).length<=max){cur+=' '+w;} else {lines.push(cur);cur=w;}
    }
    if(cur)lines.push(cur);
    if(lines.length>2){ lines=lines.slice(0,2); lines[1]=lines[1].slice(0,Math.max(4,max-1))+'…'; }
    return lines;
  }
  function text(x,y,str,cls,anchor,color){
    return '<text x="'+x+'" y="'+y+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(color?' fill="'+color+'"':'')+' class="'+(cls||'')+'">'+esc(str)+'</text>';
  }

  function icon(type,x,y,color){
    var g='<g transform="translate('+x+' '+y+')" fill="none" stroke="'+color+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">';
    switch(type){
      case 'ac':
        g+='<circle r="16"/><path d="M-9 0 Q-4.5 -9 0 0 T 9 0"/>';break;
      case 'motor':
        g+='<circle r="19"/><text x="0" y="-1" text-anchor="middle" font-size="18" font-weight="700" fill="'+color+'" stroke="none">M</text><text x="0" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="'+color+'" stroke="none">3~</text>';break;
      case 'dc':
        g+='<rect x="-18" y="-12" width="36" height="24" rx="4"/><text x="0" y="4" text-anchor="middle" font-size="12" font-weight="700" fill="'+color+'" stroke="none">DC</text>';break;
      case 'res':
        g+='<rect x="-20" y="-13" width="40" height="26" rx="3" stroke-opacity=".35"/><path d="M-16 0 h3 l4 -9 l5 18 l5 -18 l5 18 l5 -18 l4 9 h3"/>';break;
      case 'pe':
        g+='<path d="M0 -14 v9"/><path d="M-15 5 h30"/><path d="M-10 11 h20"/><path d="M-5 17 h10"/>';break;
      case 'gnd':
        g+='<path d="M-15 0 h30"/><path d="M0 0 v-9"/><path d="M-9 8 h18" stroke-opacity=".6"/><path d="M-4 14 h8" stroke-opacity=".6"/>';break;
      case 'pwr':
        g+='<circle r="15"/><path d="M-7 0 h14 M0 -7 v14"/>';break;
      case 'di':
        g+='<circle cx="-12" cy="0" r="3"/><circle cx="6" cy="0" r="3"/><path d="M-9 0 L2 -12"/><path d="M6 0 h8"/>';break;
      case 'do':
        g+='<circle r="15"/><path d="M-6 -9 v18"/><path d="M-6 -3 L5 -9 v-4"/><path d="M-6 3 L5 9 v4"/><path d="M4 9 l-5 -1 M4 9 l-1 -4"/>';break;
      case 'relay':
        g+='<rect x="-18" y="-12" width="18" height="24" rx="3"/><path d="M0 0 h7"/><path d="M7 0 L17 -10"/><circle cx="18" cy="0" r="2.5"/>';break;
      case 'ai':
        g+='<path d="M-16 -13 L6 0 L-16 13 Z"/><path d="M-10 -4 q4 -5 8 0 t 8 0" stroke-width="2"/><path d="M6 0 h10"/>';break;
      case 'ao':
        g+='<path d="M-6 -13 L16 0 L-6 13 Z"/><path d="M16 0 h6"/><path d="M18 -4 l4 4 l-4 4"/>';break;
      case 'pulse':
        g+='<path d="M-18 6 h6 v-12 h8 v12 h8 v-12 h8 v12 h6"/>';break;
      case 'sto':
        g+='<path d="M0 -17 L15 -11 V2 Q15 13 0 18 Q-15 13 -15 2 V-11 Z"/><text x="0" y="4" text-anchor="middle" font-size="10" font-weight="700" fill="'+color+'" stroke="none">STO</text>';break;
      case 'comm':
        g+='<rect x="-18" y="-12" width="36" height="24" rx="4"/><path d="M-11 -4 h20 M5 -8 l4 4 l-4 4"/><path d="M11 5 h-20 M-5 1 l-4 4 l4 4"/>';break;
      case 'nc':
        g+='<circle r="13" stroke-dasharray="4 4"/><path d="M-8 -8 L8 8"/>';break;
      default:
        g+='<circle r="13"/><path d="M-7 0 h14"/>';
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

  function shortCode(name,max){
    var s=String(name||'U1');
    if(s.length>max) s=s.slice(0,max-1)+'…';
    return s;
  }

  function drawSide(pins,side,topY){
    if(!pins.length) return '';
    var s='';
    var edge=side==='L'?XL:XR;
    var outer=side==='L'?300:1360;
    var symX=side==='L'?278:1382;
    var labelX=side==='L'?256:1404;
    var anchor=side==='L'?'end':'start';
    var busX=side==='L'?346:1314;
    var groups={};
    for(var i=0;i<pins.length;i++){
      var p=pins[i], y=topY+i*ROW+ROW/2;
      // pin circle + wire to outer point or bus
      if(p.bus){
        s+='<line x1="'+edge+'" y1="'+y+'" x2="'+busX+'" y2="'+y+'" stroke="'+p.color+'" stroke-width="3.4" stroke-linecap="round"/>';
        if(!groups[p.bus]) groups[p.bus]={y1:y,y2:y,color:p.color,icon:p.icon,type:p.type};
        groups[p.bus].y1=Math.min(groups[p.bus].y1,y); groups[p.bus].y2=Math.max(groups[p.bus].y2,y);
      } else {
        s+='<line x1="'+edge+'" y1="'+y+'" x2="'+outer+'" y2="'+y+'" stroke="'+p.color+'" stroke-width="3.4" stroke-linecap="round"/>';
        s+=icon(p.icon,symX,y,p.color);
        var lines=wrap(shortLabel(p.desc),21);
        for(var li=0;li<lines.length;li++){
          s+=text(labelX,y+(lines.length===1?4:(-2+li*16)),lines[li],'p-label',anchor);
        }
      }
      s+='<circle cx="'+edge+'" cy="'+y+'" r="8" fill="#0f1b24" stroke="'+p.color+'" stroke-width="3.2"/>';
      s+=text(side==='L'?(XL+22):(XR-22),y+5,p.code,'p-code',side==='L'?'start':'end',p.color);
    }
    for(var k in groups){
      if(!groups.hasOwnProperty(k)) continue;
      var g=groups[k], ym=(g.y1+g.y2)/2;
      s+='<line x1="'+busX+'" y1="'+g.y1+'" x2="'+busX+'" y2="'+g.y2+'" stroke="'+g.color+'" stroke-width="3.2"/>';
      s+='<line x1="'+busX+'" y1="'+ym+'" x2="'+outer+'" y2="'+ym+'" stroke="'+g.color+'" stroke-width="3.4"/>';
      s+=icon(g.icon,symX,ym,g.color);
      s+=text(labelX,ym-2,k,'p-label',anchor);
      if(g.type==='ac') s+=text(labelX,ym+16,'1/3 pha tùy model','p-tiny',anchor);
      if(g.type==='motor') s+=text(labelX,ym+16,'U / V / W','p-tiny',anchor);
    }
    return s;
  }

  function renderSvg(model){
    var blocks=buildBlocks(model);
    var yy=blockTopStart();
    function blockTopStart(){return 168;}
    yy=blockTopStart();
    for(var i=0;i<blocks.length;i++){
      var b=blocks[i];
      b.headerH=b.title?HEAD:0;
      b.bodyH=Math.max(b.left.length*ROW,b.right.length*ROW,ROW);
      b.y=yy;
      yy+=b.headerH+b.bodyH+16;
    }
    var blockTop=104, blockBottom=yy+4, H=blockBottom+92;
    var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Sơ đồ chân '+esc(model.name||'')+'">';
    s+='<defs><linearGradient id="'+GID+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12202b"/><stop offset="1" stop-color="#0a1218"/></linearGradient>';
    s+='<style>text{font-family:"Segoe UI",Arial,"DejaVu Sans",sans-serif;fill:#e8f0f6}.p-title{font-size:23px;font-weight:700}.p-sub{font-size:15px;fill:#a9bac7}.p-block{font-size:17px;font-weight:700;fill:#dfeaf2}.p-code{font-size:18px;font-weight:700}.p-label{font-size:16px;fill:#c9d8e4}.p-sec{font-size:15px;font-weight:700;letter-spacing:1px;fill:#9fb3c2}.p-legend{font-size:14px;fill:#b8c8d5}.p-tiny{font-size:12px;fill:#8296a6}</style></defs>';
    s+='<rect width="'+W+'" height="'+H+'" fill="url(#'+GID+')"/>';
    s+=text(40,44,model.name||'Sơ đồ chân','p-title');
    s+=text(40,72,'SƠ ĐỒ MẠCH ĐIỆN · '+(model.schematicScope||'Chỉ vẽ các chân có trong bảng dữ liệu'),'p-sub');
    if(model.verified!==false) s+='<rect x="'+(W-290)+'" y="22" width="250" height="30" rx="15" fill="#17382c" stroke="#3e8068"/><text x="'+(W-165)+'" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#8fe0bd">Đã đối chiếu manual</text>';
    else s+='<rect x="'+(W-290)+'" y="22" width="250" height="30" rx="15" fill="#3a2e17" stroke="#a07a3a"/><text x="'+(W-165)+'" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#f0cf8a">Chưa xác minh đầy đủ</text>';
    s+='<rect x="'+XL+'" y="'+blockTop+'" width="'+(XR-XL)+'" height="'+(blockBottom-blockTop)+'" rx="20" fill="#1d2d3a" stroke="#426078" stroke-width="2.5"/>';
    s+=text((XL+XR)/2,blockTop+34,'U1 · '+shortCode(model.name||'',30),'p-block','middle');
    s+='<line x1="'+(XL+24)+'" y1="'+(blockTop+48)+'" x2="'+(XR-24)+'" y2="'+(blockTop+48)+'" stroke="#31495c" stroke-width="1.5"/>';
    var y=blockTop+66;
    for(var bi=0;bi<blocks.length;bi++){
      var b=blocks[bi];
      if(b.title){
        s+='<rect x="'+(XL+14)+'" y="'+(y+2)+'" width="'+(XR-XL-28)+'" height="'+(HEAD-8)+'" rx="8" fill="#16242f"/>';
        s+=text(XL+28,y+22,b.title,'p-sec','start','#9fb3c2');
        y+=HEAD;
      }
      s+=drawSide(b.left,'L',y); s+=drawSide(b.right,'R',y);
      y+=b.bodyH+16;
    }
    var ly=blockBottom+42;
    s+='<line x1="40" y1="'+(ly-24)+'" x2="'+(W-40)+'" y2="'+(ly-24)+'" stroke="#243746"/>';
    var legend=[['ac','Mạch lực AC'],['motor','Ngõ ra motor'],['ctrl','Điều khiển (DI/DO/AI/AO/relay/xung)'],['comm','Truyền thông'],['dc','DC bus / điện trở hãm'],['gnd','Đất PE / chung'],['nc','Chưa dùng / NC']];
    var lx=44;
    for(var li=0;li<legend.length;li++){
      var col=C[legend[li][0]];
      s+='<circle cx="'+lx+'" cy="'+ly+'" r="6" fill="'+col+'"/>';
      s+=text(lx+14,ly+5,legend[li][1],'p-legend');
      lx+=28+legend[li][1].length*8.2+18;
      if(lx>W-260){ lx=44; ly+=26; }
    }
    s+=text(40,H-16,'Chân là vòng tròn tại mép khối. Màu dây = loại tín hiệu. Nội dung chi tiết xem tab Bảng.','p-tiny');
    s+='</svg>';
    return s;
  }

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
    var head='<div class="pinout-head"><h2>'+esc(model.name)+' · Sơ đồ chân</h2><p class="meta">'+esc(model.scope||'')+'</p></div>';
    var tabs='<div class="pinout-tabs" role="tablist"><button type="button" class="pinout-tab active" data-pinout-tab="schematic">Sơ đồ</button><button type="button" class="pinout-tab" data-pinout-tab="table">Bảng</button></div>';
    var svg=renderSvg(model);
    var paneSvg='<div class="pinout-pane" data-pinout-pane="schematic"><div class="pinout-svg-scroll">'+svg+'</div><p class="pinout-svg-hint">Trên điện thoại: vuốt ngang trong khung để xem hết sơ đồ.</p></div>';
    var src='<div class="pin-source"><b>Manual đối chiếu:</b> '+esc(model.manual||'');
    if(model.source) src+='<br><b>Nguồn xác minh từng chân:</b> '+esc(model.source);
    src+='<br><a class="btn primary" href="'+esc(model.url||'#')+'" target="_blank" rel="noopener">Mở manual / tài liệu hãng ↗</a></div>';
    var paneTbl='<div class="pinout-pane" data-pinout-pane="table" hidden>'+renderTable(model)+'</div>';
    var warn='<div class="pin-warning">'+(model.note?'<b>Ghi chú:</b> '+esc(model.note)+'<br>':'')+'<b>Lưu ý:</b> '+esc(model.warning||'Đây là sơ đồ chú thích chân để tra cứu, không phải bản vẽ vị trí vật lý của mọi frame. Kiểm tra đúng mã máy, suffix, revision và sơ đồ gốc trước khi đấu dây.')+'</div>';
    return '<section class="panel pinout-compact pinout-wrap">'+head+tabs+paneSvg+paneTbl+src+warn+'</section>';
  }

  document.addEventListener('click',function(e){
    var btn=e.target&&e.target.closest?e.target.closest('[data-pinout-tab]'):null;
    if(!btn) return;
    var wrap=btn.closest('.pinout-wrap'); if(!wrap) return;
    var tab=btn.getAttribute('data-pinout-tab');
    wrap.querySelectorAll('[data-pinout-tab]').forEach(function(b){ b.classList.toggle('active',b.getAttribute('data-pinout-tab')===tab); });
    wrap.querySelectorAll('[data-pinout-pane]').forEach(function(p){ p.hidden=p.getAttribute('data-pinout-pane')!==tab; });
  });

  window.PinoutSchematic={render:render,renderSvg:renderSvg,renderTable:renderTable,types:TYPE_LABEL};
  var __pinoutCss='\n.pinout-wrap{max-width:100%}\n.pinout-head h2{margin:0 0 4px;font-size:20px}\n.pinout-head .meta{margin:0 0 10px;font-size:13px;color:var(--m,#9fb3c2)}\n.pinout-tabs{display:flex;gap:8px;margin:10px 0 12px}\n.pinout-tab{border:1px solid var(--line,#405060);background:rgba(120,145,165,.08);color:var(--text,#eaf0f5);border-radius:999px;padding:7px 16px;font-size:13px;cursor:pointer}\n.pinout-tab.active{background:#1d2d3a;border-color:#6fb7e8;color:#e8f0f6}\n.pinout-svg-scroll{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;border:1px solid var(--line,#405060);border-radius:9px;background:#0a1218;max-width:100%}\n.pinout-svg-scroll svg{display:block;min-width:760px;height:auto}\n.pinout-svg-hint{font-size:12px;color:var(--m,#9fb3c2);margin:6px 0 0}\n.pinout-pane[hidden]{display:none}\n';
  function __injectPinoutCss(){ if(!document||!document.head) return; if(document.getElementById('pinoutSchematicCss')) return; var st=document.createElement('style'); st.id='pinoutSchematicCss'; st.textContent=__pinoutCss; document.head.appendChild(st); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',__injectPinoutCss); else __injectPinoutCss();
})();
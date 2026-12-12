// A searchable mode for the existing command pane. Keep typed commands intact.
export type Entry = { label:string; kind:string; keywords?:string; action:()=>void };
export function setupFind(entries:Entry[], open:(show:boolean)=>void) {
  const panel = document.querySelector<HTMLElement>('#term')!;
  const trigger = document.querySelector<HTMLButtonElement>('[data-palette]')!;
  const search = panel.querySelector<HTMLInputElement>('#find')!;
  const results = panel.querySelector<HTMLElement>('#matches')!;
  const status = panel.querySelector<HTMLElement>('#find-status')!;
  const hint = trigger.querySelector('kbd')!;
  hint.textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K';
  let matches:Entry[] = [], active=0, previous:HTMLElement|null=null;
  const visible = () => panel.classList.contains('finding');
  function select(index:number) {
    if (!matches.length) return;
    active=(index+matches.length)%matches.length;
    Array.from(results.children).forEach((item,i)=>item.setAttribute('aria-selected',String(i===active)));
    const option=results.children[active] as HTMLElement;
    search.setAttribute('aria-activedescendant',option.id);
    const top=option.offsetTop;
    if (top < results.scrollTop) results.scrollTop=top;
    else if(top+option.clientHeight>results.scrollTop+results.clientHeight)
      results.scrollTop=top+option.clientHeight-results.clientHeight;
  }
  function close(restore=true) {
    panel.classList.remove('finding');
    search.setAttribute('aria-expanded','false');
    search.removeAttribute('aria-activedescendant');
    open(false);
    if(restore) previous?.focus({preventScroll:true});
  }
  function choose(index:number){
    const entry=matches[index];
    if(!entry) return;
    close();
    entry.action();
  }
  function update(){
    const terms=search.value.toLowerCase().trim().split(/\s+/);
    matches=entries.filter(item=>{
      const text=[item.label,item.kind,item.keywords].join(' ').toLowerCase();
      return terms.every(t=>text.includes(t));
    });
    results.replaceChildren();
    results.scrollTop=0;
    for(const [index,item] of matches.entries()){
      const option=document.createElement('div');
      option.id='match-'+index;
      option.setAttribute('role','option');
      option.textContent=item.label;
      const kind=document.createElement('small');
      kind.textContent=item.kind;
      option.append(kind);
      option.addEventListener('mousedown',e=>e.preventDefault());
      option.addEventListener('click',()=>choose(index));
      results.append(option);
    }
    status.textContent=matches.length ? '' : 'No matches. Try “traffic”, “games” or “email”.';
    if(matches.length) select(0);
    else search.removeAttribute('aria-activedescendant');
  }
  function toggle(){
    if (visible()) return close();
    previous=document.activeElement instanceof HTMLElement ? document.activeElement : trigger;
    panel.classList.add('finding');
    open(true);
    search.value='';
    search.setAttribute('aria-expanded','true');
    update();
    search.focus({preventScroll:true});
  }
  trigger.addEventListener('click',toggle);
  document.addEventListener('keydown',e=>{
    if ((e.metaKey||e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase()==='k') {
      e.preventDefault();e.stopImmediatePropagation();toggle();
    } else if(visible() && e.key==='Escape'){
      e.preventDefault();e.stopImmediatePropagation();close();
    }
  },true);
  search.addEventListener('input',update);
  search.addEventListener('keydown',e=>{
    e.stopPropagation();
    if(e.isComposing)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();select(active+(e.key==='ArrowDown'?1:-1));
    }else if(e.key==='Enter'){
      e.preventDefault();choose(active);
    }
  });
  search.addEventListener('keyup',e=>e.stopPropagation());
  document.addEventListener('pointerdown',e=>{
    const target=e.target as Node;
    if(visible()&&!panel.contains(target)&&!trigger.contains(target)) close(false);
  });
  panel.addEventListener('focusout',e=>{
    if(visible() && e.relatedTarget instanceof Node && !panel.contains(e.relatedTarget) && !trigger.contains(e.relatedTarget))close(false);
  });
  panel.querySelector('#term-close')!.addEventListener('click',e=>{
    if(visible()){e.stopImmediatePropagation();close();}
  },true);
}

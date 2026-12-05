'use strict';

(() => {
  const $ = (s, parent = document) => parent.querySelector(s);
  const $$ = (s, parent = document) => [...parent.querySelectorAll(s)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl = value => { try { const u = new URL(value, location.href); return ['https:', 'http:'].includes(u.protocol) ? esc(u.href) : '#'; } catch { return '#'; } };
  const link = (url, label) => `<a href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  const list = items => `<ul>${(items || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const state = { scenario: 'orderly', group: 'policy', query: '', selected: new Set(), proposal: null, lens: null };
  let data, assessmentMap, evidenceMap, assumptionMap, toastTimer, previousFocus;
  const lensLabels = { act_utilitarian:'Act<br>utility',rule_consequentialist:'Rule<br>consequences',locke:'Locke',nozick:'Nozick',kant:'Kant',scanlon:'Scanlon',rawls:'Rawls',republican:'Republican<br>freedom',virtue:'Virtue',care:'Care',egalitarian:'Equality' };
  const flagLabels = { legitimate_holder_exclusion:'Some legitimate holders lose access',attacker_capture:'Unauthorized capture remains possible',unconsented_reassignment:'Claims reassigned without consent',identity_targeting:'Attributed identity determines treatment',history_reversal:'Accepted transfers may be reversed',discretionary_gatekeeper:'Gatekeeper can control access',finder_discretion:'Recovery depends on finder cooperation',implementation_dependency:'Incomplete implementation dependency',limited_scope:'Limited output coverage',rate_limit:'Owners face a shared exit limit',miner_rents:'Fees can transfer value to miners',conditional_guarantee:'Guarantee depends on stated assumptions' };
  const getProposal = id => data.proposals.find(x => x.id === id);
  const getLens = id => data.lenses.find(x => x.id === id);
  const scenario = () => data.methodology.scenarios.find(x => x.id === state.scenario);
  const records = (p, l) => l.criteria.map(c => assessmentMap.get(`${p.id}|${state.scenario}|${c.id}`));
  const groupOf = p => p.comparisonGroup === 'component' ? 'component' : 'policy';
  function summary(p, l) {
    const rows = records(p, l), scored = rows.filter(a => a?.status === 'scored');
    const complete = scored.length === l.criteria.length;
    const comparable = groupOf(p) === 'policy' && complete;
    return { rows, scored:scored.length, total:l.criteria.length, complete, comparable, value:comparable ? scored.reduce((s,a)=>s+a.value,0)/scored.length : null, range:comparable ? [0,1].map(i=>scored.reduce((s,a)=>s+a.range[i],0)/scored.length) : null, flags:[...new Set(rows.flatMap(a=>a?.flags || []))] };
  }
  function flagLabel(id) { return flagLabels[id] || data.methodology.rightsFlags.find(f=>f.id===id)?.label || id.replaceAll('_',' ').replaceAll('-',' '); }
  function flagHtml(flags) { return flags.length ? `<div class="flag-list">${[...new Set(flags)].map(f=>`<span class="flag-pill">${esc(flagLabel(f))}</span>`).join('')}</div>` : ''; }
  function category(p) { return p.kind === 'Comparator' ? 'Analytical baseline' : p.kind === 'Analyst package' ? 'Conditional package' : p.number ? `BIP ${p.number} · draft` : p.comparisonGroup === 'component' ? 'Research component' : 'Research proposal'; }
  function toast(message) { $('#toast').textContent=message; $('#toast').classList.add('visible'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3000); }
  function setUrl() {
    const u=new URL(location.href); u.searchParams.set('scenario',state.scenario);
    state.group==='component' ? u.searchParams.set('group','component') : u.searchParams.delete('group');
    state.proposal ? u.searchParams.set('proposal',state.proposal) : u.searchParams.delete('proposal');
    state.lens ? u.searchParams.set('lens',state.lens) : u.searchParams.delete('lens');
    state.selected.size ? u.searchParams.set('compare',[...state.selected].join(',')) : u.searchParams.delete('compare');
    history.replaceState(null,'',u);
  }
  function renderScenario() {
    $('#scenario-controls').innerHTML=data.methodology.scenarios.map(s=>`<button type="button" data-scenario="${s.id}" aria-pressed="${s.id===state.scenario}">${esc(s.shortName)}</button>`).join('');
    $('#scenario-description').textContent=scenario().description;
    $('#scenario-assumptions').innerHTML=scenario().assumptions.map(a=>`<li>${esc(a)}</li>`).join('');
    $('#scenario-warning').textContent=scenario().deploymentWarning;
  }
  function filteredProposals() { const q=state.query.toLowerCase(); return data.proposals.filter(p=>groupOf(p)===state.group && (!q || `${p.title} ${p.summary} ${category(p)}`.toLowerCase().includes(q))); }
  function renderMatrix() {
    const proposals=filteredProposals();
    $('#score-matrix thead').innerHTML=`<tr><th scope="col">PROPOSAL / APPROACH</th>${data.lenses.map(l=>`<th scope="col"><button type="button" data-rubric="${l.id}" aria-label="Read ${esc(l.name)} rubric">${lensLabels[l.id] || esc(l.shortName)}</button></th>`).join('')}</tr>`;
    $('#score-matrix tbody').innerHTML=proposals.length ? proposals.map(p=>`<tr class="${state.selected.has(p.id)?'selected':''}"><th scope="row"><div class="row-label">${state.group==='policy'?`<input type="checkbox" data-compare="${p.id}" ${state.selected.has(p.id)?'checked':''} aria-label="Compare ${esc(p.shortTitle)}">`:''}<div><button type="button" class="proposal-name" data-proposal="${p.id}">${esc(p.shortTitle)}</button><span class="proposal-type">${esc(category(p))}</span><span class="proposal-scope">${esc(p.scopeLabel)}</span></div></div></th>${data.lenses.map(l=>{const s=summary(p,l);return `<td><button type="button" class="score-button ${s.value===null?'na':`s${Math.round(s.value)}`}" data-cell="${p.id}|${l.id}" aria-label="${esc(p.shortTitle)}, ${esc(l.name)}: ${s.value===null?`${s.scored} of ${s.total} criteria assessed, no comparable summary`:s.value.toFixed(1)+' out of 4'}. Inspect reasoning.">${s.value===null?`—<span class="coverage">${s.scored}/${s.total}</span>`:s.value.toFixed(1)}${s.flags.length?'<span class="cell-flag" aria-hidden="true">!</span>':''}</button></td>`;}).join('')}</tr>`).join('') : `<tr><td class="empty-row" colspan="${data.lenses.length+1}">No proposals match “${esc(state.query)}”. Try a different search.</td></tr>`;
    $('#loading-message').hidden=true;
    $('#group-note').textContent=state.group==='policy' ? 'Authored frameworks, a conditional combined package, and clearly labeled analytical baselines. Coverage differs: Hourglass covers P2PK; Lost & Found covers voluntary deposits. Partial specifications retain unresolved scores. The combined package assumes completed dependencies.' : 'Building blocks, not complete disposition policies. Inspect their relevant criterion assessments; no comparable lens total is assigned to a component.';
    $$('[data-group]').forEach(b=>{b.classList.toggle('active',b.dataset.group===state.group); b.setAttribute('aria-pressed',String(b.dataset.group===state.group));});
    $('#mobile-proposal').innerHTML=`<option value="">Choose a proposal…</option>${proposals.map(p=>`<option value="${p.id}">${esc(p.shortTitle)}</option>`).join('')}`;
    updateTray();
  }
  function updateTray() { $('#comparison-tray').hidden=!state.selected.size||state.group!=='policy'; $('#comparison-count').textContent=`${state.selected.size} ${state.selected.size===1?'policy':'policies'}`; $('#open-compare').disabled=state.selected.size<2; }
  function renderCompare(scroll=false) {
    const box=$('#comparison-results'); if(state.selected.size<2||state.group!=='policy'){box.hidden=true;return;}
    box.hidden=false;
    const ps=[...state.selected].map(getProposal).filter(Boolean);
    box.innerHTML=`<div class="section-heading"><div><p class="eyebrow">SIDE BY SIDE · ${esc(scenario().shortName)}</p><h3>Where the reasons part company.</h3></div><button class="button small" type="button" id="share-comparison">Copy comparison link</button></div><p class="matrix-help">Values summarize three ordinal judgments. Ranges are interpretive envelopes. Incomplete lenses stay unranked; policy scope and affected populations may still differ.</p><div class="compare-grid" style="grid-template-columns:repeat(${ps.length},minmax(0,1fr))">${ps.map(p=>`<article class="compare-card"><h4>${esc(p.shortTitle)}</h4><p class="compare-sub">${esc(category(p))}<br>${esc(p.scopeLabel)}</p>${data.lenses.map(l=>{let s=summary(p,l);return `<div class="compare-bar-row"><div class="compare-bar-label"><button class="proposal-name" data-cell="${p.id}|${l.id}" type="button" style="font-size:13px;font-weight:500">${esc(l.shortName)}</button><span>${s.value===null?'—':s.value.toFixed(1)}${s.range?`<span class="compare-range">[${s.range[0].toFixed(1)}–${s.range[1].toFixed(1)}]</span>`:''}</span></div><div class="bar-track"><div class="bar-fill" style="width:${s.value===null?0:s.value*25}%"></div></div></div>`}).join('')}${flagHtml(data.proposalFlags[p.id]||[])}<button class="text-link" type="button" data-proposal="${p.id}" style="border:0;background:none;padding:0">Read scope and dependencies</button></article>`).join('')}</div>`;
    if(scroll)box.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function renderRubrics() {
    $('#rubric-list').innerHTML=data.lenses.map((l,i)=>`<details class="rubric" id="rubric-${l.id}"><summary><span class="rubric-symbol">${['Σ','R','L','N','K','S','R','P','V','C','='][i]}</span><span class="rubric-name">${esc(l.name)}</span><span class="rubric-question">${esc(l.question)}</span><span class="rubric-toggle" aria-hidden="true">+</span></summary><div class="rubric-content"><p class="rubric-description">${esc(l.description)}</p><p class="rubric-caveat" style="margin-bottom:20px">Tradition: ${esc(l.thinkers.join(', '))}.</p><div class="criteria-list">${l.criteria.map(c=>`<div class="criterion"><h4>${esc(c.name)}</h4><p>${esc(c.question)}</p><div class="anchor-grid">${Object.entries(c.anchors).map(([score,anchor])=>`<div class="anchor"><strong>${score}</strong><p>${esc(anchor)}</p></div>`).join('')}</div></div>`).join('')}</div><div class="rubric-veto"><strong>Objections a mean cannot resolve</strong>${list(l.vetoes)}</div><div class="reference-links">${l.sources.map(s=>link(s.url,s.label)).join('')}</div><p class="rubric-caveat">${esc(l.caveat)}</p></div></details>`).join('');
  }
  function renderMethod() {
    const m=data.methodology;
    $('#method-detail').innerHTML=`<p class="method-detail-intro">${esc(m.epistemicStatus)}</p><h4>Whose position is represented?</h4>${list(m.ownerProfiles.map(o=>`${o.name}: ${o.description}`))}<h4>Scoring and missing information</h4>${list(Object.values(m.missingEvidenceRules))}<h4>Aggregation</h4>${list([m.aggregation.primaryDisplay,m.aggregation.coverage,m.aggregation.crossLens])}<h4>Limitations</h4>${list(m.limitations)}<h4>Assessment review</h4>${list(data.reviewNotes||[])}<h4>Reproducibility</h4><p class="method-detail-intro">${esc(m.reproducibility.authorDisclosure)} Every displayed judgment is included in the downloadable JSON and CSV, including explicit inheritance. Source code includes the generation and validation script.</p>`;
  }
  function renderSources() {
    const items=[];
    data.proposals.filter(p=>p.sourceUrls?.length && p.kind!=='Analyst package' && p.kind!=='Comparator').forEach(p=>items.push({label:p.title,url:p.version.url||p.sourceUrls[0],type:category(p),detail:p.status,revision:p.version.sha?`Source revision ${p.version.sha.slice(0,12)} · retrieved ${p.version.asof}`:`${p.version.version||'Live source'} · retrieved ${p.version.asof}`}));
    const seen=new Set(items.map(s=>s.url));
    data.lenses.forEach(l=>l.sources.forEach(s=>{if(!seen.has(s.url)){seen.add(s.url);items.push({label:s.label,url:s.url,type:'Philosophical reference',detail:`Used in: ${data.lenses.filter(x=>x.sources.some(t=>t.url===s.url)).map(x=>x.name).join(', ')}`});}}));
    (data.contextSources||[]).forEach(s=>{if(!seen.has(s.url)){seen.add(s.url);items.push(s);}});
    $('#source-list').innerHTML=items.map(s=>`<article class="source-item"><div class="source-type">${esc(s.type)}</div><h3>${link(s.url,s.label)}</h3><p>${esc(s.detail||'')}</p>${s.revision?`<p class="source-revision">${esc(s.revision)}</p>`:''}</article>`).join('');
  }
  function renderFindings() { $('#findings-grid').innerHTML=data.findings.map(f=>`<article class="finding"><div class="finding-label">${esc(f.label)}</div><h3>${esc(f.title)}</h3><p>${esc(f.body)}</p><button type="button" data-finding="${esc(f.id)}">${esc(f.action)}</button></article>`).join(''); }
  function assessmentEvidence(a,p) {
    const facts=(a.evidenceIds||[]).map(id=>evidenceMap.get(id)).filter(Boolean);
    if(!facts.length && p.kind==='Comparator') return '<p class="inherited-note">Evidence basis: the analytical comparator’s explicit definition. This is an assumption for comparison, not an externally observed policy.</p>';
    if(!facts.length)return '<p class="inherited-note">No affirmative documentary evidence is claimed for an out-of-scope or unresolved judgment.</p>';
    return `<ul class="evidence-list">${facts.map(f=>`<li>${esc(f.claim)} ${f.url?link(f.url,'Primary source'):'<span>(Defined benchmark assumption)</span>'}</li>`).join('')}</ul>`;
  }
  function assumptionHtml(a) { const items=(a.assumptionIds||[]).map(id=>assumptionMap.get(id)?.claim||assumptionMap.get(id)?.description).filter(Boolean); return items.length?`<details class="scenario-details" style="color:var(--muted)"><summary>Assessment assumptions</summary>${list(items)}</details>`:''; }
  function showInspector(pId,lId=null) {
    const p=getProposal(pId); if(!p)return;
    state.proposal=pId;state.lens=lId && getLens(lId)?lId:null;setUrl();
    const body=$('#inspector-content');
    body.innerHTML=`<h2 id="inspector-title">${esc(p.shortTitle)}</h2><p class="inspector-subtitle">${esc(category(p))} · ${esc(scenario().name)} · AI-assisted analyst assessment</p><div class="inspector-tabs"><button type="button" data-inspector-mode="overview" aria-pressed="${!state.lens}">Mechanism &amp; scope</button><button type="button" data-inspector-mode="scores" aria-pressed="${!!state.lens}">Ethical assessment</button></div>${state.lens?lensContent(p,getLens(state.lens)):overviewContent(p)}<button class="button small share-button" type="button" id="share-assessment">Copy this assessment link</button>`;
    const dialog=$('#inspector');if(!dialog.open){previousFocus=document.activeElement;dialog.showModal();document.body.style.overflow='hidden';}dialog.scrollTop=0;
  }
  function overviewContent(p) {
    return `<p>${esc(p.summary)}</p><div class="status-line"><span class="status-label">${esc(p.status)}</span><span class="status-label">Scope: ${esc(p.scopeLabel||p.scope)}</span></div>${flagHtml(data.proposalFlags[p.id]||[])}<div class="overview-block"><h3>What happens?</h3>${list(p.mechanism)}</div><div class="overview-block"><h3>Unmoved, independently generated P2PK</h3><p>${esc(p.legacyP2PK)}</p></div><div class="overview-block"><h3>What must also be true?</h3>${list(p.requires)}</div><div class="overview-block"><h3>Material limits</h3>${list(p.limitations)}</div>${data.proposalNotes?.[p.id]?.length?`<div class="overview-block"><h3>Assessment qualifications</h3>${list(data.proposalNotes[p.id])}</div>`:''}<div class="overview-block"><h3>Benchmark interpretation</h3>${list(p.benchmarkTreatment?.assumptions)}${p.benchmarkTreatment?.exclusions?.length?list(p.benchmarkTreatment.exclusions):''}</div><div class="overview-block"><h3>Source &amp; version</h3><p>${p.authors?.length?`Authors: ${esc(p.authors.join(', '))}. `:''}${esc(p.version.note)}</p><div class="reference-links">${p.sourceUrls.map((url,i)=>link(url,p.kind==='Comparator'?'Technical context':i===0?'Primary specification':'Additional primary source')).join('')}</div>${p.version.sha?`<p class="source-revision" style="font-family:var(--mono);font-size:11px;overflow-wrap:anywhere">${esc(p.version.sha)}</p>`:''}</div>`;
  }
  function lensContent(p,l) {
    const s=summary(p,l);
    return `<div class="inspector-lens-select"><label for="inspector-lens">Ethical lens</label><select id="inspector-lens">${data.lenses.map(x=>`<option value="${x.id}" ${x.id===l.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div class="lens-head"><div><h3>${esc(l.name)}</h3><p>${esc(l.question)}</p></div><div class="lens-total">${s.value===null?'—':s.value.toFixed(1)}<small>${s.value===null?'':' / 4'}</small></div></div><p class="lens-coverage">${s.scored} of ${s.total} criteria scored.${s.value!==null?` Interpretive envelope ${s.range[0].toFixed(1)}–${s.range[1].toFixed(1)}. Equal-weight mean; ordinal, not calibrated.`:groupOf(p)==='component'?' A component does not receive a comparable policy score.':' Unresolved or out-of-scope criteria prevent a complete lens summary.'}</p>${l.criteria.map((c,i)=>assessmentContent(p,c,s.rows[i])).join('')}<div class="rubric-veto"><strong>Noncompensable concerns within this lens</strong>${list(l.vetoes)}</div><p class="rubric-caveat">${esc(l.caveat)}</p><div class="reference-links">${l.sources.map(x=>link(x.url,x.label)).join('')}</div>`;
  }
  function assessmentContent(p,c,a) {
    if(!a)return `<article class="assessment-card"><h4>${esc(c.name)}</h4><p>Assessment unavailable.</p></article>`;
    const scored=a.status==='scored';
    return `<article class="assessment-card"><div class="assessment-top"><h4>${esc(c.name)}</h4><span class="assessment-score">${scored?a.value:'—'}<small>${scored?' / 4':''}</small></span></div><p class="assessment-question">${esc(c.question)}</p>${scored?`<div class="assessment-anchor"><strong>Anchor ${a.value}.</strong> ${esc(c.anchors[String(a.value)])}</div>`:`<div class="assessment-anchor"><strong>${a.status==='not_applicable'?'Not applicable':'Unresolved'}.</strong> ${a.status==='not_applicable'?'The criterion lies outside this design’s assessed scope.':'The available specification or evidence does not settle this criterion.'}</div>`}<p>${esc(a.rationale)}</p><div class="assessment-meta">${scored?`<span>Interpretive range ${a.range[0]}–${a.range[1]}</span>`:''}<span>Documentary confidence: ${esc(a.confidence)}</span></div>${a.counterargument?`<div class="counterargument"><strong>STRONGEST COUNTERARGUMENT</strong>${esc(a.counterargument)}</div>`:''}${flagHtml(a.flags||[])}${assessmentEvidence(a,p)}${assumptionHtml(a)}${a.inheritedFrom?'<p class="inherited-note">Reviewed as unchanged from the orderly-transition assessment.</p>':state.scenario!=='orderly'?'<p class="inherited-note">Explicit assessment for this scenario.</p>':''}<details class="scenario-details" style="color:var(--muted)"><summary>All five anchors</summary>${list(Object.entries(c.anchors).map(([n,t])=>`${n} — ${t}`))}</details></article>`;
  }
  function closeInspector() { $('#inspector').close(); }
  async function copyLink() { try { await navigator.clipboard.writeText(location.href);toast('Link copied. Scenario and selection included.');const b=$('#inspector').open?$('#share-assessment'):$('#share-comparison');if(b){const original=b.textContent;b.textContent='Link copied';setTimeout(()=>{if(b.isConnected)b.textContent=original;},2500);} } catch { toast('Copy the page address to share this exact view.'); } }
  function changeScenario(id) { if(!data.methodology.scenarios.some(s=>s.id===id))return;state.scenario=id;setUrl();renderScenario();renderMatrix();if(!$('#comparison-results').hidden)renderCompare();if($('#inspector').open)showInspector(state.proposal,state.lens); }
  function bind() {
    document.addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;
      if(b.dataset.scenario)changeScenario(b.dataset.scenario);
      if(b.dataset.group){state.group=b.dataset.group;setUrl();renderMatrix();renderCompare();}
      if(b.dataset.cell){const[p,l]=b.dataset.cell.split('|');showInspector(p,l);}
      if(b.dataset.proposal)showInspector(b.dataset.proposal);
      if(b.dataset.rubric){const el=$(`#rubric-${b.dataset.rubric}`);el.open=true;el.scrollIntoView({behavior:'smooth',block:'start'});}
      if(b.dataset.inspectorMode)showInspector(state.proposal,b.dataset.inspectorMode==='scores'?'act_utilitarian':null);
      if(b.id==='clear-compare'){state.selected.clear();setUrl();renderMatrix();renderCompare();}
      if(b.id==='open-compare')renderCompare(true);
      if(['share-comparison','share-assessment'].includes(b.id))copyLink();
      if(b.id==='close-inspector')closeInspector();
      if(b.dataset.finding){const f=data.findings.find(x=>x.id===b.dataset.finding);if(f.compare){state.selected=new Set(f.compare);state.group='policy';setUrl();renderMatrix();renderCompare(true);}else showInspector(f.proposal,f.lens);}
    });
    document.addEventListener('change',e=>{
      const el=e.target;
      if(el.dataset.compare){if(el.checked){if(state.selected.size===3){el.checked=false;toast('Compare up to three policies at a time.');return;}state.selected.add(el.dataset.compare);}else state.selected.delete(el.dataset.compare);setUrl();renderMatrix();if(!$('#comparison-results').hidden)renderCompare();}
      if(el.id==='inspector-lens')showInspector(state.proposal,el.value);
      if(el.id==='mobile-proposal'&&el.value)showInspector(el.value,'act_utilitarian');
    });
    $('#proposal-search').addEventListener('input',e=>{state.query=e.target.value;renderMatrix();});
    $('#inspector').addEventListener('click',e=>{if(e.target===$('#inspector')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeInspector();}});
    $('#inspector').addEventListener('close',()=>{document.body.style.overflow='';state.proposal=null;state.lens=null;setUrl();previousFocus?.focus({preventScroll:true});});
  }
  async function init() {
    try {
      const response=await fetch('data/benchmark.json');if(!response.ok)throw Error(`Dataset returned HTTP ${response.status}`);data=await response.json();
      assessmentMap=new Map(data.assessments.map(a=>[`${a.proposalId}|${a.scenarioId}|${a.criterionId}`,a]));
      evidenceMap=new Map(data.evidence.map(e=>[e.id,e]));assumptionMap=new Map((data.assumptions||[]).map(a=>[a.id,a]));
      const params=new URLSearchParams(location.search); if(data.methodology.scenarios.some(s=>s.id===params.get('scenario')))state.scenario=params.get('scenario');if(params.get('group')==='component')state.group='component';
      (params.get('compare')||'').split(',').filter(id=>getProposal(id)&&groupOf(getProposal(id))==='policy').slice(0,3).forEach(id=>state.selected.add(id));
      $('#proposal-count').textContent=data.proposals.length;$('#policy-count').textContent=data.proposals.filter(p=>groupOf(p)==='policy').length;$('#component-count').textContent=data.proposals.filter(p=>groupOf(p)==='component').length;
      renderScenario();renderMatrix();renderRubrics();renderMethod();renderSources();renderFindings();bind();
      if(state.selected.size>1)renderCompare();
      if(getProposal(params.get('proposal')))showInspector(params.get('proposal'),params.get('lens'));
      document.documentElement.dataset.benchmarkReady='true';
    } catch(error) { $('#loading-message').innerHTML=`The dataset could not be loaded. Please reload, or <a href="data/assessments.csv">download the complete CSV</a>.`;console.error(error); }
  }
  init();
})();

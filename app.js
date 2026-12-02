const pages = ['overview','channels','missions','diagnostics','actions','measurement','opportunities'];
const pageTitles = {overview:'Overview',channels:'Channel discoverability',missions:'Shopper missions',diagnostics:'Diagnostics',actions:'Action centre',measurement:'Measurement',opportunities:'Growth opportunities'};
let approved = new Set([1,2,3]);
let rejected = new Set();
let missionCount = 10;
let toastTimer;
function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2800)}
function go(page){pages.forEach(p=>document.getElementById('page-'+p).classList.toggle('active-page',p===page));document.querySelectorAll('.nav-item[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));document.getElementById('crumb-current').textContent=pageTitles[page]||'Overview';window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('[data-page],[data-goto]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.page||el.dataset.goto)));
document.querySelector('.notice-close').addEventListener('click',()=>document.querySelector('.notice').remove());
function updateApproval(){const count=approved.size;document.getElementById('approved-kpi').innerHTML=count+'<span class="muted-unit"> / 5</span>';document.getElementById('approval-progress').style.width=(count/5*100)+'%';document.getElementById('loop-approved').textContent=count+' actions approved';document.getElementById('action-count').textContent=count;document.getElementById('health-approved').textContent=count+' / 5';document.getElementById('health-progress').style.width=(count/5*100)+'%';document.querySelectorAll('[data-action-id]').forEach(card=>{const id=Number(card.dataset.actionId);if(id===4){const status=card.querySelector('.action-status');const side=card.querySelector('.action-side');if(approved.has(4)){status.textContent='APPROVED';status.className='action-status approved-status';side.innerHTML='<div class="approval-stamp">✓<span>Brand approved</span></div><button class="secondary-button small-button" data-edit="4">View / edit</button>'}else if(rejected.has(4)){status.textContent='REJECTED';status.className='action-status no-action-status';side.innerHTML='<div class="no-action-stamp">×<span>Rejected by brand</span></div><button class="secondary-button small-button" data-edit="4">View decision</button>'}else{status.textContent='NEEDS REVIEW';status.className='action-status review-status';side.innerHTML='<button class="primary-button small-button approve-action" data-approve="4">Approve</button><button class="quiet-button" data-reject="4">Reject</button>'}}});bindActionButtons()}
function bindActionButtons(){document.querySelectorAll('[data-approve]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.approve);approved.add(id);rejected.delete(id);updateApproval();toast('Intervention approved. Ready for brand-controlled publishing workflow.');});document.querySelectorAll('[data-reject]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.reject);rejected.add(id);approved.delete(id);updateApproval();toast('Intervention rejected. No change will be published.');});document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>openModal(Number(b.dataset.edit)));}
const actionDetails={1:{title:'Fit and layering guidance',summary:'Add approved fit and layering guidance to Alpine Pro product context.',evidence:'Product technical sheet: 3-layer construction. Fit guide: regular cut and mid-layer compatibility. Both sources are illustrative synthetic artefacts in this demo.',owner:'Brand controlled',confidence:'High',claim:'Regular fit with room for a compatible mid-layer. Verify size guidance against the current product fit guide before publication.'},2:{title:'Breathability evidence',summary:'Surface the verified breathability rating and ventilation design in structured product context.',evidence:'Lab specification contains a verified breathability rating. No unsupported performance claim should be generated.',owner:'Brand controlled',confidence:'High',claim:'Use the exact rating and units from the approved technical specification.'},3:{title:'Retailer content package',summary:'Prepare a retailer-ready content package for Summit Shell. Publication requires partner approval and access.',evidence:'Customer Q&A themes indicate recurring layering questions. Approved care manual contains care instructions.',owner:'Retailer dependent',confidence:'Medium',claim:'Draft retailer PDP copy and submit it through the partner content workflow. Do not claim it is published until the retailer confirms.'},4:{title:'Beginner waterproofing explainer',summary:'Explain waterproof ratings and care in plain language using approved product facts.',evidence:'Product manual confirms membrane and care requirements. Human review is required to validate simplified wording.',owner:'Brand controlled',confidence:'Medium',claim:'Explain waterproof ratings without translating them into unverified real-world performance guarantees.'},5:{title:'Price mismatch diagnosis',summary:'Do not enrich. Alpine Pro exceeds the shopper’s stated $150 maximum.',evidence:'In all observed synthetic runs, product price exceeded the mission budget. The product already has sufficient technical information.',owner:'Business decision',confidence:'High',claim:'Recommended decision: no content intervention. Consider assortment or pricing strategy separately.'}};
function openModal(id){const d=actionDetails[id];document.getElementById('modal-title').textContent=d.title;document.getElementById('modal-content').innerHTML=`<div class="modal-field"><label>RECOMMENDED ACTION</label><p>${d.summary}</p></div><div class="modal-field"><label>CONTROLLABILITY</label><p>${d.owner} · Confidence: ${d.confidence}</p></div><div class="modal-field"><label>EVIDENCE & PROVENANCE</label><p>${d.evidence}</p></div><div class="modal-field"><label>PROPOSED CONTENT / DECISION</label><p>${d.claim}</p></div><div class="modal-field"><label>APPROVAL GUARDRAIL</label><p>Brand approval is required before any product claim is published. This prototype does not connect to live DaVinci publishing systems.</p></div>`;const approve=document.getElementById('modal-approve');approve.classList.toggle('visible',id===4&&!approved.has(4));approve.onclick=()=>{approved.add(4);rejected.delete(4);updateApproval();closeModal();toast('Intervention approved.');};document.getElementById('modal-backdrop').classList.add('open')}
function closeModal(){document.getElementById('modal-backdrop').classList.remove('open')}
document.getElementById('modal-close').onclick=closeModal;document.getElementById('modal-cancel').onclick=closeModal;document.getElementById('modal-backdrop').addEventListener('click',e=>{if(e.target.id==='modal-backdrop')closeModal()});bindActionButtons();
document.querySelectorAll('[data-mission-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-mission-filter]').forEach(x=>x.classList.toggle('selected',x===b));document.querySelectorAll('.mission-card').forEach(card=>{card.style.display=b.dataset.missionFilter==='priority'&&!card.dataset.priority?'none':''})}));
document.getElementById('generate-missions').addEventListener('click',()=>{const audience=document.getElementById('audience-select').value;const grid=document.getElementById('mission-grid');const card=document.createElement('article');card.className='mission-card';card.innerHTML=`<div class="mission-card-top"><span class="persona-chip"><i class="persona-dot teal-dot"></i> ${audience} · New persona</span><span class="mission-priority">GENERATED</span></div><h3>Find a versatile layer for an unpredictable weekend</h3><p>“I need one jacket for a day outdoors and casual travel. Help me balance weather protection, comfort and value.”</p><div class="mission-constraints"><span>Versatile</span><span>Weather protection</span><span>Value</span></div><div class="mission-result"><div><span>Ridgeline top-1 rate</span><strong>Not tested</strong></div><div class="result-bar"><span style="width:0%"></span></div><span class="result-status moderate">Ready to test</span></div>`;grid.prepend(card);attachMissionSelection(card, false);missionCount++;updateSelectedCount();document.querySelector('.mission-summary .summary-number').textContent=missionCount;document.querySelector('.mission-summary>div:nth-child(1) span:last-child').textContent='distinct missions';toast('New illustrative mission generated for '+audience+'. Review it before running tests.');});
// Mission selection and visible simulated test results.
const runButton = document.getElementById('run-missions');
const resultsPanel = document.getElementById('mission-run-results');
function attachMissionSelection(card, initiallySelected = true) {
  if (card.querySelector('.mission-select-toggle')) return;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'mission-select-toggle' + (initiallySelected ? ' selected' : '');
  toggle.setAttribute('aria-pressed', String(initiallySelected));
  toggle.textContent = initiallySelected ? '✓ Selected' : '+ Select';
  toggle.addEventListener('click', () => {
    const selected = toggle.classList.toggle('selected');
    toggle.setAttribute('aria-pressed', String(selected));
    toggle.textContent = selected ? '✓ Selected' : '+ Select';
    updateSelectedCount();
  });
  card.querySelector('.mission-card-top').appendChild(toggle);
}
function selectedMissionCards(){return [...document.querySelectorAll('#mission-grid .mission-card')].filter(c=>c.querySelector('.mission-select-toggle.selected'));}
function updateSelectedCount(){
  const count=selectedMissionCards().length;
  runButton.innerHTML=`Run ${count} selected test${count===1?'':'s'} <span>↗</span>`;
  runButton.disabled=count===0;
  const countLabel=document.getElementById('selected-mission-count');
  if(countLabel) countLabel.textContent=`${count} mission${count===1?'':'s'} selected for testing`;
  const bulkToggle=document.getElementById('mission-selection-toggle');
  if(bulkToggle) bulkToggle.textContent=count>0?'Clear all':'Select all';
}
document.querySelectorAll('#mission-grid .mission-card').forEach(attachMissionSelection);
updateSelectedCount();
document.getElementById('mission-selection-toggle').addEventListener('click',()=>{
  const cards=[...document.querySelectorAll('#mission-grid .mission-card')];
  const hasSelection=selectedMissionCards().length>0;
  cards.forEach(card=>{
    const toggle=card.querySelector('.mission-select-toggle');
    const selected=!hasSelection;
    toggle.classList.toggle('selected',selected);
    toggle.setAttribute('aria-pressed',String(selected));
    toggle.textContent=selected?'✓ Selected':'+ Select';
  });
  updateSelectedCount();
});
runButton.addEventListener('click',()=>{
  const selected=selectedMissionCards();
  if(!selected.length){toast('Select at least one mission to run tests.');return;}
  runButton.disabled=true;runButton.textContent='Running tests…';
  resultsPanel.hidden=false;
  document.getElementById('run-result-title').textContent='Running simulated mission tests';
  document.getElementById('run-result-copy').textContent='Evaluating selected missions against the illustrative Ridgeline catalogue and competitor set…';
  document.getElementById('run-result-status').textContent='RUNNING';
  resultsPanel.scrollIntoView({behavior:'smooth',block:'nearest'});
  window.setTimeout(()=>{
    const rates=selected.map((card,i)=>{
      const text=card.querySelector('.mission-result strong')?.textContent||'40%';
      const base=parseInt(text,10)||40;
      return Math.max(5,Math.min(85,base + ((i%3)-1)*5));
    });
    const avg=Math.round(rates.reduce((a,b)=>a+b,0)/rates.length);
    const top3=Math.min(96,Math.round(avg+31));
    selected.forEach((card,i)=>{
      const result=card.querySelector('.mission-result strong');
      const bar=card.querySelector('.result-bar span');
      const status=card.querySelector('.result-status');
      if(result)result.textContent=rates[i]+'%';
      if(bar)bar.style.width=rates[i]+'%';
      if(status){status.textContent=rates[i]>=55?'Strong':rates[i]>=35?'Moderate':'Needs work';status.className='result-status '+(rates[i]>=55?'moderate':rates[i]>=35?'moderate':'needs-work');}
      card.classList.add('mission-tested');
    });
    document.getElementById('run-result-title').textContent='Mission test run complete';
    document.getElementById('run-result-copy').textContent='Simulated outcomes are now shown on the selected mission cards. Use Diagnostics to inspect likely causes and route interventions.';
    document.getElementById('run-result-status').textContent='COMPLETE · SIMULATED';
    document.getElementById('run-selected-count').textContent=selected.length;
    document.getElementById('run-repeat-count').textContent=selected.length*10;
    document.getElementById('run-top1-rate').textContent=avg+'%';
    document.getElementById('run-top3-rate').textContent=top3+'%';
    document.getElementById('mission-feedback').textContent=`Completed ${selected.length} selected missions × 10 repeated runs. These are simulated results, not live agent responses.`;
    updateSelectedCount();
    toast('Test run complete. Results are displayed above the mission list.');
  },900);
});
document.getElementById('test-opportunity').addEventListener('click',()=>{const grid=document.getElementById('mission-grid');const card=document.createElement('article');card.className='mission-card';card.dataset.priority='true';card.innerHTML=`<div class="mission-card-top"><span class="persona-chip"><i class="persona-dot teal-dot"></i> Everyday explorer · Adjacent audience</span><span class="mission-priority">NEW TEST</span></div><h3>Choose one jacket for a city break and day hike</h3><p>“I’m travelling somewhere with unpredictable weather. I want a jacket that works for sightseeing and an easy hike, without looking overly technical.”</p><div class="mission-constraints"><span>Versatile</span><span>Packable</span><span>Weather protection</span></div><div class="mission-result"><div><span>Ridgeline top-1 rate</span><strong>Not tested</strong></div><div class="result-bar"><span style="width:0%"></span></div><span class="result-status moderate">Ready to test</span></div>`;grid.prepend(card);attachMissionSelection(card,false);missionCount++;document.querySelector('.mission-summary .summary-number').textContent=missionCount;updateSelectedCount();go('missions');toast('Adjacent-audience mission added. Select it when you are ready to test.');});

// Channel access is a separate diagnostic from product relevance and ranking.
const channelProfiles = {
  muse: {
    title: 'Catalogue connection',
    copy: "Is Ridgeline's product catalogue shared with the agent, or is discovery relying on website browsing?",
    result: 'Needs verification',
    detail: 'Brand opt-in / partner setup',
    note: "Meta Muse example based on commercetools' published explanation: catalogue search may be followed by website browsing when a suitable match is not found. This is a reported integration flow, not a universal agent rule."
  },
  generic: {
    title: 'Agent access path',
    copy: 'Can this agent access the brand catalogue, connected tools, retailer data or website information for this shopping request?',
    result: 'Surface-specific check',
    detail: 'Feed / tool / web access varies',
    note: 'Generic agent view: available data sources and access paths differ by platform. Do not assume every agent has a catalogue-first flow, a fallback path, or the same eligibility rules.'
  }
};
document.getElementById('channel-select').addEventListener('change', e => {
  const profile = channelProfiles[e.target.value];
  document.getElementById('connection-title').textContent = profile.title;
  document.getElementById('connection-copy').textContent = profile.copy;
  document.getElementById('connection-result').textContent = profile.result;
  document.getElementById('connection-detail').textContent = profile.detail;
  document.getElementById('channel-note').textContent = profile.note;
});
function applyDiagnosticFilters() {
  const owner = document.getElementById('diagnostic-filter').value;
  const stage = document.getElementById('stage-filter').value;
  document.querySelectorAll('#diagnostic-rows tr').forEach(row => {
    const ownerMatch = owner === 'all' || row.dataset.type === owner;
    const stageMatch = stage === 'all' || row.dataset.stage === stage;
    row.style.display = ownerMatch && stageMatch ? '' : 'none';
  });
}
document.getElementById('diagnostic-filter').addEventListener('change', applyDiagnosticFilters);
document.getElementById('stage-filter').addEventListener('change', applyDiagnosticFilters);


// Cross-channel discoverability: platform-specific access and observability profiles.
const channelData = {
  muse: {
    title:'Meta Muse', subtitle:'Reported catalogue and website discovery paths', status:'PARTIALLY OBSERVABLE', statusClass:'partial-pill',
    access:'Catalogue sharing / website discovery', accessCopy:"Confirm whether the brand's catalogue is shared and whether product information can also be found through the merchant website.",
    observable:'Connection state, product presence, surfaced recommendations', observableCopy:'Only signals exposed by the integration or observable through controlled tests should be reported as verified.',
    limitation:'Internal ranking may not be exposed', limitationCopy:"Do not infer the platform's complete candidate set or ranking logic from the final response alone.",
    next:'Verify catalogue sharing and product eligibility', nextCopy:'If access is unverified, resolve the connection before recommending content enrichment.',
    source:'Meta Muse flow is described by commercetools; this is a third-party explanation, not a universal agent architecture.',
    checks:[['Connection / access path','Confirm catalogue sharing or available website access.','?','Verify'],['Product eligibility','Validate identifiers, variants, price and availability.','!','Check'],['Mission-level context','Ensure use cases, fit and constraints are supported by evidence.','!','Review'],['Observed recommendations','Run controlled missions where surface access permits.','?','Test']]
  },
  chatgpt: {
    title:'ChatGPT Shopping', subtitle:'Merchant product feeds and other available product information', status:'PARTIALLY OBSERVABLE', statusClass:'partial-pill',
    access:'Product feed / eligible product information / web sources', accessCopy:'Verify whether the merchant has an eligible product feed or whether product discovery relies on other accessible sources. Feed participation and coverage can vary.',
    observable:'Feed submission status where available, product details shown, cited product links and observed recommendations', observableCopy:'Use merchant-side feed diagnostics and repeatable shopping tests where available; do not assume access to internal retrieval candidates.',
    limitation:'Feed presence does not guarantee selection', limitationCopy:'The shopping experience can draw on multiple sources, and product inclusion does not guarantee a recommendation or a particular rank.',
    next:'Verify feed status, product data quality and mission outcomes', nextCopy:'Check product and variant data first, then run consistent shopper missions and record what is actually surfaced.',
    source:'This prototype treats ChatGPT Shopping as a distinct channel to assess. Exact feed eligibility, coverage and available diagnostics must be verified against current merchant documentation.',
    checks:[['Merchant feed / access','Confirm whether a product feed is submitted and eligible, or identify other accessible sources.','?','Verify'],['Product and variant data','Check identifiers, variants, price, images and availability.','!','Check'],['Mission-level context','Check whether product details answer the shopper’s constraints and questions.','!','Review'],['Observed shopping results','Record surfaced products, citations and valid product links in repeatable tests.','?','Test']]
  },
  google: {
    title:'Google AI shopping', subtitle:'Merchant product data and Google shopping experiences', status:'PARTIALLY OBSERVABLE', statusClass:'partial-pill',
    access:'Merchant Center / product data / relevant Google surfaces', accessCopy:'Confirm which Google product surfaces and merchant data pathways are relevant to the brand and target market. Do not treat all AI experiences as one channel.',
    observable:'Merchant-side product diagnostics and externally observed product appearances where testable', observableCopy:'Availability of reporting and visibility into AI-generated experiences differs by surface, region and product.',
    limitation:'Surface behaviour and reporting vary', limitationCopy:'A product data issue, a search visibility issue and an AI answer outcome are not interchangeable measures.',
    next:'Map the relevant Google surfaces and verify merchant data', nextCopy:'Start with the actual markets and surfaces that matter to the brand; then define repeatable mission tests.',
    source:'Google AI shopping is represented as a channel family in this concept. Specific product eligibility and measurement must be validated against the applicable Google merchant documentation and surface.',
    checks:[['Surface and market scope','Identify the Google shopping / AI surfaces relevant to the brand’s market.','?','Scope'],['Merchant data quality','Verify product identifiers, attributes, variants, price and availability.','!','Check'],['Mission-level context','Ensure product data supports use-case and suitability questions.','!','Review'],['Observed AI / shopping results','Run repeatable tests on the defined surfaces where observable.','?','Test']]
  },
  amazon: {
    title:'Amazon Rufus', subtitle:'Retailer-controlled catalogue and shopping assistant experience', status:'RETAILER-DEPENDENT', statusClass:'partner-pill',
    access:'Amazon retail catalogue and listing data', accessCopy:'Ridgeline sells through a retailer channel; listing access and catalogue quality need to be assessed through the seller/vendor relationship and permitted tools.',
    observable:'Retail listing content, available retail analytics and observed Rufus responses', observableCopy:'The brand may be able to inspect its listing and selected outcomes, but does not control the retailer’s underlying catalogue or assistant ranking.',
    limitation:'Retailer owns the surface and key controls', limitationCopy:'Changes to listing content, catalogue eligibility and retail availability may require retailer workflows and approval.',
    next:'Prepare a retailer-ready content and data issue package', nextCopy:'Separate brand-supplied evidence from changes that require retailer acceptance; track partner status before claiming publication.',
    source:'Amazon Rufus is treated as a retailer-controlled channel. The prototype does not claim direct access to Rufus internals or live Amazon listing data.',
    checks:[['Retail listing presence','Confirm the correct product and variant listings exist in the retailer catalogue.','?','Verify'],['Retailer eligibility and content','Review listing attributes, images, price and availability with partner access.','!','Partner'],['Mission-level context','Identify missing fit, use-case and Q&A details on the retailer product page.','!','Review'],['Observed assistant outcomes','Test the retailer experience where permitted; treat internal ranking as opaque.','?','Test']]
  }
};
function renderChannel(key){
  const d=channelData[key]; if(!d) return;
  document.querySelectorAll('[data-channel-card]').forEach(card=>card.classList.toggle('selected',card.dataset.channelCard===key));
  document.getElementById('channel-detail-title').textContent=d.title;
  document.getElementById('channel-detail-subtitle').textContent=d.subtitle;
  const status=document.getElementById('channel-detail-status'); status.textContent=d.status; status.className='observability-pill '+d.statusClass;
  document.getElementById('channel-access-path').textContent=d.access;
  document.getElementById('channel-access-copy').textContent=d.accessCopy;
  document.getElementById('channel-observable').textContent=d.observable;
  document.getElementById('channel-observable-copy').textContent=d.observableCopy;
  document.getElementById('channel-limitation').textContent=d.limitation;
  document.getElementById('channel-limitation-copy').textContent=d.limitationCopy;
  document.getElementById('channel-next-action').textContent=d.next;
  document.getElementById('channel-next-copy').textContent=d.nextCopy;
  const source=document.getElementById('channel-source-note'); source.textContent=d.source;
  if(key==='muse'){source.innerHTML=d.source+' <a href="https://commercetools.com/blog/meta-muse-for-merchants-questions-answered" target="_blank" rel="noopener noreferrer">Read source ↗</a>'}
  document.getElementById('channel-checklist-items').innerHTML=d.checks.map(c=>`<div class="checklist-row"><span class="checklist-state ${c[2]==='!'?'check-warn':'check-unknown'}">${c[2]}</span><div><strong>${c[0]}</strong><span>${c[1]}</span></div><b>${c[3]}</b></div>`).join('');
}
document.querySelectorAll('[data-channel-card]').forEach(card=>card.addEventListener('click',()=>renderChannel(card.dataset.channelCard)));

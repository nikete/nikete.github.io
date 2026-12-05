#!/usr/bin/env python3
"""Reproduce the benchmark exports from the versioned analyst input files.

No language model, network access or hidden scoring formula is used here.
The scores are explicit judgments in research/scores-*.json. This script
validates them, expands reviewed scenario inheritance, and exports the data.
"""
from __future__ import annotations

import copy
import csv
import hashlib
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INPUT = ROOT / 'research'
OUTPUT = ROOT / 'data'


def read(name):
    return json.loads((INPUT / name).read_text())


def write(name, value, compact=False):
    text = json.dumps(value, ensure_ascii=False, indent=None if compact else 2,
                      separators=(',', ':') if compact else None) + '\n'
    (OUTPUT / name).write_text(text)


def main():
    OUTPUT.mkdir(exist_ok=True)
    rubrics = read('ethics-rubrics.json')
    methodology = read('methodology.json')
    methodology['rightsFlags'].append({'id':'finder_discretion','label':'Recovery depends on finder cooperation','question':'Can a finder choose to bypass the deposit-and-recovery convention? This does not imply discretionary adjudication inside the recovery contract.'})
    corpus = read('proposals.json')
    bundles = [read(name) for name in ('scores-authored.json', 'scores-baselines.json', 'scores-ethics.json')]
    proposals = copy.deepcopy(corpus['proposals'])
    proposal_map = {p['id']: p for p in proposals}
    package = copy.deepcopy(proposal_map['bip361'])
    package.update({
        'id': 'bip361_hourglass',
        'title': 'BIP 361 + Hourglass at Phase B, with completed secure recovery',
        'shortTitle': '361 + Hourglass at Phase B',
        'kind': 'Analyst package',
        'number': None,
        'authors': [],
        'date': '2026-12-05',
        'dateMeaning': 'Benchmark package definition',
        'status': 'Conditional analytical package; not an adopted or separately numbered BIP',
        'comparisonGroup': 'policy-package',
        'standalone': True,
        'summary': 'An explicitly conditional combination: BIP 361’s staged sunset, a completed independent-secret recovery path, and Hourglass V2 for P2PK activated at Phase B. It makes the unresolved dependencies visible rather than crediting the draft with a finished implementation.',
        'mechanism': [
            'Deploy a reviewed, secure PQ destination and usable migration tools before restrictions.',
            'Retain BIP 361’s proposed sequence: Phase A after 160,000 blocks, then Phase B approximately two years later.',
            'At Phase B, require a sound, transaction-bound recovery witness for covered legacy outputs.',
            'Separately activate Hourglass V2 for P2PK at Phase B: one P2PK input and at most one bitcoin of net outflow per block.'
        ],
        'legacyP2PK': 'An unprepared independently generated P2PK key remains a contested credential after compromise. Hourglass slows its outflow; it does not distinguish the owner from a breaker.',
        'requires': [
            'All secure-output, wallet and capacity assumptions of the selected scenario.',
            'A production-safe recovery verifier bound to the spending transaction and backed by a still-protected independent secret.',
            'Separate successful deployment of Hourglass at Phase B; earlier activation is not modeled in this package.',
            'Actual qualifying secrets retained by holders; no BIP32 ancestry is imputed to old independent keys.'
        ],
        'limitations': [
            'This package is an analytical completion of dependencies, not a claim those dependencies are currently ready.',
            'Its multiyear timetable is not silently shortened in the imminent-threat scenario. An earlier Hourglass activation is a different, unscored package.',
            'No rescue mechanism is assumed for a holder whose only evidence is an already compromised independent key.',
            'P2PK owners and attackers compete for the same scarce exit capacity; miners can capture fees.',
            'Prospective restrictions do not reverse transfers already accepted before activation.'
        ],
        'sourceUrls': proposal_map['bip361']['sourceUrls'] + proposal_map['hourglass_v2']['sourceUrls'],
        'evidenceFacts': [{
            'id': 'package-assumptions',
            'claim': 'The benchmark conditionally combines a secure PQ destination, a completed transaction-bound independent-secret rescue verifier, the unshortened BIP 361 timetable, and separately activated Hourglass V2 at Phase B.',
            'url': None,
            'type': 'analyst_package_assumption'
        }],
        'version': {
            'asof': '2026-12-05', 'url': None, 'sha': None, 'version': '1.0',
            'note': 'Defined by this benchmark from the separately pinned BIP 361 and Hourglass snapshots; not attributed to their authors as a complete implementation.'
        },
        'benchmarkTreatment': {
            'package': 'BIP 361 + Hourglass under explicit completed-dependency assumptions',
            'assumptions': [
                'Score the policy conditional on completing the dependencies, while displaying today’s lack of implementation separately.',
                'Retain the original timetable in every scenario; rescue cannot recover already spent outputs without another rule.',
                'Do not infer that a still-valid recovery secret proves the entire history of morally legitimate title.'
            ],
            'exclusions': ['No uniform P2PK burn is assumed.', 'No universal recovery of early independently generated keys is assumed.']
        },
        'features': {}
    })
    # Keep authored text adjacent to its conditional analytical completion.
    proposals.insert(next(i for i,p in enumerate(proposals) if p['id']=='bip361')+1, package)
    proposal_map[package['id']] = package
    scopes={'bip360':'New outputs','bip361':'Legacy migration framework','bip361_hourglass':'Rescue + throttle at Phase B','hourglass_v2':'P2PK only','qramp':'Legacy signatures','bip32_pq_zkp':'Eligible BIP32 wallets','dropkick':'Eligible protected witnesses','lost_and_found':'Voluntary deposited funds','status_quo':'Current output rules','voluntary_pq':'PQ option + legacy access','permanent_freeze':'Unmigrated legacy outputs','rollback':'History + legacy outputs','redistribution':'Unmigrated legacy outputs'}
    for p in proposals:
        p['scopeLabel']=scopes[p['id']]
    lenses = rubrics['lenses']
    criteria = {c['id']: c for l in lenses for c in l['criteria']}
    criterion_lens = {c['id']: l['id'] for l in lenses for c in l['criteria']}
    scenarios = {s['id']: s for s in methodology['scenarios']}
    evidence = {f['id']: f for p in proposals for f in p['evidenceFacts']}
    assumptions = {'package-assumptions': package['evidenceFacts'][0]}
    for p in proposals:
        if p['kind'] == 'Comparator':
            evidence[p['id']+'-definition'] = {
                'id': p['id']+'-definition', 'claim': ' '.join(p['mechanism'])+' '+p['legacyP2PK'],
                'url': None, 'type': 'comparator_assumption'
            }
        for i, claim in enumerate(p.get('benchmarkTreatment', {}).get('assumptions', [])):
            key=f"{p['id']}-assumption-{i+1}"
            assumptions[key]={'id':key,'claim':claim}
    for s in scenarios.values():
        assumptions[s['id']]={'id':s['id'],'claim':s['description']+' '+' '.join(s['assumptions'])}
        assumptions['scenario:'+s['id']]={'id':'scenario:'+s['id'],'claim':s['description']+' '+' '.join(s['assumptions'])}
    records = {}
    flags = {}
    proposal_notes = {}
    review_notes = []
    for bundle in bundles:
        for f in bundle.get('evidence', []):
            evidence[f['id']] = f
        for a in bundle.get('assumptions', []):
            assumptions[a['id']] = a
        for pid, pf in bundle.get('proposalFlags', {}).items():
            flags[pid] = sorted(set(flags.get(pid, []) + [x for x in pf if re.fullmatch(r'[a-z0-9_:-]+',x)]))
            proposal_notes[pid] = proposal_notes.get(pid, []) + [x for x in pf if not re.fullmatch(r'[a-z0-9_:-]+',x)]
        review_notes.extend(bundle.get('reviewNotes', []))
        for a in bundle['assessments']:
            key=(a['proposalId'], a['scenarioId'], a['criterionId'])
            assert key not in records, f'Duplicate assessment: {key}'
            assert key[0] in proposal_map, f'Unknown proposal: {key}'
            assert key[1] in scenarios, f'Unknown scenario: {key}'
            assert key[2] in criteria, f'Unknown criterion: {key}'
            records[key]=a
    # Scenario records are absolute replacements. Nothing is adjusted numerically here.
    expanded=[]
    for p in proposals:
        for sid in scenarios:
            for cid in criteria:
                key=(p['id'], sid, cid)
                if key in records:
                    a=copy.deepcopy(records[key])
                else:
                    base=(p['id'], 'orderly', cid)
                    assert base in records, f'Missing base assessment: {base}'
                    a=copy.deepcopy(records[base])
                    a['scenarioId']=sid
                    a['inheritedFrom']={'proposalId':p['id'],'scenarioId':'orderly','criterionId':cid}
                a['rubricVersion']=rubrics['version']
                a['lensId']=criterion_lens[cid]
                a.setdefault('flags', [])
                a.setdefault('assumptionIds', [])
                a.setdefault('evidenceIds', [])
                if a.get('inheritedFrom') and sid!='orderly':
                    a['assumptionIds']=[('scenario:'+sid if x=='scenario:orderly' else sid if x=='orderly' else x) for x in a['assumptionIds']]
                    a['assumptionIds']=[x for x in a['assumptionIds'] if x!='orderly:full_five_years' and not(sid=='postbreak' and x=='rollback:contingent')]
                if sid not in a['assumptionIds'] and 'scenario:'+sid not in a['assumptionIds']:
                    a['assumptionIds'].append(sid)
                assert a['status'] in ('scored','unresolved','not_applicable'), key
                assert a['confidence'] in ('high','medium','low'), key
                assert len(a['rationale'])>=35, f'Missing substantive rationale: {key}'
                assert isinstance(a['counterargument'], str), key
                if a['status']=='scored':
                    assert type(a['value']) is int and 0<=a['value']<=4, key
                    assert isinstance(a['range'],list) and len(a['range'])==2, key
                    assert all(type(x) is int for x in a['range']), key
                    assert 0<=a['range'][0]<=a['value']<=a['range'][1]<=4, key
                else:
                    assert a['value'] is None and a['range'] is None, key
                for eid in a['evidenceIds']:
                    assert eid in evidence, f'Unresolved evidence {eid}: {key}'
                for aid in a['assumptionIds']:
                    assert aid in assumptions, f'Unresolved assumption {aid}: {key}'
                expanded.append(a)
    assert len(expanded)==len(proposals)*len(scenarios)*len(criteria)
    for a in expanded:
        flags[a['proposalId']]=sorted(set(flags.get(a['proposalId'],[])+a['flags']))
    findings=[
        {'id':'ownership','label':'The constitutional conflict','title':'An unchanged rule can change who has power.',
         'body':'Voluntary migration leaves legacy access open. A permanent freeze closes that route to both breakers and owners. The entitlement, agency and care rubrics expose different costs on each side; neither a valid old signature nor a quiet address settles legitimate title.',
         'action':'Compare voluntary migration and freezing','compare':['voluntary_pq','permanent_freeze']},
        {'id':'recovery','label':'The recovery boundary','title':'Better evidence helps some owners. Not every owner.',
         'body':'A protected derivation secret can create an authentication advantage. An old independent key may have no such advantage. The combined 361 + Hourglass package preserves a limited P2PK exit, with owners and attackers competing for the same capacity.',
         'action':'Inspect the conditional package','proposal':'bip361_hourglass','lens':'nozick'},
        {'id':'timing','label':'Time changes the assessment','title':'A five-year plan is not an emergency response.',
         'body':'The imminent and post-compromise scenarios retain each proposal’s actual timetable. Later restrictions cannot prevent earlier transfers. A rollback tries to repair history, but adds a different constituency: innocent people whose receipts may be reversed.',
         'action':'Compare prevention and rollback','compare':['permanent_freeze','rollback']}
    ]
    context_sources=[
        {'label':'Post Quantum Recovery Framework','url':'https://delvingbitcoin.org/t/post-quantum-recovery-framework/3099','type':'Technical context','detail':'Tadge Dryja’s discussion of prepared recovery, unprepared recovery and knowledge asymmetries.'},
        {'label':'BIP 2 — BIP process','url':'https://github.com/bitcoin/bips/blob/master/bip-0002.mediawiki','type':'Process context','detail':'Proposal status and publication are distinct from network adoption.'},
        {'label':'Bitcoin Cash UAHF technical specification','url':'https://github.com/bitcoincashorg/bitcoincash.org/blob/master/spec/uahf-technical-spec.md','type':'Governance precedent','detail':'The 2017 split’s incompatible fork block and replay protection.'},
        {'label':'Coinbase: the May 2019 BCH incident','url':'https://www.coinbase.com/blog/a-deep-dive-into-the-recent-bch-hard-fork-incident','type':'Governance precedent','detail':'A two-block reorganization and recovery to intended recipients; the cryptographic ownership evidence differs from a broken-key case.'},
        {'label':'Bitcoin developer guide: consensus and forks','url':'https://developer.bitcoin.org/devguide/block_chain.html','type':'Technical context','detail':'Nodes validate chains against their own rules; tighter and incompatible rules have different fork mechanics.'}
    ]
    benchmark={
        'meta':{'title':'The Bitcoin Ethics Benchmark','version':'1.0.0','asOf':'2026-12-05','assessmentLabel':'AI-assisted analyst assessment','license':'See repository LICENSE; referenced works retain their own licenses.',
                'counts':{'proposals':len(proposals),'lenses':len(lenses),'criteria':len(criteria),'scenarios':len(scenarios),'assessmentRecords':len(expanded),'explicitAssessments':len(records),'inheritedAssessments':sum(bool(a.get('inheritedFrom')) for a in expanded),'statuses':dict(Counter(a['status'] for a in expanded))}},
        'lenses':lenses,'proposals':proposals,'methodology':methodology,'assessments':expanded,
        'evidence':list(evidence.values()),'assumptions':list(assumptions.values()),
        'proposalFlags':flags,'proposalNotes':proposal_notes,'reviewNotes':review_notes,'findings':findings,'contextSources':context_sources
    }
    write('benchmark.json',benchmark,compact=True)
    write('rubrics.json',rubrics)
    write('proposals.json',{**corpus,'proposals':proposals})
    write('methodology.json',methodology)
    write('assessments.json',{'rubricVersion':rubrics['version'],'assessments':expanded})
    fields=['proposalId','scenarioId','lensId','criterionId','status','value','range','confidence','rationale','counterargument','evidenceIds','evidenceUrls','assumptionIds','flags','inheritedFrom','rubricVersion']
    with (OUTPUT/'assessments.csv').open('w',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=fields);writer.writeheader()
        for a in expanded:
            row={k:a.get(k) for k in fields}
            row['evidenceUrls']=[evidence[i].get('url') for i in a['evidenceIds'] if evidence[i].get('url')]
            for k,v in row.items():
                if isinstance(v,(list,dict)):row[k]=json.dumps(v,ensure_ascii=False,separators=(',',':'))
                elif isinstance(v,str) and v.startswith(('=','+','-','@')):row[k]="'"+v
            writer.writerow(row)
    with (OUTPUT/'scoring-worksheet.csv').open('w',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=['proposal_version_url','scenario','lens','criterion_id','criterion','question','anchor_0','anchor_1','anchor_2','anchor_3','anchor_4','status','score','range_low','range_high','documentary_confidence','rationale','evidence_urls','assumptions','counterargument','rights_flags'])
        writer.writeheader()
        for l in lenses:
            for c in l['criteria']:
                writer.writerow({'lens':l['name'],'criterion_id':c['id'],'criterion':c['name'],'question':c['question'],**{f'anchor_{n}':text for n,text in c['anchors'].items()}})
    manifest={p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(OUTPUT.iterdir()) if p.name!='manifest.json'}
    write('manifest.json',{'version':'1.0.0','sha256':manifest})
    print(json.dumps(benchmark['meta']['counts'],indent=2))
    print('Validated unique complete coverage, score bounds, interpretation ranges, evidence and assumption references.')


if __name__=='__main__':
    main()

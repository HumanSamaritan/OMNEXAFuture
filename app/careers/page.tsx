import styles from './jobs.module.css';

export const metadata = {
 title:'Careers at OMNeXa | Singapore jobs and internships',
 description:'Explore openings at OMNeXa Pte. Ltd. in Singapore and apply through NeXaCareer.',
 alternates:{canonical:'https://www.omnexagoc.com/careers'}
};
export const revalidate=300;
const board='https://omnexa-career.omnexagoc.com/jobs';
const roles=[
  {
    "id": "f0282d1c-f5dd-4a8f-9803-7def5f153405",
    "title": "Senior Business Analyst – CRS/FATCA",
    "detail": "Full-time · 10+ years"
  },
  {
    "id": "5295a913-2d2e-4678-9bec-e87871e4c5b6",
    "title": "Business Analyst – CRS/FATCA",
    "detail": "Full-time · 5–6 years"
  },
  {
    "id": "855fa15d-92ec-4eea-bdcb-479160a62bef",
    "title": "Private Banking Business Architect",
    "detail": "Full-time · 10+ years"
  },
  {
    "id": "9fbafcf7-2acf-48a8-ae20-bf1430acf922",
    "title": "FircoSoft Business Analyst",
    "detail": "Full-time · 7–10 years"
  },
  {
    "id": "37ac093e-8e36-49b4-b832-ecc57b464e8d",
    "title": "Digital Marketing Intern",
    "detail": "Internship"
  }
];

export default async function Careers(){
 // Restrict the public list to these five postings while respecting removal from the direct board.
 const html=await fetch(board+'?source=direct',{next:{revalidate:300},signal:AbortSignal.timeout(10000)})
   .then(r=>r.ok?r.text():'').catch(()=>'');
 const available=roles.filter(role=>html.includes('/jobs/direct/'+role.id));
 return <main className={styles.careers}>
  <header><img src="/omnexa-logo.png" width="116" alt="OMNeXa"/>
   <p>OMNeXa Pte. Ltd. · Singapore</p>
   <h1>Join our team</h1>
   <span>Choose a role to review the requirements and apply through NeXaCareer.</span>
  </header>
  {available.map(({id,title,detail})=><article key={id}>
    <div><h2>{title}</h2><span>{detail}{['remote','onsite','hybrid'].map(mode=>html.includes('data-workplace="'+id+':'+mode+'"')?' · '+(mode==='onsite'?'On-site':mode==='remote'?'Remote':'Hybrid'):'').join('')}</span></div>
    <a href={board+'/direct/'+id} aria-label={'View and apply for '+title}>View &amp; apply →</a>
  </article>)}
  {!available.length&&<p>Check the latest openings on <a href={board+'?source=direct'}>NeXaCareer →</a></p>}
  <aside className={styles.profileCallout}>
   <div><h2>Looking for other openings?</h2><p>Create a NeXaCareer profile and upload your résumé to receive weekly, curated opportunities sourced worldwide from the web and OMNeXa’s partner ecosystem.</p></div>
   <a href="https://omnexa-career.omnexagoc.com/candidates">Create your NeXaCareer profile →</a>
  </aside>
  <p>After submitting, look for your application reference. Saving a résumé alone does not submit an application.</p>
 </main>
}
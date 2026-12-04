/* Managed portfolio runtime */
const CMS={...CMS_DEFAULTS,...(PORTFOLIO_CONTENT.settings||{})};
// Older portfolio files have no blog setting. Keep the new tab hidden by default.
if(!CMS.sections.some(s=>s.id==='blog')) CMS.sections=[...CMS.sections,{id:'blog',visible:false}];
const PROFILE={...CMS_DEFAULTS.profileDefaults,...PORTFOLIO_CONTENT.profile};
const PROJECTS=PORTFOLIO_CONTENT.projects.filter(p=>!p.visibility||p.visibility==='Published').sort((a,b)=>Number(!!b.featured)-Number(!!a.featured));
const PROJECT_INFO=PORTFOLIO_CONTENT.info, VIDEOS=PORTFOLIO_CONTENT.videos, PAGES=PORTFOLIO_CONTENT.pages, CONTACT=PORTFOLIO_CONTENT.contact;

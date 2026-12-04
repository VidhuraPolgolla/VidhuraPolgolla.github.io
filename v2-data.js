const ROLES = {
 all:{name:'All engineering roles',desc:'Explore the full range of projects, industrial experience and technical skills.',ids:['creamline','glove','boxmachine','cartesian','labsa'],skills:['Machine design','Automation','Manufacturing','Maintenance']},
 automation:{name:'Automation Engineering',desc:'PLC & HMI, sensors, control systems and industrial instrumentation.',ids:['creamline','glove','labsa','sorting','rolls','changeover'],skills:['PLC & HMI','Instrumentation','Embedded systems','Pneumatics']},
 design:{name:'Mechanical Design',desc:'Mechanism development, CAD assemblies, component sizing and engineering validation.',ids:['cartesian','boxmachine','sprinkler','airtrap','hopper','stacking','glove'],skills:['SolidWorks','FEA','Kinematics','Component selection']},
 maintenance:{name:'Maintenance Engineering',desc:'Troubleshooting, equipment reliability and practical improvement experience.',ids:['creamline','changeover','labsa','sprinkler','hopper'],skills:['Troubleshooting','TPM / CBM fundamentals','Sensors','Maintenance planning']},
 production:{name:'Production Engineering',desc:'Process improvements, changeover reduction and manufacturing systems.',ids:['creamline','labsa','changeover','boxmachine','sprinkler','rolls'],skills:['Kaizen','Process improvement','Changeover reduction','Manufacturing systems']}
};
const COMPETENCIES = [
 ['Mechanical design','CAD assemblies, mechanism design, sizing and FEA.',['cartesian','boxmachine','sprinkler']],
 ['Industrial automation','PLC/HMI development, sensors, pneumatic controls and instrumentation.',['creamline','labsa','sorting','rolls']],
 ['Embedded systems','STM32, PCB design and pressure measurement.',['glove']],
 ['Manufacturing & maintenance','Process improvement, troubleshooting and reliability practices from FMCG internships.',['creamline','changeover','labsa','hopper']],
 ['Leadership & communication','Team collaboration, engineering competitions and REF Media leadership.',['sorting','glove']]
];
const ROLE_DISC = {automation:['Automation','Embedded Systems'],design:['Mechanical Design','Simulation'],maintenance:['Maintenance'],production:['Manufacturing','Process Improvement']};
for(const [key,role] of Object.entries(ROLES)) {role.ids=role.ids.filter(id=>PROJECTS.some(p=>p.id===id));if(ROLE_DISC[key]) for(const p of PROJECTS) if((PROJECT_INFO[p.id]?.disc||[]).some(d=>ROLE_DISC[key].includes(d))&&!role.ids.includes(p.id)) role.ids.push(p.id);}
const projectInfo = p => PROJECT_INFO[p.id] || {status:'See project details',disc:[],type:p.tag||'Other'};
const projectById = id => PROJECTS.find(p=>p.id===id);
const roleFromURL = () => {const v=new URLSearchParams(location.search).get('role');return Object.hasOwn(ROLES,v)?v:'all';};

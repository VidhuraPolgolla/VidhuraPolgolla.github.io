/* V2 project metadata and evidence map. Original project descriptions remain in projects.js. */
const PROJECT_INFO = {
 creamline:{status:"Industrial implementation",disc:["Automation","Process Improvement","Manufacturing","Maintenance"],type:"Industrial"},
 cartesian:{status:'Design completed',disc:['Mechanical Design','Manufacturing'],type:'Freelance'},
 glove:{status:'Working pilot prototype',disc:['Automation','Mechanical Design','Embedded Systems','Simulation'],type:'Academic',review:'The 0.001 psi figure is a stated measurement requirement; experimental accuracy and final controller configuration should be confirmed before claiming a validated specification.'},
 boxmachine:{status:'Design & simulation',disc:['Mechanical Design','Automation','Simulation','Manufacturing'],type:'Academic',review:'Cycle time and costs are design estimates, not measured production results. FEA factors of safety are specific to each simulated component.'},
 sorting:{status:'Working demonstration',disc:['Automation','Mechanical Design','Manufacturing'],type:'Academic'},
 labsa:{status:'Industrial implementation',disc:['Automation','Process Improvement','Manufacturing'],type:'Industrial',review:'Annual savings are estimated. Dosing accuracy and scrap factor are reported project results.'},
 changeover:{status:'Industrial implementation',disc:['Automation','Process Improvement','Manufacturing','Maintenance'],type:'Industrial'},
 rolls:{status:'Simulated concept',disc:['Automation','Simulation','Manufacturing'],type:'Academic'},
 sprinkler:{status:'Fabricated & trialled',disc:['Mechanical Design','Manufacturing','Process Improvement'],type:'Industrial'},
 stacking:{status:'Concept design',disc:['Mechanical Design','Manufacturing'],type:'Industrial'},
 airtrap:{status:'Concept design',disc:['Mechanical Design','Automation','Manufacturing'],type:'Industrial'},
 hopper:{status:'Design completed',disc:['Mechanical Design','Manufacturing','Process Improvement'],type:'Industrial'}
};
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
const projectInfo = p => PROJECT_INFO[p.id] || {status:'See project details',disc:[],type:p.tag||'Other'};
const projectById = id => PROJECTS.find(p=>p.id===id);
const roleFromURL = () => {const v=new URLSearchParams(location.search).get('role');return Object.hasOwn(ROLES,v)?v:'all';};

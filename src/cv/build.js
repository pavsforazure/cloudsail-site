const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,AlignmentType,LevelFormat,BorderStyle,ExternalHyperlink,TabStopType}=require('docx');
const NAVY='17307E',GOLD='A8823A',GREY='555B6E',F='Calibri';
const H=t=>new Paragraph({spacing:{before:220,after:80},keepNext:true,border:{bottom:{style:BorderStyle.SINGLE,size:6,color:GOLD,space:2}},children:[new TextRun({text:t.toUpperCase(),bold:true,size:22,color:NAVY,font:F})]});
const P=(runs,o={})=>new Paragraph({spacing:{after:80},...o,children:runs.map(r=>typeof r==='string'?new TextRun({text:r,size:21,font:F}):new TextRun({size:21,font:F,...r}))});
const B=(runs)=>new Paragraph({numbering:{reference:'b',level:0},spacing:{after:40},children:runs.map(r=>typeof r==='string'?new TextRun({text:r,size:21,font:F}):new TextRun({size:21,font:F,...r}))});
const KV=(k,v)=>B([{text:k+': ',bold:true,color:NAVY},v]);
const role=(co,dates,title,extra)=>[
 new Paragraph({spacing:{before:140,after:20},keepNext:true,tabStops:[{type:TabStopType.RIGHT,position:9900}],children:[new TextRun({text:co,bold:true,size:22,font:F,color:NAVY}),new TextRun({text:'\t'+dates,size:20,font:F,color:GREY})]}),
 new Paragraph({spacing:{after:60},keepNext:true,children:[new TextRun({text:title,italics:true,size:21,font:F,color:GOLD}),...(extra?[new TextRun({text:'  |  '+extra,size:20,font:F,color:GREY})]:[])]})];
const link=(t,u)=>new ExternalHyperlink({link:u,children:[new TextRun({text:t,size:20,font:F,color:NAVY,underline:{}})]});

const kids=[
 new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:20},children:[new TextRun({text:'PAWAN TRIPATHI',bold:true,size:40,font:'Georgia',color:NAVY})]}),
 new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:40},children:[new TextRun({text:'Presales Solution Architect  |  Cloud, Data and AI  |  Bid Management',size:22,font:F,color:GOLD,bold:true})]}),
 new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:120},children:[new TextRun({text:'Delhi NCR, India  |  ',size:20,font:F,color:GREY}),link('pavsforazure@gmail.com','mailto:pavsforazure@gmail.com'),new TextRun({text:'  |  ',size:20,font:F,color:GREY}),link('pawantripathi.com','https://pawantripathi.com'),new TextRun({text:'  |  ',size:20,font:F,color:GREY}),link('linkedin.com/in/pawanthegodfather','https://www.linkedin.com/in/pawanthegodfather')]}),

 H('Professional summary'),
 P(['Presales Solution Architect with ',{text:'15 years of experience',bold:true},' bridging the gap from scope of work to statement of work across ',{text:'U.S. state government and commercial clients',bold:true},'. Owns deals ',{text:'end to end',bold:true},', from discovery and requirement gathering through ',{text:'Azure and AI solution design',bold:true},', proposals, pricing and SOW creation, to orals and executive presentations, on opportunities worth ',{text:'$5M to $20M+',bold:true},'. Combines bid management discipline (compliance matrices, win themes, capture planning, go or no go governance) with a solution architect lens across ',{text:'Microsoft Azure, data platforms, generative AI, RAG and agentic AI',bold:true},'. Known for executive quality storytelling, defending architectures with CXOs, and consistently improving win ratios.']),

 H('Core competencies'),
 KV('Solution architecture','Requirement analysis, solution design, reference architectures, high level and low level design (HLD, LLD), architecture decision records, nonfunctional requirements, scalability, high availability, disaster recovery'),
 KV('Presales and bid management','RFP, RFI, RFQ and IDIQ lifecycle, compliance matrices, win themes, capture planning, competitive positioning, go or no go frameworks, proactive and unsolicited proposals'),
 KV('Commercials','Effort estimation, pricing models, total cost of ownership (TCO), cloud cost estimation, AI token cost modelling, bill of materials, statement of work (SOW), business case and ROI'),
 KV('Customer engagement','Discovery workshops, executive and CXO presentations, orals, solution demos, proofs of concept and pilots, stakeholder alignment'),
 KV('Governance and leadership','Compliance and risk governance, pass or fail readiness reviews, mentoring junior resources, reusable content libraries'),

 H('Cloud and AI solutioning expertise'),
 KV('Azure foundations','Azure Well Architected Framework, Cloud Adoption Framework (CAF), landing zones, management groups and subscriptions, hub and spoke and Virtual WAN networking, Azure Policy, tagging and governance'),
 KV('Identity and security','Microsoft Entra ID, role based access control (RBAC), Privileged Identity Management, Azure Key Vault, Private Link and private endpoints, Microsoft Defender for Cloud, Microsoft Sentinel, Zero Trust principles'),
 KV('Compute and application','Azure App Service, Azure Kubernetes Service (AKS), Azure Container Apps, Azure Functions, Azure Static Web Apps, serverless and microservices patterns'),
 KV('Integration','Azure API Management, Logic Apps, Service Bus, Event Grid, Event Hubs, event driven architecture'),
 KV('Networking and resilience','Azure Front Door, Application Gateway, Azure Firewall, ExpressRoute, VPN Gateway, Azure Site Recovery, Azure Backup, availability zones'),
 KV('Data and analytics','Microsoft Fabric, OneLake, Azure Synapse Analytics, Azure Databricks, Snowflake, Azure Data Factory, Azure Data Lake Storage, Azure SQL, Azure Cosmos DB, Microsoft Purview, Power BI, medallion architecture, data governance'),
 KV('Generative and agentic AI','Azure OpenAI, Microsoft Foundry (formerly Azure AI Foundry), large language models (LLMs), retrieval augmented generation (RAG), Azure AI Search, vector and hybrid search, semantic ranking, embeddings and chunking, prompt engineering, fine tuning, AI agents and multi agent orchestration, tool and function calling, Model Context Protocol (MCP), Semantic Kernel, Copilot Studio, Microsoft 365 Copilot'),
 KV('Applied AI services','Azure AI Document Intelligence, Azure AI Content Safety, Azure AI Speech, Azure AI Language'),
 KV('Responsible AI and operations','Responsible AI, guardrails, evaluation, groundedness, LLMOps, Azure Monitor, Application Insights, Log Analytics, Microsoft Cost Management, FinOps'),
 KV('Delivery and tools','Infrastructure as code (Bicep, Terraform, ARM concepts), GitHub Actions, Azure DevOps, Jira, Confluence, SQL, Excel, Tableau, R, Microsoft Word and PowerPoint'),

 H('Professional experience'),
 ...role('AgreeYa Solutions, Inc. (a Computacenter company)','Feb 2023 to Present','Presales Specialist','Cloud, Data and AI'),
 B(['Lead ',{text:'end to end bid lifecycle management',bold:true},' for U.S. state and commercial opportunities, with 100% on time submission compliance.']),
 B(['Own deals worth ',{text:'$5M to $20M+',bold:true},', delivering proposals with 95 to 100% compliance scores.']),
 B(['Shape ',{text:'Azure, data and AI solutions',bold:true},' for proposals, including solution narratives, architecture approaches, assumptions and SOW scope.']),
 B(['Supported a ',{text:'data warehouse platform evaluation',bold:true},' (Snowflake versus Azure Synapse Analytics) for a large public sector client.']),
 B(['Built a ',{text:'generative AI proposal and RFP writing assistant',bold:true},' proof of concept on Azure AI Foundry, and an ',{text:'agentic AI sales engine demo',bold:true},' showing multi agent orchestration from a presales perspective.']),
 B(['Develop ',{text:'capture plans',bold:true},' covering pricing models, competitive positioning and win themes to maximise win probability.']),
 B(['Improved proposal turnaround time by about 20% through reusable frameworks and structured compliance matrices.']),
 B(['Drive ',{text:'proactive proposals and motions',bold:true},' into accounts, strengthening pipeline health and customer engagement.']),
 B(['Represent solutions at executive level in ',{text:'customer visits, workshops and oral presentations',bold:true},'.']),
 B(['Collaborate with Sales, Delivery, Finance and Legal on solution alignment and risk mitigation; report bid status, win probability and risk exposure to leadership.']),
 B(['Mentor junior team members and support post award onboarding and handover to delivery.']),
 B(['Member of the Strategic Accounts team that won the ',{text:'Customer Delight award',bold:true},' at Annual Day 2026.']),

 ...role('V Group Inc., Bhopal','Jun 2020 to Feb 2023','Senior Analyst (Presales)'),
 B(['Managed ',{text:'high volume RFP, RFI and IDIQ responses',bold:true},' for U.S. public sector clients across Health, Labor and Education.']),
 B(['Owned deal lifecycle activities including capture planning, solutioning and proposal development.']),
 B(['Built compliance matrices and proposal outlines, ensuring 100% adherence to submission requirements.']),
 B(['Developed key proposal sections (past performance, case studies, management approach) that improved win probability.']),
 B(['Coordinated technical, legal and commercial inputs to deliver customer ready artifacts, and supported customer visits and workshops.']),
 B(['Maintained reusable content libraries and supported pricing inputs and commercial structuring.']),

 ...role('Java R&D Pvt. Ltd., Bhopal','Nov 2017 to May 2020','Senior Process Coordinator (Presales)'),
 B(['Owned the ',{text:'end to end sales process',bold:true},' from requirement gathering to solution design and statement of work (SOW) creation.']),
 B(['Built executive quality customer facing proposals and drove proactive proposal motions into key accounts.']),
 B(['Implemented structured bid planning workflows in Jira and Confluence, improving collaboration and reducing cycle time.']),
 B(['Partnered with delivery and technical teams to translate client requirements into compelling solution narratives; ran compliance reviews and risk assessments.']),

 ...role('Wipro Technologies','Oct 2011 to Sep 2017','Consultant','Origin Energy, Contact Energy, Synergy, BP'),
 B(['Worked on enterprise engagements for energy and utilities clients, supporting delivery and consulting operations across multiple projects.']),

 H('Cloud and AI initiatives'),
 B([{text:'Presales AI and Azure Playbook: ',bold:true},'reference architectures plus weekly case studies built from publicly available RFPs, covering solution design, risks and costing.']),
 B([{text:'Personal website, pawantripathi.com: ',bold:true},'designed and deployed on Azure Static Web Apps with a custom domain, free managed SSL and continuous deployment through GitHub Actions.']),
 B([{text:'Architect Lab: ',bold:true},'public gallery of layered reference architectures, including an enterprise RAG assistant, an Azure landing zone and a modern data platform.']),

 H('Key achievements'),
 B(['Customer Delight Award (team), Computacenter Annual Day 2026, Strategic Accounts Presales Team.']),
 B(['Extra Mile Award, AgreeYa Solutions, in consecutive quarters: Q1 and Q2 2024.']),
 B(['Consistently delivered top performing win ratios over 8+ quarters.']),
 B(['Reduced low probability bids through structured go or no go frameworks.']),
 B(['Recognised for executive level stakeholder engagement and leadership presence.']),

 H('Education'),
 B([{text:'MS, ',bold:true},'Birla Institute of Technology and Science (BITS), Pilani']),
 B([{text:'BCA, ',bold:true},'Shri Rama Krishna College of Commerce and Science']),

 H('Certifications and learning'),
 B(['CAPM® (Certified Associate in Project Management)']),
 B(['R Programming']),
 B(['Design Thinking, NPTEL (IIT Madras)']),
 B(['Business Analytics with Excel, Simplilearn SkillUp (2021)']),
 B(['Business Analysis Basics, Simplilearn SkillUp (2021)']),
 B([{text:'In progress: ',bold:true},'Microsoft Azure Administrator (AZ-104) path; APMP micro credential in executive summary writing; AI solution architecture']),
];
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:360,hanging:240}},run:{color:GOLD}}}]}]},
 styles:{default:{document:{run:{font:F,size:21}}}},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1000,bottom:1000,left:1080,right:1080}}},children:kids}]});
Packer.toBuffer(doc).then(b=>fs.writeFileSync('Pawan_Tripathi_CV.docx',b));

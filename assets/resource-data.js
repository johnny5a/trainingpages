/*
  NX / Teamcenter / CAM structured training resources — canonical data file.
  Single source of truth for whole training portals, blogs, YouTube channels,
  webinar series, and forums (as opposed to individual videos/posts, which
  live in catalog-data.js). Shared by course-platforms.html, blogs.html,
  youtube-channels.html, webinar-series.html, official-training-portals.html,
  and forums.html — each just filters this array down by "type".

  To add a resource: copy an existing object below, edit the fields, add a
  comma. type must be one of the six values used by the site's pages:
  "Course Platform", "Blog", "YouTube Channel", "Webinar Series",
  "Official Training Portal", "Forum / Community". Adding a brand-new type
  value here won't show up anywhere until a matching page + site-nav.js
  entry exists for it (see assets/site-nav.js).

  product: array of one or more of "NX", "CAM", "Teamcenter" — same
  convention as catalog-data.js.
*/

const RESOURCES = [

// ---- Official Siemens ----
  {name:"Siemens Xcelerator Academy", provider:"Siemens", product:["NX","Teamcenter","CAM"], type:"Course Platform", cost:"Free", link:"https://www.siemens.com/en-us/training/xcelerator-academy/", desc:"Siemens' official learning hub with 4,000+ on-demand courses, tutorials, and short videos covering NX, Teamcenter, Tecnomatix and more. Free for academic partners, students, and many customers."},
  {name:"Learning Advantage (Academic)", provider:"Siemens Academic", product:["NX","Teamcenter"], type:"Course Platform", cost:"Free", link:"https://blogs.sw.siemens.com/academic/learning-advantage-online-training-free-for-students-and-educators-at-our-academic-partners/", desc:"3,000+ online courses and assessments for NX, Teamcenter, Tecnomatix and LMS, free to students/educators at Siemens academic partner institutions."},
  {name:"NX Manufacturing Blog", provider:"Siemens", product:["CAM"], type:"Blog", cost:"Free", link:"https://blogs.sw.siemens.com/nx-manufacturing/", desc:"Official NX for Manufacturing blog with self-study tutorials, productivity tips, and free NX CAM learning resource roundups."},
  {name:"NX Design Blog", provider:"Siemens", product:["NX"], type:"Blog", cost:"Free", link:"https://blogs.sw.siemens.com/nx-design/", desc:"Official NX CAD blog covering modeling techniques, Designcenter tutorials, and how-to guides."},
  {name:"Siemens Academic & Future Workforce Blog", provider:"Siemens Academic", product:["NX","Teamcenter"], type:"Blog", cost:"Free", link:"https://blogs.sw.siemens.com/academic/", desc:"Ongoing posts pointing to free NX tutorials, NX 10 online tutorial, Learning Advantage access, and Xcelerator Academy curriculum for students/educators."},
  {name:"Siemens Digital Industries Community", provider:"Siemens", product:["NX","Teamcenter","CAM"], type:"Forum / Community", cost:"Free", link:"https://community.sw.siemens.com/", desc:"Official user community and discussion forums, including a dedicated NX CAM topic and NX CAM Postprocessor Group for troubleshooting and best practices."},
  {name:"Siemens NX Tutorials (YouTube)", provider:"Siemens", product:["NX","CAM"], type:"YouTube Channel", cost:"Free", link:"https://www.youtube.com/user/SiemensNxTutorials", desc:"Tutorials spanning NX CAD, CAM and CAE for beginner through advanced users."},
  {name:"Siemens NX Resource Library / Webinars", provider:"Siemens", product:["NX","CAM"], type:"Webinar Series", cost:"Free", link:"https://plm.automation.siemens.com/global/en/webinar/nx-learning-resources/60337", desc:"On-demand webinars including NX for Manufacturing training series (turbomachinery, 5-axis toolpaths, machine tool simulation) and general NX learning resources."},
  {name:"Intro to Siemens NX (Coursera)", provider:"Siemens / Coursera", product:["NX","CAM"], type:"Course Platform", cost:"Free to audit", link:"https://www.coursera.org/learn/engineering-essentials-with-nx", desc:"Siemens-authored Coursera course, 'Engineering Essentials and Part Design,' covering CAD/CAM/CAE fundamentals in NX."},
  {name:"Siemens NX Mastery (Coursera)", provider:"Siemens / Coursera", product:["NX"], type:"Course Platform", cost:"Free to audit", link:"https://www.coursera.org/learn/advanced-engineering-design-with-nx", desc:"Follow-on Coursera course on advanced NX design and applications."},

  // ---- Saratech ----
  {name:"Saratech Customer Enablement Series (CES)", provider:"Saratech", product:["NX","Teamcenter","CAM"], type:"Webinar Series", cost:"Free", link:"https://saratech.com/on-demand-learning/", desc:"Free 30-minutes-or-less sessions led by Siemens software experts covering PLM data management, NC programming, toolpath optimization, and automation."},
  {name:"Saratech NX Training Courses (page)", provider:"Saratech", product:["NX"], type:"Official Training Portal", cost:"Mixed (some free)", link:"https://saratech.com/nx-training-courses/", desc:"Saratech's NX training course catalog, spanning free intro content to paid deep-dive courses."},
  {name:"Saratech Teamcenter Training Courses (page)", provider:"Saratech", product:["Teamcenter"], type:"Official Training Portal", cost:"Mixed (some free)", link:"https://saratech.com/teamcenter-training-courses/", desc:"Saratech's Teamcenter-focused training catalog."},
  {name:"Saratech YouTube Channel", provider:"Saratech", product:["NX","Teamcenter","CAM"], type:"YouTube Channel", cost:"Free", link:"https://www.youtube.com/channel/UCPySPjjZVnbeYLDO7d_hpbA", desc:"Solutions webinars, training sessions, and tips-and-tricks videos for engineers and product development teams."},
  {name:"'From CAD to PLM' Curated Video Guide", provider:"Saratech (blog)", product:["NX","Teamcenter"], type:"Blog", cost:"Free", link:"https://saratech.com/2026/04/nx-teamcenter-video-guide-for-engineers/", desc:"Saratech article organizing essential workflows into a video guide: NX CAD fundamentals, wire harness design, analysis, reverse engineering, and Teamcenter basics."},

  // ---- Taylor Anderson ----
  {name:"Taylor Anderson NX Videos", provider:"Taylor Anderson", product:["NX"], type:"YouTube Channel", cost:"Free", link:"https://www.youtube.com/channel/UCr-XxKwkCv6SjvORsqN0zww", desc:"Short, focused videos on NX tips, tricks, how-tos, and FAQs, especially parametric part/assembly modeling and template model creation, from a Siemens NX product manager."},

  // ---- LearnNX ----
  {name:"LearnNX.com", provider:"LearnNX", product:["NX"], type:"Course Platform", cost:"Free", link:"https://learnnx.com/", desc:"Step-by-step NX tutorials built from real training experience, covering modeling, drafting, freeform/surfacing, sheet metal, and part-family automation, with self-check exercises."},
  {name:"learnNX (YouTube)", provider:"LearnNX", product:["NX"], type:"YouTube Channel", cost:"Free", link:"https://www.youtube.com/@learnNX", desc:"Companion YouTube channel to learnnx.com with modeling tutorial playlists."},

  // ---- Teamcenter specialists ----
  {name:"TcToolbox Learning Center", provider:"TcToolbox", product:["Teamcenter"], type:"Course Platform", cost:"Mixed (some free)", link:"https://www.tctoolbox.com/courselist", desc:"Teamcenter-focused courses spanning multiple versions (2312–2512): Using/Administration/Developer/Installation Essentials, What's New releases, and ITK programming."},
  {name:"TcToolbox YouTube Channel", provider:"TcToolbox", product:["Teamcenter"], type:"YouTube Channel", cost:"Free", link:"https://www.youtube.com/@TcToolbox", desc:"Demonstrations, lectures, and tips on core Teamcenter fundamentals and Active Workspace."},
  {name:"AWToolbox Training Blog", provider:"AWToolbox", product:["Teamcenter"], type:"Blog", cost:"Free", link:"https://www.awtoolbox.com/blog", desc:"Blog covering Active Workspace and Teamcenter training topics, use cases, and troubleshooting."},

  // ---- Resellers / VARs ----
  {name:"PROLIM Free 30-Day NX Training", provider:"PROLIM", product:["NX"], type:"Official Training Portal", cost:"Free trial", link:"https://www.prolim.com/training/free-30-days-of-online-siemens-nx-training/", desc:"30-day online program (with Siemens) covering foundational to advanced NX CAD, expert-led sessions, and a completion certificate."},
  {name:"PROLIM Tips & Tricks Blog", provider:"PROLIM", product:["NX"], type:"Blog", cost:"Free", link:"https://www.prolim.com/tips-and-tricks-nx-cad-tutorial/", desc:"NX CAD tips-and-tricks articles from a Siemens Gold reseller."},
  {name:"Applied CAx Resource Library & Tutorial Archive", provider:"Applied CAx", product:["NX","CAM"], type:"Blog", cost:"Mixed (some free)", link:"https://www.appliedcax.com/resources/nx-cam/", desc:"NX CAM/CAD tutorial archive and resource library from a Siemens VAR; most structured courses are paid but many articles and videos are free."},
  {name:"Longterm Technology Services Webinars", provider:"Longterm Tec", product:["NX","CAM","Teamcenter"], type:"Webinar Series", cost:"Free", link:"https://longtermtec.com/siemens-nx-cam-teamcenter-integration-webinar/", desc:"Free webinars on NX CAM and Teamcenter integration, including live demos and case studies."},
  {name:"Swoosh Technologies On-Demand Webinars", provider:"Swoosh Technologies", product:["NX","Teamcenter","CAM"], type:"Webinar Series", cost:"Free", link:"https://www.swooshtech.com/siemens-webinars/siemens-software-on-demand-webinars/", desc:"On-demand Siemens software webinars from a Siemens reseller/partner."},
  {name:"JANUS Engineering Quick Tips", provider:"JANUS Engineering", product:["NX","CAM"], type:"Blog", cost:"Free", link:"https://www.janus-engineering.com/fr_en/news/quicktips/", desc:"NX CAD/CAM quick-tip articles and tutorials authored by NX expert Emmanuel Hiard."},
  {name:"Osewald GmbH Siemens NX Tutorials", provider:"Osewald GmbH", product:["NX"], type:"YouTube Channel", cost:"Free", link:"https://www.youtube.com/channel/UCwnk0Dg90TK5wYfP-WTQP_Q/videos", desc:"Tips, tricks, and tutorials for Siemens NX from a German Siemens partner."},

  // ---- Course aggregators ----
  {name:"Class Central — Siemens NX Courses", provider:"Class Central", product:["NX","Teamcenter","CAM"], type:"Course Platform", cost:"Mixed (some free)", link:"https://www.classcentral.com/subject/siemens-nx", desc:"Aggregator listing free and paid NX/Teamcenter courses across Udemy, Coursera and other providers — useful for discovering what's currently free."},
  {name:"Udemy — Teamcenter Basics", provider:"Udemy", product:["Teamcenter"], type:"Course Platform", cost:"Free", link:"https://www.udemy.com/course/teamcenter-basics/", desc:"Free introductory Udemy course on Siemens PLM Teamcenter Solutions, focused on design and manufacturing activities."},

  // ---- Forums / community ----
  {name:"Practical Machinist — CAD/CAM Forum", provider:"Practical Machinist", product:["CAM"], type:"Forum / Community", cost:"Free", link:"https://www.practicalmachinist.com/forum/forums/cad-cam.100/", desc:"Large manufacturing technology forum with active NX CAM postprocessor, toolpath, and workflow discussion threads."},
  {name:"CNCZone — UG NX Forum", provider:"CNCZone", product:["NX","CAM"], type:"Forum / Community", cost:"Free", link:"https://www.cnczone.com/forums/ug-nx/", desc:"Free community forum dedicated to UG/NX CAD-CAM discussion, toolpaths, and post processors."}

];

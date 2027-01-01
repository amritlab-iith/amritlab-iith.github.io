// All site content lives here. Edit, save, push. Empty lists are hidden automatically.
// Put photos and PDFs in the repo and use relative paths, e.g. "./images/name.jpg".

// role must be one of: "pi", "phd", "jrf", "masters", "btech", "alumni"
const teamMembers = [
  { role: "pi", name: "Dr. Jaladhar Neelavalli", title: "Associate Professor, Biomedical Engineering",
    email: "drjaladhar.n@bme.iith.ac.in", interests: "MRI methods, low-field systems, quantitative and fetal imaging",
    link: "https://sites.google.com/bme.iith.ac.in/jaladhar-neelavalli/people" , photo: "./images/pi.png" },
  // Uncomment and fill in. Only role and name are required.
  // { role: "phd", name: "Full Name", interests: "Topic", email: "id@iith.ac.in", photo: "./images/first-last.jpg", link: "https://..." },
  // { role: "jrf", name: "Full Name", title: "Junior Research Fellow" },
  // { role: "masters", name: "Full Name" },
  // { role: "btech", name: "Full Name" },
  // { role: "alumni", name: "Full Name", title: "PhD, 2026. Now at ..." },
];

const projects = [
  { id: "low-field", featured: true, title: "Low-field MRI",
    summary: "Portable, accessible MRI: hardware, pulse sequences and reconstruction designed together for low and ultra-low field.",
    topics: ["Hardware", "Pulse sequences", "Reconstruction"] },
  { id: "field-mapping", featured: true, title: "Field mapping system",
    summary: "Measuring the spatial variation of magnetic fields, a basis for building, characterising and shimming MRI magnets.",
    topics: ["Instrumentation", "Magnet characterisation"] },
  { id: "csf-flow", featured: true, title: "CSF flow quantification",
    summary: "MRI methods to measure the movement of cerebrospinal fluid in the human brain.",
    topics: ["Neuroimaging", "Quantitative MRI"] },
  { id: "mri-to-ct", featured: true, title: "Deep learning and MRI-to-CT synthesis",
    summary: "Learning-based methods that estimate CT-like images from MRI, and that improve image reconstruction and quality.",
    topics: ["Deep learning", "Image synthesis"] },
  // { id: "short-id", featured: false, title: "Title", summary: "One or two sentences.", topics: ["Tag"], image: "./images/project.jpg" },
];

const publications = [
  // { year: 2026, title: "Paper title", authors: "A. Author, J. Neelavalli", venue: "Journal or conference",
  //   pdf: "./papers/file.pdf", doi: "10.xxxx/xxxxx", code: "https://github.com/..." },
];

const news = [
  { title: "Prospective students, postdocs and collaborators are welcome to write to us", link: "./contact.html#join" },
  // { date: "Jan 2027", title: "Short headline", text: "Optional detail.", link: "https://..." },
];

const openPositions = [
  // { title: "Junior Research Fellow", details: "Eligibility and deadline.", link: "https://..." },
];

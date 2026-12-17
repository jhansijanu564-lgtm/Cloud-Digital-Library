"use strict";

/* -----------------------------
   DATA SCIENCE DIGITAL LIBRARY
   Main JavaScript File
------------------------------ */

const KEYS = {
  profile: "dsdl_profile",
  idCard: "dsdl_id_card",
  modules: "dsdl_modules",
  labs: "dsdl_labs",
  assignments: "dsdl_assignments",
  usage: "dsdl_usage"
};

const defaultProfile = {
  fullName: "M. Jhansi",
  registration: "24102A030152",
  department: "Data Science",
  section: "3",
  subject: "Data Science",
  faculty: "Bosu Babu",
  github: "https://github.com/jhansijanu564-lgtm",
  linkedin: "https://www.linkedin.com/in/jhansi17/",
  email: "jhansijohnson564@gmail.com"
};

const moduleLessons = [
  { id: "lesson-1", title: "MODULE 1 – TYPES OF DATA ANALYSIS" },
  { id: "lesson-2", title: "MODULE 2 – EXTRACTING MEANING FROM DATA" },
  { id: "lesson-3", title: "MODULE 3 – EXPLORATORY DATA ANALYSIS & VISUALIZATION" },
  { id: "lesson-4", title: "MODULE 4 – STATISTICS & MACHINE LEARNING" },
  { id: "lesson-5", title: "MODULE 5 – ADVANCED DATA SCIENCE APPLICATIONS" }
];

const cloudComputingLessons = [
  { id: "cloud-lesson-1", title: "MODULE 1 – CLOUD COMPUTING FUNDAMENTALS", description: "Cloud service models, deployment models, and core architecture concepts." },
  { id: "cloud-lesson-2", title: "MODULE 2 – VIRTUALIZATION & CLOUD INFRASTRUCTURE", description: "Virtual machines, hypervisors, compute, storage, and networking foundations." },
  { id: "cloud-lesson-3", title: "MODULE 3 – CLOUD STORAGE & NETWORKING", description: "Cloud storage services, virtual networks, content delivery, and connectivity." },
  { id: "cloud-lesson-4", title: "MODULE 4 – CLOUD SECURITY & IAM", description: "Identity and access management, security controls, and shared responsibility." },
  { id: "cloud-lesson-5", title: "MODULE 5 – CONTAINERS, KUBERNETES & SERVERLESS", description: "Container workflows, orchestration, serverless computing, and cloud-native design." }
];

const subjectTracks = {
  "data-science": moduleLessons,
  "cloud-computing": cloudComputingLessons
};

const moduleResourceFiles = [
  { id: "module-1-descriptive-analysis", title: "Descriptive Analysis", name: "Descriptive Analysis.1", url: "resources/module-1/descriptive-analysis.pdf" },
  { id: "module-1-diagnostic-analytics", title: "Diagnostic Analytics", name: "Diagnostic Analytics.1", url: "resources/module-1/diagnostic-analytics.pdf" },
  { id: "module-1-predictive-analytics", title: "Predictive Analytics", name: "Predictive Analytics.1.pptx", url: "resources/module-1/predictive-analytics.pdf" },
  { id: "module-1-mechanistic-analysis", title: "Mechanistic Analysis", name: "Mechanistic Analysis.1.pptx", url: "resources/module-1/mechanistic-analysis.pdf" },
  { id: "module-1-skills-data-science", title: "Skills for Data Science", name: "Skills for data science.1", url: "resources/module-1/skills-for-data-science.pdf" },
  { id: "module-1-data-processing", title: "Data Processing", name: "Data Processing.1.ppt", url: "resources/module-1/data-processing.pdf" },
  { id: "module-1-tools-data-science", title: "Tools for Data Science", name: "Tools For Data Science.2.pptx", url: "resources/module-1/tools-for-data-science.pdf" }
];

const module2ResourceFiles = [
  { id: "module-2-dimensionality-pca-lda", title: "Dimensionality: PCA, LDA", name: "Dimensionality. PCA, LDA.2.pdf", url: "resources/module-2/dimensionality-pca-lda.pdf" },
  { id: "module-2-user-retention", title: "User Retention", name: "User Retention.2", url: "resources/module-2/user-retention.pdf" },
  { id: "module-2-storey-decision-trees", title: "Decision Trees", name: "Storey_DecisionTrees.2", url: "resources/module-2/storey-decision-trees.pdf" },
  { id: "module-2-feature-selection", title: "Feature Selection", name: "Feature Selection.2", url: "resources/module-2/feature-selection.pdf" },
  { id: "module-2-decision-tree-classification", title: "Decision Tree Classification Algorithm", name: "Decision Tree Classification Algorithm.2.pptx", url: "resources/module-2/decision-tree-classification-algorithm.pdf" },
  { id: "module-2-data-types-lifecycle", title: "Data Types, Lifecycle, and Applications", name: "Data Types-lifecycle-and-applications.2.pptx", url: "resources/module-2/data-types-lifecycle-applications.pdf" }
];

const module3ResourceFiles = [
  { id: "module-3-exploratory-data-analysis-visualization", title: "Exploratory Data Analysis & Visualization", name: "exploratory-data-analysis-visualization.pdf", url: "resources/module-3/exploratory-data-analysis-visualization.pdf" }
];

const module4ResourceFiles = [
  { id: "module-4-statistics-machine-learning", title: "Statistics & Machine Learning", name: "statistics-machine-learning.pdf", url: "resources/module-4/statistics-machine-learning.pdf" }
];

const module5ResourceFiles = [
  { id: "module-5-advanced-data-science-applications", title: "Advanced Data Science Applications", name: "advanced-data-science-applications.pdf", url: "resources/module-5/advanced-data-science-applications.pdf" }
];

function getModuleResourceFiles(lessonId) {
  if (lessonId === "lesson-1") return moduleResourceFiles;
  if (lessonId === "lesson-2") return module2ResourceFiles;
  if (lessonId === "lesson-3") return module3ResourceFiles;
  if (lessonId === "lesson-4") return module4ResourceFiles;
  if (lessonId === "lesson-5") return module5ResourceFiles;
  return [];
}

function findModuleResource(resourceId) {
  return [...moduleResourceFiles, ...module2ResourceFiles, ...module3ResourceFiles, ...module4ResourceFiles, ...module5ResourceFiles].find((resource) => resource.id === resourceId);
}

const tools = [
  { name: "Python", category: "Language", icon: "fa-brands fa-python", description: "A widely used language for Data Science, automation, machine learning, and analytics.", url: "https://www.python.org/", docs: "https://docs.python.org/3/" },
  { name: "Java", category: "Language", icon: "fa-brands fa-java", description: "A robust object-oriented programming language used in enterprise and data systems.", url: "https://www.oracle.com/java/", docs: "https://docs.oracle.com/en/java/" },
  { name: "C", category: "Language", icon: "fa-solid fa-c", description: "A foundational programming language for efficient systems programming.", url: "https://en.cppreference.com/w/c", docs: "https://en.cppreference.com/w/c" },
  { name: "C++", category: "Language", icon: "fa-solid fa-code", description: "A high-performance language used in systems, simulations, and computing.", url: "https://en.cppreference.com/w/cpp", docs: "https://en.cppreference.com/w/cpp" },
  { name: "R", category: "Language", icon: "fa-solid fa-chart-column", description: "A language and environment designed for statistical computing and visualization.", url: "https://www.r-project.org/", docs: "https://www.r-project.org/" },
  { name: "Jupyter Notebook", category: "Notebook", icon: "fa-solid fa-book", description: "Interactive notebooks for code, data, visualizations, and narrative explanations.", url: "https://jupyter.org/", docs: "https://jupyter.org/documentation" },
  { name: "Google Colab", category: "Notebook", icon: "fa-brands fa-google", description: "Cloud-hosted notebooks with easy sharing and optional GPU access.", url: "https://colab.research.google.com/", docs: "https://colab.research.google.com/notebooks/" },
  { name: "Kaggle", category: "Data Analysis", icon: "fa-brands fa-kaggle", description: "A platform for datasets, notebooks, competitions, and community learning.", url: "https://www.kaggle.com/", docs: "https://www.kaggle.com/docs" },
  { name: "VS Code", category: "Development", icon: "fa-solid fa-laptop-code", description: "A customizable code editor with extensions for Python and Data Science.", url: "https://code.visualstudio.com/", docs: "https://code.visualstudio.com/docs" },
  { name: "GitHub", category: "Development", icon: "fa-brands fa-github", description: "Host repositories, collaborate on code, and build a public portfolio.", url: "https://github.com/", docs: "https://docs.github.com/" },
  { name: "Anaconda", category: "Data Analysis", icon: "fa-solid fa-box", description: "A distribution that helps manage Python environments and packages.", url: "https://www.anaconda.com/", docs: "https://docs.anaconda.com/" },
  { name: "RStudio", category: "Development", icon: "fa-solid fa-r", description: "A development environment for R programming and statistical analysis.", url: "https://posit.co/download/rstudio-desktop/", docs: "https://docs.posit.co/" },
  { name: "PyTorch", category: "Machine Learning", icon: "fa-solid fa-fire", description: "An open-source framework for deep learning and neural networks.", url: "https://pytorch.org/", docs: "https://docs.pytorch.org/" },
  { name: "TensorFlow", category: "Machine Learning", icon: "fa-solid fa-brain", description: "A machine learning platform for building and deploying AI models.", url: "https://www.tensorflow.org/", docs: "https://www.tensorflow.org/learn" },
  { name: "scikit-learn", category: "Machine Learning", icon: "fa-solid fa-gears", description: "A Python library for classical machine learning and data preprocessing.", url: "https://scikit-learn.org/", docs: "https://scikit-learn.org/stable/user_guide.html" },
  { name: "pandas", category: "Data Analysis", icon: "fa-solid fa-table", description: "A Python library for tabular data processing and analysis.", url: "https://pandas.pydata.org/", docs: "https://pandas.pydata.org/docs/" },
  { name: "NumPy", category: "Data Analysis", icon: "fa-solid fa-calculator", description: "Core numerical computing library for Python arrays and calculations.", url: "https://numpy.org/", docs: "https://numpy.org/doc/" },
  { name: "Tableau Public", category: "Visualization", icon: "fa-solid fa-chart-pie", description: "Build and share interactive public data visualizations.", url: "https://public.tableau.com/", docs: "https://help.tableau.com/" },
  { name: "Power BI", category: "Visualization", icon: "fa-solid fa-chart-area", description: "Microsoft platform for business intelligence and dashboards.", url: "https://www.microsoft.com/power-platform/products/power-bi", docs: "https://learn.microsoft.com/power-bi/" },
  { name: "Apache Spark", category: "Big Data", icon: "fa-solid fa-bolt", description: "A large-scale distributed engine for data processing and analytics.", url: "https://spark.apache.org/", docs: "https://spark.apache.org/docs/latest/" }
];

tools.push(
  { name: "SQL & PostgreSQL", category: "Data Analysis", icon: "fa-solid fa-database", description: "Query, join, and analyze structured data with SQL.", url: "https://www.postgresql.org/", docs: "https://www.postgresql.org/docs/" },
  { name: "Exploratory Data Analysis", category: "Data Analysis", icon: "fa-solid fa-magnifying-glass-chart", description: "Inspect, summarize, and visualize datasets to uncover patterns and data quality issues.", url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/", docs: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/" },
  { name: "Statistics", category: "Statistics", icon: "fa-solid fa-chart-simple", description: "Build foundations in descriptive statistics, probability, sampling, and inference.", url: "https://www.openintro.org/book/os/", docs: "https://www.openintro.org/book/os/" },
  { name: "Matplotlib", category: "Visualization", icon: "fa-solid fa-chart-line", description: "Create static, animated, and interactive visualizations in Python.", url: "https://matplotlib.org/", docs: "https://matplotlib.org/stable/users/index.html" }
);

const cloudComputingTools = [
  { name: "Virtualization", category: "Cloud Fundamentals", icon: "fa-solid fa-server", description: "Learn virtual machines, hypervisors, and the foundations of virtual infrastructure.", url: "https://learn.microsoft.com/en-us/virtualization/", docs: "https://learn.microsoft.com/en-us/virtualization/" },
  { name: "Docker", category: "Containers", icon: "fa-brands fa-docker", description: "Build, package, and run applications in portable containers.", url: "https://www.docker.com/", docs: "https://docs.docker.com/" },
  { name: "Kubernetes", category: "Containers", icon: "fa-solid fa-dharmachakra", description: "Deploy, scale, and manage containerized applications.", url: "https://kubernetes.io/", docs: "https://kubernetes.io/docs/home/" },
  { name: "Cloud Architecture", category: "Architecture", icon: "fa-solid fa-diagram-project", description: "Explore cloud architecture patterns and well-architected design principles.", url: "https://aws.amazon.com/architecture/", docs: "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html" },
  { name: "Identity & Access Management", category: "Security & IAM", icon: "fa-solid fa-user-shield", description: "Manage identities, permissions, and least-privilege access in the cloud.", url: "https://aws.amazon.com/iam/", docs: "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html" },
  { name: "AWS Lambda", category: "Serverless", icon: "fa-solid fa-bolt", description: "Build event-driven applications with serverless compute.", url: "https://aws.amazon.com/lambda/", docs: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html" },
  { name: "Azure CLI", category: "CLI & Infrastructure as Code", icon: "fa-solid fa-terminal", description: "Create and manage Azure resources from the command line.", url: "https://learn.microsoft.com/en-us/cli/azure/", docs: "https://learn.microsoft.com/en-us/cli/azure/" },
  { name: "Terraform", category: "CLI & Infrastructure as Code", icon: "fa-solid fa-code", description: "Provision cloud infrastructure using declarative infrastructure as code.", url: "https://www.hashicorp.com/products/terraform", docs: "https://developer.hashicorp.com/terraform/docs" }
];

const resources = [
  { title: "Python Official Documentation", description: "Official language documentation, tutorials, library references, and guides.", language: "Python", type: "Documentation", url: "https://docs.python.org/3/" },
  { title: "Java Documentation", description: "Oracle documentation for Java development and APIs.", language: "Java", type: "Documentation", url: "https://docs.oracle.com/en/java/" },
  { title: "C Language Reference", description: "C language reference materials and standard library documentation.", language: "C", type: "Documentation", url: "https://en.cppreference.com/w/c" },
  { title: "C++ Reference", description: "C++ language and standard library reference.", language: "C++", type: "Documentation", url: "https://en.cppreference.com/w/cpp" },
  { title: "R Project", description: "The official home for the R language and statistical computing environment.", language: "R", type: "Documentation", url: "https://www.r-project.org/" },
  { title: "RStudio Desktop", description: "Download the RStudio integrated development environment.", language: "R", type: "Documentation", url: "https://posit.co/download/rstudio-desktop/" },
  { title: "PyTorch Official Website", description: "Official PyTorch deep learning framework website.", language: "PyTorch", type: "Documentation", url: "https://pytorch.org/" },
  { title: "PyTorch Tutorials", description: "Step-by-step official PyTorch tutorials for beginners and advanced users.", language: "PyTorch", type: "Course", url: "https://docs.pytorch.org/tutorials/" },
  { title: "scikit-learn", description: "Machine learning documentation, examples, and user guide.", language: "Machine Learning", type: "Documentation", url: "https://scikit-learn.org/" },
  { title: "pandas Documentation", description: "Official guide for Python data manipulation and analysis.", language: "Python", type: "Documentation", url: "https://pandas.pydata.org/docs/" },
  { title: "NumPy Documentation", description: "Official numerical computing documentation for Python.", language: "Python", type: "Documentation", url: "https://numpy.org/doc/" },
  { title: "Kaggle Datasets", description: "Explore public datasets for Data Science practice and projects.", language: "Datasets", type: "Dataset", url: "https://www.kaggle.com/datasets" },
  { title: "UCI Machine Learning Repository", description: "A long-running collection of datasets for machine learning research.", language: "Datasets", type: "Dataset", url: "https://archive.ics.uci.edu/" },
  { title: "Google Dataset Search", description: "Search for datasets hosted across the web.", language: "Datasets", type: "Dataset", url: "https://datasetsearch.research.google.com/" },
  { title: "GitHub", description: "Explore repositories, collaborate, and publish your code.", language: "Open Source Data Science", type: "Open Source", url: "https://github.com/" },
  { title: "Jupyter", description: "Official project for interactive computational notebooks.", language: "Python", type: "Open Source", url: "https://jupyter.org/" },
  { title: "Google Colab", description: "Cloud notebooks for Python, Data Science, and machine learning.", language: "Python", type: "Course", url: "https://colab.research.google.com/" },
  { title: "Awesome Data Science", description: "A curated open-source list of Data Science resources.", language: "Open Source Data Science", type: "Open Source", url: "https://github.com/academic/awesome-datascience" },
  { title: "freeCodeCamp Data Science", description: "Long-form Data Science learning videos and beginner-friendly courses.", language: "Machine Learning", type: "YouTube", url: "https://www.youtube.com/@freecodecamp" },
  { title: "Krish Naik", description: "Data Science, machine learning, and career-focused video tutorials.", language: "Machine Learning", type: "YouTube", url: "https://www.youtube.com/@krishnaik06" },
  { title: "codebasics", description: "Practical Data Science, analytics, Python, and machine learning lessons.", language: "Python", type: "YouTube", url: "https://www.youtube.com/@codebasics" },
  { title: "StatQuest with Josh Starmer", description: "Clear statistics and machine learning explanations.", language: "Machine Learning", type: "YouTube", url: "https://www.youtube.com/@statquest" },
  { title: "Corey Schafer Python Tutorials", description: "Structured Python programming tutorials and practical examples.", language: "Python", type: "YouTube", url: "https://www.youtube.com/@coreyms" },
  { title: "PyTorch Beginner Videos", description: "Video search for beginner-oriented PyTorch learning materials.", language: "PyTorch", type: "YouTube", url: "https://www.youtube.com/results?search_query=pytorch+beginner+tutorial" },
  { title: "Tableau Public", description: "Learn to create and publish interactive visualizations.", language: "Data Visualization", type: "Course", url: "https://public.tableau.com/" }
];

const cloudComputingResources = [
  { title: "AWS Documentation", description: "Official documentation for AWS cloud services and architecture.", language: "AWS", type: "Documentation", url: "https://docs.aws.amazon.com/" },
  { title: "Microsoft Azure Documentation", description: "Guides and references for Azure infrastructure, services, and security.", language: "Azure", type: "Documentation", url: "https://learn.microsoft.com/azure/" },
  { title: "Google Cloud Documentation", description: "Official guides for Google Cloud products and solutions.", language: "Google Cloud", type: "Documentation", url: "https://cloud.google.com/docs" },
  { title: "Docker Documentation", description: "Official container build, networking, and deployment documentation.", language: "Docker", type: "Documentation", url: "https://docs.docker.com/" },
  { title: "Kubernetes Documentation", description: "Learn Kubernetes concepts, workload management, and operations.", language: "Kubernetes", type: "Documentation", url: "https://kubernetes.io/docs/" },
  { title: "Terraform Documentation", description: "Infrastructure as code concepts and provider documentation.", language: "Terraform", type: "Documentation", url: "https://developer.hashicorp.com/terraform/docs" },
  { title: "Cloud Security Alliance", description: "Cloud security guidance, research, and best practices.", language: "Cloud Security", type: "Documentation", url: "https://cloudsecurityalliance.org/" },
  { title: "Cloud Native Computing Foundation", description: "Cloud-native projects, training, and community resources.", language: "Cloud Native", type: "Open Source", url: "https://www.cncf.io/" }
];

let selectedModuleId = null;
let selectedSubjectTrack = "data-science";
let selectedModuleByTrack = { "data-science": null, "cloud-computing": null };
let activeSubjectTrack = "data-science";
let selectedModuleResourceId = null;
let viewerState = { zoom: 1, rotation: 0, flip: 1 };
let modulePdfDocument = null;
let modulePdfDocumentId = null;
let modulePdfRenderToken = 0;
let modulePageNumber = 1;

document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
});

function initializeApp() {
  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  }
  setPlaceholderImages();
  bindSidebar();
  bindModuleFeatures();
  bindLabFeatures();
  bindToolAndResourceFilters();
  bindModal();
  renderAll();
  window.addEventListener("resize", () => {
    if (document.getElementById("score")?.classList.contains("active")) renderScore();
  });
  window.addEventListener("storage", (event) => {
    if ([KEYS.assignments, KEYS.usage].includes(event.key) &&
      document.getElementById("score")?.classList.contains("active")) {
      renderScore();
    }
  });
}

/* -----------------------------
   Storage Utilities
------------------------------ */

function getData(key, fallback = []) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(error);
    return fallback;
  }
}

function saveData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    toast("Could not save this item. The file may be too large for local storage.");
    console.error(error);
    return false;
  }
}

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatDate(dateValue) {
  if (!dateValue) return "Not available";
  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function formatFileSize(bytes = 0) {
  if (!bytes) return "0 KB";
  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, index)).toFixed(index === 0 ? 0 : 2)} ${units[index]}`;
}

function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setPlaceholderImages() {
  ["sidebarProfileImage", "homeProfilePreview", "profilePageImage"].forEach((id) => {
    const image = document.getElementById(id);
    if (image) image.src = "profile-photo.png";
  });
}

function toast(message) {
  const toastElement = document.getElementById("toast");
  toastElement.textContent = message;
  toastElement.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toastElement.classList.remove("show");
  }, 2800);
}

/* -----------------------------
   File Utilities
------------------------------ */

function fileIcon(file) {
  if (!file) return "fa-regular fa-file";
  if (file.type.includes("pdf")) return "fa-solid fa-file-pdf";
  if (file.type.includes("image")) return "fa-solid fa-file-image";
  if (file.type.includes("word") || /\.(doc|docx)$/i.test(file.name)) return "fa-solid fa-file-word";
  if (file.type.includes("presentation") || /\.(ppt|pptx)$/i.test(file.name)) return "fa-solid fa-file-powerpoint";
  if (file.type.includes("csv") || file.type.includes("text")) return "fa-solid fa-file-lines";
  if (file.type.includes("zip")) return "fa-solid fa-file-zipper";
  return "fa-regular fa-file";
}

function downloadStoredFile(file) {
  if (!file?.data) {
    toast("No file is available to download.");
    return;
  }

  const link = document.createElement("a");
  link.href = file.data;
  link.download = file.name || "download";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function previewStoredFile(file, title = "File Preview") {
  if (!file?.data) {
    toast("No file is available to preview.");
    return;
  }

  const modal = document.getElementById("previewModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  modalTitle.textContent = title;
  modalBody.innerHTML = "";

  if (file.type.includes("pdf")) {
    modalBody.innerHTML = `<iframe src="${file.data}" title="${escapeHTML(title)}"></iframe>`;
  } else if (file.type.includes("image")) {
    modalBody.innerHTML = `<img src="${file.data}" alt="${escapeHTML(title)}" />`;
  } else if (file.type.includes("text") || file.type.includes("csv")) {
    fetch(file.data)
      .then((response) => response.text())
      .then((text) => {
        modalBody.innerHTML = `<pre class="modal-text-preview">${escapeHTML(text)}</pre>`;
      })
      .catch(() => {
        modalBody.innerHTML = `<p>Preview is not available for this file.</p>`;
      });
  } else {
    modalBody.innerHTML = `
      <div class="empty-preview">
        <i class="${fileIcon(file)}"></i>
        <p>Preview is not supported in the browser for this file type.</p>
        <button class="btn btn-primary" id="modalDownloadFile">Download File</button>
      </div>
    `;
    document.getElementById("modalDownloadFile").addEventListener("click", () => downloadStoredFile(file));
  }

  modal.classList.remove("hidden");
}

function bindModal() {
  document.getElementById("closeModal").addEventListener("click", closeModal);

  document.getElementById("previewModal").addEventListener("click", (event) => {
    if (event.target.id === "previewModal") closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
}

function closeModal() {
  document.getElementById("previewModal").classList.add("hidden");
}

/* -----------------------------
   Navigation
------------------------------ */

function bindSidebar() {
  document.getElementById("hamburger").addEventListener("click", () => {
    const sidebar = document.getElementById("sidebar");
    if (window.innerWidth <= 760) sidebar.classList.toggle("mobile-expanded");
    else sidebar.classList.toggle("collapsed");
  });

  document.querySelectorAll(".nav-item").forEach((button) => {
    if (button.dataset.section !== "subjects") {
      button.addEventListener("click", () => showSection(button.dataset.section));
    }
  });

  const subjectsButton = document.querySelector('.nav-item[data-section="subjects"]');
  const subjectsSubmenu = document.getElementById("subjectsSubmenu");
  subjectsButton.addEventListener("click", () => {
    expandSidebarForNavigation();
    const shouldExpand = subjectsSubmenu.hidden;
    subjectsSubmenu.hidden = !shouldExpand;
    subjectsButton.setAttribute("aria-expanded", String(shouldExpand));
    if (!shouldExpand) {
      document.querySelectorAll("[data-subject-nav]").forEach((subjectButton) => {
        subjectButton.setAttribute("aria-expanded", "false");
        document.getElementById(subjectButton.getAttribute("aria-controls")).hidden = true;
      });
    }
    showSection("subjects");
  });

  document.querySelectorAll(".go-section").forEach((button) => {
    button.addEventListener("click", () => showSection(button.dataset.target));
  });

  document.querySelectorAll("[data-subject-nav]").forEach((button) => {
    button.addEventListener("click", () => {
      expandSidebarForNavigation();
      const subject = button.dataset.subjectNav;
      const submenu = document.getElementById(button.getAttribute("aria-controls"));
      const shouldExpand = submenu.hidden;
      setActiveSubjectTrack(subject);
      document.querySelectorAll("[data-subject-nav]").forEach((subjectButton) => {
        const isCurrent = subjectButton === button;
        subjectButton.setAttribute("aria-expanded", String(isCurrent && shouldExpand));
        document.getElementById(subjectButton.getAttribute("aria-controls")).hidden = !isCurrent || !shouldExpand;
      });
      if (subject === "data-science") renderModules();
      else renderCloudModules();
      showSection(subject);
    });
  });

  document.querySelectorAll("[data-subject-section]").forEach((button) => {
    button.addEventListener("click", () => {
      expandSidebarForNavigation();
      const subject = button.dataset.subject;
      setActiveSubjectTrack(subject);
      const section = button.dataset.subjectSection;
      const target = section === "modules" ? subject : section;
      if (section === "modules") {
        if (subject === "data-science") renderModules();
        else renderCloudModules();
      }
      showSection(target);
    });
  });
}

function expandSidebarForNavigation() {
  const sidebar = document.getElementById("sidebar");
  if (window.innerWidth <= 760) sidebar.classList.add("mobile-expanded");
  else sidebar.classList.remove("collapsed");
}

function setActiveSubjectTrack(subject) {
  if (activeSubjectTrack !== subject) {
    document.getElementById("toolSearch").value = "";
    document.getElementById("toolCategoryFilter").value = "All";
    document.getElementById("resourceSearch").value = "";
    document.getElementById("resourceLanguageFilter").value = "All";
    document.getElementById("resourceTypeFilter").value = "All";
  }
  activeSubjectTrack = subject;
  selectedSubjectTrack = subject;
}

function getSubjectLessons(track = selectedSubjectTrack) {
  return subjectTracks[track] || moduleLessons;
}

function getSubjectLesson(lessonId) {
  return Object.values(subjectTracks)
    .flat()
    .find((lesson) => lesson.id === lessonId);
}

function showSection(sectionId) {
  if (sectionId === "modules") {
    sectionId = "subjects";
    const subjectsSubmenu = document.getElementById("subjectsSubmenu");
    subjectsSubmenu.hidden = false;
    document.querySelector('.nav-item[data-section="subjects"]').setAttribute("aria-expanded", "true");
  }

  document.querySelectorAll(".page-section").forEach((section) => {
    section.classList.toggle("active", section.id === sectionId);
  });

  const isSubjectContent = ["data-science", "cloud-computing", "labs", "assignments", "tools", "resources"].includes(sectionId);
  const selectedSubjectButton = document.querySelector(`[data-subject-nav="${activeSubjectTrack}"]`);
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.section === (isSubjectContent ? "subjects" : sectionId));
  });

  document.querySelectorAll("[data-subject-nav]").forEach((button) => {
    button.classList.toggle("active", isSubjectContent && button === selectedSubjectButton);
  });
  document.querySelectorAll("[data-subject-section]").forEach((button) => {
    const target = button.dataset.subjectSection === "modules" ? button.dataset.subject : button.dataset.subjectSection;
    button.classList.toggle("active", isSubjectContent
      && button.dataset.subject === activeSubjectTrack
      && target === sectionId);
  });

  const titleMap = {
    home: "DATA SCIENCE DIGITAL LIBRARY",
    subjects: "SUBJECTS",
    "data-science": "DATA SCIENCE",
    "cloud-computing": "CLOUD COMPUTING",
    labs: "LAB EXPERIMENTS",
    projects: "PROJECTS",
    assignments: "ASSIGNMENTS",
    tools: "SKILLS & TOOLS",
    hackathons: "HACKATHONS",
    resources: "LEARNING RESOURCES",
    internships: "INTERNSHIPS",
    score: "USAGE SCORE",
    profile: "STUDENT PROFILE"
  };

  document.getElementById("pageTitle").textContent = titleMap[sectionId] || "DATA SCIENCE DIGITAL LIBRARY";
  if (sectionId === "labs") {
    document.querySelector("#labs .section-heading h2").textContent =
      activeSubjectTrack === "cloud-computing" ? "Cloud Computing Lab Experiments" : "Data Science Lab Experiments";
    document.querySelector("#labs .section-heading p:not(.eyebrow)").textContent =
      activeSubjectTrack === "cloud-computing"
        ? "Write and run cloud computing code, check its output, and document results."
        : "Write and run code, check its output, and open the experiment repository on GitHub.";
    document.querySelector("#labs [data-subject-content='data-science']").hidden =
      activeSubjectTrack === "cloud-computing";
    renderLabs();
  }
  if (sectionId === "assignments") {
    document.querySelector("#assignments .section-heading h2").textContent =
      activeSubjectTrack === "cloud-computing" ? "Cloud Computing Assignments" : "Data Science Assignments";
    document.querySelector("#assignments .section-heading p:not(.eyebrow)").textContent =
      activeSubjectTrack === "cloud-computing"
        ? "Cloud Computing assignment materials."
        : "Open the assignment PDFs for each module.";
    document.querySelector("#assignments [data-subject-content='data-science']").hidden =
      activeSubjectTrack === "cloud-computing";
    document.getElementById("cloudAssignmentNotice").hidden =
      activeSubjectTrack !== "cloud-computing";
  }
  if (sectionId === "tools") renderTools();
  if (sectionId === "resources") renderResources();
  if (sectionId === "score") renderScore();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* -----------------------------
   Home Identity Features
------------------------------ */

function renderIdentityStatus() {
  const idCard = getData(KEYS.idCard, null);
  const status = idCard ? `On file: ${idCard.name}` : "ID card photo displayed below.";

  document.getElementById("profileIdStatus").textContent = status;
}

/* -----------------------------
   Modules
------------------------------ */

function bindModuleFeatures() {
  document.querySelectorAll("[data-subject-track]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextTrack = button.dataset.subjectTrack;
      if (nextTrack === selectedSubjectTrack) return;

      selectedModuleByTrack[selectedSubjectTrack] = selectedModuleId;
      selectedSubjectTrack = nextTrack;
      selectedModuleId = selectedModuleByTrack[nextTrack]
        || getSubjectLessons(nextTrack)[0].id;
      selectedModuleResourceId = null;
      modulePdfDocument = null;
      modulePdfDocumentId = null;
      modulePageNumber = 1;
      document.querySelectorAll("[data-subject-track]").forEach((trackButton) => {
        const isActive = trackButton.dataset.subjectTrack === selectedSubjectTrack;
        trackButton.classList.toggle("active", isActive);
        trackButton.setAttribute("aria-pressed", String(isActive));
      });
      renderModules();
    });
  });

  const moduleResourceBack = document.getElementById("moduleResourceBack");
  if (moduleResourceBack) {
    moduleResourceBack.addEventListener("click", () => {
      selectedModuleResourceId = null;
      modulePdfDocument = null;
      modulePdfDocumentId = null;
      modulePageNumber = 1;
      renderModules();
    });
  }

  document.querySelectorAll(".viewer-control").forEach((button) => {
    button.addEventListener("click", () => controlViewer(button.dataset.viewerAction));
  });
}

function renderModules() {
  const modules = getData(KEYS.modules, []);
  const list = document.getElementById("moduleList");
  const lessons = getSubjectLessons();
  const trackName = selectedSubjectTrack === "cloud-computing" ? "Cloud Computing" : "Data Science";

  if (!selectedModuleId || (!lessons.some((lesson) => lesson.id === selectedModuleId)
      && (selectedSubjectTrack !== "data-science" || !modules.some((module) => module.id === selectedModuleId)))) {
    selectedModuleId = lessons[0].id;
  }
  selectedModuleByTrack[selectedSubjectTrack] = selectedModuleId;
  document.getElementById("subjectModuleHeading").textContent = `${trackName} Modules`;

  const lessonItems = lessons.map((lesson) => {
    const uploaded = selectedSubjectTrack === "data-science"
      ? modules.find((module) => module.id === lesson.id)
      : null;
    const resourceCount = getModuleResourceFiles(lesson.id).length;
    const lessonNumber = lesson.id.slice(-1);

    return `
    <article class="list-item module-lesson ${lesson.id === selectedModuleId ? "selected" : ""}">
      <button class="list-item-title select-module" data-id="${lesson.id}" title="${escapeHTML(lesson.title)}">
        <i class="${uploaded ? fileIcon(uploaded) : "fa-regular fa-file-pdf"}"></i>
        <span>${escapeHTML(lesson.title)}</span>
      </button>
      <small>${uploaded ? `PDF available · ${formatFileSize(uploaded.size)}` : (resourceCount ? `${resourceCount} PDF files available in Module ${lessonNumber}` : (lesson.description || "No PDF resources available yet"))}</small>
      <div class="list-actions">
        <button class="icon-btn module-view" data-id="${lesson.id}" title="${uploaded ? "View in flip-book" : "Select lesson"}"><i class="fa-solid fa-eye"></i></button>
        ${uploaded ? `
          <button class="icon-btn module-download" data-id="${lesson.id}" title="Download PDF"><i class="fa-solid fa-download"></i></button>
        ` : ""}
      </div>
    </article>
  `;
  }).join("");

  const legacyModules = selectedSubjectTrack === "data-science"
    ? modules.filter((module) => !moduleLessons.some((lesson) => lesson.id === module.id))
    : [];
  const legacyItems = legacyModules.map((module) => `
    <article class="list-item ${module.id === selectedModuleId ? "selected" : ""}">
      <button class="list-item-title select-module" data-id="${module.id}" title="Select ${escapeHTML(module.name)}">
        <i class="${fileIcon(module)}"></i>
        <span>${escapeHTML(module.name)}</span>
      </button>
      <small>${escapeHTML(module.type || "Document")} · ${formatFileSize(module.size)} · ${formatDate(module.uploadedAt)}</small>
      <div class="list-actions">
        <button class="icon-btn module-view" data-id="${module.id}" title="View"><i class="fa-solid fa-eye"></i></button>
        <button class="icon-btn module-download" data-id="${module.id}" title="Download"><i class="fa-solid fa-download"></i></button>
      </div>
    </article>
  `).join("");
  list.innerHTML = lessonItems + (legacyItems ? `<h4 class="legacy-module-heading">Other saved files</h4>${legacyItems}` : "");

  const resourceBackButton = document.getElementById("moduleResourceBack");
  resourceBackButton.classList.toggle("hidden", !selectedModuleResourceId);
  if (selectedModuleResourceId) {
    const selectedLesson = getSubjectLesson(selectedModuleId);
    resourceBackButton.innerHTML = `<i class="fa-solid fa-arrow-left"></i> All ${escapeHTML(selectedLesson?.title || "module")} resources`;
  }

  list.querySelectorAll(".select-module").forEach((button) => {
    button.addEventListener("click", () => {
      selectedModuleId = button.dataset.id;
      selectedModuleByTrack[selectedSubjectTrack] = selectedModuleId;
      selectedModuleResourceId = null;
      viewerState = { zoom: 1, rotation: 0, flip: 1 };
      modulePageNumber = 1;
      modulePdfDocument = null;
      modulePdfDocumentId = null;
      renderModules();
    });
  });

  list.querySelectorAll(".module-view").forEach((button) => {
    button.addEventListener("click", () => {
      selectedModuleId = button.dataset.id;
      selectedModuleByTrack[selectedSubjectTrack] = selectedModuleId;
      selectedModuleResourceId = null;
      modulePageNumber = 1;
      modulePdfDocument = null;
      modulePdfDocumentId = null;
      renderModules();
    });
  });

  list.querySelectorAll(".module-download").forEach((button) => {
    button.addEventListener("click", () => {
      const item = modules.find((module) => module.id === button.dataset.id);
      downloadStoredFile(item);
    });
  });

  const selected = modules.find((module) => module.id === selectedModuleId);
  renderModulePreview(selectedSubjectTrack === "data-science" ? selected : null, getSubjectLesson(selectedModuleId));
  updateStatistics();
}

function renderModulePreview(moduleItem, lesson) {
  const preview = document.getElementById("modulePreview");

  if (selectedModuleResourceId) {
    const resource = findModuleResource(selectedModuleResourceId);
    if (resource) {
      renderModulePdfPage(resource);
      return;
    }
  }

  const lessonResources = getModuleResourceFiles(lesson?.id);
  if (lessonResources.length) {
    modulePdfRenderToken += 1;
    const resourceCards = lessonResources.map((resource) => `
      <article class="module-resource-card">
        <div class="module-resource-meta">
          <i class="fa-solid fa-file-lines"></i>
          <div>
            <h4>${escapeHTML(resource.title)}</h4>
            <small>${escapeHTML(resource.name)}</small>
          </div>
        </div>
        <div class="module-resource-actions">
          <button class="btn btn-outline module-resource-open" data-resource-id="${resource.id}">
            <i class="fa-solid fa-book-open"></i> Open in viewer
          </button>
          <a class="btn btn-primary" href="${resource.url}" download="${escapeHTML(resource.name.replace(/\.[^.]+$/, ""))}.pdf">
            <i class="fa-solid fa-download"></i> Download PDF
          </a>
        </div>
      </article>
    `).join("");

    preview.innerHTML = `
      <div class="module-resource-panel">
        <div class="empty-preview compact-preview">
          <i class="fa-solid fa-book-open"></i>
          <h3>${escapeHTML(lesson.title)}</h3>
          <p>Open a resource to read it in the interactive flip-book viewer.</p>
        </div>
        <div class="module-resource-list">${resourceCards}</div>
      </div>
    `;

    preview.querySelectorAll(".module-resource-open").forEach((button) => {
      button.addEventListener("click", () => {
        selectedModuleResourceId = button.dataset.resourceId;
        modulePageNumber = 1;
        modulePdfDocument = null;
        modulePdfDocumentId = null;
        document.getElementById("moduleResourceBack").classList.remove("hidden");
        renderModulePreview(null, lesson);
      });
    });
    return;
  }

  if (selectedSubjectTrack === "cloud-computing" && lesson) {
    modulePdfRenderToken += 1;
    preview.innerHTML = `
      <div class="empty-preview">
        <i class="fa-solid fa-cloud"></i>
        <h3>${escapeHTML(lesson.title)}</h3>
        <p>${escapeHTML(lesson.description)}</p>
        <p>Cloud Computing learning files for this module have not been added yet.</p>
      </div>
    `;
    return;
  }

  if (!moduleItem) {
    modulePdfRenderToken += 1;
    preview.innerHTML = `
      <div class="empty-preview">
        <i class="fa-solid fa-book-open"></i>
        <h3>${escapeHTML(lesson?.title || "Select a lesson")}</h3>
        <p>This lesson does not have any resources yet.</p>
      </div>
    `;
    return;
  }

  if (moduleItem.url || moduleItem.type?.includes("pdf") || /\.pdf$/i.test(moduleItem.name)) {
    renderModulePdfPage(moduleItem);
  } else if (moduleItem.type?.includes("image")) {
    const transform = `scale(${viewerState.zoom}) rotate(${viewerState.rotation}deg) scaleX(${viewerState.flip})`;
    preview.innerHTML = `<img src="${moduleItem.data}" alt="${escapeHTML(moduleItem.name)}" style="transform:${transform};" />`;
  } else {
    preview.innerHTML = `
      <div class="empty-preview">
        <i class="${fileIcon(moduleItem)}"></i>
        <h3>${escapeHTML(moduleItem.name)}</h3>
        <p>${escapeHTML(moduleItem.type || "Document")} · ${formatFileSize(moduleItem.size)}</p>
        <p>This file type cannot be previewed directly in the browser. Use View or Download.</p>
        <button class="btn btn-primary" id="previewModuleDownload">Download Module</button>
      </div>
    `;
    document.getElementById("previewModuleDownload").addEventListener("click", () => downloadStoredFile(moduleItem));
  }

  if (!moduleItem) {
    preview.innerHTML = `
      <div class="empty-preview">
        <i class="fa-solid fa-book-open"></i>
        <p>${lesson ? "This lesson does not have any resources yet." : "Select a resource above to read it in the interactive viewer."}</p>
      </div>
    `;
    return;
  }

  viewerTitle.textContent = moduleItem.title || moduleItem.name;
  viewerTitle.hidden = false;
  if (moduleItem.url || moduleItem.type?.includes("pdf") || /\.pdf$/i.test(moduleItem.name)) {
    renderModulePdfPage(moduleItem);
  } else if (moduleItem.type?.includes("image")) {
    const transform = `scale(${viewerState.zoom}) rotate(${viewerState.rotation}deg) scaleX(${viewerState.flip})`;
    preview.innerHTML = `<img src="${moduleItem.data}" alt="${escapeHTML(moduleItem.name)}" style="transform:${transform};" />`;
  } else {
    preview.innerHTML = `
      <div class="empty-preview">
        <i class="${fileIcon(moduleItem)}"></i>
        <h3>${escapeHTML(moduleItem.name)}</h3>
        <p>${escapeHTML(moduleItem.type || "Document")} · ${formatFileSize(moduleItem.size)}</p>
        <p>This file type cannot be previewed directly in the browser. Use View or Download.</p>
        <button class="btn btn-primary" id="previewModuleDownload">Download Module</button>
      </div>
    `;
    document.getElementById("previewModuleDownload").addEventListener("click", () => downloadStoredFile(moduleItem));
  }
}

async function renderModulePdfPage(moduleItem, turnDirection = "") {
  const preview = document.getElementById("modulePreview");
  const renderToken = ++modulePdfRenderToken;
  preview.innerHTML = `<div class="empty-preview"><i class="fa-solid fa-book-open"></i><p>Loading lesson PDF…</p></div>`;

  try {
    if (!window.pdfjsLib) throw new Error("PDF viewer library is unavailable.");

    if (!modulePdfDocument || modulePdfDocumentId !== moduleItem.id) {
      let loadingTask;
      if (moduleItem.data) {
        const base64 = moduleItem.data.slice(moduleItem.data.indexOf(",") + 1);
        const binary = atob(base64);
        const pdfBytes = new Uint8Array(binary.length);
        for (let index = 0; index < binary.length; index += 1) pdfBytes[index] = binary.charCodeAt(index);
        loadingTask = window.pdfjsLib.getDocument({ data: pdfBytes });
      } else if (moduleItem.url) {
        loadingTask = window.pdfjsLib.getDocument(moduleItem.url);
      } else {
        throw new Error("The selected PDF has no data or URL.");
      }
      const pdfDocument = await loadingTask.promise;
      if (renderToken !== modulePdfRenderToken) return;
      modulePdfDocument = pdfDocument;
      modulePdfDocumentId = moduleItem.id;
      modulePageNumber = 1;
    }

    if (renderToken !== modulePdfRenderToken) return;

    const targetPageNumber = modulePageNumber;
    const secondPageNumber = targetPageNumber + 1;
    const spreadPages = await Promise.all([
      modulePdfDocument.getPage(targetPageNumber),
      secondPageNumber <= modulePdfDocument.numPages
        ? modulePdfDocument.getPage(secondPageNumber)
        : Promise.resolve(null)
    ]);
    if (renderToken !== modulePdfRenderToken) return;

    const availableWidth = Math.max(preview.clientWidth - 96, 320);
    const pageViewports = spreadPages.map((pdfPage) => {
      if (!pdfPage) return null;
      const baseViewport = pdfPage.getViewport({ scale: 1 });
      return pdfPage.getViewport({
        scale: Math.min((availableWidth / 2) / baseViewport.width, 1.5)
      });
    });
    const spreadHeight = Math.max(...pageViewports.filter(Boolean).map((viewport) => viewport.height), 400);
    const spreadEnd = secondPageNumber <= modulePdfDocument.numPages
      ? secondPageNumber
      : targetPageNumber;
    const turningPageNumber = turnDirection === "next" ? targetPageNumber - 1 : targetPageNumber + 2;
    const reversePageNumber = turnDirection === "next" ? targetPageNumber : targetPageNumber + 1;

    preview.innerHTML = `
      <div class="flipbook">
        <div class="flipbook-book">
          <div class="flipbook-spread" role="group" aria-label="Pages ${targetPageNumber} to ${spreadEnd}" style="min-height:${spreadHeight}px">
            <div class="flipbook-page flipbook-left" data-page-side="prev" role="button" tabindex="0" aria-label="Previous spread, page ${targetPageNumber}">
              <canvas aria-label="PDF page ${targetPageNumber}"></canvas>
              ${turnDirection === "prev" ? `
                <div class="flipbook-sheet flipbook-sheet-left">
                  <div class="flipbook-face flipbook-front"><canvas aria-label="Page turning"></canvas></div>
                  <div class="flipbook-face flipbook-back"><canvas aria-label="Page revealed"></canvas></div>
                </div>
              ` : ""}
            </div>
            <div class="flipbook-page flipbook-right" data-page-side="next" role="button" tabindex="0" aria-label="Next spread${secondPageNumber <= modulePdfDocument.numPages ? `, page ${secondPageNumber}` : ""}">
              ${spreadPages[1] ? `<canvas aria-label="PDF page ${secondPageNumber}"></canvas>` : `<span class="flipbook-blank" aria-hidden="true"></span>`}
              ${turnDirection === "next" ? `
                <div class="flipbook-sheet flipbook-sheet-right">
                  <div class="flipbook-face flipbook-front"><canvas aria-label="Page turning"></canvas></div>
                  <div class="flipbook-face flipbook-back"><canvas aria-label="Page revealed"></canvas></div>
                </div>
              ` : ""}
            </div>
          </div>
        </div>
        <div class="flipbook-controls" aria-label="PDF page navigation">
          <button class="icon-btn module-page-control" data-page-direction="prev" title="Previous spread" ${targetPageNumber <= 1 ? "disabled" : ""}>
            <i class="fa-solid fa-chevron-left"></i>
          </button>
          <span>Pages ${targetPageNumber}–${spreadEnd} of ${modulePdfDocument.numPages} · click a page to turn</span>
          <button class="icon-btn module-page-control" data-page-direction="next" title="Next spread" ${targetPageNumber + 2 > modulePdfDocument.numPages ? "disabled" : ""}>
            <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>
    `;
    const drawPage = async (pdfPage, canvas, viewport) => {
      if (!pdfPage || !canvas || !viewport) return;
      const pixelRatio = window.devicePixelRatio || 1;
      const context = canvas.getContext("2d");
      canvas.width = Math.floor(viewport.width * pixelRatio);
      canvas.height = Math.floor(viewport.height * pixelRatio);
      canvas.style.width = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;
      await pdfPage.render({
        canvasContext: context,
        viewport,
        transform: pixelRatio === 1 ? null : [pixelRatio, 0, 0, pixelRatio, 0, 0]
      }).promise;
      canvas.style.transform = `scale(${viewerState.zoom}) rotate(${viewerState.rotation}deg) scaleX(${viewerState.flip})`;
    };

    const spreadCanvases = [
      preview.querySelector(".flipbook-left > canvas"),
      preview.querySelector(".flipbook-right > canvas")
    ];
    await Promise.all(spreadPages.map((pdfPage, index) =>
      drawPage(pdfPage, spreadCanvases[index], pageViewports[index])
    ));
    if (turnDirection) {
      const turningSheet = preview.querySelector(".flipbook-sheet");
      const turningCanvas = turningSheet.querySelector(".flipbook-front canvas");
      const reverseCanvas = turningSheet.querySelector(".flipbook-back canvas");
      const sheetPage = await modulePdfDocument.getPage(turningPageNumber);
      const reversePage = await modulePdfDocument.getPage(reversePageNumber);
      if (renderToken !== modulePdfRenderToken) return;
      const sheetViewport = pageViewports[0];
      await Promise.all([
        drawPage(sheetPage, turningCanvas, sheetViewport),
        drawPage(reversePage, reverseCanvas, sheetViewport)
      ]);
      turningSheet.addEventListener("animationend", () => {
        if (renderToken === modulePdfRenderToken && modulePageNumber === targetPageNumber) {
          renderModulePdfPage(moduleItem);
        }
      }, { once: true });
      turningSheet.classList.add(`turn-${turnDirection}`);
    }
    if (renderToken !== modulePdfRenderToken) return;

    preview.querySelectorAll(".module-page-control").forEach((button) => {
      button.addEventListener("click", () => {
        turnModulePage(moduleItem, button.dataset.pageDirection);
      });
    });

    preview.querySelectorAll(".flipbook-page").forEach((pageElement) => {
      pageElement.addEventListener("click", () => {
        turnModulePage(moduleItem, pageElement.dataset.pageSide);
      });
      pageElement.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        turnModulePage(moduleItem, pageElement.dataset.pageSide);
      });
    });
  } catch (error) {
    if (renderToken !== modulePdfRenderToken) return;
    modulePdfDocument = null;
    modulePdfDocumentId = null;
    console.error(error);
    preview.innerHTML = `
      <div class="empty-preview">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <p>The lesson PDF could not be opened. Check that the resource file is available and try again.</p>
      </div>
    `;
  }
}

function turnModulePage(moduleItem, direction) {
  if (!modulePdfDocument) return;
  const nextPage = modulePageNumber + (direction === "next" ? 2 : -2);
  if (nextPage < 1 || nextPage > modulePdfDocument.numPages) return;
  modulePageNumber = nextPage;
  renderModulePdfPage(moduleItem, direction);
}

function controlViewer(action) {
  const modules = getData(KEYS.modules, []);
  const moduleItem = findModuleResource(selectedModuleResourceId)
    || modules.find((module) => module.id === selectedModuleId);

  if (!moduleItem) {
    toast("Select a module first.");
    return;
  }

  if (action === "zoomIn") viewerState.zoom = Math.min(viewerState.zoom + 0.1, 1.8);
  if (action === "zoomOut") viewerState.zoom = Math.max(viewerState.zoom - 0.1, 0.5);
  if (action === "rotateLeft") viewerState.rotation -= 90;
  if (action === "rotateRight") viewerState.rotation += 90;
  if (action === "flip") viewerState.flip *= -1;
  if (action === "reset") viewerState = { zoom: 1, rotation: 0, flip: 1 };

  if (action === "fullscreen") {
    const preview = document.getElementById("modulePreview");
    if (preview.requestFullscreen) preview.requestFullscreen();
    return;
  }

  renderModulePreview(moduleItem, getSubjectLesson(selectedModuleId));
}

/* -----------------------------
   Labs
------------------------------ */

function bindLabFeatures() {
  document.getElementById("labCode").addEventListener("input", updateLineNumbers);
  document.getElementById("saveLab").addEventListener("click", saveLab);
  document.getElementById("runCode").addEventListener("click", runDemoCode);
  document.getElementById("clearCode").addEventListener("click", clearCodeEditor);
  document.getElementById("copyCode").addEventListener("click", copyCode);
  document.getElementById("downloadCode").addEventListener("click", downloadCode);
}

function updateLineNumbers() {
  const code = document.getElementById("labCode").value;
  const lineCount = Math.max(1, code.split("\n").length);
  document.getElementById("lineNumbers").textContent = Array.from(
    { length: lineCount },
    (_, index) => index + 1
  ).join("\n");
}

function saveLab() {
  const labs = getData(KEYS.labs, []);
  const id = document.getElementById("labEditId").value;
  const existing = labs.find((item) => item.id === id);
  const lab = {
    id: id || uid(),
    title: existing?.title || `Coding Workspace Experiment ${labs.length + 1}`,
    number: existing?.number || String(labs.length + 1).padStart(2, "0"),
    subject: existing?.subject || activeSubjectTrack,
    objective: existing?.objective || "",
    theory: existing?.theory || "",
    algorithm: existing?.algorithm || "",
    language: document.getElementById("languageSelect").value,
    code: document.getElementById("labCode").value,
    sampleOutput: document.getElementById("labSampleOutput").value,
    originalOutput: document.getElementById("labOriginalOutput").value,
    result: document.getElementById("labResult").value,
    attachment: existing?.attachment || null,
    createdAt: existing?.createdAt || new Date().toISOString()
  };

  const index = labs.findIndex((item) => item.id === id);

  if (index >= 0) {
    labs[index] = lab;
  } else {
    labs.push(lab);
  }

  if (saveData(KEYS.labs, labs)) {
    clearLabForm();
    renderLabs();
    toast(index >= 0 ? "Lab experiment updated successfully." : "Lab experiment saved successfully.");
  }
}

function clearLabForm() {
  document.getElementById("labEditId").value = "";
  document.getElementById("labCode").value = "";
  document.getElementById("labSampleOutput").value = "";
  document.getElementById("labOriginalOutput").value = "";
  document.getElementById("labResult").value = "";
  document.getElementById("executionConsole").textContent = "Ready to run code.";
  updateLineNumbers();
}

function renderLabs() {
  const labs = getData(KEYS.labs, []).filter((lab) =>
    (lab.subject || "data-science") === activeSubjectTrack
  );
  const list = document.getElementById("labList");

  if (!labs.length) {
    list.innerHTML = `<div class="empty-state">No saved coding experiments yet. Use the Coding Workspace and choose Save Experiment.</div>`;
    updateStatistics();
    return;
  }

  list.innerHTML = labs.map((lab) => `
    <article class="list-item">
      <div class="list-item-title">
        <i class="fa-solid fa-flask"></i>
        <span>${escapeHTML(lab.number)}: ${escapeHTML(lab.title)}</span>
      </div>
      <small>${escapeHTML(lab.language || "Document")} · ${formatDate(lab.createdAt)}</small>
      <div class="list-actions">
        <button class="icon-btn lab-view" data-id="${lab.id}" title="View"><i class="fa-solid fa-eye"></i></button>
        <button class="icon-btn lab-download" data-id="${lab.id}" title="Download"><i class="fa-solid fa-download"></i></button>
        <button class="icon-btn lab-edit" data-id="${lab.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn lab-options" data-id="${lab.id}" title="Options"><i class="fa-solid fa-ellipsis"></i></button>
      </div>
    </article>
  `).join("");

  list.querySelectorAll(".lab-view").forEach((button) => {
    button.addEventListener("click", () => viewLab(button.dataset.id));
  });

  list.querySelectorAll(".lab-download").forEach((button) => {
    button.addEventListener("click", () => downloadLab(button.dataset.id));
  });

  list.querySelectorAll(".lab-edit").forEach((button) => {
    button.addEventListener("click", () => editLab(button.dataset.id));
  });

  list.querySelectorAll(".lab-options").forEach((button) => {
    button.addEventListener("click", () => toast("Options: edit, view, or download this experiment."));
  });

  updateStatistics();
}

function viewLab(id) {
  const lab = getData(KEYS.labs, []).find((item) => item.id === id);
  if (!lab) return;

  if (lab.attachment?.data) {
    previewStoredFile(lab.attachment, lab.title);
    return;
  }

  const file = {
    name: `${lab.title}.txt`,
    type: "text/plain",
    data: `Experiment Number: ${lab.number}\nTitle: ${lab.title}\n\nObjective:\n${lab.objective}\n\nTheory:\n${lab.theory}\n\nAlgorithm:\n${lab.algorithm}\n\nLanguage: ${lab.language}\n\nCode:\n${lab.code}\n\nSample Output:\n${lab.sampleOutput}\n\nOriginal Output:\n${lab.originalOutput}\n\nResult:\n${lab.result}`
  };

  previewStoredFile(file, lab.title);
}

function downloadLab(id) {
  const lab = getData(KEYS.labs, []).find((item) => item.id === id);
  if (!lab) return;

  if (lab.attachment?.data) {
    downloadStoredFile(lab.attachment);
    return;
  }

  const text = `Experiment Number: ${lab.number}
Title: ${lab.title}

Objective:
${lab.objective}

Theory:
${lab.theory}

Algorithm:
${lab.algorithm}

Language: ${lab.language}

Code:
${lab.code}

Sample Output:
${lab.sampleOutput}

Original Output:
${lab.originalOutput}

Result:
${lab.result}`;

  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${lab.title.replace(/\s+/g, "_")}_experiment.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

function editLab(id) {
  const lab = getData(KEYS.labs, []).find((item) => item.id === id);
  if (!lab) return;

  document.getElementById("labEditId").value = lab.id;
  document.getElementById("languageSelect").value = lab.language || "Python";
  document.getElementById("labCode").value = lab.code || "";
  document.getElementById("labSampleOutput").value = lab.sampleOutput || "";
  document.getElementById("labOriginalOutput").value = lab.originalOutput || "";
  document.getElementById("labResult").value = lab.result || "";
  updateLineNumbers();

  toast("Experiment loaded into the editor.");
  window.scrollTo({ top: document.getElementById("labs").offsetTop, behavior: "smooth" });
}

function runDemoCode() {
  const language = document.getElementById("languageSelect").value;
  const code = document.getElementById("labCode").value;
  const consolePanel = document.getElementById("executionConsole");
  const sampleOutput = document.getElementById("labSampleOutput");
  const originalOutput = document.getElementById("labOriginalOutput");

  if (!code.trim()) {
    consolePanel.textContent = "Write code before running it.";
    originalOutput.value = "";
    return;
  }

  if (language !== "Python") {
    consolePanel.textContent = `${language} demonstration:\nFull execution requires a backend compiler or an external online compiler API.\nYour code has not been sent anywhere.`;
    originalOutput.value = "";
    return;
  }

  try {
    const output = [];
    const lines = code.split("\n");

    lines.forEach((line) => {
      const trimmed = line.trim();

      if (trimmed.startsWith("print(") && trimmed.endsWith(")")) {
        let value = trimmed.slice(6, -1).trim();

        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          output.push(value.slice(1, -1));
        } else if (/^[0-9+\-*/().\s]+$/.test(value)) {
          output.push(String(Function(`"use strict"; return (${value})`)()));
        } else {
          output.push(`[demo output] ${value}`);
        }
      }
    });

    const result = output.length
      ? output.join("\n")
      : "No output produced. This browser demo supports basic print(...) statements and arithmetic.";
    consolePanel.textContent = result;
    originalOutput.value = result;
    if (!sampleOutput.value.trim() && output.length) {
      sampleOutput.value = result;
    }
  } catch (error) {
    const message = `Demo error: ${error.message}`;
    consolePanel.textContent = message;
    originalOutput.value = message;
  }
}

function clearCodeEditor() {
  document.getElementById("labCode").value = "";
  document.getElementById("executionConsole").textContent = "Code editor cleared.";
  updateLineNumbers();
  toast("Code editor cleared.");
}

async function copyCode() {
  const code = document.getElementById("labCode").value;

  try {
    await navigator.clipboard.writeText(code);
    toast("Code copied to clipboard.");
  } catch {
    toast("Clipboard access is unavailable in this browser.");
  }
}

function downloadCode() {
  const language = document.getElementById("languageSelect").value;
  const code = document.getElementById("labCode").value;
  const extensions = { Python: "py", Java: "java", C: "c", "C++": "cpp", R: "r" };

  const blob = new Blob([code], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `lab_code.${extensions[language]}`;
  link.click();
  URL.revokeObjectURL(url);
  toast("Code downloaded successfully.");
}

/* -----------------------------
   Assignments

function bindAssignmentFeatures() {
  document.getElementById("assignmentForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("assignmentTitle").value.trim();
    const subject = document.getElementById("assignmentSubject").value.trim();

    if (!title || !subject) {
      toast("Enter the assignment title and subject.");
      return;
    }

    const editId = document.getElementById("assignmentEditId").value;
    const assignments = getData(KEYS.assignments, []);
    const oldAssignment = assignments.find((assignment) => assignment.id === editId);

    const assignment = {
      id: editId || uid(),
      title,
      subject,
      dueDate: document.getElementById("assignmentDueDate").value,
      description: document.getElementById("assignmentDescription").value.trim(),
      status: document.getElementById("assignmentStatus").value,
      file: oldAssignment?.file || null,
      createdAt: oldAssignment?.createdAt || new Date().toISOString()
    };

    const index = assignments.findIndex((item) => item.id === assignment.id);
    if (index >= 0) assignments[index] = assignment;
    else assignments.push(assignment);

    if (saveData(KEYS.assignments, assignments)) {
      event.target.reset();
      document.getElementById("assignmentEditId").value = "";
      toast(index >= 0 ? "Assignment updated successfully." : "Assignment saved successfully.");
      if (document.getElementById("score")?.classList.contains("active")) renderScore();
    }
  });
}

function renderAssignments() {
  const assignments = getData(KEYS.assignments, []);
  const container = document.getElementById("assignmentList");

  if (!assignments.length) {
    container.innerHTML = `<div class="empty-state">No assignments created yet.</div>`;
    updateStatistics();
    return;
  }

  container.innerHTML = assignments.map((assignment) => `
    <article class="content-card">
      <div class="tag-row">
        <span class="tag">${escapeHTML(assignment.subject)}</span>
        <span class="tag status-${assignment.status.toLowerCase().replaceAll(" ", "-")}">${escapeHTML(assignment.status)}</span>
      </div>
      <h3>${escapeHTML(assignment.title)}</h3>
      <p>${escapeHTML(assignment.description || "No description added.")}</p>
      <p class="card-meta"><strong>Due date:</strong> ${assignment.dueDate ? formatDate(assignment.dueDate) : "Not set"}</p>
      <div class="action-row">
        <button class="btn btn-outline assignment-view" data-id="${assignment.id}">View</button>
        <button class="btn btn-outline assignment-download" data-id="${assignment.id}">Download</button>
        <button class="icon-btn assignment-edit" data-id="${assignment.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn assignment-options" data-id="${assignment.id}" title="Options"><i class="fa-solid fa-ellipsis"></i></button>
      </div>
    </article>
  `).join("");

  container.querySelectorAll(".assignment-view").forEach((button) => {
    button.addEventListener("click", () => viewAssignment(button.dataset.id));
  });

  container.querySelectorAll(".assignment-download").forEach((button) => {
    button.addEventListener("click", () => {
      const assignment = assignments.find((item) => item.id === button.dataset.id);
      downloadStoredFile(assignment?.file);
    });
  });

  container.querySelectorAll(".assignment-edit").forEach((button) => {
    button.addEventListener("click", () => editAssignment(button.dataset.id));
  });

  container.querySelectorAll(".assignment-options").forEach((button) => {
    button.addEventListener("click", () => toast("Options: view, download, or edit this assignment."));
  });

  updateStatistics();
}

function viewAssignment(id) {
  const assignment = getData(KEYS.assignments, []).find((item) => item.id === id);
  if (!assignment) return;

  if (assignment.file?.data) {
    previewStoredFile(assignment.file, assignment.title);
    return;
  }

  previewStoredFile({
    name: `${assignment.title}.txt`,
    type: "text/plain",
    data: `Assignment: ${assignment.title}\nSubject: ${assignment.subject}\nDue Date: ${assignment.dueDate || "Not set"}\nStatus: ${assignment.status}\n\nDescription:\n${assignment.description}`
  }, assignment.title);
}

function editAssignment(id) {
  const assignment = getData(KEYS.assignments, []).find((item) => item.id === id);
  if (!assignment) return;

  document.getElementById("assignmentEditId").value = assignment.id;
  document.getElementById("assignmentTitle").value = assignment.title;
  document.getElementById("assignmentSubject").value = assignment.subject;
  document.getElementById("assignmentDueDate").value = assignment.dueDate;
  document.getElementById("assignmentDescription").value = assignment.description;
  document.getElementById("assignmentStatus").value = assignment.status;

  toast("Assignment loaded for editing.");
  window.scrollTo({ top: document.getElementById("assignments").offsetTop, behavior: "smooth" });
}

/* -----------------------------
   Tools and Resources
------------------------------ */

function bindToolAndResourceFilters() {
  ["toolSearch", "toolCategoryFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderTools);
    document.getElementById(id).addEventListener("change", renderTools);
  });

  ["resourceSearch", "resourceLanguageFilter", "resourceTypeFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderResources);
    document.getElementById(id).addEventListener("change", renderResources);
  });
}

function renderTools() {
  const search = document.getElementById("toolSearch").value.toLowerCase().trim();
  const toolSet = activeSubjectTrack === "cloud-computing" ? cloudComputingTools : tools;
  const categoryFilter = document.getElementById("toolCategoryFilter");
  const selectedCategory = categoryFilter.value;
  const categories = [...new Set(toolSet.map((tool) => tool.category))].sort();
  categoryFilter.innerHTML = `<option value="All">All Categories</option>${categories.map((categoryName) => `
    <option value="${escapeHTML(categoryName)}">${escapeHTML(categoryName)}</option>
  `).join("")}`;
  categoryFilter.value = categories.includes(selectedCategory) ? selectedCategory : "All";
  const category = categoryFilter.value;
  document.querySelector("#tools .section-heading h2").textContent = activeSubjectTrack === "cloud-computing"
    ? "Cloud Computing Skills & Tools"
    : "Data Science Skills & Tools";

  const filtered = toolSet.filter((tool) => {
    const matchesSearch = `${tool.name} ${tool.description} ${tool.category}`.toLowerCase().includes(search);
    const matchesCategory = category === "All" || tool.category === category;
    return matchesSearch && matchesCategory;
  });

  const container = document.getElementById("toolList");

  container.innerHTML = filtered.length ? filtered.map((tool) => `
    <article class="content-card">
      <i class="${tool.icon}" style="font-size: 2.2rem; color: var(--cyan-dark);"></i>
      <div class="tag-row"><span class="tag">${escapeHTML(tool.category)}</span></div>
      <h3>${escapeHTML(tool.name)}</h3>
      <p>${escapeHTML(tool.description)}</p>
      <div class="action-row">
        <a class="btn btn-primary track-tool-use" data-tool-subject="${activeSubjectTrack}" href="${tool.url}" target="_blank" rel="noopener">Open Tool</a>
        <a class="btn btn-outline track-tool-use" data-tool-subject="${activeSubjectTrack}" href="${tool.docs}" target="_blank" rel="noopener">Documentation</a>
      </div>
    </article>
  `).join("") : `<div class="empty-state">No tools match the current search or category filter.</div>`;

  container.querySelectorAll(".track-tool-use").forEach((link) => {
    link.addEventListener("click", () =>
      trackUsage("tools", link.dataset.toolSubject, link.closest(".content-card").querySelector("h3").textContent)
    );
  });
}

function renderResources() {
  const search = document.getElementById("resourceSearch").value.toLowerCase().trim();
  const languageFilter = document.getElementById("resourceLanguageFilter");
  const selectedLanguage = languageFilter.value;
  const type = document.getElementById("resourceTypeFilter").value;
  const resourceSet = activeSubjectTrack === "cloud-computing" ? cloudComputingResources : resources;
  const languages = [...new Set(resourceSet.map((resource) => resource.language))].sort();
  languageFilter.innerHTML = `<option value="All">All Languages</option>${languages.map((languageName) => `
    <option value="${escapeHTML(languageName)}">${escapeHTML(languageName)}</option>
  `).join("")}`;
  languageFilter.value = languages.includes(selectedLanguage) ? selectedLanguage : "All";
  const language = languageFilter.value;
  document.querySelector("#resources .section-heading h2").textContent =
    activeSubjectTrack === "cloud-computing" ? "Cloud Computing Resources" : "Data Science Resources";

  const filtered = resourceSet.filter((resource) => {
    const matchesSearch = `${resource.title} ${resource.description} ${resource.language} ${resource.type}`.toLowerCase().includes(search);
    const matchesLanguage = language === "All" || resource.language === language;
    const matchesType = type === "All" || resource.type === type;
    return matchesSearch && matchesLanguage && matchesType;
  });

  const container = document.getElementById("resourceList");

  container.innerHTML = filtered.length ? filtered.map((resource) => `
    <article class="content-card">
      <div class="tag-row">
        <span class="tag">${escapeHTML(resource.language)}</span>
        <span class="tag">${escapeHTML(resource.type)}</span>
      </div>
      <h3>${escapeHTML(resource.title)}</h3>
      <p>${escapeHTML(resource.description)}</p>
      <div class="action-row">
        <button class="btn btn-outline resource-view track-resource-use" data-resource-subject="${activeSubjectTrack}" data-url="${resource.url}" data-title="${escapeHTML(resource.title)}">View Resource</button>
        <a class="btn btn-primary track-resource-use" data-resource-subject="${activeSubjectTrack}" href="${resource.url}" target="_blank" rel="noopener">Open in New Tab</a>
      </div>
    </article>
  `).join("") : `<div class="empty-state">No resources match the current search and filters.</div>`;

  container.querySelectorAll(".resource-view").forEach((button) => {
    button.addEventListener("click", () => {
      trackUsage("resources", button.dataset.resourceSubject, button.dataset.title);
      document.getElementById("modalTitle").textContent = button.dataset.title;
      document.getElementById("modalBody").innerHTML = `
        <iframe src="${button.dataset.url}" title="${button.dataset.title}"></iframe>
        <p style="padding: 0 12px;">If the website blocks embedded viewing, use “Open in New Tab.”</p>
      `;
      document.getElementById("previewModal").classList.remove("hidden");
    });
  });

  container.querySelectorAll("a.track-resource-use").forEach((link) => {
    link.addEventListener("click", () =>
      trackUsage("resources", link.dataset.resourceSubject, link.closest(".content-card").querySelector("h3").textContent)
    );
  });
}

function getProfile() {
  return { ...defaultProfile, ...getData(KEYS.profile, {}) };
}

function renderCloudModules() {
  const list = document.getElementById("cloudModuleList");
  if (!list) return;
  list.innerHTML = cloudComputingLessons.map((lesson) => `
    <article class="list-item module-lesson">
      <div class="list-item-title"><i class="fa-solid fa-cloud"></i><span>${escapeHTML(lesson.title)}</span></div>
      <small>${escapeHTML(lesson.description)}</small>
    </article>
  `).join("");
}

function getUsageData() {
  return getData(KEYS.usage, {
    tools: { "data-science": 0, "cloud-computing": 0 },
    resources: { "data-science": 0, "cloud-computing": 0 }
  });
}

function trackUsage(type, subject, itemId) {
  const usage = getUsageData();
  if (!usage[type]) usage[type] = { "data-science": 0, "cloud-computing": 0 };
  const key = subject === "cloud-computing" ? "cloud-computing" : "data-science";
  usage[type][key] = (Number(usage[type][key]) || 0) + 1;
  if (!usage.completedItems) usage.completedItems = {};
  if (!usage.completedItems[type]) usage.completedItems[type] = {};
  if (!Array.isArray(usage.completedItems[type][key])) usage.completedItems[type][key] = [];
  if (!usage.completedItems[type][key].includes(itemId)) {
    usage.completedItems[type][key].push(itemId);
  }
  saveData(KEYS.usage, usage);
  if (document.getElementById("score")?.classList.contains("active")) renderScore();
}

function buildScoreCategories() {
  const usage = getUsageData();
  const assignments = getData(KEYS.assignments, []);
  const completedAssignments = assignments.filter((assignment) =>
    /completed|submitted|done/i.test(assignment.status || "")
  ).length;
  const getOpenedItems = (type, subject, availableItems) => {
    const openedItems = usage.completedItems?.[type]?.[subject];
    if (!Array.isArray(openedItems)) return 0;
    const available = new Set(availableItems);
    return new Set(openedItems.filter((itemId) => available.has(itemId))).size;
  };
  const trackedCategory = (name, total, completed, color) => ({
    name,
    total,
    completed,
    pending: total - completed,
    percentage: completed / total * 100,
    color
  });
  const categoriesWithoutTracking = (name, color) => ({
    name,
    total: null,
    completed: null,
    pending: null,
    percentage: null,
    color
  });
  const availableTools = {
    "data-science": tools.map((tool) => tool.name),
    "cloud-computing": cloudComputingTools.map((tool) => tool.name)
  };
  const availableResources = {
    "data-science": resources.map((resource) => resource.title),
    "cloud-computing": cloudComputingResources.map((resource) => resource.title)
  };
  const completedTools =
    getOpenedItems("tools", "data-science", availableTools["data-science"]) +
    getOpenedItems("tools", "cloud-computing", availableTools["cloud-computing"]);
  const completedResources =
    getOpenedItems("resources", "data-science", availableResources["data-science"]) +
    getOpenedItems("resources", "cloud-computing", availableResources["cloud-computing"]);
  const totalTools = availableTools["data-science"].length + availableTools["cloud-computing"].length;
  const totalResources = availableResources["data-science"].length + availableResources["cloud-computing"].length;

  return [
    assignments.length
      ? trackedCategory("Assignments", assignments.length, completedAssignments, "#0A7EA4")
      : categoriesWithoutTracking("Assignments", "#0A7EA4"),
    categoriesWithoutTracking("Projects", "#012C4E"),
    trackedCategory("Tools", totalTools, completedTools, "#F4B860"),
    trackedCategory("Resources", totalResources, completedResources, "#8DA9C4"),
    categoriesWithoutTracking("Internships", "#1E4569"),
    categoriesWithoutTracking("Hackathons", "#D7C17A"),
    categoriesWithoutTracking("Job Preparation", "#123D63")
  ];
}

function renderScore() {
  const categories = buildScoreCategories();
  const totalCompleted = categories.reduce((sum, category) => sum + (category.completed || 0), 0);
  const breakdown = document.getElementById("scoreBreakdown");
  breakdown.innerHTML = categories.map((category, index) => {
    const hasData = category.total !== null;
    const percentage = hasData ? category.percentage : 0;
    const display = (value) => hasData ? value : "No Data";
    return `
      <article class="score-category">
        <div class="score-category-heading">
          <span class="usage-legend-swatch" style="background:${category.color}" aria-hidden="true"></span>
          <h4>${category.name}</h4>
          <strong>${hasData ? `${percentage.toFixed(1)}%` : "No Data"}</strong>
        </div>
        <div class="score-category-metrics">
          <span>Total available: <strong>${display(category.total)}</strong></span>
          <span>Completed: <strong>${display(category.completed)}</strong></span>
          <span>Pending: <strong>${display(category.pending)}</strong></span>
        </div>
        ${hasData ? `
          <div class="score-progress" role="progressbar" aria-label="${category.name} completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percentage.toFixed(1)}">
            <span style="width:${percentage}%;background:${category.color}"></span>
          </div>
        ` : `<p class="score-no-data">No completion activity is tracked for this category.</p>`}
      </article>
    `;
  }).join("");

  const legend = document.getElementById("usageLegend");
  legend.innerHTML = categories.map((category) => {
    const hasData = category.total !== null;
    const share = totalCompleted && category.completed
      ? `${(category.completed / totalCompleted * 100).toFixed(1)}% of completed activities`
      : totalCompleted ? "0% of completed activities" : "No completed activity";
    const progress = hasData
      ? `${category.completed}/${category.total} complete (${category.percentage.toFixed(1)}%) · ${share}`
      : "No Data";
    return `<div class="usage-legend-item"><span class="usage-legend-swatch" style="background:${category.color}" aria-hidden="true"></span><span><strong>${category.name}</strong>: ${progress}</span></div>`;
  }).join("");
  document.getElementById("scoreEmptyState").hidden = totalCompleted > 0;

  const canvas = document.getElementById("usagePieChart");
  const context = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 520;
  const height = canvas.clientHeight || 350;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);

  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) * 0.36;
  if (!totalCompleted) {
    context.beginPath();
    context.arc(centerX, centerY, radius, 0, Math.PI * 2);
    context.fillStyle = "#E6EDF3";
    context.fill();
    context.fillStyle = "#012C4E";
    context.textAlign = "center";
    context.font = "600 14px Arial, Helvetica, sans-serif";
    context.fillText("No completed activities", centerX, centerY);
    return;
  }

  let angle = -Math.PI / 2;
  categories.forEach((category) => {
    if (!category.completed) return;
    const slice = category.completed / totalCompleted * Math.PI * 2;
    context.beginPath();
    context.moveTo(centerX, centerY);
    context.arc(centerX, centerY, radius, angle, angle + slice);
    context.closePath();
    context.fillStyle = category.color;
    context.fill();
    const midpoint = angle + slice / 2;
    const labelRadius = radius * 0.68;
    context.fillStyle = category.color === "#F4B860" || category.color === "#D7C17A" ? "#012C4E" : "#FFFFFF";
    context.font = "700 12px Arial, Helvetica, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(`${(category.completed / totalCompleted * 100).toFixed(1)}%`,
      centerX + Math.cos(midpoint) * labelRadius,
      centerY + Math.sin(midpoint) * labelRadius);
    angle += slice;
  });
}

function renderProfile() {
  const profile = getProfile();

  document.getElementById("profileNameDisplay").textContent = profile.fullName;
  document.getElementById("profileDeptDisplay").textContent = profile.department;

  document.getElementById("profileDisplayFields").innerHTML = `
    <div class="profile-detail-row"><strong>Full Name</strong><span>${escapeHTML(profile.fullName)}</span></div>
    <div class="profile-detail-row"><strong>Registration Number</strong><span>${escapeHTML(profile.registration)}</span></div>
    <div class="profile-detail-row"><strong>Department</strong><span>${escapeHTML(profile.department)}</span></div>
    <div class="profile-detail-row"><strong>Section</strong><span>${escapeHTML(profile.section)}</span></div>
    <div class="profile-detail-row"><strong>Subject</strong><span>${escapeHTML(profile.subject)}</span></div>
    <div class="profile-detail-row"><strong>Faculty Name</strong><span>${escapeHTML(profile.faculty)}</span></div>
    <div class="profile-detail-row">
      <strong>Connect</strong>
      <div class="profile-social-links">
        <a class="profile-social-link" href="${escapeHTML(profile.github)}" target="_blank" rel="noopener noreferrer" aria-label="Open GitHub profile" title="GitHub">
          <i class="fa-brands fa-github" aria-hidden="true"></i>
        </a>
        <a class="profile-social-link" href="${escapeHTML(profile.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile" title="LinkedIn">
          <i class="fa-brands fa-linkedin-in" aria-hidden="true"></i>
        </a>
        <a class="profile-social-link" href="mailto:${escapeHTML(profile.email)}" aria-label="Send email" title="Email">
          <i class="fa-solid fa-envelope" aria-hidden="true"></i>
        </a>
      </div>
    </div>
  `;
}

/* -----------------------------
   Render Everything and Stats
------------------------------ */

function renderAll() {
  renderIdentityStatus();
  renderModules();
  renderCloudModules();
  renderLabs();
  renderTools();
  renderResources();
  renderScore();
  renderProfile();
  updateStatistics();
}

function updateStatistics() {
  document.getElementById("moduleCount").textContent =
    moduleLessons.length + cloudComputingLessons.length;
  document.getElementById("labCount").textContent = getData(KEYS.labs, []).length;
  document.getElementById("assignmentCount").textContent = getData(KEYS.assignments, []).length;
}
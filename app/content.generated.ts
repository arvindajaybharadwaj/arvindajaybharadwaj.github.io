// Generated from content/*.md.
export const content = {
  "about": [
    {
      "title": "Arvind Ajay Bharadwaj",
      "education": "B.Tech · 2024–2028 (expected) · CGPA 9.72/10 · Rank 2/707",
      "body": "I’m a third-year computer science student specialising in AI and machine learning at PES University in Bengaluru.\n\nI’m interested in how we can make machine learning models more efficient while preserving their ability to generalise. My work spans graph learning, test-time adaptation and uncertainty estimation. I’m also exploring diffusion models and flow matching.",
      "slug": "profile"
    }
  ],
  "news": [
    {
      "category": "Publications",
      "body": "SpladeX was accepted for the ECIR 2027 Demo Track.",
      "slug": "ecir"
    },
    {
      "category": "Publications",
      "body": "PRISM was accepted at IEEE iSES 2026.",
      "slug": "prism"
    },
    {
      "category": "Awards",
      "body": "I received the MRD Merit Scholarship for the fourth time.",
      "slug": "scholarship"
    },
    {
      "category": "Experience",
      "date": "Dec 2026",
      "body": "I completed my teaching assistantship for Mathematical Foundations of AI & Data Science at PES University.",
      "slug": "teaching"
    },
    {
      "category": "Experience",
      "date": "Jul 2026",
      "body": "I completed my research internship at The Innovation Lab.",
      "slug": "internship"
    },
    {
      "date": "July 24th, 2026",
      "body": "Released **sphinx-spladex** on PyPI, which is an inference-free search extension for Sphinx generated static documentation sites.",
      "slug": "spladex"
    },
    {
      "date": "July 15th, 2026",
      "body": "University Day at HPE :D",
      "slug": "hpe"
    },
    {
      "date": "June 4th, 2026",
      "body": "Visit to Akamai as part of research internship xD",
      "slug": "akamai"
    },
    {
      "date": "June 2nd, 2026",
      "body": "Start of Research Internship at The Innovation Lab!",
      "slug": "pil"
    }
  ],
  "experience": [
    {
      "title": "Undergraduate Researcher",
      "date": "Feb 2026 – Present",
      "body": "At PES University, I work with Dr. Bhaskarjyoti Das on detecting anomalies in system activity. I extended Neural Graph Pattern Machines to directed, heterogeneous provenance graphs using bidirectional walks, temporal constraints and masked feature learning.",
      "slug": "researcher"
    },
    {
      "title": "Teaching Assistant · Mathematical Foundations of AI & Data Science",
      "date": "Aug – Dec 2026",
      "body": "I taught numerical methods for linear algebra and statistics at PES University, designed exercises with NumPy, SciPy, pandas and Statsmodels, and evaluated student projects.",
      "slug": "assistant"
    },
    {
      "title": "Summer Research Intern",
      "date": "Jun – Jul 2026",
      "body": "At The Innovation Lab, I developed SpladeX and built a retrieval benchmark with 10,386 documentation records and 14,352 queries across five software libraries.",
      "slug": "intern"
    }
  ],
  "achievements": [
    {
      "title": "MRD Merit Scholarship",
      "body": "I received a 50% tuition waiver four times for ranking in the top 5% of my batch.",
      "slug": "mrd"
    },
    {
      "title": "Competitive speedcubing",
      "body": "My 3×3 average of five is 7.69 seconds. I’ve won 12 medals, with four each in gold, silver and bronze.",
      "slug": "cube"
    },
    {
      "title": "The Innovation Lab",
      "body": "I helped organise Roadshow in 2025 and 2026 and two editions of the national hackathon Hashcode (13.0 and 14.0).",
      "slug": "events"
    }
  ],
  "projects": [
    {
      "title": "Amortized Weight Adaptation for GNNs under Distribution Shift",
      "tag": "Graph learning · Test-time adaptation",
      "group": "Research",
      "status": "Ongoing",
      "body": "A graph neural network trained on data from one region or time period can lose accuracy when the data changes. Adapting the model to each new graph takes repeated optimisation steps. I wanted to know whether a generator could predict the weight updates directly.\n\nAcross three GNN architectures, I tested two ways to generate low-rank updates. Hypernetworks were 7.4–27.3× faster than iterative adaptation and diffusion models were 2.9–8.1× faster. Diffusion models generalised better than hypernetworks across regions, but worse across time periods.",
      "slug": "adaptation"
    },
    {
      "title": "Efficient Flow-Based Simulation-Based Inference",
      "tag": "Generative modelling",
      "group": "Research",
      "status": "Ongoing",
      "body": "Given an observation, which settings of a simulator could have produced it? Each simulation can be costly, and even after training, some models need many steps to draw a single sample from the distribution of plausible settings.\n\nI’m comparing Conditional Mean Flow and Flow Matching for Posterior Estimation to see how accurately they recover this distribution under different simulation budgets and how quickly they generate samples. I reproduced both methods on three benchmarks and used classifier two-sample tests to measure how easily a classifier could distinguish their samples from reference samples.",
      "slug": "flow"
    },
    {
      "title": "Adaptive Pattern Sampling for Neural Graph Pattern Machines",
      "tag": "Graph learning · Uncertainty",
      "group": "Research",
      "status": "Under review",
      "body": "Neural Graph Pattern Machines predict a node’s label by sampling patterns in its neighbourhood. A fixed budget spends as much computation on an easy prediction as on a difficult one. We tested whether a model’s confidence could tell us which nodes would benefit from more samples.\n\nWe reused earlier computations and sampled more patterns for uncertain predictions. Compared with 128 patterns per node, inference was 1.48–2.75× faster and used 59–64% less peak GPU memory. Accuracy stayed within 0.5 percentage points on two of three datasets. On some nodes, confidence was low even when extra samples did little to improve the prediction.",
      "slug": "sampling"
    },
    {
      "title": "SpladeX",
      "tag": "Information retrieval · Sphinx",
      "group": "Research",
      "Code": "https://github.com/arvindajaybharadwaj/sphinx-spladex",
      "PyPI": "https://pypi.org/project/sphinx-spladex/",
      "Dataset": "https://huggingface.co/datasets/Akshat131/CodeDoc-Sphinx-BEIR",
      "Model": "https://huggingface.co/Arvind0101/static-query-splade-code-docs",
      "body": "A developer can describe what a function does without knowing the terms its documentation uses. Keyword search can miss the right page, and static documentation sites often have no server to run a neural search model. I built SpladeX, a Sphinx extension that expands the search index at build time so the browser can search it without running a model.\n\nOn Rust documentation, SpladeX improved Recall@100 by 22.2% and nDCG@10 by 14.2% relative to BM25. I reduced the model’s parameter count by 58.4% through pruning and fine-tuning. Building the index was 17.3× faster and used 83% less peak memory than SPLADE-Code-06B.",
      "slug": "spladex"
    },
    {
      "title": "HG-GPM for Intrusion Detection",
      "tag": "Provenance graphs",
      "group": "Research",
      "status": "Ongoing",
      "body": "A single system event can look harmless even when it forms part of an intrusion. I’m studying how to detect suspicious sequences of events in provenance graphs, which record how processes, files and other system entities interact.\n\nI extended Neural Graph Pattern Machines to follow connections in both directions while respecting event timing. Bidirectional walks raised mean average precision from 0.736 to 0.843 on UNICORN Wget but hurt performance on ATLASv2. I also found that 49–67% of transitions repeated, limiting how much new information longer walks captured.",
      "slug": "hggpm"
    },
    {
      "title": "Neural Machine Translation - Encoder-Decoder with GRUs",
      "tag": "Python · PyTorch",
      "group": "Other",
      "body": "When a translation model generates a sentence one word at a time, an early mistake can affect every word that follows. I trained a GRU encoder–decoder on English–French sentence pairs from Europarl and studied how feeding the decoder the correct previous word during training affected training stability and translation quality on longer sentences.",
      "slug": "neural-machine-translation"
    },
    {
      "title": "Facial Expression Recognition via Transfer Learning",
      "tag": "Python · PyTorch",
      "group": "Other",
      "body": "Some expressions appear far more often than others in FER-2013, so overall accuracy can hide which expressions a model struggles to recognise. I fine-tuned ResNet-18 with data augmentation and regularisation, reaching about 70% validation accuracy. I used a confusion matrix to identify which pairs of expressions the model most often confused.",
      "slug": "facial-expression-recognition"
    },
    {
      "title": "Superpixel Segmentation System (SLIC + Visualization)",
      "tag": "Python · NumPy · Flask",
      "group": "Other",
      "body": "Grouping nearby pixels into regions simplifies an image, but making those regions too regular can obscure object boundaries. I implemented SLIC from scratch using colour and position, then built a Flask interface to explore how changing the number and compactness of regions affects the boundaries they follow.",
      "slug": "superpixel-segmentation"
    },
    {
      "title": "Posit Arithmetic Hardware Modules",
      "tag": "Python · PyRTL",
      "group": "Other",
      "body": "The posit number format uses a variable number of bits to encode scale, so hardware has to locate the remaining precision bits separately for each input. I built and simulated PyRTL modules that decode posit values, perform addition, multiplication and matrix multiplication, and normalise and round the results.",
      "slug": "posit-arithmetic"
    }
  ],
  "publications": [
    {
      "title": "SpladeX: Inference-Free Semantic Search for Static Code Documentation Sites",
      "venue": "ECIR 2027 · Demo Track",
      "status": "Accepted",
      "body": "Arvind Ajay Bharadwaj, Akshat Sharma, Ananya Belimallur Rajashekar",
      "slug": "spladex"
    },
    {
      "title": "PRISM: Posit Systolic Array for Edge ML Acceleration",
      "venue": "IEEE iSES 2026",
      "status": "Accepted",
      "body": "Sunidhi Mohan Kumar, Arvind Ajay Bharadwaj, Srijan Shivashankar Kotabagi, Sudeendra Kumar K.",
      "slug": "prism"
    },
    {
      "title": "When Does Adaptive Pattern Sampling Pay Off? Confidence-Guided Inference for Neural Graph Pattern Machines",
      "venue": "ESANN 2027",
      "status": "Under review",
      "body": "Arvind Ajay Bharadwaj, Ahana H Sharan, Akhil Krisna Mangipudi, Aayushman Singh, Bhaskarjyoti Das",
      "slug": "adaptive"
    }
  ]
} as const;

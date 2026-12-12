export const projectsData = [
  {
    id: "kos-babalebay",
    title: "Kos Babalebay Payment Monitoring System",
    category: "NLP Intent Classification & Privacy-First AI API",
    year: "2026",
    description:
      "Centralized payment monitoring platform built for a 74–84 room boarding house to eliminate delayed manual bookkeeping. Engineered a 5-class NLP Intent Classification model for owner payment inquiries and a Generative AI reminder generator (Smart Draft) utilizing local PII masking to sanitize tenant names and transaction amounts before calling external AI APIs.",
    highlights: [
      "Trained and benchmarked custom 5-class Intent Classification models targeting macro-F1 ≥ 0.80 with out-of-scope query handling.",
      "Implemented local PII data masking (replacing tenant names & payment values with placeholders) prior to Generative AI API calls.",
      "Deployed AI microservices via FastAPI/Flask with OpenAPI/Swagger documentation and API fallback controls, cutting administrative recording time by 30%.",
    ],
    techStack: ["Python", "NLP", "FastAPI / Flask", "Local PII Masking", "OpenAPI / Swagger"],
    visualTitle: "api/v1/smart-draft — PII Masking & Intent",
    visualType: "masking",
  },
  {
    id: "furap-ai",
    title: "FURAP-AI: Smart Tourism Recommendation & Itinerary Planner",
    category: "Supervised Content-Based Filtering & CNN Image Analysis",
    year: "2026",
    description:
      "End-to-end tourism recommendation and itinerary planning platform built with CRISP-DM methodology. Led Feature Engineering, Model Development, and Hyperparameter Tuning to match user preferences and budget constraints with destinations via TF-IDF, Cosine Similarity, and KNN, complemented by CNN visual landmark recognition (upload/camera) and Google Maps API route estimation.",
    highlights: [
      "Engineered text and destination metadata features using TF-IDF, Cosine Similarity, and KNN for personalized recommendations and budget-aware itinerary planning.",
      "Developed and tuned Convolutional Neural Network (CNN) models (TensorFlow/Keras, H5) to identify tourist destinations from uploaded or captured photos.",
      "Integrated into a Streamlit web app backed by Google Maps API routing, Docker containerization, and Grafana system monitoring.",
    ],
    techStack: ["Python", "TF-IDF & KNN", "TensorFlow / Keras", "Streamlit", "Docker & Grafana"],
    visualTitle: "furap-ai/engine — Filtering & Vision Pipeline",
    visualType: "risk",
  },
  {
    id: "recyclable-sorting",
    title: "Recyclable Packaging Sorting System",
    category: "Computer Vision, Imbalanced Data & Model Auditing",
    year: "2026",
    description:
      "End-to-end deep learning image classification pipeline using EfficientNetV2B0 across 2,527 images to automate recyclable packaging categorization, achieving 95.00% test accuracy and 0.94 Macro F1-Score.",
    highlights: [
      "Mitigated severe class imbalance via automated class-weight balancing (analogous to detecting rare anomalies in security logs) and data augmentation.",
      "Audited model reliability using Macro F1-Score (0.94) and Confusion Matrix on an isolated test set, exporting production artifacts to SavedModel, TF-Lite, and TensorFlow.js.",
    ],
    techStack: ["Python", "TensorFlow / Keras", "EfficientNetV2B0", "TF-Lite", "TensorFlow.js"],
    visualTitle: "cv-inference — Packaging Classifier",
    visualType: "vision",
  },
  {
    id: "genai-image-app",
    title: "Generative AI Image Generator & Editing Studio",
    category: "Diffusion Pipelines, Auto-Masking & VRAM Optimization",
    year: "2026",
    description:
      "End-to-end generative computer vision pipeline and interactive Streamlit web application built on Hugging Face Diffusers (Stable Diffusion v1.5 & Inpainting), supporting Text-to-Image synthesis, Image-to-Image transformation, interactive canvas masking, and Outpainting.",
    highlights: [
      "Engineered modular inference pipelines (logic.py) supporting multi-scheduler switching (Euler A, DPM++, DDIM), deterministic seed control, and CLIPSeg-based automated semantic masking.",
      "Optimized GPU memory footprint on CUDA hardware using float16 precision, attention slicing, and explicit garbage collection (VRAM flushing) to prevent out-of-memory bottlenecks.",
      "Deployed an interactive web UI with Streamlit and streamlit-drawable-canvas for real-time prompt engineering, region-specific inpainting, and image outpainting.",
    ],
    techStack: ["Python", "Diffusers", "PyTorch (CUDA)", "Stable Diffusion", "CLIPSeg", "Streamlit"],
    visualTitle: "logic.py — Diffusion & Inpainting Pipeline",
    visualType: "genai",
  },
];
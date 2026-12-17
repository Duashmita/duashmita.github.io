export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  readTime: string;
  tags: string[];
  content: string;
  /** standalone page for this post; list links and /blog/:slug go straight there */
  url?: string;
  /** picture for the home-page card (a path under public/) */
  cover?: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "one-physics-rollout-six-real-worlds",
    title: "One Physics Rollout, Six Real Worlds",
    excerpt: "A Genesis robot sim repainted into six real scenes by a one-step diffusion renderer. Wipe between sim and output, test 2 mm alignment with a loupe, scrub stability charts and see exactly where the diffusion layer breaks.",
    date: "2026-12-17",
    readTime: "3 min read",
    tags: ["Sim-to-Real", "Neural Rendering", "RobotDLSS", "Genesis"],
    url: "/rollout-six-worlds/",
    cover: "/rollout-six-worlds/media/hi_pick_lift_edges.jpg",
    content: "A Genesis robot sim repainted into six real scenes by a one-step diffusion renderer: alignment, stability and failure modes, all interactive.",
  },
  {
    slug: "sam-edits-splat-you-can-rearrange",
    title: "SAM Edits: A Gaussian Splat You Can Rearrange",
    excerpt: "Mostly pictures. A Gaussian-splat capture of a real room, split into separate measured 3D objects with SAM2 masks lifted across 12 views, then restaged by language with a VLM checking every placement. SIGGRAPH '26 World Labs Hackathon, with Manas Vardhan and Soorya Narayanan.",
    date: "2026-12-17",
    readTime: "1 min read",
    tags: ["Gaussian Splatting", "3D Segmentation", "SAM2", "VLMs"],
    url: "/sam-edits/",
    cover: "/sam-edits/media/cover.jpg",
    content: "A Gaussian-splat capture of a real room, split into separate measured 3D objects and restaged by language.",
  },
  {
    slug: "one-physics-sim-three-art-styles",
    title: "One Physics Sim, Three Art Styles",
    excerpt: "A greybox physics sim of one running character, repainted frame by frame as photoreal, anime and claymation by a neural renderer. Scrub every frame, compare any two passes, and see the reference images each style came from.",
    date: "2026-12-17",
    readTime: "5 min read",
    tags: ["Neural Rendering", "Simulation", "RobotDLSS", "Genesis"],
    url: "/robotdlss-restyle/",
    cover: "/robotdlss-restyle/media/cover.jpg",
    content: "A greybox physics sim of one running character, repainted frame by frame as photoreal, anime and claymation by a neural renderer.",
  },
  {
    slug: "where-prompt-words-act-in-a-diffusion-model",
    title: "Where Do Prompt Words Act in a Diffusion Model?",
    excerpt: "An interpretability probe of Qwen-Image with Jenalee Nguyen and Naharin, building on Luo et al.'s Inducing Sustained Creativity and Diversity in LLMs: which prompt words the model listens to, when the picture gets decided, and whether random noise words actually make images more varied.",
    date: "2026-12-16",
    readTime: "6 min read",
    tags: ["Interpretability", "Diffusion Models", "Qwen-Image", "Evaluation"],
    url: "/qwen-image-interp/",
    cover: "/qwen-image-interp/qwen-image-grid.jpg",
    content: "An interpretability probe of Qwen-Image: which prompt words the model listens to, when the picture gets decided, and whether random noise words actually make images more varied.",
  },
  {
    slug: "ai-reshaping-education",
    title: "How AI is Reshaping Education: From Bloom's Two Sigma to Khanmigo",
    excerpt: "Exploring how artificial intelligence is transforming personalized learning and addressing the two-sigma problem in education.",
    date: "2025-01-02",
    readTime: "12 min read",
    tags: ["AI", "Education", "Technology", "Learning"],
    content: `Artificial intelligence has been reshaping the education system as we know it in recent years. Initially a contradictory subject in the academic field, it has been proven that it is more than just an essay writer; artificial intelligence now helps personalise lesson plans, get instant feedback, and even support automated grading. These applications of AI help streamline what education really is about: gaining skills for the real world. AI offers a level of personalisation that is essential for a high level of understanding, as it helps students correlate with the material and understand the concepts at their own pace. It's not a one system "one size-fits all" when it comes to learning and understanding of different students.

Students have different needs, circumstances and backgrounds. Sometimes they come from difficult households where parents are not very financially able, or they're fighting with each other, or they're not taking care of their child, and then the child sometimes feels left alone. He or she might look towards the school for support in these times, and it's crucial that the education system can tailor itself to the needs of this individual child. Additionally, students might also have learning disabilities or other psychological disorders that may not be obvious to parents, but they should be caught early in the learning stage. This is where teachers in schooling play a crucial role. This level of individualisation is naturally found in one-on-one tutoring, which is why Bloom's study remains so important.

In 1984, Benjamin Bloom conducted an experiment showing that one-on-one tutoring helps student performance by two standard deviations compared to traditional classroom methods, or as we call it, the "Two sigma problem". Bloom explains why tutoring works so well: students receive immediate feedback, corrective guidance, personalised pacing, and instruction that adapts to their misunderstanding in real time (pp. 5–7). He also notes that teachers in group classes unintentionally provide unequal support—some students get more help than others (p. 11). Tutoring removes this inequality. A major problem in this conclusion was the cost of one-on-one tutoring, which is where AI comes in. An artificial intelligence tutoring system solves the two-sigma problem, making the most efficient education system not only accessible but also providing instant feedback and giving personalised, accurate advice.

Corbett's study, although predating the innovation of Artificial Intelligence, examines the effectiveness of 'Cognitive Computer Tutors' against the two sigma problem. Corbett's findings demonstrate that cognitive tutors significantly improve learning outcomes, often outperforming traditional computer-assisted instruction and narrowing the gap with one-on-one human tutoring (Corbett 138-140). So we can only imagine how well a fully functional and effective AI tutor would work.

Building on this foundation, Sal Khan introduced Khanmigo, an AI tutor powered by GPT-4, which offers mass personalized learning and immediate feedback. Khanmigo, of Khan Academy, shows how modern large language models (LLMs) can deliver tailored, interactive, and accessible tutoring experiences at a large scale, potentially providing easy and cost-effective access to high-quality education.

What Corbett's work actually gives us is evidence that the "magic" of tutoring is not, in fact, magic, but rather a number of variables that computers can assist in re-creating. If cognitive tutors of the first part of the 2000s were able to add so much to the learner's understanding as to push it toward Blooms' two-sigma improvements, then it seems very possible that newer systems, developed on much more powerful architectures and with access to significantly more information, could at least equal some of the abilities of human tutors. In any case, the work of Corbett is also significantly more empirically driven than most discussions about AI today, measuring improvements and explaining the responses to errors by the learner.

So begins the vision of Sal Khan, which is simultaneously thrilling as well as subject to questioning. In his TED Talk, Sal Khan introduces Khanmigo as "a tutor for each student and a teaching assistant for each teacher," which utilizes the power of GPT-4 to ask guiding queries, adjust to different learning methods, and respond immediately and conversationally. As the founder of Khan Academy, Sal Khan has more than a decade of experience working on large-scale online educational tools, which lends considerable credibility to his enthusiasm. However, it is also, albeit greatly, a persuasive presentation and not a scientific presentation. Khanmigo is a very effective proof of concept regarding LLM tutoring systems feeling very intuitive and interactive, but further data regarding learning improvements and failure modes is necessary.

Other texts round out the profile of AI, which is already quietly entering into classrooms. In the PBS documentary on how AI is reshaping education, the presentation leans not towards what could potentially occur but towards what is actually happening, including AI-assisted learning platforms, automated grading systems, and robot tutors at the high school and college levels. As a news program, it is not conducted on the controlled basis of experimentation but is meant to present a broad spectrum. Nevertheless, when juxtaposed with the readings by Bloom and Corbett, it is obvious that the concept of an "AI tutor" is not merely an imaginative possibility but is actually something that is currently under experimentation at educational institutions.

The NPR piece about professors incorporating AI into their teaching is another critical component when considering the focus on higher education. Professors are experimenting with AI, but most are doing so with caution, and it is apparent that most are hopeful about the possibility of incorporating AI to enable faster turnaround on feedback and more diversified learning activities, enabling more face-to-face discussions. All of which is relevant to the work of Bloom and Corbett, as it highlights faculty members' attempts to re-emphasize a 'tutoring' role in teaching by passing on such work to computers. Of course, not all technology, such as ChatGPT, has been welcomed with widespread enthusiasm. In his column piece published in the New York Times during the early stages of panic over ChatGPT, Kevin Roose suggests that a wholesale ban on such technology in schools is unnecessary. Rather, Roose proposes a utilization of technology to improve digital and critical thinking skills, pointing to the possibility of having students evaluate chat-bot responses, match such responses to reliable sources, and working alongside chat-bot technology as brainstorming aids. As a columnist, Roose is not working with new information, but his piece reflects a pivotal turn towards recognizing AI not merely as a threat but also as something which students should learn to utilize effectively. His work may be seen to support, albeit indirectly, the optimism of Khan and the more scientific work of another scholar, Bloom.

Taken together, the texts paint a picture of what the target is and how to pursue it. What the target is, is made clear by Bloom: it is the revolutionary power of individualized instruction. That such instruction is possible is clear by Corbett, who shows how high-quality computer instruction can point us towards the target. What mass individualized instruction might look like is shown by systems such as Khanmigo, which demonstrate the power of LLM technology to enable mass individualization. As to what is actually happening on the educational front, what is clear is that people are experimenting with the power of AI on a broad scale, although Roose cautions us to keep up with the technology and not fall behind.

As someone studying computer science who likes to think about education, it seems to me that AI is not what is going to save education, but it has the possibility of allowing us to reboot it and rebuild it on the foundation of what has always mattered most, which is what I'll call "responsive learning."`,
  },
];

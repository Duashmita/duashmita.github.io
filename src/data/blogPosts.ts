import qwenGrid from "@/assets/qwen-image/qwen-image-grid.jpg";
import qwenDiversity from "@/assets/qwen-image/qwen-diversity.jpg";
import qwenAttention from "@/assets/qwen-image/qwen-attention.jpg";

export type BlogFigure = {
  src: string;
  alt: string;
  caption?: string;
  /** index of the paragraph (split on blank lines) this figure follows */
  after: number;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  readTime: string;
  tags: string[];
  content: string;
  figures?: BlogFigure[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "where-prompt-words-act-in-a-diffusion-model",
    title: "Where Do Prompt Words Act in a Diffusion Model?",
    excerpt: "An interpretability probe of Qwen-Image: which prompt words the model listens to, when the picture gets decided, and whether random noise words actually make images more varied.",
    date: "2026-12-16",
    readTime: "6 min read",
    tags: ["Interpretability", "Diffusion Models", "Qwen-Image", "Evaluation"],
    figures: [
      { src: qwenGrid, after: 2, alt: "Grid of Qwen-Image generations for four topics and four routes, clean and noise-word versions side by side", caption: "One seed (1000), first of 6 draws per cell. Left of each pair: clean prompt. Right: with noise words." },
      { src: qwenDiversity, after: 3, alt: "DINOv2 and CLIP distances between images for varied seeds versus varied noise words", caption: "Image-set diversity in DINOv2 and CLIP space: varied seeds (blue) vs. varied noise words (pink)." },
      { src: qwenAttention, after: 5, alt: "Share of attention to the priming phrase, stem, topic words and other words across the 8 denoising steps", caption: "Share of attention by token group across the 8 denoising steps for the prompt \"Related to city. An image of a wedding dress. Exe\"." },
    ],
    content: `Image models get prompts full of extra words, and some systems add random words on purpose to make outputs more varied. In our CMPM 280G design probe, Jenalee Nguyen, Naharin and I asked what a text-to-image model actually does with those words. Which ones does it listen to, when in the denoising process does the picture get decided, and does the noise really make the images more varied? I ran the mechanistic experiments and the analysis.

The idea comes from a text-side paper, Inducing Sustained Creativity and Diversity in Large Language Models (Luo, King, Puett and Smith, 2026). It adds a priming phrase built from a random noun to the front of a prompt. We pointed the same trick at a diffusion model. An earlier round with closed models (Nano Banana Pro and Gemini image models) told us little: they quietly ignored the noise words, and we could only see outputs. So we switched to open weights, where we could look inside.

The setup: 4 topics (wedding dress, fantasy creature, chair, battlefield). Each topic goes down 4 routes: straight to the image model, or through one of three small language models (GLM-4-9B, Olmo-3-7B, Qwen3-VL-8B) that writes a description first. Every route runs twice, clean and with noise words, where the noise is a priming phrase like "Related to city." plus a random 3-letter stem. The image model is Qwen-Image-2.1-Turbo (7B, 8 denoising steps, 1024 px). We took 6 samples per cell with fixed seeds, so within a clean/noise pair only the prompt differs. We read the language models' last-layer activations for every description and recorded all 8 denoising steps, plus which prompt words each image region attends to. In total: 192 images and 144 descriptions, in 57 minutes on one H100, for $1.04 of GPU time.

Finding 1: noise put straight into the image prompt is mostly absorbed. We measured how far apart the images in a set are in two image-embedding spaces, DINOv2 and CLIP, comparing sets that vary only the seed against sets that vary the noise words. For a concrete subject the noise does about as much as a new seed: wedding dress scores 0.27 vs 0.28 in DINOv2. Open-ended scenes are where it bites: battlefield jumps from 0.33 to 0.83.

Finding 2: real variety starts in text. When a small language model rewrites the prompt first, the noise has something to work on. Measured as the mean pairwise word-set (Jaccard) distance between the 6 descriptions per topic, every model writes more varied descriptions with noise: GLM-4-9B 0.860 to 0.914, Olmo-3-7B 0.836 to 0.880, Qwen3-VL-8B 0.801 to 0.884. The cost is drift. Some noisy routes wander off-topic; Olmo's wedding dress became a swirl pastry.

Finding 3: the model listens to the start of the prompt. Inside Qwen-Image, the priming phrase, which sits first, takes the largest share of attention and keeps growing across the denoising steps, from about 38% to 46%. The actual topic words fade from about 24% to 16%, and the random stem gets about 3%. It is a visual cousin of "lost in the middle": early tokens dominate. And the timing is early too. Noise splits the denoising trajectory from its clean twin within the first 2 of 8 steps, roughly half the size of a seed change. After that the layout is mostly set and later steps refine detail.

Put together: noise only creates real variety when it passes through language first. Injected straight into an image prompt, distractor tokens get suppressed or tucked into the background (in an earlier beach scene, "coffee" turned into a coffee flask on the sand). Where influence lives is the front of the prompt, and the window to steer an image is the first couple of denoising steps.

What I'd do next: run more topics, seeds and image models to see whether the battlefield jump is a pattern or a one-off. Score topic faithfulness (CLIP-to-topic plus human ratings) next to diversity, so off-topic drift doesn't count as variety. Finish the position and part-of-speech questions by moving the noise word to the middle and end of the prompt. And test the attention story causally: attention share shows where the model looks, not what it uses, so activation patching on specific text tokens is the real check.`,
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

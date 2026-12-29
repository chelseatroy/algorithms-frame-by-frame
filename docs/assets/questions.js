// The questions at the top of the Review Status page. Reviewers comment on them with the Review button.
//
// Each question has three parts:
//   id   a short name, with no spaces. Comments are attached to it, so keep it the same when you reword the question.
//   ask  the question itself.
//   why  a sentence or two on why you're asking. Optional.
//
// To add a question, copy one and give it a new id. To retire one, delete it: its comments stay on your dashboard.
// With no questions here, the page leaves the whole section out.
window.REVIEW_QUESTIONS = [
  {
    id: 'goals-box',
    ask: 'Each chapter currently starts with an “After this chapter you can” section. Does that section work at the beginning of the chapter?',
    why: 'Should that section move towards the end of the chapter, or should it be removed completely? I want people to be able to locate the information that they need, but an important piece of this book’s design is establishing a narrative arc for each of the things that students are learning, which I’m attempting to do by beginning each chapter with a story. I’m worried that having this box at the top of the chapters takes away from that narrative arc.',
  },
  {
    id: 'play-button',
    ask: 'Are you deriving actual value from the play button on the animated walkthroughs, or are you exclusively using the previous and next buttons?',
    why: 'Many of the walkthroughs have all three. I’m considering removing the play buttons because I’m not sure whether they add to the experience for students. I think they might just be decorative, and pretty to watch the animations play.',
  },
  {
    id: 'code-sections',
    ask: 'Which code sections are useful, and which are not?',
    why: 'There are 3 types of code sections in these chapters so far. In one of them, you can run the code and see the output, but that’s it. In one of them, you can step through the code and it will show you the important line, as if you were looking at a debugger with annotations. And the third is code that you either write yourself or edit yourself. I think it is important to include code and explanations, but I am still figuring out which types of code and explanations are most pedagogically useful in which circumstances for a self-paced book.',
  },
  {
    id: 'walkthrough-colors',
    ask: 'Could you tell what the colors in the walkthroughs meant without being told?',
    why: 'I’d like people to be able to work the colors out from the walkthroughs themselves, so there’s no color key. If a color confused you, tell me which walkthrough it was in and what you thought it meant.',
  },
];

// The "Hear about new chapters" box on the Review Status page links to this Github issue number.
// People subscribe to the issue, and get a notification when you comment on it. While it's 0, the box is hidden on the live site.
window.REVIEW_NEWS_ISSUE = 1;

export interface Article {
  slug: string;
  h1: string;
  /** Wording used in lists of links */
  label: string;
  title: string;
  description: string;
  offer: "consultation" | "lab";
  offerHead: string;
  /** Our own HTML, never user input */
  body: string;
}

export const articles: Article[] = [
  {
    slug: "ai-interviews",
    h1: "AI interviews: what happens and how to prepare",
    label: "AI interviews: what happens and how to prepare",
    title: "AI interviews: what happens and how to prepare",
    description: "What an AI job interview is like, how to prepare, and what you can ask the employer. Practise with a real person, free for 30 minutes.",
    offer: "consultation",
    offerHead: "Got an interview coming up?",
    body: `
<p>In an AI interview, software asks the questions, scores your answers, or does both. You usually record yourself answering on camera, often against a timer, with nobody on the other side.</p>
<p>If that sounds uncomfortable, you’re not alone. In one 2026 survey, 47% of UK jobseekers said an AI system had interviewed them. Most of them, 82%, said nobody had told them beforehand.</p>
<h2>Before the interview</h2>
<ol><li><strong>Ask what to expect.</strong> Email the recruiter: “Will any part of this interview be run or scored by AI, and will a person review it?”</li><li><strong>Pick out the key skills in the job advert.</strong> Prepare one real example for each.</li><li><strong>Shape each example in four parts:</strong> the situation, what you had to do, what you did, and what changed because of it.</li><li><strong>Practise out loud with a timer.</strong> Two minutes is shorter than it feels.</li><li><strong>Test your camera, sound and light</strong> in the place you’ll sit.</li></ol>
<h2>During the interview</h2>
<ul><li>Answer the question in your first sentence, then give the example.</li><li>Use the job advert’s own words where they’re true for you.</li><li>Look at the camera, not at your own picture.</li><li>Don’t read from a script. Three words on a sticky note are enough.</li></ul>
<h2>Know your rights</h2>
<p>If a decision about you is made only by a computer, UK data protection law says you must be told. You can challenge the decision and ask for a person to review it.</p>
<h2>Practise with a real person first</h2>
<p>Bring the job description to a free 30-minute consultation. We’ll try likely questions with you and tell you honestly what to sharpen.</p>
<p class="src">Sources: <a href="https://www.ukcareersfair.com/news/ai-recruitment-uk-2026-trust/">UK Careers Fair, reporting Greenhouse research</a>; <a href="https://privacymatters.dlapiper.com/2026/04/uk-ico-report-on-automated-decision-making-in-recruitment/">DLA Piper on the ICO’s recruitment report</a></p>
`,
  },
  {
    slug: "ai-cv",
    h1: "How to use AI on your CV without sounding like AI",
    label: "How to use AI on your CV without sounding like AI",
    title: "How to use AI on your CV without sounding like AI",
    description: "Employers can spot a CV written by AI. Here’s how to use it well and still sound like yourself, with prompts to copy.",
    offer: "consultation",
    offerHead: "Want a person to read your CV?",
    body: `
<p>Use AI to ask you questions and tidy your words. Don’t let it make up your story.</p>
<p>Employers do notice. In a survey of 2,000 UK hiring managers, 56% said an obviously AI-written CV was a serious negative or a dealbreaker.</p>
<h2>Signs a CV was written by AI</h2>
<ul><li>“Results-driven professional with a proven track record”</li><li>Big claims with no example behind them</li><li>Every bullet point the same length and shape</li><li>Skills you couldn’t talk about in an interview</li></ul>
<h2>A better way to use it</h2>
<ol><li><strong>Write a rough version first.</strong> Bad grammar is fine. The facts need to be yours.</li><li><strong>Ask AI to interview you.</strong> Try: “Here is a job advert and my rough notes. Ask me ten questions, one at a time, to find examples that match.”</li><li><strong>Ask for plain English.</strong> Try: “Rewrite these bullet points in plain British English. Don’t add anything I haven’t told you.”</li><li><strong>Add your numbers.</strong> How many customers, how often, how much time saved?</li><li><strong>Read it aloud.</strong> If you wouldn’t say it, change it.</li></ol>
<h2>Before and after</h2>
<p><strong>Before:</strong> “Dynamic team player with exceptional communication skills.”</p>
<p><strong>After:</strong> “Answered around 40 customer calls a day and trained two new starters.”</p>
<p>The second one could only be about one person. That’s what you want.</p>
<h2>Keep your details safe</h2>
<p>Take out your address, phone number and date of birth before you paste a CV into an AI tool.</p>
<h2>Want a person to read it?</h2>
<p>Bring your CV to a free 30-minute consultation and we’ll tell you what sounds like you and what doesn’t.</p>
<p class="src">Source: <a href="https://cvgenius.com/blog/career-advice/job-search-outlook">CV Genius survey of UK hiring managers, 2026</a>. The before and after lines are made-up examples.</p>
`,
  },
  {
    slug: "no-experience",
    h1: "How to get a job with no experience",
    label: "How to get a job with no experience",
    title: "How to get a job with no experience in the UK",
    description: "No experience? Find out what already counts, how to put it on your CV, and how to get real practice from home.",
    offer: "lab",
    offerHead: "Get real practice from home",
    body: `
<p>You probably have more experience than your CV shows. Employers want signs that you turn up, learn and get on with people, and those don’t only come from paid work.</p>
<p>It is a tough time to start out. Unemployment among 16 to 24-year-olds is about 15%, so small details on your application matter more.</p>
<h2>What already counts</h2>
<div class="scroll"><table><thead><tr><th scope="col">You did this</th><th scope="col">Say this</th></tr></thead><tbody><tr><td>Looked after siblings or a parent</td><td>Planned routines, managed time, stayed calm under pressure</td></tr><tr><td>Group project at college or university</td><td>Shared out work, met a deadline, presented results</td></tr><tr><td>Helped at a community or faith group</td><td>Organised events, handled money, spoke to the public</td></tr><tr><td>Sold things online</td><td>Took photos, wrote listings, dealt with customers</td></tr></tbody></table></div>
<p>Only use what is true, and have an example ready for each one.</p>
<h2>Four steps for this week</h2>
<ol><li>Write down everything you’ve done in the last two years, paid or not.</li><li>Pick one type of job, not ten. Read five adverts and note what they all ask for.</li><li>Match your list to theirs. The gaps are what to work on.</li><li>Fill one gap with something you can show, such as a course, a project or work experience.</li></ol>
<h2>Get practice from home</h2>
<p>The LA121 Lab is virtual work experience in Administration, Digital Marketing or AI. You do practical office tasks at your own pace, and you finish with a certificate and a professional reference.</p>
<p>The first module is free. After that it’s £5.99 a month, with a three-month minimum.</p>
<p class="src">Source: <a href="https://www.youthemployment.org.uk/labour-market-statistics/">Youth Employment UK, December 2026 figures</a></p>
`,
  },
  {
    slug: "career-change",
    h1: "How to change career when you don’t know what to do",
    label: "How to change career when you don’t know what to do",
    title: "How to change career when you don’t know what to do",
    description: "Want to change career but don’t know what to? Five steps to narrow it down without quitting your job first.",
    offer: "consultation",
    offerHead: "Talk your next move through",
    body: `
<p>You don’t need to know the answer before you start. You need a way to rule things out.</p>
<h2>1. Work out what you want to leave</h2>
<p>Is it the work, the people, the hours, the pay or the industry? If it’s one of those and not the whole job, a smaller move might fix it.</p>
<h2>2. List what you’d keep</h2>
<p>Think of three days at work that went well. What were you doing? Those tasks are better clues than a job title.</p>
<h2>3. Find the skills that carry over</h2>
<ul><li><strong>Teaching:</strong> training, planning, explaining, handling difficult conversations</li><li><strong>Retail and hospitality:</strong> customer service, stock, staff rotas, working under pressure</li><li><strong>Care:</strong> record keeping, safeguarding, calm decisions</li><li><strong>Admin:</strong> organising, systems, dealing with people at every level</li></ul>
<h2>4. Test it before you quit</h2>
<p>Talk to one person who does the job. Try a short course or a few hours of practice. Read ten job adverts and see how many you could answer today.</p>
<h2>5. Check the money</h2>
<p>Write down the lowest pay you could manage on, and for how long. It’s easier to be brave when you know that number.</p>
<h2>Do you have to start again at the bottom?</h2>
<p>Not always. Look for roles that use your old knowledge in a new way. A nurse moving into health software brings something a new graduate can’t.</p>
<h2>Talk it through</h2>
<p>Bring your list to a free 30-minute consultation. We’ll help you narrow it to a few realistic options and choose a first step.</p>
`,
  },
  {
    slug: "no-replies",
    h1: "Applied for lots of jobs and heard nothing? Check these first",
    label: "Applied for 100 jobs and heard nothing? What to check",
    title: "Applied for 100 jobs and heard nothing? What to check",
    description: "Sending applications and getting no replies? Find out which part isn’t working and what to change first.",
    offer: "consultation",
    offerHead: "Get a second pair of eyes",
    body: `
<p>If you’ve sent dozens of applications without a reply, stop sending more for a day. Something is probably going wrong at the same point each time.</p>
<p>You’re also up against a crowded market. There are 2.4 unemployed people for every vacancy in the UK, and one in five recent graduates has applied for more than 100 jobs.</p>
<h2>Find where it’s going wrong</h2>
<div class="scroll"><table><thead><tr><th scope="col">What keeps happening</th><th scope="col">Look at this first</th></tr></thead><tbody><tr><td>No replies at all</td><td>Your CV, or the jobs you’re choosing</td></tr><tr><td>Phone calls but no interviews</td><td>How you explain what you want and why</td></tr><tr><td>Interviews but no offers</td><td>Your examples and your practice</td></tr><tr><td>Offers that fall through</td><td>References, pay or start dates</td></tr></tbody></table></div>
<h2>If you get no replies at all</h2>
<ol><li><strong>Check the match.</strong> If you meet less than about half of what the advert asks for, choose a closer one.</li><li><strong>Look at the top third of page one.</strong> Does it name the job you’re applying for and your best proof?</li><li><strong>Keep the layout simple.</strong> One column, normal headings, no text inside pictures.</li><li><strong>Apply early.</strong> Some adverts close once they have enough people.</li><li><strong>Send fewer, better ones.</strong> Try five tailored applications a week and keep a note of each.</li></ol>
<h2>Keep a simple record</h2>
<p>Write down the job, the date, the CV you used and what happened. After 20 applications you’ll see a pattern.</p>
<h2>Get a second pair of eyes</h2>
<p>Bring your CV and two adverts you applied for. In a free 30 minutes we’ll look at where you’re losing people.</p>
<p class="src">Sources: <a href="https://www.fenews.co.uk/fe-voices/ons-labour-market-december-2026-pay-growth-slows-to-3-4-as-ons-flags-earnings-data-issue/">FE News on ONS figures, December 2026</a>; <a href="https://www.ukcareersfair.com/news/ai-recruitment-uk-2026-trust/">Prospects survey, via UK Careers Fair</a></p>
`,
  },
  {
    slug: "virtual-work-experience",
    h1: "Virtual work experience you can do from home",
    label: "Virtual work experience with a certificate and reference",
    title: "Virtual work experience with a certificate and reference",
    description: "Practical work experience from home in Administration, Digital Marketing or AI. First module free, with a certificate and reference at the end.",
    offer: "lab",
    offerHead: "Start with a free module",
    body: `
<p>The LA121 Lab gives you practical office tasks to do in your own time. When you finish, you get a certificate and a professional reference.</p>
<h2>Choose your placement</h2>
<ul><li><strong>Administration:</strong> emails, organising and everyday office work</li><li><strong>Digital Marketing:</strong> content, social media and understanding results</li><li><strong>AI:</strong> using AI tools properly at work</li></ul>
<h2>How it works</h2>
<ol><li>Start the first module free.</li><li>Work through practical tasks at your own pace.</li><li>Finish the placement to get your certificate and reference.</li></ol>
<h2>What it costs</h2>
<p>The first module is free. After that it’s £5.99 a month, with a three-month minimum, so £17.97 in total for three months. <strong>£5.99 is an early bird price for subscriptions started by 31 January 2027.</strong></p>
<h2>Questions people ask</h2>
<p><strong>Is it a real job?</strong> No. It’s work experience in a virtual workplace, and you should describe it that way on your CV.</p>
<p><strong>Do I need experience to start?</strong> No.</p>
<p><strong>What if I’m not sure it’s for me?</strong> Try the free module first.</p>
<p><strong>Are there free alternatives?</strong> Yes. UCAS lists virtual work experience from large employers that is free for students. The Lab is different because you finish with a professional reference as well as a certificate.</p>
<p class="src">Source: <a href="https://www.ucas.com/for-business/virtual-work-experiences">UCAS virtual work experience</a></p>
`,
  },
  {
    slug: "redundancy",
    h1: "Redundancy: your first two weeks",
    label: "Redundancy: your first two weeks",
    title: "Redundancy: what to do in your first two weeks",
    description: "Just been made redundant? A calm checklist for your first two weeks, covering your rights, your money and your next job.",
    offer: "consultation",
    offerHead: "Ready to talk about what’s next?",
    body: `
<p>Being made redundant is a business decision about a role. You don’t have to fix everything this week. Start with these.</p>
<h2>Days 1 to 3: get the facts</h2>
<ul><li>Ask for everything in writing: your end date, notice, redundancy pay and holiday owed.</li><li><strong>Notice:</strong> the legal minimum is one week if you’ve been there between one month and two years. After that it’s one week for each full year, up to 12.</li><li><strong>Redundancy pay:</strong> you normally qualify if you’re an employee with two years’ service or more. Statutory redundancy pay under £30,000 isn’t taxed.</li><li>If the way you were chosen seems unfair, talk to Acas or Citizens Advice quickly, as time limits apply.</li></ul>
<h2>Days 4 to 7: protect your money</h2>
<ul><li>Check whether you can claim New Style Jobseeker’s Allowance. Savings don’t affect it.</li><li>Check Universal Credit too if your savings are £16,000 or less.</li><li>Write down what must be paid each month and what can wait.</li></ul>
<h2>Week 2: start looking, gently</h2>
<ul><li><strong>You may be entitled to paid time off to job hunt.</strong> With two years’ service, you can take reasonable time off during your notice. Your employer only has to pay up to 40% of a week’s pay in total.</li><li>Save examples of your work and thank-you messages, as long as they aren’t confidential.</li><li>Ask two people for a reference while you’re still fresh in their minds.</li><li>Contact the Jobcentre Plus Rapid Response Service. It can help with job searches, CVs and training costs.</li></ul>
<h2>When you’re ready to talk</h2>
<p>Bring what you know so far to a free 30-minute consultation. We’ll help you decide whether to look for the same work or try something new.</p>
<p class="src">This page is general information for employees in England, Scotland and Wales, not legal advice. Checked on 25 December 2026. Sources: GOV.UK on <a href="https://www.gov.uk/redundancy-your-rights/notice-periods">notice</a>, <a href="https://www.gov.uk/redundancy-your-rights/redundancy-pay">redundancy pay</a>, <a href="https://gov.uk/redundancy-your-rights/tax-and-national-insurance">tax</a> and <a href="https://www.gov.uk/guidance/redundancy-help-finding-work-and-claiming-benefits">benefits</a>; <a href="https://acas.org.uk/your-rights-during-redundancy/finding-a-job-with-a-new-employer">Acas on time off</a></p>
`,
  },
  {
    slug: "career-consultation-cost",
    h1: "What a career consultation costs and what you get",
    label: "What a career consultation costs and what you get",
    title: "Career consultation: what it costs and what you get",
    description: "Your first 30 minutes are free, then it’s £50 an hour. See what happens in a session.",
    offer: "consultation",
    offerHead: "Start with 30 minutes free",
    body: `
<p>Your first 30 minutes with LA121 are free. If you want to carry on, it’s £50 an hour. There’s no package to sign up to.</p>
<h2>What happens in the free 30 minutes</h2>
<ol><li>You tell us where you’re stuck.</li><li>We ask about your work, your situation and what you want.</li><li>We tell you honestly what would help, even if that isn’t us.</li></ol>
<h2>What people use a paid hour for</h2>
<ul><li>Choosing a direction when nothing feels right</li><li>Planning a career change</li><li>Practising for an interview</li><li>Working out why applications aren’t getting replies</li></ul>
<p>You leave knowing your next steps.</p>
<h2>How that compares</h2>
<p>Career coaching prices vary a lot. On their own websites in December 2026, one UK company charged £60 a session and another charged £125 for an hour.</p>
`,
  },
];

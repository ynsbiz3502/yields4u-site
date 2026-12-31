// Only an explicit choice follows the reader through AV and onto its booking page.
(() => {
  const services = {
    'retirement-planning': {
      subject: 'retirement',
      heading: ['What would you like', 'more time for?'],
      questions: [
        ['Retirement date', 'Would working one more year make much difference?', 'We’d compare the income another year of work could add with what you could do if you had that year to yourself.'],
        ['Retirement spending', 'I’m retired. Am I spending too much? Or too little?', 'We’d start with something you’ve been putting off. What would it cost to do it now? How much would you still have for later?'],
        ['Social Security', 'Can I retire before I start collecting benefits?', 'Your last paycheck and your first Social Security check can be years apart. We’d look at what would pay the bills in between.'],
        ['Early retirement', 'What if I have to stop working sooner than I planned?', 'We’d start with the date you could stop working, then look at your income, health coverage and which expenses could change.']
      ],
      plan: ['Am I being so careful about making my money last', 'that I’m missing out on the life I saved for?'],
      test: 'If you spent more this year, could you still afford help at home later?',
      guide: ['?decision=trip#decision-process', 'Walk through a spending decision'],
      team: ['You don’t have to figure out retirement', 'on your own.'],
      teamIntro: 'Maybe you’re wondering if you can stop working. Maybe you already have and still think twice about spending what you saved. Our advisors will sit down with you and work through the numbers.',
      bridge: ['You can know exactly how much you’ve saved and still wonder,', '“Is it enough for the way I want to live?”'],
      close: ['Let’s talk about', 'what you’ve been putting off.'],
      invitation: 'Maybe you’re deciding when to stop working. Maybe you retired years ago and still hesitate to spend. Either is a good place to start.',
      start: 'What would you like to do if you knew you had enough? We’ll start there, whether you’re planning for retirement or already retired.',
      ongoing: 'As your plans change, we can revisit your retirement date, spending and income with you.',
      resource: ['retirement-spending/', 'Explore retirement spending']
    },
    investments: {
      subject: 'your investments',
      heading: ['When the market falls,', 'what changes for you?'],
      questions: [
        ['Cash reserves', 'How much of my savings should I keep in cash?', 'We’d start with the bills your regular income doesn’t cover. That tells us how much you’d need on hand if you wanted to leave your investments alone.'],
        ['Investment risk', 'What if I’m being too conservative?', 'We’d look at both sides. How much of a decline could you live with? If prices keep rising, how much growth might you need?'],
        ['Selling investments', 'Which investments would I sell first?', 'We’d compare what you could sell, what you might owe in taxes and what you’d still own afterward.'],
        ['Second opinions', 'Can I keep managing my own investments?', 'Yes. We can talk through one decision or offer a second opinion. You can keep your accounts where they are.']
      ],
      plan: ['Your electric bill is due Friday.', 'What if the market drops Thursday?'],
      test: 'If the market stayed down, how long could you pay your bills without selling stocks at a loss?',
      guide: ['#buckets', 'See how the three buckets work'],
      team: ['You can manage your own money', 'and still want a second opinion.'],
      teamIntro: 'Show us what you own and tell us what you’re thinking of changing. We’ll walk through what that change could do for you. If we’d leave things alone, we’ll tell you.',
      bridge: ['You can follow the markets every day and still wonder,', '“Does anything in my account actually need to change?”'],
      close: ['Want a second opinion', 'on your investments?'],
      invitation: 'Tell us what you’re thinking of changing and why. You’re welcome to keep managing your own accounts.',
      start: 'Tell us what you’d like a second opinion on. You can keep managing your investments yourself.',
      ongoing: 'We can revisit your investments with you as you start taking income, or manage the accounts you choose.',
      resource: ['retirement-risks/#down-market', 'Explore market risk in retirement']
    },
    taxes: {
      subject: 'your taxes',
      heading: ['Where might you be', 'paying more than you need to?'],
      questions: [
        ['Roth conversions', 'Would paying tax now save me money later?', 'We’d compare the tax you’d pay today with what you or your heirs might pay later. Then we’d look at where this year’s tax payment would come from.'],
        ['Withdrawals', 'Which account should I take money from first?', 'Let’s start with what you need in your checking account. We’d compare different ways to get that amount there after taxes.'],
        ['Future tax rates', 'What if my tax rate drops in retirement?', 'We’d run the same decision with a lower future tax rate and a higher one. Would we still suggest the same approach?'],
        ['Year-end planning', 'What should I check before December 31?', 'We’d start with what changed in your income this year. Then we’d compare taking a withdrawal in December with waiting until January.']
      ],
      plan: ['Should I convert some of my IRA to a Roth', 'or leave it where it is?'],
      test: 'Would a Roth conversion still make sense if your tax rate fell?',
      guide: ['?decision=roth#decision-process', 'Walk through a Roth conversion decision'],
      team: ['Your tax return tells you what happened.', 'What about next year?'],
      teamIntro: 'Before we talk about how much of your IRA to convert to a Roth, our advisors ask, “Should you convert any of it?” If the numbers say no, we’ll tell you.',
      bridge: ['You can read an entire book about Roth conversions and still have one question left.', '“Should I do one?”'],
      close: ['Which tax decision', 'are you weighing?'],
      invitation: 'A Roth conversion? A withdrawal? Start with the decision that’s on your mind. You don’t need to dig out your tax returns for the intro call.',
      start: 'Tell us which tax decision you’re weighing, even if you’re still figuring out what to ask. You can leave the tax returns in the drawer.',
      ongoing: 'We can look ahead with you each year at withdrawals, Roth conversions and how your investment decisions fit your tax plan.',
      resource: ['retirement-taxes/', 'Explore retirement tax planning']
    },
    income: {
      subject: 'retirement income',
      heading: ['What will land in your', 'checking account each month?'],
      questions: [
        ['Social Security', 'Should I claim my benefits now or wait?', 'If you wait, which account pays your bills in the meantime? We’d compare what you’d draw from savings with what a later benefit could add.'],
        ['Monthly income', 'How much can I pay myself each month?', 'We’d start with what you actually spend, including bills you only pay once a year. Then we’d look at what your savings need to cover after taxes.'],
        ['Withdrawals', 'Which account should I draw from to pay my bills?', 'We’d compare the taxes on each withdrawal and what you’d leave invested for the years ahead.'],
        ['Inflation', 'What happens when my bills go up?', 'We’d look at which sources of income could rise too, and how you could cover a bigger gap if they don’t.']
      ],
      plan: ['Your paycheck stops.', 'When should Social Security start?'],
      test: 'If you waited to take Social Security and the market fell, which account would cover your bills?',
      guide: ['?decision=social-security#decision-process', 'Compare taking Social Security now with waiting'],
      team: ['Let’s work out where', 'your next paycheck comes from.'],
      teamIntro: 'Start with an ordinary month. What comes in? What goes out? Our advisors will help you work out which account could cover the difference and what you’d keep after taxes.',
      bridge: ['A statement can tell you what your accounts are worth. You may still be asking,', '“How much can I put in checking every month?”'],
      close: ['Let’s talk about', 'your retirement paycheck.'],
      invitation: 'Whether you’re about to get your last paycheck or already drawing from savings, tell us which part of paying yourself feels uncertain.',
      start: 'Tell us about the income question you’re working through. We can start with Social Security, withdrawals or simply how to pay yourself each month.',
      ongoing: 'We can help you plan withdrawals and revisit where the money comes from as your income and expenses change.',
      resource: ['the-321-retirement-plan/#buckets', 'See where retirement income can come from']
    },
    insurance: {
      subject: 'life insurance or annuities',
      heading: ['What would you like', 'to be sure of?'],
      questions: [
        ['Family income', 'Would my family have enough if I died?', 'We’d look at which bills would still come due, which income would stop and how much your savings and any life insurance could cover.'],
        ['Life insurance', 'Do I still need the policy I bought years ago?', 'Think back to why you bought it. Who depends on you today? We’d compare what it costs to keep the policy with what it still protects.'],
        ['Annuity income', 'Could an annuity help cover my monthly bills?', 'We’d start with the bills your regular income doesn’t cover. Then we’d compare an annuity with taking that money from savings each month.'],
        ['My current annuity', 'What would I give up if I changed it?', 'We’d look at what your contract promises, when you can get to your money and what you might pay or give up if you made a change.']
      ],
      plan: ['I already have some coverage.', 'What would life insurance or an annuity change?'],
      test: 'If one income stopped, would your savings and insurance cover the bills?',
      guide: ['#two-questions', 'See how we compare two possible outcomes'],
      team: ['What do you want your life insurance', 'or annuity to do for you?'],
      teamIntro: 'Whether you’ve had it for years or you’re thinking of buying it, our advisors will walk you through what it covers, what it costs and what else you could do with that money.',
      bridge: ['You can understand exactly how a policy or an annuity works and still wonder,', '“Does it make sense for me?”'],
      close: ['Want a second opinion', 'before you decide?'],
      invitation: 'Maybe someone recommended an annuity. Maybe you’re wondering whether to keep your life insurance. Tell us what’s giving you pause.',
      start: 'Tell us what prompted your question, whether it’s about something you own or something you’ve been offered. We don’t sell life insurance or annuities.',
      ongoing: 'As your income or family needs change, we can revisit how your life insurance or annuity fits into your plan.',
      resource: ['retirement-risks/#longevity', 'Explore how to plan for a longer retirement']
    },
    health: {
      subject: 'paying for care',
      heading: ['If you needed a hand,', 'what would you want help with?'],
      questions: [
        ['Care at home', 'Could I afford to stay in my home?', 'What would make it possible to stay? We’d start with the help you’d want, how often you’d need it and what it might cost where you live.'],
        ['Living alone', 'Who could help me if I needed care?', 'We’d talk about who you could call, what you’d prefer to hire someone to do and how you could pay for that help.'],
        ['Long-term care', 'What if I need more help than I expected?', 'We’d compare a few hours of help each week with more frequent care. Which expenses would change? Which bills would you still have?'],
        ['Paying for care', 'How can I plan ahead without counting on family?', 'We’d start with what you’d like to pay for yourself and which savings you’d want available if you needed that help sooner.']
      ],
      plan: ['What would it take', 'to stay in your own home?'],
      test: 'If you needed help every day, where would the extra money come from?',
      guide: ['?decision=care#decision-process', 'Walk through a decision about care at home'],
      team: ['You can start planning for care', 'before you know what you’ll need.'],
      teamIntro: 'What would help you stay in your own home? Our advisors will start there. Then we’ll talk through what that help might cost and where the money could come from.',
      bridge: ['You can look up the cost of care and still wonder,', '“Could I pay for it and keep my home?”'],
      close: ['Let’s talk about', 'the help you’d want.'],
      invitation: 'You can start with what you’d like to keep doing on your own. We’ll listen and explain how we could help you plan for the cost of care.',
      start: 'Tell us what you’d like to plan for, from occasional help at home to longer-term care. We’ll focus on how you might pay for it.',
      ongoing: 'We can revisit your spending and savings as the cost of care changes or you need more help at home.',
      resource: ['retirement-risks/#care', 'Explore the financial side of aging']
    },
    legacy: {
      subject: 'your loved ones',
      heading: ['Who counts on you', 'today?'],
      questions: [
        ['Family income', 'Would the people I love have enough to live on?', 'We’d compare the income that would continue with the bills that would still need paying. Then we’d look at where any shortfall could come from.'],
        ['Financial records', 'Would anyone know where to find everything?', 'If someone had to take over next month, what would they need to know? We’d start with the accounts, the regular bills and who to call.'],
        ['Gifts to family', 'Can I help someone now and still have enough later?', 'We’d compare giving now with waiting, including what you’d keep available for your own care.'],
        ['Inheritance', 'What might my heirs owe in taxes?', 'We’d look at which accounts you intend to leave, who would receive them and what taxes could mean for the amount they keep.']
      ],
      plan: ['A gift now or an inheritance later?', 'What would each one mean?'],
      test: 'If you made that gift now, could you still pay for your own care?',
      guide: ['#two-questions', 'See how we compare what you gain and give up'],
      team: ['The people you love', 'can be part of the conversation.'],
      teamIntro: 'If someone had to step in tomorrow, would they know which bills to pay and where to find the money? Our advisors can help you make that first month a little easier for them.',
      bridge: ['You may already know what you’d like to leave someone. There’s another question worth asking.', '“What would they need the first month I’m gone?”'],
      close: ['Tell us who', 'you’re thinking about.'],
      invitation: 'You may be thinking about a gift today or the bills someone would face without you. Bring whichever question matters most to you.',
      start: 'Who are you thinking about, and what would you like to make easier for them? We can start there.',
      ongoing: 'We can revisit gifts, your own future needs and the income your loved ones could count on as your circumstances change.',
      resource: ['family/', 'Explore planning for loved ones']
    }
  };

  const $ = selector => document.querySelector(selector);
  const url = new URL(location.href);
  const requested = url.searchParams.get('service');
  const start = Object.hasOwn(services, requested) ? requested : null;
  const home = '/yields4u-site/homepage-av/';
  const plan = '/yields4u-site/homepage-aj/the-321-retirement-plan/';
  const learn = '/yields4u-site/homepage-aj/';
  const booking = home + 'book-a-call/';

  function emphasis([first, last]) {
    const em = document.createElement('em');
    em.textContent = last;
    return [first + ' ', em];
  }

  // Pass the service only between our two pages, including the return link to fees.
  function connect(service) {
    for (const a of document.querySelectorAll('a[href^="' + home + '"]')) {
      const target = new URL(a.href);
      if (target.pathname !== home && target.pathname !== booking) continue;
      if (service) target.searchParams.set('service', service);
      else target.searchParams.delete('service');
      a.href = target.pathname + target.search + target.hash;
    }
  }

  if (document.body.classList.contains('intro-page')) {
    if (start) {
      const data = services[start];
      const label = document.createElement('p');
      label.className = 'call-topic';
      label.textContent = 'Free intro call';
      $('#intro-title').before(label);
      $('#intro-title').replaceChildren(...emphasis(['Let’s talk about', data.subject + '.']));
      $('#call-start').textContent = data.start;
      connect(start);
    }
    return;
  }

  const picker = $('.service-picker');
  const prompt = $('.service-prompt');
  const dialog = $('#service-choices');
  const phrase = $('.service-phrase');
  const typing = $('.typing');
  const controls = [...picker.querySelectorAll('[data-service]')];
  const questions = [...$('#home-heading').children];
  const answers = [...$('.service-examples').children];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const change = $('.change-service');
  const list = $('#service-questions');
  const titles = $('.titles');
  const books = Array.from(titles.children);
  const guide = $('#decision a');
  const resource = $('#learn .text-link:last-child');
  let selection = null;
  let index = 0;
  let typingTimer;

  function put(selector, ...content) {
    $(selector).replaceChildren(...content);
  }

  function makeQuestion([topic, question, answer], i) {
    const detail = document.createElement('details');
    const summary = document.createElement('summary');
    const response = document.createElement('p');
    if (i === 0 && selection === 'taxes') detail.id = 'retirement-taxes';
    if (i === 0 && selection === 'legacy') detail.id = 'family-heading';
    detail.name = 'service-question';
    const label = document.createElement('strong');
    label.className = 'question-topic';
    label.textContent = topic;
    const copy = document.createElement('span');
    copy.append(label, ' ' + question);
    summary.append(copy);
    response.textContent = answer;
    detail.append(summary, response);
    return detail;
  }

  function personalize(key) {
    const service = services[key];
    selection = key;
    change.hidden = false;
    connect(key);
    for (const link of document.querySelectorAll('.book-call .btn, .team-call, #consultation .btn')) {
      link.setAttribute('aria-label', link.textContent + ' about ' + service.subject);
    }
    const tab = controls.find(button => button.dataset.service === key);
    index = controls.indexOf(tab);
    put('#conversation .eyebrow', tab.dataset.topic);
    put('#questions-heading', ...emphasis(service.heading));
    list.replaceChildren(...service.questions.map(makeQuestion));
    put('#conversation .talk-link', 'Book a free intro call about ' + service.subject + ' →');
    put('.plan-question', ...emphasis(service.plan));
    put('.plan-test', service.test);
    guide.href = plan + service.guide[0];
    // Start at the beginning of the guide, with the relevant example selected further down.
    $('.discover-plan').href = plan + guide.search;
    put('#decision a', service.guide[1] + ' →');
    put('#advisors-heading', ...emphasis(service.team));
    put('.team-invitation', service.teamIntro);
    titles.replaceChildren(...(key === 'taxes' ? [...books].reverse() : books));
    put('.bridge p:first-child', service.bridge[0]);
    put('.bridge em', service.bridge[1]);
    put('#next-step-heading', ...emphasis(service.close));
    put('.closing-question', service.invitation);
    put('#ongoing > p', service.ongoing);
    resource.href = learn + service.resource[0];
    put('#learn .text-link:last-child', service.resource[1] + ' →');
  }

  function finishTyping() {
    clearTimeout(typingTimer);
    prompt.classList.remove('is-typing');
    typing.hidden = true;
  }

  // Only the introductory label types. The full phrase stays available to assistive technology.
  function typeOnce() {
    const text = phrase.textContent;
    let length = 0;
    prompt.classList.add('is-typing');
    typing.hidden = false;
    function typeLetter() {
      typing.textContent = text.slice(0, ++length);
      typingTimer = length < text.length
        ? setTimeout(typeLetter, 52)
        : setTimeout(finishTyping, 160);
    }
    typeLetter();
  }

  function showQuestion() {
    phrase.textContent = controls[index].dataset.phrase;
    for (const [i, button] of controls.entries()) {
      button.setAttribute('aria-pressed', String(i === index));
      questions[i].setAttribute('aria-hidden', String(i !== index));
      answers[i].setAttribute('aria-hidden', String(i !== index));
    }
  }

  function choose(key) {
    if (selection !== key) personalize(key);
    const next = new URL(location.href);
    next.searchParams.set('service', key);
    if (next.hash && next.hash !== '#welcome') next.hash = '';
    history.replaceState(history.state, '', next);
    showQuestion();
    dialog.close();
  }

  function openQuestions() {
    finishTyping();
    prompt.focus({preventScroll:true});
    dialog.showModal();
    controls[index].focus();
  }

  // The choices use the exact same questions as the headline.
  for (const [i, button] of controls.entries()) {
    button.dataset.topic = button.textContent;
    const topic = document.createElement('span');
    topic.className = 'topic';
    topic.textContent = button.dataset.topic;
    const question = document.createElement('span');
    question.textContent = questions[i].textContent.trim();
    button.replaceChildren(topic, question);
    button.addEventListener('click', () => choose(button.dataset.service));
  }
  prompt.addEventListener('click', openQuestions);
  $('.service-close').addEventListener('click', () => dialog.close());
  change.addEventListener('click', event => {
    event.preventDefault();
    $('#welcome').scrollIntoView({behavior:'instant'});
    openQuestions();
  });
  motion.addEventListener('change', finishTyping);
  window.addEventListener('pagehide', finishTyping);

  if (start) personalize(start);
  showQuestion();
  picker.hidden = false;
  if (!start && !motion.matches && !document.hidden) typeOnce();
})();

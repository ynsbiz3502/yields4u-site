// Only an explicit choice follows the reader through AW and onto its booking page.
(() => {
  const services = {
    'retirement-planning': {
      subject: 'retirement',
      heading: ['Am I doing this right,', 'or am I missing something?'],
      questions: [
        ['Retirement date', 'Would working one more year make much difference?', 'We’d compare the income another year of work could add with what you could do if you had that year to yourself.'],
        ['Retirement spending', 'I’m retired. Am I spending too much? Or too little?', 'We’d start with something you’ve been putting off. What would it cost to do it now? How much would you still have for later?'],
        ['Social Security', 'Can I retire before I start collecting benefits?', 'Your last paycheck and your first Social Security check can be years apart. We’d look at what would pay the bills in between.'],
        ['Early retirement', 'What if I have to stop working sooner than I planned?', 'We’d start with the date you could stop working, then look at your income, health coverage and which expenses could change.']
      ],
      exampleTopic: "Retirement spending",
      plan: ["I’m retired. Am I spending too much?", "Or too little?"],
      example: ["What have you been putting off? Say it’s a trip. We’d compare going this year with waiting and see what you’d still have for later.", "Then we’d ask what you’d miss by waiting.", "Am I being so careful about making my money last that I’m missing out on the life I saved for?"],
      bucket: "Could the first bucket cover the trip and still leave enough for your bills?",
      test: "If you spent more this year, could you still afford help at home later?",
      guide: ['?decision=trip#decision-process', 'Walk through a spending decision'],
      team: ['You don’t have to figure out retirement', 'on your own.'],
      teamIntro: 'Maybe you’re wondering if you can stop working. Maybe you already have and still think twice about spending what you saved. Our advisors will sit down with you and work through the numbers.',
      close: ['Let’s talk about', 'what you’ve been putting off.'],
      invitation: 'Maybe you’re deciding when to stop working. Maybe you retired years ago and still hesitate to spend. Either is a good place to start.',
      start: 'What would you like to do if you knew you had enough? We’ll start there, whether you’re planning for retirement or already retired.',
      ongoing: "Maybe last year you were comfortable waiting. This year, you’d rather go while everyone can still make the trip. What would that change for you?",
      resource: ['retirement-spending/', 'Explore retirement spending']
    },
    investments: {
      subject: 'your investments',
      heading: ['When the market falls,', 'what changes for you?'],
      questions: [
        ['Cash reserves', 'How much of my savings should I keep in cash?', 'We’d start with the bills your regular income doesn’t cover. That tells us how much you’d need on hand if you wanted to leave your investments alone.'],
        ['Investment risk', 'What if I’m being too conservative?', 'We’d look at both sides. How much of a decline could you live with? If prices keep rising, how much growth might you need?'],
        ['Advisor fees', 'What am I getting for the fee I pay?', 'We’d compare what you pay with the work you receive. Who plans your withdrawals, checks the taxes and revisits the plan when something changes?'],
        ['Second opinions', 'Can I keep managing my own investments?', 'Yes. We can talk through one decision or offer a second opinion. You can keep your accounts where they are.']
      ],
      exampleTopic: "Investments",
      plan: ["My electric bill is due Friday.", "What if the market drops Thursday?"],
      example: ["That bill hasn’t changed. But if you sell stock to pay it, you might have to sell more shares than you’d planned.", "We’d look at what’s in checking, where the next few years of spending could come from and which investments could stay put.", "How long could you wait before you’d need to sell?"],
      bucket: "How long could the first two cover your bills without selling stocks at a loss?",
      test: "What if the market recovered sooner than we thought? Would you have too much in cash?",
      guide: ['?decision=market#decision-process', 'See how we’d pay the bills in a down market'],
      team: ['You can manage your own money', 'and still want a second opinion.'],
      teamIntro: 'Show us what you own and tell us what you’re thinking of changing. We’ll walk through what that change could do for you. If we’d leave things alone, we’ll tell you.',
      close: ['Want a second opinion', 'on your investments?'],
      invitation: 'Tell us what you’re thinking of changing and why. You’re welcome to keep managing your own accounts.',
      start: 'Tell us what you’d like a second opinion on. You can keep managing your investments yourself.',
      ongoing: "When the market rebounds, should you put some of the gains back into your spending account? We can revisit that with you, too.",
      resource: ['retirement-risks/#down-market', 'Explore market risk in retirement']
    },
    taxes: {
      subject: 'your taxes',
      heading: ['Who’s looking at your taxes', 'before the year ends?'],
      questions: [
        ['Roth conversions', 'Would paying tax now save me money later?', 'We’d compare the tax you’d pay today with what you or your heirs might pay later. Then we’d look at where this year’s tax payment would come from.'],
        ['Withdrawals', 'Which account should I take money from first?', 'Let’s start with what you need in your checking account. We’d compare different ways to get that amount there after taxes.'],
        ['Required withdrawals', 'What could they do to my tax bill?', 'We’d estimate how much you may need to take out, then compare what your tax bill could look like if you started drawing from that account sooner.'],
        ['Year-end planning', 'What should I check before December 31?', 'We’d start with what changed in your income this year. Then we’d compare taking a withdrawal in December with waiting until January.']
      ],
      exampleTopic: "Roth conversions",
      plan: ["Which account would I use", "to pay the tax?"],
      example: ["Say the conversion looks good on paper. What else were you counting on that money for?", "If you needed it next year, would we still recommend converting today?", "Sometimes we’d wait. Sometimes we’d convert less. We’ll show you why."],
      bucket: "Would paying the tax leave you short in the first bucket?",
      test: "If your tax rate fell, would we still recommend converting?",
      guide: ['?decision=roth#decision-process', 'Walk through a Roth conversion decision'],
      team: ['Your tax return tells you what happened.', 'What about next year?'],
      teamIntro: 'Our advisors look at your taxes, income and investments together. If you already work with an accountant, we can help you decide what to ask before your next meeting.',
      close: ['Which tax decision', 'are you weighing?'],
      invitation: 'A Roth conversion? A withdrawal? Start with the decision that’s on your mind. You don’t need to dig out your tax returns for the intro call.',
      start: 'Tell us which tax decision you’re weighing, even if you’re still figuring out what to ask. You can leave the tax returns in the drawer.',
      ongoing: "A Roth conversion might make sense this year. Next year, it might not. We can revisit it with you before year-end, while there’s still time to act.",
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
      exampleTopic: "Retirement income",
      plan: ["If I wait to take Social Security,", "what pays the bills until then?"],
      example: ["We’d put the two monthly checks side by side. Then we’d look at what you’d have to take out of savings while you wait for the larger one.", "Which account would you draw from? What would you keep after taxes?", "What would waiting mean for the way you live today?"],
      bucket: "Which bucket could cover the gap until Social Security starts?",
      test: "If the market fell while you waited, which account would cover your bills?",
      guide: ['?decision=social-security#decision-process', 'Compare claiming now with waiting'],
      team: ['Let’s work out where', 'your next paycheck comes from.'],
      teamIntro: 'Start with an ordinary month. What comes in? What goes out? Our advisors will help you work out which account could cover the difference and what you’d keep after taxes.',
      close: ['Let’s talk about', 'your retirement paycheck.'],
      invitation: 'Whether you’re about to get your last paycheck or already drawing from savings, tell us which part of paying yourself feels uncertain.',
      start: 'Tell us about the income question you’re working through. We can start with Social Security, withdrawals or simply how to pay yourself each month.',
      ongoing: "When Social Security starts, you might need less from your savings. We can look at which withdrawals to change and how that affects your taxes.",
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
      exampleTopic: "Life insurance and annuities",
      plan: ["What if I need more than", "a monthly check?"],
      example: ["Suppose the roof needs replacing. Where would the money come from?", "We’d look at what you could take out of the annuity, what that would cost and what you’d still have available elsewhere.", "Would you trade access to that money for the monthly income?"],
      bucket: "After buying an annuity, how much would you still have in the first two buckets?",
      test: "What if you needed a large sum sooner than you expected?",
      guide: ['?decision=annuity#decision-process', 'Compare two ways to get monthly income'],
      team: ['What do you want your life insurance', 'or annuity to do for you?'],
      teamIntro: 'Whether you’ve had it for years or you’re thinking of buying it, our advisors will walk you through what it covers, what it costs and what else you could do with that money.',
      close: ['Want a second opinion', 'before you decide?'],
      invitation: 'Maybe someone recommended an annuity. Maybe you’re wondering whether to keep your life insurance. Tell us what’s giving you pause.',
      start: 'Tell us what prompted your question, whether it’s about something you own or something you’ve been offered. You don’t have to buy a policy or an annuity to work with us.',
      ongoing: "The people who counted on your income years ago may be supporting themselves today. We can check whether your life insurance or annuity still does what you need it to do.",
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
      exampleTopic: "Care at home",
      plan: ["What if I need help", "sooner than I thought?"],
      example: ["We’d start with a few hours of help each week. How much would your income cover? Which account could cover the rest?", "Then we’d look at what would have to change if you needed someone there every day.", "What would help you stay in your home?"],
      bucket: "Which bucket would pay for help this month? What if you need it for years?",
      test: "Could you still afford help if the hourly cost went up?",
      guide: ['?decision=care#decision-process', 'Walk through a decision about care at home'],
      team: ['You can start planning for care', 'before you know what you’ll need.'],
      teamIntro: 'What would help you stay in your own home? Our advisors will start there. Then we’ll talk through what that help might cost and where the money could come from.',
      close: ['Let’s talk about', 'the help you’d want.'],
      invitation: 'You can start with what you’d like to keep doing on your own. We’ll listen and explain how we could help you plan for the cost of care.',
      start: 'Tell us what you’d like to plan for, from occasional help at home to longer-term care. We’ll focus on how you might pay for it.',
      ongoing: "What you need help with can change. We can look again at the cost, where the money would come from and what you want to keep doing yourself.",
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
      exampleTopic: "Loved ones",
      plan: ["If I go first,", "what changes for my spouse?"],
      example: ["We’d compare the income you have together with what would still come in. Then we’d check what your spouse might pay in taxes and which bills would stay the same.", "Who would you want to have that conversation with? You’re welcome to bring them along.", "Would they know which account to use and who to call?"],
      bucket: "Would the person stepping in know which bucket pays the bills?",
      test: "If one income stopped, what would change for the person who depends on you?",
      guide: ['?decision=family#decision-process', 'Walk through the first month together'],
      team: ['The people you love', 'can be part of the conversation.'],
      teamIntro: 'If someone had to step in tomorrow, would they know which bills to pay and where to find the money? Our advisors can help you make that first month a little easier for them.',
      close: ['Tell us who', 'you’re thinking about.'],
      invitation: 'You may be thinking about a gift today or the bills someone would face without you. Bring whichever question matters most to you.',
      start: 'Who are you thinking about, and what would you like to make easier for them? We can start there.',
      ongoing: "People move. Accounts change. We can revisit who you want to help, who you’d like to step in and whether the instructions you left still match your wishes.",
      resource: ['family/', 'Explore planning for loved ones']
    }
  };

  const $ = selector => document.querySelector(selector);
  const url = new URL(location.href);
  const requested = url.searchParams.get('service');
  const start = Object.hasOwn(services, requested) ? requested : null;
  const home = '/yields4u-site/homepage-aw/';
  const plan = '/yields4u-site/homepage-aw/the-321-retirement-plan/';
  const learn = '/yields4u-site/homepage-aw/';

  function emphasis([first, last]) {
    const em = document.createElement('em');
    em.textContent = last;
    return [first + ' ', em];
  }

  // Keep each topic on the AW site. The scheduling link only identifies this draft.
  function connect(service) {
    for (const a of document.querySelectorAll('a[href^="' + home + '"]')) {
      const target = new URL(a.href);
      if (target.searchParams.has('decision') || a.closest('#decision') || a.classList.contains('discover-plan')) continue;
      if (a.hasAttribute('data-fixed-topic')) continue;
      if (service) target.searchParams.set('service', service);
      else target.searchParams.delete('service');
      a.href = target.pathname + target.search + target.hash;
    }
  }

  if (!document.body.classList.contains('option-aw') && !document.body.classList.contains('intro-page')) {
    // A visitor may switch decisions after arriving from a personalized example.
    // Leave the individual case links intact and update general calls to action.
    const choices = document.querySelector('.choose-example');
    const generic = [...document.querySelectorAll('a[href^="' + home + '"]')]
      .filter(a => !new URL(a.href).searchParams.has('service') && !a.closest('article[id^="case-"]'));
    function followTopic(service) {
      for (const a of generic) {
        const target = new URL(a.href);
        target.searchParams.set('service', service);
        a.href = target.pathname + target.search + target.hash;
      }
    }
    if (start) followTopic(start);
    if (choices) {
      const buttons = [...choices.querySelectorAll('[data-case]')];
      function setCase(button, syncUrl) {
        const example = document.getElementById(button.getAttribute('aria-controls'));
        const service = new URL(example.querySelector('a').href).searchParams.get('service');
        followTopic(service);
        if (syncUrl) {
          const now = new URL(location.href);
          now.searchParams.set('service', service);
          history.replaceState(history.state, '', now);
        }
      }
      const chosen = buttons.find(b => ['#case-', '#question-'].some(p => location.hash === p + b.dataset.case))
        || buttons.find(b => b.dataset.case === url.searchParams.get('decision'));
      if (chosen) {
        setCase(chosen, false);
        if (location.hash === '#decision-process') {
          document.getElementById(chosen.getAttribute('aria-controls')).querySelector('.walkthrough').open = true;
        }
      }
      choices.addEventListener('click', event => {
        const b = event.target.closest('[data-case]');
        if (b) setCase(b, true);
      });
    }
    return;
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
  const shortcut = $('.tax-shortcut');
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
    const compare = $('.variants');
    if (compare) {
      const target = new URL(compare.href);
      target.searchParams.set('service', key);
      compare.href = target.href;
    }
    for (const link of document.querySelectorAll('.book-call .btn, .team-call, #consultation .btn')) {
      link.setAttribute('aria-label', link.textContent + ' about ' + service.subject);
    }
    put('.assurance', service.subject === 'your taxes'
      ? 'We can work alongside your accountant and advisor. We’ll look at how a decision you make today could affect future tax bills.'
      : 'You can ask for a second opinion whether you manage your money yourself or already have an advisor.');
    const tab = controls.find(button => button.dataset.service === key);
    index = controls.indexOf(tab);
    put('#conversation .eyebrow', tab.dataset.topic);
    put('#questions-heading', ...emphasis(service.heading));
    list.replaceChildren(...service.questions.map(makeQuestion));
    put('#conversation .talk-link', 'Book a free intro call →');
    put('.plan-question', ...emphasis(service.plan));
    put('#bucket-example', service.bucket);
    put('.plan-test', service.test);
    guide.href = plan + service.guide[0].replace('#', '&service=' + key + '#');
    // Start at the beginning of the guide, with the relevant example selected further down.
    for (const link of document.querySelectorAll('a[href^="' + plan + '"]')) {
      if (!link.hash) link.href = plan + guide.search;
    }
    put('#decision a', service.guide[1] + ' →');
    put('#advisors-heading', ...emphasis(service.team));
    put('.team-invitation', service.teamIntro);
    titles.replaceChildren(...(key === 'taxes' ? [...books].reverse() : books));
    put('#example-topic', service.exampleTopic);
    put('#choice-now', service.example[0]);
    put('#choice-later', service.example[1]);
    put('#choice-result', service.example[2]);
    put('#next-step-heading', ...emphasis(service.close));
    put('.closing-question', service.invitation);
    put('#revisit', service.ongoing);
    const learning = new URL(learn + service.resource[0], location.href);
    learning.searchParams.set('service', key);
    resource.href = learning.pathname + learning.search + learning.hash;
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
    const taxes = controls[index].dataset.service === 'taxes';
    shortcut.textContent = taxes ? 'Retirement' : 'Taxes';
    shortcut.setAttribute('aria-label', taxes ? 'Show retirement questions' : 'Show questions about taxes and Roth conversions');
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
    if (dialog.open) dialog.close();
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
  shortcut.addEventListener('click', () => {
    finishTyping();
    choose(selection === 'taxes' ? 'retirement-planning' : 'taxes');
  });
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

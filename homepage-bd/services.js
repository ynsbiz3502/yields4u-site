// Only an explicit choice follows the reader through BD and onto its booking page.
(() => {
  const services = {
    'retirement-planning': {
      hero: "We’ll use your numbers to show you what we’d change, what we’d leave alone and why.",
      subject: 'retirement',
      exampleTopic: "Retirement spending",
      defaultQuestion: 'spending',
      guideExample: "What have you been putting off? Say it’s a trip. We’d compare going this year with waiting and see what you’d still have for later.",
      bucket: "Could the first bucket cover the trip and still leave enough for your bills?",
      test: "If you spent more this year, could you still afford help at home later?",
      caseId: 'trip',
      teamIntro: 'Maybe you’re wondering if you can stop working. Maybe you already have and still think twice about spending what you saved. Our advisors will sit down with you and work through the numbers.',
      close: ['Let’s talk about', 'what you’ve been putting off.'],
      invitation: 'Maybe you’re deciding when to stop working. Maybe you retired years ago and still hesitate to spend. Either is a good place to start.',
      start: 'What would you like to do if you knew you had enough? We’ll start there, whether you’re planning for retirement or already retired.',
      ongoing: "Maybe last year you were comfortable waiting. This year, you’d rather go while everyone can still make the trip. What would that change for you?",
      resource: ['retirement-spending/', 'Explore retirement spending']
    },
    investments: {
      hero: "We’ll look at how long you could pay your bills without selling investments when prices are down.",
      subject: 'your investments',
      exampleTopic: "Investments",
      defaultQuestion: 'market-drop',
      guideExample: "My electric bill is due Friday. What if the market drops Thursday?",
      bucket: "How long could the first two cover your bills without selling stocks at a loss?",
      test: "What if the market recovered sooner than we thought? Would you have too much in cash?",
      caseId: 'market',
      teamIntro: 'Show us what you own and tell us what you’re thinking of changing. We’ll walk through what that change could do for you. If we’d leave things alone, we’ll tell you.',
      close: ['Want a second opinion', 'on your investments?'],
      invitation: 'Tell us what you’re thinking of changing and why. You’re welcome to keep managing your own accounts.',
      start: 'Tell us what you’d like a second opinion on. You can keep managing your investments yourself.',
      ongoing: "When the market rebounds, should you put some of the gains back into your spending account? We can revisit that with you, too.",
      resource: ['retirement-risks/#down-market', 'Explore market risk in retirement']
    },
    taxes: {
      hero: "We’ll compare what you’d pay in taxes now with what you might save down the road.",
      subject: 'your taxes',
      exampleTopic: "Roth conversions",
      defaultQuestion: 'roth-conversion',
      guideExample: "Say a conversion looks good on paper. Which account would you use to pay the tax?",
      bucket: "Would paying the tax leave you short in the first bucket?",
      test: "If your tax rate fell, would we still recommend converting?",
      caseId: 'roth',
      teamIntro: 'Our advisors look at your taxes, income and investments together. If you already work with an accountant, we can help you decide what to ask before your next meeting.',
      close: ['Which tax decision', 'are you weighing?'],
      invitation: 'A Roth conversion? A withdrawal? Start with the decision that’s on your mind. You don’t need to dig out your tax returns for the intro call.',
      start: 'Tell us which tax decision you’re weighing, even if you’re still figuring out what to ask. You can leave the tax returns in the drawer.',
      ongoing: "A Roth conversion might make sense this year. Next year, it might not. We can revisit it with you before year-end, while there’s still time to act.",
      resource: ['retirement-taxes/', 'Explore retirement tax planning']
    },
    income: {
      hero: "We’ll work out what you could pay yourself each month after taxes and how long your savings could last.",
      subject: 'retirement income',
      exampleTopic: "Retirement income",
      defaultQuestion: 'social-security',
      guideExample: "We’d put the two monthly checks side by side. Then we’d look at what you’d have to take out of savings while you wait for the larger one.",
      bucket: "Which bucket could cover the gap until Social Security starts?",
      test: "If the market fell while you waited, which account would cover your bills?",
      caseId: 'social-security',
      teamIntro: 'Start with an ordinary month. What comes in? What goes out? Our advisors will help you work out which account could cover the difference and what you’d keep after taxes.',
      close: ['Let’s talk about', 'your retirement paycheck.'],
      invitation: 'Whether you’re about to get your last paycheck or already drawing from savings, tell us which part of paying yourself feels uncertain.',
      start: 'Tell us about the income question you’re working through. We can start with Social Security, withdrawals or simply how to pay yourself each month.',
      ongoing: "When Social Security starts, you might need less from your savings. We can look at which withdrawals to change and how that affects your taxes.",
      resource: ['the-321-retirement-plan/#buckets', 'See where retirement income can come from']
    },
    insurance: {
      hero: "We’ll look at what you need your life insurance or annuity to do for you today.",
      subject: 'life insurance or annuities',
      exampleTopic: "Life insurance and annuities",
      defaultQuestion: 'annuity',
      guideExample: "Suppose the roof needs replacing. Where would the money come from?",
      bucket: "After buying an annuity, how much would you still have in the first two buckets?",
      test: "What if you needed a large sum sooner than you expected?",
      caseId: 'annuity',
      teamIntro: 'Whether you’ve had it for years or you’re thinking of buying it, our advisors will walk you through what it covers, what it costs and what else you could do with that money.',
      close: ['Want a second opinion', 'before you decide?'],
      invitation: 'Maybe someone recommended an annuity. Maybe you’re wondering whether to keep your life insurance. Tell us what’s giving you pause.',
      start: 'Tell us what prompted your question, whether it’s about something you own or something you’ve been offered. You don’t have to buy a policy or an annuity to work with us.',
      ongoing: "The people who counted on your income years ago may be supporting themselves today. We can check whether your life insurance or annuity still does what you need it to do.",
      resource: ['retirement-risks/#longevity', 'Explore how to plan for a longer retirement']
    },
    health: {
      hero: "We’ll look at what care could cost where you live and how you’d pay for it.",
      subject: 'paying for care',
      exampleTopic: "Care at home",
      defaultQuestion: 'home-care',
      guideExample: "We’d start with a few hours of help each week. How much would your income cover? Which account could cover the rest?",
      bucket: "Which bucket would pay for help this month? What if you need it for years?",
      test: "Could you still afford help if the hourly cost went up?",
      caseId: 'care',
      teamIntro: 'What would help you stay in your own home? Our advisors will start there. Then we’ll talk through what that help might cost and where the money could come from.',
      close: ['Let’s talk about', 'the help you’d want.'],
      invitation: 'You can start with what you’d like to keep doing on your own.',
      start: 'Tell us what you’d like to plan for, from occasional help at home to longer-term care. We’ll focus on how you might pay for it.',
      ongoing: "What you need help with can change. We can look again at the cost, where the money would come from and what you want to keep doing yourself.",
      resource: ['retirement-risks/#care', 'Explore the financial side of aging']
    },
    legacy: {
      hero: "We’ll walk through what someone would need to know if they had to step in for you tomorrow.",
      subject: 'your loved ones',
      exampleTopic: "Loved ones",
      defaultQuestion: 'first-month',
      guideExample: "We’d compare the income you have together with what would still come in. Then we’d check what your spouse might pay in taxes and which bills would stay the same.",
      bucket: "Would the person stepping in know which bucket pays the bills?",
      test: "If one income stopped, what would change for the person who depends on you?",
      caseId: 'family',
      teamIntro: 'If someone had to step in tomorrow, would they know which bills to pay and where to find the money? Our advisors can help you make that first month a little easier for them.',
      close: ['Tell us who', 'you’re thinking about.'],
      invitation: 'You may be thinking about a gift today or the bills someone would face without you. Bring whichever question matters most to you.',
      start: 'Who are you thinking about, and what would you like to make easier for them? We can start there.',
      ongoing: "People move. Accounts change. We can revisit who you want to help, who you’d like to step in and whether the instructions you left still match your wishes.",
      resource: ['family/', 'Explore planning for loved ones']
    }
  };

  const decisions = {
    'retirement-date': {
      hero: "We’ll show you what another year of work could add to your monthly income after taxes.",
      service: "retirement-planning",
      topic: "Your retirement date",
      plan: ["Do I need to work", "the whole year?"],
      example: ["Say another six months on the job would pay off your mortgage.", "We’d compare retiring then with working another six months. How much more could you spend each month if you stayed?"],
      guideExample: "Let’s say you retire this December. How would you cover next year’s bills?",
      bucket: "What would cover your first year without a paycheck?",
      test: "What if you stopped working six months sooner than you planned?",
      ongoing: "Your employer offers you a shorter workweek. We can compare that smaller paycheck with retiring now and working full time another year.",
      invitation: "Tell us when you’d like to stop working and what’s keeping you from picking a date."
    },
    'spending': {
      hero: "We’ll look at what you’ve been putting off and what you’d have left for later if you did it this year.",
      service: "retirement-planning",
      topic: "Retirement spending",
      plan: ["What if I want to go", "every year?"],
      example: ["Maybe you’ve saved enough for the trip. What you’d really like is to spend every winter there.", "We’d see what that would leave for the care you may want later."],
      guideExample: "Think of something you’ve put off until next year. Maybe it’s a trip you’ve talked about for years.",
      bucket: "Could your first bucket cover the trip and the bills back home?",
      test: "What if you needed help at home sooner than you expected?",
      ongoing: "Last year it was easy to put off the trip. Now everyone can go. We can look at what’s changed since you last ran the numbers.",
      invitation: "Tell us what you’ve been putting off and what you want to be sure you’ll still have enough for."
    },
    'retire-before-benefits': {
      hero: "We’ll look at what could pay your bills between your last paycheck and your first Social Security check.",
      service: "retirement-planning",
      topic: "Retiring before Social Security",
      plan: ["What if my investments are down", "when I retire?"],
      example: ["You might have enough saved to wait for Social Security.", "We’d check which bills you could pay without selling investments while prices are down."],
      guideExample: "Retiring and starting Social Security are two separate decisions.",
      bucket: "Which bucket could cover the months before benefits begin?",
      test: "What if the market fell during that gap?",
      ongoing: "Once your first benefit arrives, you might need a smaller withdrawal. We can revisit how much to take and from which account.",
      invitation: "Tell us when you’d like to retire and when you’re thinking of starting Social Security."
    },
    'unexpected-retirement': {
      hero: "We’ll work out what you’d have coming in if you had to stop working sooner than you planned.",
      service: "retirement-planning",
      topic: "Leaving work sooner",
      plan: ["Do I have to decide", "right now?"],
      example: ["Losing a paycheck doesn’t mean you’ve decided to retire.", "We’d see how long you could cover your bills while you decide whether you want another job."],
      guideExample: "We’d start with next month’s bills, including what it would cost to replace any health coverage you’d lose.",
      bucket: "How long could the first two buckets carry you?",
      test: "What if a new job took longer to find?",
      ongoing: "You might go back to work part time or decide you’re done. We can look at how either choice changes what you need from savings.",
      invitation: "Tell us what changed at work and which bills you’re most concerned about."
    },
    'roth-conversion': {
      hero: "We’ll compare the tax you’d pay to convert now with what you or your family might save later.",
      service: "taxes",
      topic: "Roth conversions",
      plan: ["What else were you counting on", "that money for?"],
      example: ["Say you’d set it aside to live on until Social Security starts. If it goes to taxes, what pays the bills?", "That’s when we’d look at converting less or waiting."],
      guideExample: "Say a conversion looks good on paper. Which account would you use to pay the tax?",
      bucket: "Would paying the tax leave you short in the first bucket?",
      test: "If your tax rate fell, would we still recommend converting?",
      ongoing: "A conversion might make sense this year. Next year, it might not. We can look at your income again before you make another decision.",
      invitation: "Tell us what got you thinking about a Roth conversion. You can leave the tax returns in the drawer."
    },
    'account-order': {
      hero: "We’ll show you how much you’d need to take from each account to end up with the same amount after taxes.",
      service: "taxes",
      topic: "Choosing an account",
      plan: ["I can pay for the car.", "What pays me next month?"],
      example: ["Suppose you buy the car out of the same account you use for monthly expenses.", "We’d check when you’d have to refill it and what you’d have to sell."],
      guideExample: "Suppose the car needs replacing. You could take the money from your IRA or sell investments in another account.",
      bucket: "Which account could refill what you spent on the car?",
      test: "Would we use the same account in a year with less income?",
      ongoing: "After a large withdrawal, we can revisit the rest of your year’s income and see whether the next withdrawal should come from somewhere else.",
      invitation: "Tell us what you’re planning to pay for and which accounts you’re weighing."
    },
    'required-withdrawals': {
      hero: "We’ll compare waiting until you have to take money out with starting sooner. What could each cost in taxes?",
      service: "taxes",
      topic: "Required withdrawals",
      plan: ["Do I need to", "spend it?"],
      example: ["Say your pension already covers the bills.", "We’d look at what to set aside for taxes and how much of the withdrawal you might want to reinvest."],
      guideExample: "Suppose your income already covers your bills when required withdrawals start.",
      bucket: "How much of that withdrawal would you use soon?",
      test: "What if your required withdrawal were larger next year?",
      ongoing: "Your balance and your income can change from year to year. We can revisit what to spend, what to set aside for tax and what to reinvest.",
      invitation: "Tell us when you expect your withdrawals to start, or what surprised you about the last one."
    },
    'year-end': {
      hero: "We’ll look at what changed this year and which tax decisions can wait until January.",
      service: "taxes",
      topic: "Year-end tax planning",
      plan: ["The bill is due in January.", "When should I take the money out?"],
      example: ["Say you’re retiring in December. Next year you won’t have a paycheck.", "We’d compare the tax on the same IRA withdrawal in each year."],
      guideExample: "Suppose you need money early next year. Would you take it out in December or January?",
      bucket: "Would your spending money last until January?",
      test: "What if next year’s income turns out to be higher?",
      ongoing: "A bonus, a sale or a change in work plans can change the comparison. We can look again while you still have choices this year.",
      invitation: "Tell us what changed this year and what you’re hoping to sort out before December ends."
    },
    'market-drop': {
      hero: "We’ll check how long you could cover your bills without selling investments while prices are down.",
      service: "investments",
      topic: "A down market",
      plan: ["My electric bill is due Friday.", "What if the market drops Thursday?"],
      example: ["The bill’s the same. You might have to sell more shares to pay it.", "We’d check what you could use instead and how long it would last."],
      guideExample: "My electric bill is due Friday. What if the market drops Thursday?",
      bucket: "How long could the first two cover your bills without selling stocks?",
      test: "What if the market stayed down longer than you expected?",
      ongoing: "When the market recovers, should you use some of the gains to refill your spending account? We can look at that together, too.",
      invitation: "Tell us which expenses you’d want to keep covering even in a bad year."
    },
    'investment-risk': {
      hero: "We’ll look at how much your savings may need to grow to keep up with the cost of living.",
      service: "investments",
      topic: "Investment risk",
      plan: ["How much of my cash", "is really available?"],
      example: ["Say you’ve set aside a year’s expenses in cash. You’re also counting on it for a new roof.", "We’d subtract the roof. How many months would you have left?"],
      guideExample: "A larger cash cushion might let you ride out a downturn. It could also leave less of your savings invested for growth.",
      bucket: "Which dollars could you leave invested for years?",
      test: "What if prices rose faster than your income?",
      ongoing: "If your pension starts covering more of your bills, you may want a different mix. We can revisit how much you need within reach.",
      invitation: "Tell us what worries you more about your investments today, a drop in value or missing out on growth."
    },
    'advisor-fees': {
      hero: "We’ll go through what you’re paying for and which decisions you’re still left to make on your own.",
      service: "investments",
      topic: "Advisor fees",
      plan: ["Am I paying for help", "I’m not using?"],
      example: ["Suppose you’re figuring out your withdrawals yourself.", "Before you pay someone else for a second opinion, we’d check whether that’s part of what you already pay for."],
      guideExample: "Suppose you need to take money out next month. Who’s helping you choose the account and check the tax bill?",
      bucket: "Who decides when to refill your spending money?",
      test: "If your needs changed, would the same service still be worth the fee?",
      ongoing: "Maybe you wanted help choosing investments when you hired your advisor. Now you need help drawing income. We can revisit what you want someone to handle.",
      invitation: "Tell us what you expected your fee to cover and which decisions you’re still making on your own."
    },
    'second-opinion': {
      hero: "We’ll give you a second opinion on the decision you’re weighing. You can keep managing your investments.",
      service: "investments",
      topic: "Managing your own investments",
      plan: ["What if I sell", "just enough for this year?"],
      example: ["Say you’re selling investments to cover three years of bills.", "We’d compare the taxes on one sale with spreading the sales out. What if prices fell between sales?"],
      guideExample: "Say you’re thinking of selling an investment to cover a few years of bills.",
      bucket: "How much cash would you like before making another sale?",
      test: "What if you needed the money sooner?",
      ongoing: "One year you might want a second opinion on a sale. Another year you may want help deciding what to keep. We can take each question as it comes.",
      invitation: "Tell us which decision you’d like another set of eyes on. You can keep managing your accounts."
    },
    'monthly-income': {
      hero: "We’ll start with your monthly bills and the ones you only pay once a year. How much would your savings need to cover?",
      service: "income",
      topic: "Your retirement paycheck",
      plan: ["What happens the month", "the insurance bill comes due?"],
      example: ["Say you retire in January and your annual premium is due in March.", "Putting aside a twelfth each month won’t cover that first bill. What do you need on day one?"],
      guideExample: "Start with an ordinary month. Now add the expenses that make some months anything but ordinary.",
      bucket: "Which bucket would cover the annual insurance bill?",
      test: "What if your monthly expenses went up?",
      ongoing: "When a loan ends or a new expense starts, we can revisit the amount you pay yourself and where the money comes from.",
      invitation: "Tell us what you’d like to see landing in your checking account each month."
    },
    'social-security': {
      hero: "We’ll compare the bigger check you could get by waiting with the savings you’d use in the meantime.",
      service: "income",
      topic: "Social Security",
      plan: ["How much of that bigger check", "would I keep?"],
      example: ["Say waiting lets you take less from your IRA later.", "For each starting date, we’d add up both sources of income and see what you’d keep after taxes."],
      guideExample: "We’d put the two monthly checks side by side.",
      bucket: "Which bucket could cover the gap until benefits start?",
      test: "What if the market fell while you waited?",
      ongoing: "Once Social Security starts, we can look at whether to reduce your withdrawals and what that might do to your taxes.",
      invitation: "Tell us when you’re thinking of claiming benefits and what makes you hesitate."
    },
    'monthly-withdrawals': {
      hero: "We’ll compare ways to cover the same bills and show you what each would leave invested for later.",
      service: "income",
      topic: "Monthly withdrawals",
      plan: ["Will the money get there", "in time?"],
      example: ["Your mortgage is due on the first. Your pension arrives on the fifteenth.", "We’d check the dates before increasing your monthly withdrawal. Moving one deposit might do it."],
      guideExample: "We’d start with the deposit you need each month and see what’s already coming in.",
      bucket: "Where would the next few deposits come from?",
      test: "What if one of those accounts fell in value?",
      ongoing: "When a CD matures or a pension starts, we can check whether the same accounts should still fund your monthly deposit.",
      invitation: "Tell us how you’re paying yourself now and which withdrawal you’re unsure about."
    },
    'rising-costs': {
      hero: "We’ll look at which parts of your income could rise with your bills and how you could cover the difference.",
      service: "income",
      topic: "Rising costs",
      plan: ["Which bills are about to", "go away?"],
      example: ["Groceries and insurance cost more, but your last car payment is in June.", "We’d see how much extra you need now and whether you’ll still need it in July."],
      guideExample: "Suppose your grocery and insurance bills both go up. Which part of your income could go up with them?",
      bucket: "What could refill the first bucket if groceries cost more?",
      test: "What if higher costs lasted several years?",
      ongoing: "We can compare what you actually spent with what you planned and decide together whether your monthly deposit needs to change.",
      invitation: "Tell us which costs have crept up and what you’d like to keep doing."
    },
    'annuity': {
      hero: "We’ll compare an annuity’s monthly check with what you could draw from savings. How much cash would you still have on hand?",
      service: "insurance",
      topic: "Annuity income",
      plan: ["What if I need", "a new roof?"],
      example: ["The roofer wants a deposit on Monday.", "We’d check what you could get out of the annuity by then, what it might cost and what other money you could use."],
      guideExample: "Suppose the roof needs replacing. Where would the money come from?",
      bucket: "How much cash would still be within reach?",
      test: "What if a large expense came up next year?",
      ongoing: "Your regular income and your bills can both change. We can look at how the payments fit and what choices the contract still gives you.",
      invitation: "Tell us what you want an annuity to do for you. You don’t have to buy one to work with us."
    },
    'life-policy': {
      hero: "We’ll look at who depends on your income today and what your policy would do for them.",
      service: "insurance",
      topic: "Keeping a life insurance policy",
      plan: ["Who would pay for", "the things I do for free?"],
      example: ["Maybe you look after a grandchild while their parents work.", "We’d count what it would cost to replace that help when we look at how much coverage you still need."],
      guideExample: "Think back to what you wanted the insurance to cover. Maybe the mortgage is paid off, but someone still counts on your income.",
      bucket: "Could savings cover the expenses you bought the policy for?",
      test: "What if the cost of keeping the policy went up?",
      ongoing: "As people become more independent or take on new responsibilities, we can revisit what the policy is still doing for them.",
      invitation: "Tell us why you bought the policy and what’s changed since then."
    },
    'life-income': {
      hero: "We’ll compare the income your family would lose with the bills they’d still have to pay.",
      service: "insurance",
      topic: "Life insurance and family income",
      plan: ["Could they afford", "to take time off?"],
      example: ["Say someone in your family would need a few months away from work.", "We’d include their missing paychecks when we see how long the insurance money could last."],
      guideExample: "We’d start with the bills that would still arrive and the income that would keep coming in.",
      bucket: "What would cover the first few months of bills?",
      test: "What if someone needed to take time off work?",
      ongoing: "When a mortgage ends or someone starts earning their own income, we can check whether the same amount of coverage still fits.",
      invitation: "Tell us who counts on your income and what you’d want covered for them."
    },
    'annuity-change': {
      hero: "We’ll check what it would cost to switch annuities and which benefits you might give up.",
      service: "insurance",
      topic: "Changing an annuity",
      plan: ["What if I need the money", "a year from now?"],
      example: ["Say both annuities offer the same monthly income.", "We’d compare what you could withdraw next year under each contract and whether doing so would change your future checks."],
      guideExample: "We’d start with the contract you have. What does it promise, what are you paying and when can you get to your money?",
      bucket: "Which savings would still be available right away?",
      test: "What if you needed cash before the new contract allowed for it?",
      ongoing: "When a charge expires or payments are about to start, we can go over the choices still open to you.",
      invitation: "Tell us what you have now and what someone suggested you change."
    },
    'home-care': {
      hero: "We’ll look at what help at home costs where you live and what you’d have left for everyday expenses.",
      service: "health",
      topic: "Help at home",
      plan: ["What if I only need", "an hour a day?"],
      example: ["You might need help getting ready in the morning.", "We’d check whether the agency charges for a minimum number of hours per visit. What would a week of mornings cost?"],
      guideExample: "We’d start with a few hours of help each week. How much would your income cover? Which account could cover the rest?",
      bucket: "Which bucket could cover a few hours of help a week?",
      test: "What if the hourly cost went up?",
      ongoing: "The help you want may change over time. We can revisit what it costs and what you want to keep doing on your own.",
      invitation: "Tell us what you’d like to keep doing at home and where a little help would make a difference."
    },
    'living-alone': {
      hero: "We’ll talk through who you could call, what help you’d like to hire and how you’d pay for it.",
      service: "health",
      topic: "Planning on your own",
      plan: ["Who’s next", "on my list?"],
      example: ["Suppose the person you’d call first is out of town.", "We’d work out who could fill in and how you’d pay for help on short notice."],
      guideExample: "You might have someone you trust to make calls but prefer to hire someone to help at home.",
      bucket: "What money could you reach on short notice?",
      test: "What if the person you usually call was unavailable?",
      ongoing: "People move and schedules change. We can revisit your list of contacts and what you’d want to pay for yourself.",
      invitation: "Tell us what you want to be able to handle independently."
    },
    'long-term-care': {
      hero: "We’ll compare the cost of a few hours of help a week with the cost of daily care.",
      service: "health",
      topic: "Long-term care",
      plan: ["What would pay for", "the first few months?"],
      example: ["Say you have long-term care insurance. When would it start paying?", "We’d check the policy and see how you’d cover any bills that come due before then."],
      guideExample: "We’d compare the cost of occasional help with what daily care could cost where you live.",
      bucket: "How would you cover the first month of extra care?",
      test: "What if you needed that help for several years?",
      ongoing: "When care needs change, we can look again at your income, any coverage you have and what you’d draw from savings.",
      invitation: "Tell us what kind of help you’re planning for and which costs concern you most."
    },
    'family-care': {
      hero: "We’ll work out what it would take to pay for care yourself, even if you need it sooner than expected.",
      service: "health",
      topic: "Planning for care",
      plan: ["Can my family come over", "just to visit?"],
      example: ["Maybe you’d like to have lunch together without spending the afternoon running errands.", "We’d look at what it would cost to have someone else handle the errands."],
      guideExample: "Think about the things you’d prefer to hire someone to do. It might be driving, meals or help getting around the house.",
      bucket: "How much would you want available to pay for help now?",
      test: "What if family couldn’t be there on short notice?",
      ongoing: "As your needs and your family’s schedules change, we can revisit what you’d like to arrange and what you’d like to pay for.",
      invitation: "Tell us what you’d prefer to handle without asking family for help."
    },
    'first-month': {
      hero: "We’ll walk through the first month with you. Which bills would come due? Who could pay them, and how?",
      service: "legacy",
      topic: "Your loved ones",
      plan: ["What if the bills", "come by email?"],
      example: ["Say your electric bill is due Friday. The only reminder is in your inbox.", "We’d check what’s on autopay and how someone else would know what still needs paying."],
      guideExample: "Start with the first month. Which bills would come due? Which deposits would keep coming in?",
      bucket: "Would they know which account pays the bills?",
      test: "What if the person you had in mind couldn’t help?",
      ongoing: "As accounts and people change, we can make sure your instructions still match the way you want things handled.",
      invitation: "Tell us who you’d like to make things easier for."
    },
    'survivor-income': {
      hero: "We’ll look at what income would continue and how the people you love could cover the rest of their bills.",
      service: "legacy",
      topic: "Income for loved ones",
      plan: ["What if the next check", "comes a month late?"],
      example: ["The mortgage is still due on the first.", "We’d check which money your loved ones could use while they wait for a benefit or an insurance payment."],
      guideExample: "We’d compare the income your household receives today with what would continue for the people who rely on you.",
      bucket: "What could pay the bills while income changes?",
      test: "Would there still be enough if one income stopped sooner?",
      ongoing: "When a benefit starts or an expense changes, we can look again at what the people you love would have to live on.",
      invitation: "Tell us whose income you’re concerned about and what you’d want them to be able to keep doing."
    },
    'gifts': {
      hero: "We’ll show you what a gift today could leave you for your own expenses and care later on.",
      service: "legacy",
      topic: "Helping family now",
      plan: ["Would a smaller gift", "help just as much?"],
      example: ["Say someone you love is saving for a down payment. How much are they short?", "We’d see what covering just that difference would leave for your own plans."],
      guideExample: "Suppose someone you love could use a hand with a down payment.",
      bucket: "Which money could you give without using next year’s spending money?",
      test: "What if you needed help at home a year from now?",
      ongoing: "A gift that felt too large last year may look different once a loan is paid off. We can revisit the timing and the amount.",
      invitation: "Tell us who you’d like to help and what you want to keep available for yourself."
    },
    'inheritance': {
      hero: "We’ll look at what the people you name on each account could keep after taxes.",
      service: "legacy",
      topic: "Taxes on an inheritance",
      plan: ["I split everything equally.", "Will they keep equal amounts?"],
      example: ["Say one person gets your IRA and another gets your savings account.", "We’d compare what each might keep after taxes. Is that the split you had in mind?"],
      guideExample: "Say one person inherits an IRA and the other receives money from a savings account.",
      bucket: "Which savings do you still expect to use yourself?",
      test: "What if you needed more of that money for your own care?",
      ongoing: "As balances and family circumstances change, we can revisit who’s listed and what you’d like to review with your attorney.",
      invitation: "Tell us what you’d like to leave your loved ones and what you’d like them to understand."
    }
  };

  const $ = selector => document.querySelector(selector);
  const url = new URL(location.href);
  const requested = url.searchParams.get('service');
  const question = url.searchParams.get('question');
  const initialQuestion = Object.hasOwn(decisions, question) &&
    (!requested || decisions[question].service === requested) ? question : null;
  const start = initialQuestion ? decisions[initialQuestion].service :
    Object.hasOwn(services, requested) ? requested : null;

  function setTopic(target, service, slug) {
    target.searchParams.set('service', service);
    if (slug) target.searchParams.set('question', slug);
    else target.searchParams.delete('question');
  }
  const home = '/yields4u-site/homepage-bd/';
  const plan = '/yields4u-site/homepage-bd/the-321-retirement-plan/';
  const learn = '/yields4u-site/homepage-bd/';

  function emphasis([first, last]) {
    const em = document.createElement('em');
    em.textContent = last;
    return [first + ' ', em];
  }

  // Keep each topic on the BD site. The scheduling link only identifies this draft.
  function connect(service, slug) {
    for (const a of document.querySelectorAll('a[href^="' + home + '"]')) {
      const target = new URL(a.href);
      if (a.hasAttribute('data-fixed-topic')) continue;
      setTopic(target, service, slug);
      if (target.pathname === plan) target.searchParams.set('decision', services[service].caseId);
      a.href = target.pathname + target.search + target.hash;
    }
  }

  if (!document.body.classList.contains('option-bd') && !document.body.classList.contains('intro-page')) {
    // A visitor may switch decisions after arriving from a personalized example.
    // Leave the individual case links intact and update general calls to action.
    const choices = document.querySelector('.choose-example');
    const generic = [...document.querySelectorAll('a[href^="' + home + '"]')]
      .filter(a => !new URL(a.href).searchParams.has('service') && !a.closest('article[id^="case-"]'));
    const application = $('#plan-application');
    function followTopic(service) {
      const slug = service === start ? initialQuestion : null;
      for (const a of generic) {
        const target = new URL(a.href);
        setTopic(target, service, slug);
        a.href = target.pathname + target.search + target.hash;
      }
      // Return to the reader’s question once the guide has explained the buckets and stress test.
      if (application) {
        const detail = slug ? decisions[slug] : services[service];
        $('#application-topic').textContent = detail.topic || detail.exampleTopic;
        $('#application-example').textContent = detail.guideExample;
        $('#bucket-example').textContent = detail.bucket;
        $('.plan-test').textContent = detail.test;
        application.hidden = false;
        $('.closing-thought').hidden = true;
      }
    }
    if (initialQuestion) {
      // The plan page also copies a case's booking link into the final invitation.
      for (const a of document.querySelectorAll('a[href^="' + home + 'book-a-call/"]')) {
        const target = new URL(a.href);
        if (target.searchParams.get('service') !== start) continue;
        target.searchParams.set('question', initialQuestion);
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
          setTopic(now, service, service === start ? initialQuestion : null);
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
      $('#call-start').textContent = initialQuestion ? decisions[initialQuestion].invitation : data.start;
      connect(start, initialQuestion);
    }
    return;
  }

  const list = $('#service-questions');
  const titles = $('.titles');
  const books = Array.from(titles.children);
  const resource = $('#learn .text-link:last-child');
  const browse = $('#browse-questions');
  const groups = [...list.querySelectorAll('[data-area]')];
  const rows = [...list.querySelectorAll('details[data-question]')];
  let expanded = false;
  let current = null;

  function put(selector, ...content) {
    $(selector).replaceChildren(...content);
  }

  function personalize(key, slug = null) {
    const service = services[key];
    const detail = slug ? decisions[slug] : service;
    current = slug;
    connect(key, slug);
    const compare = $('.variants');
    if (compare) {
      const target = new URL(compare.href);
      setTopic(target, key, slug);
      compare.href = target.href;
    }
    for (const link of document.querySelectorAll('.book-call .btn, .plan-call, .team-call, #consultation .btn')) {
      link.setAttribute('aria-label', link.textContent + ' about ' + service.subject);
    }
    put('#hero-example', detail.hero);
    const { plan: followUp, example } = decisions[slug || service.defaultQuestion];
    put('.plan-question', ...emphasis(followUp));
    put('.team-invitation', service.teamIntro);
    titles.replaceChildren(...(key === 'taxes' || slug === 'inheritance' ? [...books].reverse() : books));
    put('#example-topic', slug ? detail.topic : service.exampleTopic);
    $('#example-topic').hidden = false;
    put('#choice-now', example[0]);
    put('#choice-later', example[1]);
    put('#next-step-heading', ...emphasis(slug ? ['Sometimes it helps to', 'talk things through.'] : service.close));
    put('.closing-question', detail.invitation);
    put('#revisit', detail.ongoing);
    const learning = new URL(learn + service.resource[0], location.href);
    setTopic(learning, key, slug);
    resource.href = learning.pathname + learning.search + learning.hash;
    put('#learn .text-link:last-child', service.resource[1] + ' →');
  }

  // All answers are in the document. Expanding the directory doesn't select a topic.
  function displayGroups(area) {
    for (const group of groups) {
      const full = expanded || group.dataset.area === area;
      for (const row of group.querySelectorAll('details:not(:first-child)')) row.hidden = !full;
    }
    browse.setAttribute('aria-expanded', String(expanded));
    browse.textContent = expanded ? 'View fewer questions' : 'View more questions';
    browse.setAttribute('aria-label', expanded ? 'View fewer questions, one per topic' : 'View more questions, show all 28');
  }

  function updateAddress(key, slug) {
    const next = new URL(location.href);
    setTopic(next, key, slug);
    if (!slug || list.contains(document.getElementById(next.hash.slice(1)))) next.hash = '';
    history.replaceState(history.state, '', next);
  }

  function openAnswer(row, initial = false) {
    const slug = row.dataset.question;
    const key = decisions[slug].service;
    // Keep the question in place when rows above it close or the hero changes.
    const top = row.getBoundingClientRect().top;
    for (const other of rows) if (other !== row && other.open) other.open = false;
    displayGroups(key);
    personalize(key, slug);
    if (!initial) {
      updateAddress(key, slug);
      const delta = row.getBoundingClientRect().top - top;
      if (Math.abs(delta) > 0.5) window.scrollBy({top:delta, behavior:'instant'});
      document.dispatchEvent(new Event('yfy:question'));
    }
  }

  for (const row of rows) {
    row.querySelector('a').hidden = false;
    row.addEventListener('toggle', () => {
      if (row.open && row.dataset.question !== current) openAnswer(row);
      else if (row.open) displayGroups(decisions[current].service);
      else if (!expanded && row.dataset.question === current && row === row.parentElement.firstElementChild && !list.querySelector('details[open]')) displayGroups(null);
    });
  }
  browse.addEventListener('click', () => {
    const firstNew = rows.find(row => row.hidden);
    const top = browse.getBoundingClientRect().top;
    expanded = !expanded;
    if (!expanded) for (const row of rows) row.open = false;
    displayGroups(null);
    if (expanded && firstNew) {
      // The extra rows appear above this control, grouped by topic.
      firstNew.querySelector('summary').focus({preventScroll:true});
      const first = firstNew.parentElement.firstElementChild;
      const target = first === rows[0] && innerHeight >= 540 ? $('#conversation') : first;
      target.scrollIntoView({block:'start', behavior:'instant'});
    } else {
      window.scrollBy({top:browse.getBoundingClientRect().top - top, behavior:'instant'});
    }
  });

  const linked = rows.find(row => '#' + row.id === location.hash) ||
    rows.find(row => row.dataset.question === initialQuestion);
  if (linked) {
    linked.open = true;
    openAnswer(linked, true);
  } else {
    if (start) personalize(start);
    displayGroups(start);
  }
  list.classList.add('ready');
  browse.hidden = false;
})();

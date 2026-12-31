// Only an explicit choice follows the reader through AX and onto its booking page.
(() => {
  const services = {
    'retirement-planning': {
      subject: 'retirement',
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

  const decisions = {
    'retirement-date': {
      service: "retirement-planning",
      topic: "Your retirement date",
      plan: ["What would another year of work", "actually buy me?"],
      example: ["Let’s say you retire this December. How would you cover next year’s bills?", "Now suppose you work one more year. We’d show you what that extra year could add to your monthly income.", "Then we’d ask what you’d do with that year if you had it to yourself."],
      bucket: "What would cover your first year without a paycheck?",
      test: "What if you stopped working six months sooner than you planned?",
      ongoing: "Your employer offers you a shorter workweek. We can compare that smaller paycheck with retiring now and working full time another year.",
      invitation: "Tell us when you’d like to stop working and what’s keeping you from picking a date."
    },
    'spending': {
      service: "retirement-planning",
      topic: "Retirement spending",
      plan: ["I’ve saved for this trip.", "Why am I still hesitating?"],
      example: ["Think of something you’ve put off until next year. Maybe it’s a trip you’ve talked about for years.", "We’d look at what going now would leave for your bills and the care you may want later.", "What might you miss by waiting?"],
      bucket: "Could your first bucket cover the trip and the bills back home?",
      test: "What if you needed help at home sooner than you expected?",
      ongoing: "Last year it was easy to put off the trip. Now everyone can go. We can look at what’s changed since you last ran the numbers.",
      invitation: "Tell us what you’ve been putting off and what you want to be sure you’ll still have enough for."
    },
    'retire-before-benefits': {
      service: "retirement-planning",
      topic: "Retiring before Social Security",
      plan: ["My paycheck stops in June.", "What pays the bills in July?"],
      example: ["Retiring and starting Social Security are two separate decisions.", "We’d compare taking benefits when you stop working, if you’re eligible, with using savings while you wait.", "Which choice leaves enough for the years in between?"],
      bucket: "Which bucket could cover the months before benefits begin?",
      test: "What if the market fell during that gap?",
      ongoing: "Once your first benefit arrives, you might need a smaller withdrawal. We can revisit how much to take and from which account.",
      invitation: "Tell us when you’d like to retire and when you’re thinking of starting Social Security."
    },
    'unexpected-retirement': {
      service: "retirement-planning",
      topic: "Leaving work sooner",
      plan: ["What if my last paycheck", "came this month?"],
      example: ["We’d start with next month’s bills, including what it would cost to replace any health coverage you’d lose.", "Then we’d see how long the money you can get to now could cover those bills.", "Which decisions can wait until you’ve caught your breath?"],
      bucket: "How long could the first two buckets carry you?",
      test: "What if a new job took longer to find?",
      ongoing: "You might go back to work part time or decide you’re done. We can look at how either choice changes what you need from savings.",
      invitation: "Tell us what changed at work and which bills you’re most concerned about."
    },
    'roth-conversion': {
      service: "taxes",
      topic: "Roth conversions",
      plan: ["Which account would I use", "to pay the tax?"],
      example: ["Say a conversion looks good on paper. What else were you counting on that money for?", "If you needed it next year, would we still recommend converting today?", "Sometimes we’d wait. Sometimes we’d convert less. We’ll show you why."],
      bucket: "Would paying the tax leave you short in the first bucket?",
      test: "If your tax rate fell, would we still recommend converting?",
      ongoing: "A conversion might make sense this year. Next year, it might not. We can look at your income again before you make another decision.",
      invitation: "Tell us what got you thinking about a Roth conversion. You can leave the tax returns in the drawer."
    },
    'account-order': {
      service: "taxes",
      topic: "Choosing an account",
      plan: ["I need the same amount either way.", "Does the account matter?"],
      example: ["Suppose the car needs replacing. You could take the money from your IRA or sell investments in another account.", "We’d compare how much you’d have to take out of each to cover the car and any taxes.", "What would each choice leave invested for later?"],
      bucket: "Which account could refill what you spent on the car?",
      test: "Would we use the same account in a year with less income?",
      ongoing: "After a large withdrawal, we can revisit the rest of your year’s income and see whether the next withdrawal should come from somewhere else.",
      invitation: "Tell us what you’re planning to pay for and which accounts you’re weighing."
    },
    'required-withdrawals': {
      service: "taxes",
      topic: "Required withdrawals",
      plan: ["What if I have to take out", "more than I need?"],
      example: ["Suppose your income already covers your bills when required withdrawals start.", "We’d compare waiting with taking some money out earlier, including what each choice might cost in taxes.", "If you won’t need the money right away, what should it do for you?"],
      bucket: "How much of that withdrawal would you use soon?",
      test: "What if your required withdrawal were larger next year?",
      ongoing: "Your balance and your income can change from year to year. We can revisit what to spend, what to set aside for tax and what to reinvest.",
      invitation: "Tell us when you expect your withdrawals to start, or what surprised you about the last one."
    },
    'year-end': {
      service: "taxes",
      topic: "Year-end tax planning",
      plan: ["Would it matter if I waited", "until January?"],
      example: ["Suppose you need money early next year. Would you take it out in December or January?", "We’d compare the two years side by side, including income you already know is coming.", "What would you keep after taxes either way?"],
      bucket: "Would your spending money last until January?",
      test: "What if next year’s income turns out to be higher?",
      ongoing: "A bonus, a sale or a change in work plans can change the comparison. We can look again while you still have choices this year.",
      invitation: "Tell us what changed this year and what you’re hoping to sort out before December ends."
    },
    'market-drop': {
      service: "investments",
      topic: "A down market",
      plan: ["My electric bill is due Friday.", "What if the market drops Thursday?"],
      example: ["The bill hasn’t changed. But if you sell stock to pay it, you might need to sell more shares.", "We’d look at what’s in checking and where the next few years of spending could come from.", "How long could you give your investments to recover?"],
      bucket: "How long could the first two cover your bills without selling stocks?",
      test: "What if the market stayed down longer than you expected?",
      ongoing: "When the market recovers, should you use some of the gains to refill your spending account? We can look at that together, too.",
      invitation: "Tell us which expenses you’d want to keep covering even in a bad year."
    },
    'investment-risk': {
      service: "investments",
      topic: "Investment risk",
      plan: ["I’m comfortable with cash.", "Am I keeping too much?"],
      example: ["A larger cash cushion might let you ride out a downturn. It could also leave less of your savings invested for growth.", "We’d compare how long your cash could cover the bills with what higher prices might cost over time.", "How much breathing room would you like?"],
      bucket: "Which dollars could you leave invested for years?",
      test: "What if prices rose faster than your income?",
      ongoing: "If your pension starts covering more of your bills, you may want a different mix. We can revisit how much you need within reach.",
      invitation: "Tell us what worries you more about your investments today, a drop in value or missing out on growth."
    },
    'advisor-fees': {
      service: "investments",
      topic: "Advisor fees",
      plan: ["I know what I’m paying.", "What am I getting for it?"],
      example: ["Suppose you need to take money out next month. Who’s helping you choose the account and check the tax bill?", "We’d compare the work you’re paying for with what you still have to figure out yourself.", "Which of those decisions would you like help with?"],
      bucket: "Who decides when to refill your spending money?",
      test: "If your needs changed, would the same service still be worth the fee?",
      ongoing: "Maybe you wanted help choosing investments when you hired your advisor. Now you need help drawing income. We can revisit what you want someone to handle.",
      invitation: "Tell us what you expected your fee to cover and which decisions you’re still making on your own."
    },
    'second-opinion': {
      service: "investments",
      topic: "Managing your own investments",
      plan: ["Can I get a second opinion", "and still make my own trades?"],
      example: ["Say you’re thinking of selling an investment to cover a few years of bills.", "We’d compare selling now with using cash or selling a little at a time. You can make the trades yourself.", "You decide what you want help with."],
      bucket: "How much cash would you like before making another sale?",
      test: "What if you needed the money sooner?",
      ongoing: "One year you might want a second opinion on a sale. Another year you may want help deciding what to keep. We can take each question as it comes.",
      invitation: "Tell us which decision you’d like another set of eyes on. You can keep managing your accounts."
    },
    'monthly-income': {
      service: "income",
      topic: "Your retirement paycheck",
      plan: ["What do I want in checking", "on the first of the month?"],
      example: ["Start with an ordinary month. Now add the expenses that make some months anything but ordinary.", "We’d subtract the income already coming in and compare ways to cover the rest after taxes.", "Would you rather have a larger monthly deposit or set money aside for the big bills?"],
      bucket: "Which bucket would cover the annual insurance bill?",
      test: "What if your monthly expenses went up?",
      ongoing: "When a loan ends or a new expense starts, we can revisit the amount you pay yourself and where the money comes from.",
      invitation: "Tell us what you’d like to see landing in your checking account each month."
    },
    'social-security': {
      service: "income",
      topic: "Social Security",
      plan: ["If I wait for a larger check,", "what do I live on until then?"],
      example: ["We’d put the two monthly checks side by side.", "Then we’d look at what you’d have to draw from savings while you wait and what you’d keep after taxes.", "What would waiting mean for the way you live today?"],
      bucket: "Which bucket could cover the gap until benefits start?",
      test: "What if the market fell while you waited?",
      ongoing: "Once Social Security starts, we can look at whether to reduce your withdrawals and what that might do to your taxes.",
      invitation: "Tell us when you’re thinking of claiming benefits and what makes you hesitate."
    },
    'monthly-withdrawals': {
      service: "income",
      topic: "Monthly withdrawals",
      plan: ["My savings are in several places.", "Which one pays me?"],
      example: ["We’d start with the deposit you need each month and see what’s already coming in.", "Then we’d compare using one account all year with drawing a little from more than one.", "What would you keep after taxes?"],
      bucket: "Where would the next few deposits come from?",
      test: "What if one of those accounts fell in value?",
      ongoing: "When a CD matures or a pension starts, we can check whether the same accounts should still fund your monthly deposit.",
      invitation: "Tell us how you’re paying yourself now and which withdrawal you’re unsure about."
    },
    'rising-costs': {
      service: "income",
      topic: "Rising costs",
      plan: ["My pension stays the same.", "What if my bills don’t?"],
      example: ["Suppose your grocery and insurance bills both go up. Which part of your income could go up with them?", "We’d look at what you’d need from savings next year and what you’d still want invested for later.", "Which expenses would you most want to keep covering?"],
      bucket: "What could refill the first bucket if groceries cost more?",
      test: "What if higher costs lasted several years?",
      ongoing: "We can compare what you actually spent with what you planned and decide together whether your monthly deposit needs to change.",
      invitation: "Tell us which costs have crept up and what you’d like to keep doing."
    },
    'annuity': {
      service: "insurance",
      topic: "Annuity income",
      plan: ["What if I need more than", "a monthly check?"],
      example: ["Suppose the roof needs replacing. Where would the money come from?", "We’d compare a monthly check from an annuity with drawing from savings, including what you could get to in a hurry.", "Would the income be worth what you’d give up?"],
      bucket: "How much cash would still be within reach?",
      test: "What if a large expense came up next year?",
      ongoing: "Your regular income and your bills can both change. We can look at how the payments fit and what choices the contract still gives you.",
      invitation: "Tell us what you want an annuity to do for you. You don’t have to buy one to work with us."
    },
    'life-policy': {
      service: "insurance",
      topic: "Keeping a life insurance policy",
      plan: ["I bought this policy years ago.", "Who needs it now?"],
      example: ["Think back to what you wanted the insurance to cover. Maybe the mortgage is paid off, but someone still counts on your income.", "We’d look at the cost of keeping the policy and what your family would have without it.", "What would you still want the insurance to cover?"],
      bucket: "Could savings cover the expenses you bought the policy for?",
      test: "What if the cost of keeping the policy went up?",
      ongoing: "As people become more independent or take on new responsibilities, we can revisit what the policy is still doing for them.",
      invitation: "Tell us why you bought the policy and what’s changed since then."
    },
    'life-income': {
      service: "insurance",
      topic: "Life insurance and family income",
      plan: ["If my paycheck stopped,", "what would my family live on?"],
      example: ["We’d start with the bills that would still arrive and the income that would keep coming in.", "Then we’d compare what your savings could cover with what an insurance payment might add.", "How long would you want that money to last?"],
      bucket: "What would cover the first few months of bills?",
      test: "What if someone needed to take time off work?",
      ongoing: "When a mortgage ends or someone starts earning their own income, we can check whether the same amount of coverage still fits.",
      invitation: "Tell us who counts on your income and what you’d want covered for them."
    },
    'annuity-change': {
      service: "insurance",
      topic: "Changing an annuity",
      plan: ["The new offer sounds better.", "What would I lose?"],
      example: ["We’d start with the contract you have. What does it promise, what are you paying and when can you get to your money?", "Then we’d put the new offer beside it, including any costs of leaving the old one.", "What would you get in return for giving up those benefits?"],
      bucket: "Which savings would still be available right away?",
      test: "What if you needed cash before the new contract allowed for it?",
      ongoing: "When a charge expires or payments are about to start, we can go over the choices still open to you.",
      invitation: "Tell us what you have now and what someone suggested you change."
    },
    'home-care': {
      service: "health",
      topic: "Help at home",
      plan: ["What if I need a little help", "sooner than I thought?"],
      example: ["We’d start with a few hours of help each week. How much would your income cover? Which account could cover the rest?", "Then we’d look at what might change if you needed someone there every day.", "What would help you stay in your home?"],
      bucket: "Which bucket could cover a few hours of help a week?",
      test: "What if the hourly cost went up?",
      ongoing: "The help you want may change over time. We can revisit what it costs and what you want to keep doing on your own.",
      invitation: "Tell us what you’d like to keep doing at home and where a little help would make a difference."
    },
    'living-alone': {
      service: "health",
      topic: "Planning on your own",
      plan: ["If I needed a hand tomorrow,", "who could I call?"],
      example: ["You might have someone you trust to make calls but prefer to hire someone to help at home.", "We’d look at the help you’d want to pay for and how you’d cover it.", "Where would you want the instructions kept?"],
      bucket: "What money could you reach on short notice?",
      test: "What if the person you usually call was unavailable?",
      ongoing: "People move and schedules change. We can revisit your list of contacts and what you’d want to pay for yourself.",
      invitation: "You’re welcome to come on your own. Tell us what you want to be able to handle independently."
    },
    'long-term-care': {
      service: "health",
      topic: "Long-term care",
      plan: ["What if a few hours a week", "became every day?"],
      example: ["We’d compare the cost of occasional help with what daily care could cost where you live.", "Then we’d check which household bills would continue and what you’d want to keep available for them.", "What would you want to protect if care lasted longer?"],
      bucket: "How would you cover the first month of extra care?",
      test: "What if you needed that help for several years?",
      ongoing: "When care needs change, we can look again at your income, any coverage you have and what you’d draw from savings.",
      invitation: "Tell us what kind of help you’re planning for and which costs concern you most."
    },
    'family-care': {
      service: "health",
      topic: "Planning for care",
      plan: ["I’d like my family to visit.", "Do they have to be my caregivers?"],
      example: ["Think about the things you’d prefer to hire someone to do. It might be driving, meals or help getting around the house.", "We’d look at what that help could cost and where the money could come from.", "What would you like time together to look like?"],
      bucket: "How much would you want available to pay for help now?",
      test: "What if family couldn’t be there on short notice?",
      ongoing: "As your needs and your family’s schedules change, we can revisit what you’d like to arrange and what you’d like to pay for.",
      invitation: "Tell us what you’d prefer to handle without asking family for help."
    },
    'first-month': {
      service: "legacy",
      topic: "Your loved ones",
      plan: ["If someone stepped in tomorrow,", "what would they need first?"],
      example: ["Start with the first month. Which bills would come due? Which deposits would keep coming in?", "We’d go through the accounts, the instructions and the people to call, together with someone you trust if you’d like.", "Could they find what they need without having to guess?"],
      bucket: "Would they know which account pays the bills?",
      test: "What if the person you had in mind couldn’t help?",
      ongoing: "As accounts and people change, we can make sure your instructions still match the way you want things handled.",
      invitation: "Tell us who you’d like to make things easier for. They’re welcome to join you."
    },
    'survivor-income': {
      service: "legacy",
      topic: "Income for loved ones",
      plan: ["If I go first,", "what would still come in?"],
      example: ["We’d compare the income your household receives today with what would continue for the people who rely on you.", "Which bills would stay the same? What might change on the tax return?", "What would they need to draw from savings each month?"],
      bucket: "What could pay the bills while income changes?",
      test: "Would there still be enough if one income stopped sooner?",
      ongoing: "When a benefit starts or an expense changes, we can look again at what the people you love would have to live on.",
      invitation: "Tell us whose income you’re concerned about and what you’d want them to be able to keep doing."
    },
    'gifts': {
      service: "legacy",
      topic: "Helping family now",
      plan: ["I’d love to help this year.", "What would that leave me?"],
      example: ["Suppose someone you love could use a hand with a down payment.", "We’d compare a gift now with smaller gifts over time, including what you’d still have for your own expenses.", "When would your help mean the most to them?"],
      bucket: "Which money could you give without using next year’s spending money?",
      test: "What if you needed help at home a year from now?",
      ongoing: "A gift that felt too large last year may look different once a loan is paid off. We can revisit the timing and the amount.",
      invitation: "Tell us who you’d like to help and what you want to keep available for yourself."
    },
    'inheritance': {
      service: "legacy",
      topic: "Taxes on an inheritance",
      plan: ["If I leave two people the same amount,", "will they keep the same amount?"],
      example: ["Say one person inherits an IRA and the other receives money from a savings account.", "We’d compare what each might keep after taxes and check who’s listed on each account.", "Is that what you had in mind for them?"],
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
  const home = '/yields4u-site/homepage-ax/';
  const plan = '/yields4u-site/homepage-ax/the-321-retirement-plan/';
  const learn = '/yields4u-site/homepage-ax/';

  function emphasis([first, last]) {
    const em = document.createElement('em');
    em.textContent = last;
    return [first + ' ', em];
  }

  // Keep each topic on the AX site. The scheduling link only identifies this draft.
  function connect(service, slug) {
    for (const a of document.querySelectorAll('a[href^="' + home + '"]')) {
      const target = new URL(a.href);
      if (target.searchParams.has('decision') || a.closest('#decision') || a.classList.contains('discover-plan')) continue;
      if (a.hasAttribute('data-fixed-topic')) continue;
      setTopic(target, service, slug);
      a.href = target.pathname + target.search + target.hash;
    }
  }

  if (!document.body.classList.contains('option-ax') && !document.body.classList.contains('intro-page')) {
    // A visitor may switch decisions after arriving from a personalized example.
    // Leave the individual case links intact and update general calls to action.
    const choices = document.querySelector('.choose-example');
    const generic = [...document.querySelectorAll('a[href^="' + home + '"]')]
      .filter(a => !new URL(a.href).searchParams.has('service') && !a.closest('article[id^="case-"]'));
    function followTopic(service) {
      for (const a of generic) {
        const target = new URL(a.href);
        setTopic(target, service, service === start ? initialQuestion : null);
        a.href = target.pathname + target.search + target.hash;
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

  const picker = $('.service-picker');
  const prompt = $('.service-prompt');
  const dialog = $('#service-choices');
  const phrase = $('.service-phrase');
  const typing = $('.typing');
  const controls = [...picker.querySelectorAll('[data-service]')];
  const questions = [...$('#home-heading').children];
  const answers = [...$('.service-examples').children];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const list = $('#service-questions');
  const titles = $('.titles');
  const books = Array.from(titles.children);
  const guide = $('#decision a');
  const resource = $('#learn .text-link:last-child');
  const browse = $('#browse-questions');
  const groups = [...list.querySelectorAll('[data-area]')];
  const rows = [...list.querySelectorAll('details[data-question]')];
  let expanded = false;
  let selection = null;
  let current = null;
  let index = 0;
  let typingTimer;

  function put(selector, ...content) {
    $(selector).replaceChildren(...content);
  }

  function personalize(key, slug = null) {
    const service = services[key];
    const detail = slug ? decisions[slug] : service;
    selection = key;
    current = slug;
    connect(key, slug);
    const compare = $('.variants');
    if (compare) {
      const target = new URL(compare.href);
      setTopic(target, key, slug);
      compare.href = target.href;
    }
    for (const link of document.querySelectorAll('.book-call .btn, .team-call, #consultation .btn')) {
      link.setAttribute('aria-label', link.textContent + ' about ' + service.subject);
    }
    index = controls.findIndex(button => button.dataset.service === key);
    put('.plan-question', ...emphasis(detail.plan));
    put('#bucket-example', detail.bucket);
    put('.plan-test', detail.test);
    const walkthrough = new URL(plan + service.guide[0], location.href);
    const matchingCase = !slug || ['spending','market-drop','roth-conversion','social-security','annuity','home-care','first-month'].includes(slug);
    if (!matchingCase) walkthrough.hash = '';
    setTopic(walkthrough, key, slug);
    guide.href = walkthrough.pathname + walkthrough.search + walkthrough.hash;
    for (const link of document.querySelectorAll('a[href^="' + plan + '"]')) {
      if (!link.hash) link.href = plan + walkthrough.search;
    }
    put('#decision a', (matchingCase ? service.guide[1] : 'See how the 321 system works') + ' →');
    put('#advisors-heading', ...emphasis(service.team));
    put('.team-invitation', service.teamIntro);
    titles.replaceChildren(...(key === 'taxes' || slug === 'inheritance' ? [...books].reverse() : books));
    put('#example-topic', slug ? detail.topic : service.exampleTopic);
    put('#choice-now', detail.example[0]);
    put('#choice-later', detail.example[1]);
    put('#choice-result', detail.example[2]);
    put('#next-step-heading', ...emphasis(slug ? ['Sometimes it helps to', 'talk things through.'] : service.close));
    put('.closing-question', detail.invitation);
    put('#revisit', detail.ongoing);
    const learning = new URL(learn + service.resource[0], location.href);
    setTopic(learning, key, slug);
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
    for (const [i, button] of controls.entries()) {
      button.setAttribute('aria-pressed', String(i === index));
      questions[i].setAttribute('aria-hidden', String(i !== index));
      answers[i].setAttribute('aria-hidden', String(i !== index));
    }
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

  function choose(key) {
    finishTyping();
    if (selection !== key || current) personalize(key);
    for (const row of rows) row.open = false;
    displayGroups(key);
    updateAddress(key, null);
    showQuestion();
    if (dialog.open) dialog.close();
  }

  function openAnswer(row, initial = false) {
    const slug = row.dataset.question;
    const key = decisions[slug].service;
    finishTyping();
    // Keep the question in place when rows above it close or the hero changes.
    const top = row.getBoundingClientRect().top;
    for (const other of rows) if (other !== row && other.open) other.open = false;
    displayGroups(key);
    personalize(key, slug);
    showQuestion();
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

  function openQuestions() {
    finishTyping();
    prompt.focus({preventScroll:true});
    dialog.showModal();
    controls[index].focus();
  }

  // The choices use the exact same questions as the headline.
  for (const [i, button] of controls.entries()) {
    const topic = document.createElement('span');
    topic.className = 'topic';
    topic.textContent = button.textContent;
    const question = document.createElement('span');
    question.textContent = questions[i].textContent.trim();
    button.replaceChildren(topic, question);
    button.addEventListener('click', () => choose(button.dataset.service));
  }
  prompt.addEventListener('click', openQuestions);
  $('.service-close').addEventListener('click', () => dialog.close());
  motion.addEventListener('change', finishTyping);
  window.addEventListener('pagehide', finishTyping);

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
  showQuestion();
  picker.hidden = false;
  if (!linked && !start && !motion.matches && !document.hidden) typeOnce();
})();

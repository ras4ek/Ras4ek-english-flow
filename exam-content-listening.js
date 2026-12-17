/* Экзамен-центр: контент секции Listening (IELTS Academic).
   Два полных варианта. Каждый part: script — реплики для озвучки через EFVoice
   (проигрываются один раз), groups — задания с ответами и объяснениями. */
window.EXAM_LISTENING = (function () {

  const V1 = {
    id: 'L1',
    title: 'Вариант 1',
    parts: [
      {
        no: 1,
        title: 'Part 1 — Запись в районную библиотеку',
        intro: 'Разговор новоприбывшей жительницы Анны с сотрудником библиотеки Беном. Вопросы 1–10.',
        script: [
          'BEN: Good morning, Greenfield Library. How can I help?',
          'ANNA: Hello. I have just moved to the district and I would like to become a member.',
          'BEN: Wonderful. May I take a few details? What is your full name?',
          'ANNA: Anna Kowalski. K-O-W-A-L-S-K-I.',
          'BEN: Thank you. And your address on this side of the river?',
          'ANNA: Flat four, twenty two Harbor Road. H-A-R-B-O-R.',
          'BEN: Perfect. Membership is free, but we ask for one document, for example a passport or a bill for electricity. Can you bring one?',
          'ANNA: I can bring my contract for the flat. Is that acceptable?',
          'BEN: A rental contract is fine. Now, how often do you expect to visit us?',
          'ANNA: Probably twice a week, in the evenings after work.',
          'BEN: Then I recommend the evening opening hours. We open until eight on weekdays.',
          'ANNA: Great. Can I also reserve books that are not on the shelf?',
          'BEN: Yes. The first reservation is free, and each extra one costs one pound fifty.',
          'ANNA: And is there a limit on how many books I can borrow?',
          'BEN: Up to six books at a time for adults. Children may borrow four.',
          'ANNA: Do you run any activities? I would love to meet people.',
          'BEN: We have a reading circle for adults every second Thursday, and a homework club for children on Tuesdays.',
          'ANNA: The reading circle sounds perfect. When is the next one?',
          'BEN: On the fourteenth of this month, at seven in the evening.',
          'ANNA: I will note it. Thank you very much.',
          'BEN: You are welcome. See you soon, Anna.'
        ],
        groups: [
          {
            title: 'Вопросы 1–5. Заполни форму. Не более ОДНОГО слова или числа.',
            type: 'gap',
            questions: [
              { q: 'Name: Anna ____', a: ['kowalski'], why: 'В диалоге: «Anna Kowalski. K-O-W-A-L-S-K-I» — фамилия Kowalski.' },
              { q: 'Address: Flat 4, 22 ____ Road', a: ['harbor', 'harbour'], why: '«twenty two Harbor Road» — пропущено слово Harbor (допустимо и британское Harbour).' },
              { q: 'Document to bring: the ____ for the flat', a: ['contract', 'rental contract'], why: '«I can bring my contract for the flat».' },
              { q: 'Visits: ____ times a week', a: ['2', 'two'], why: '«Probably twice a week» — дважды в неделю.' },
              { q: 'Extra reservation costs: £____', a: ['1.50', 'one pound fifty', '1.5', 'one.fifty'], why: '«each extra one costs one pound fifty» — £1.50.' }
            ]
          },
          {
            title: 'Вопросы 6–10. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '6. How many books may an adult borrow at a time?', opts: ['4', '6', '8', '10'], a: '6', why: '«Up to six books at a time for adults».' },
              { q: '7. The homework club for children meets on', opts: ['Tuesdays', 'Thursdays', 'Saturdays', 'Sundays'], a: 'Tuesdays', why: '«a homework club for children on Tuesdays».' },
              { q: '8. The reading circle for adults takes place', opts: ['every week', 'every second Thursday', 'once a month on Monday', 'every Friday'], a: 'every second Thursday', why: '«a reading circle for adults every second Thursday».' },
              { q: '9. The next reading circle is on the', opts: ['4th at 7 pm', '14th at 7 pm', '14th at 5 pm', '40th at 7 am'], a: '14th at 7 pm', why: '«On the fourteenth of this month, at seven in the evening».' },
              { q: '10. Evening opening hours end at', opts: ['6 pm', '7 pm', '8 pm', '9 pm'], a: '8 pm', why: '«We open until eight on weekdays».' }
            ]
          }
        ]
      },
      {
        no: 2,
        title: 'Part 2 — Экскурсия по ботаническому саду',
        intro: 'Монолог гида о ботаническом саде Редклифф. Вопросы 11–20.',
        script: [
          'Welcome to the Redcliffe Botanic Garden. Before we start the walk, let me explain the plan of the garden and where we will go.',
          'We are standing at the Main Gate, at the bottom of the map. From the gate, the first path goes up to the Glasshouse on the left. There you can see tropical plants and orchids.',
          'Behind the Glasshouse there is a small lake. Herons come there early in the morning, so photographers love that corner.',
          'On the right side of the lake, you will find the Herb Garden. It is new: we opened it only last spring, and it already has more than ninety kinds of mint and basil.',
          'If you follow the main path to the top of the hill, you will reach the Old Oak, a tree that is more than four hundred years old. Please do not climb it.',
          'Next to the Old Oak is the Café, a glass building with a terrace. It serves drinks until five, but the kitchen closes at half past three.',
          'At the far end of the garden, behind the Café, is the Nursery. That is where we grow young plants, and twice a year we sell some of them to visitors.',
          'Now a few rules before we begin. The garden opens at nine in the morning and closes at six in summer, but in winter we close one hour earlier, at five.',
          'Tickets cost six pounds for adults and four for students. Children under twelve enter free of charge.',
          'The free guided tour starts at eleven and takes about ninety minutes, so we will finish around half past twelve.',
          'Please stay on the paths. The flower beds are fragile, and several rare orchids were damaged last month by visitors taking photographs from the beds.',
          'Finally, we have a small shop near the exit. It sells seeds and local honey, and all the money goes to the garden. Are there any questions? Then let us begin.'
        ],
        groups: [
          {
            title: 'Вопросы 11–16. Что находится в каждой точке плана? Выбери шесть названий из списка A–I.',
            type: 'mc',
            opts: ['A Glasshouse', 'B Lake', 'C Herb Garden', 'D Old Oak', 'E Café', 'F Nursery', 'G Shop', 'H Playground', 'I Ticket office'],
            questions: [
              { q: '11. Above the Main Gate, on the left', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'A', why: '«the first path goes up to the Glasshouse on the left».' },
              { q: '12. Behind the Glasshouse', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'B', why: '«Behind the Glasshouse there is a small lake».' },
              { q: '13. On the right side of the lake', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'C', why: '«On the right side of the lake, you will find the Herb Garden».' },
              { q: '14. At the top of the hill', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'D', why: '«you will reach the Old Oak» at the top of the hill.' },
              { q: '15. Next to the Old Oak', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'E', why: '«Next to the Old Oak is the Café».' },
              { q: '16. Behind the Café', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'F', why: '«behind the Café, is the Nursery».' }
            ]
          },
          {
            title: 'Вопросы 17–20. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '17. In winter the garden closes at', opts: ['5 pm', '6 pm', '7 pm', '9 pm'], a: '5 pm', why: '«in winter we close one hour earlier, at five».' },
              { q: '18. A student ticket costs', opts: ['£4', '£6', '£10', 'nothing'], a: '£4', why: '«four for students».' },
              { q: '19. The guided tour lasts about', opts: ['30 minutes', '60 minutes', '90 minutes', '120 minutes'], a: '90 minutes', why: '«takes about ninety minutes».' },
              { q: '20. Last month visitors damaged', opts: ['the café terrace', 'some rare orchids', 'the glasshouse roof', 'the shop'], a: 'some rare orchids', why: '«several rare orchids were damaged last month».' }
            ]
          }
        ]
      },
      {
        no: 3,
        title: 'Part 3 — Студенческий проект про сон',
        intro: 'Диалог: студенты Марк и Эмма обсуждают презентацию о влиянии сна на учёбу. Вопросы 21–30.',
        script: [
          'EMMA: Mark, have you finished your part of the presentation on sleep?',
          'MARK: Mostly. I found a study from a university in Canada. Two hundred students kept diaries for a month.',
          'EMMA: What did the diaries show?',
          'MARK: The students who slept seven to eight hours remembered about twenty percent more words than the others.',
          'EMMA: That matches what Doctor Reyes said in her lecture. She called sleep the brain’s save button.',
          'MARK: I want to open the presentation with her experiment. It is simple and the audience will remember it.',
          'EMMA: Good idea. But we should not copy her slides. We can draw our own diagram of the sleep cycle.',
          'MARK: Agreed. I also interviewed ten classmates about coffee. Most of them drink coffee after six in the evening.',
          'EMMA: That is late. Caffeine stays in the body for hours. Did they know that?',
          'MARK: Half of them did not. But here is my problem: we have only fifteen minutes, and I want to include everything.',
          'EMMA: We cannot. Let us cut the history of sleep research. One slide is enough.',
          'MARK: You are right. And the last slide can be a list of three practical tips for students.',
          'EMMA: Perfect. I will rehearse my part tonight and send you the recording.',
          'MARK: Great. Then I will put the slides together tomorrow morning and we can practise on Thursday.'
        ],
        groups: [
          {
            title: 'Вопросы 21–26. Кто высказывает мысль? A — Mark, B — Emma, C — оба.',
            type: 'mc',
            opts: ['A — Mark', 'B — Emma', 'C — оба'],
            questions: [
              { q: '21. found a study with student diaries', opts: ['A', 'B', 'C'], a: 'A', why: 'Марк: «I found a study from a university in Canada».' },
              { q: '22. wants to quote Doctor Reyes', opts: ['A', 'B', 'C'], a: 'A', why: 'Марк: «I want to open the presentation with her experiment».' },
              { q: '23. suggests drawing their own diagram', opts: ['A', 'B', 'C'], a: 'B', why: 'Эмма: «We can draw our own diagram of the sleep cycle».' },
              { q: '24. says the presentation time is too short', opts: ['A', 'B', 'C'], a: 'A', why: 'Марк: «we have only fifteen minutes, and I want to include everything».' },
              { q: '25. proposes cutting the history section', opts: ['A', 'B', 'C'], a: 'B', why: 'Эмма: «Let us cut the history of sleep research».' },
              { q: '26. will send a recording of a rehearsal', opts: ['A', 'B', 'C'], a: 'B', why: 'Эмма: «I will rehearse my part tonight and send you the recording».' }
            ]
          },
          {
            title: 'Вопросы 27–30. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '27. In the Canadian study, good sleepers remembered about', opts: ['10% more words', '20% more words', '30% more words', '50% more words'], a: '20% more words', why: '«remembered about twenty percent more words».' },
              { q: '28. Most interviewed classmates drink coffee', opts: ['in the morning', 'at lunch', 'after six in the evening', 'never'], a: 'after six in the evening', why: '«Most of them drink coffee after six in the evening».' },
              { q: '29. The last slide will list', opts: ['three practical tips', 'the history of research', 'interview results', 'Doctor Reyes’ quotes'], a: 'three practical tips', why: '«the last slide can be a list of three practical tips».' },
              { q: '30. Mark and Emma will practise together on', opts: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], a: 'Thursday', why: '«we can practise on Thursday».' }
            ]
          }
        ]
      },
      {
        no: 4,
        title: 'Part 4 — Лекция о коралловых рифах',
        intro: 'Фрагмент университетской лекции о коралловых рифах. Вопросы 31–40.',
        script: [
          'Today I want to talk about coral reefs, sometimes called the rainforests of the sea.',
          'A coral reef is built by tiny animals called polyps. Each polyp makes a hard shell of calcium, and over thousands of years these shells form enormous structures.',
          'Corals live in partnership with algae. The algae live inside the coral tissue and produce food for the coral through photosynthesis. This is why most corals need clear, shallow water where sunlight can reach them.',
          'Reefs cover less than one percent of the ocean floor, yet about a quarter of all known sea species spend part of their lives there.',
          'For people, reefs are important in three ways. First, they protect the coast: a healthy reef breaks the waves before they reach the shore. Second, millions of people depend on reef fishing for protein. Third, reefs bring money: diving tourism earns several countries billions of dollars every year.',
          'Unfortunately, reefs are under threat. When water becomes too warm, corals expel their algae and turn white. This phenomenon is called bleaching. A bleached coral is not dead, but it is starving, and if the heat continues, it dies.',
          'In 2016, unusually warm water damaged two thirds of the corals in the northern part of the Great Barrier Reef.',
          'Local actions can help. Limiting fishing allows fish that eat algae to keep the reef clean. Reducing farm runoff stops the water from being clouded with nutrients. And tourism companies can teach visitors not to touch or stand on corals.',
          'Scientists are also trying restoration. In several countries, divers attach small healthy coral fragments to metal frames. When the fragments grow, they provide a home for fish and produce new fragments for the next frame.',
          'To sum up: reefs are ancient, productive and economically vital, but they need both global action on climate and careful local management. Next week we will look at mangrove forests, another coastal ecosystem.'
        ],
        groups: [
          {
            title: 'Вопросы 31–40. Заполни пропуски ОДНИМ словом (не более одного слова).',
            type: 'gap',
            questions: [
              { q: '31. A reef is built by tiny animals called ____', a: ['polyps'], why: '«A coral reef is built by tiny animals called polyps».' },
              { q: '32. Each polyp makes a hard shell of ____', a: ['calcium'], why: '«a hard shell of calcium».' },
              { q: '33. Corals get food from ____ living inside their tissue', a: ['algae'], why: '«The algae live inside the coral tissue and produce food».' },
              { q: '34. Reefs cover less than one ____ of the ocean floor', a: ['percent', 'per cent'], why: '«less than one percent of the ocean floor».' },
              { q: '35. A healthy reef protects the coast by breaking the ____', a: ['waves'], why: '«a healthy reef breaks the waves».' },
              { q: '36. Reef fishing gives millions of people ____', a: ['protein'], why: '«depend on reef fishing for protein».' },
              { q: '37. In bleaching, corals lose their algae and turn ____', a: ['white'], why: '«expel their algae and turn white».' },
              { q: '38. Warm water in 2016 damaged two ____ of the corals in the north of the Great Barrier Reef', a: ['thirds'], why: '«damaged two thirds of the corals».' },
              { q: '39. Limiting fishing keeps fish that eat ____ in the reef', a: ['algae'], why: '«fish that eat algae to keep the reef clean».' },
              { q: '40. Restoration divers attach coral fragments to metal ____', a: ['frames'], why: '«attach small healthy coral fragments to metal frames».' }
            ]
          }
        ]
      }
    ]
  };

  const V2 = {
    id: 'L2',
    title: 'Вариант 2',
    parts: [
      {
        no: 1,
        title: 'Part 1 — Бронирование домика для отпуска',
        intro: 'Телефонный разговор Дэвида с администратором Сарой. Вопросы 1–10.',
        script: [
          'SARA: Coast Cottages, Sara speaking. How can I help?',
          'DAVID: Hello. I would like to book a cottage for a family holiday in August.',
          'SARA: Of course. For how many people?',
          'DAVID: Two adults and three children.',
          'SARA: Then I recommend Harbour View. It has three bedrooms and a big garden. Would you like it for one week or two?',
          'DAVID: One week, from the ninth of August. And what is the price?',
          'SARA: In August it is seven hundred and eighty pounds for the week.',
          'DAVID: Does that include electricity?',
          'SARA: Yes, and bed linen, but not towels. You can rent towels for five pounds a set.',
          'DAVID: We will bring our own. Is there parking?',
          'SARA: One car space behind the cottage. The second car can park in the village square, five minutes away on foot.',
          'DAVID: Fine. Can we bring our dog?',
          'SARA: Pets are allowed in Harbour View, but there is a cleaning fee of thirty pounds.',
          'DAVID: Acceptable. Is the Wi-Fi good? My daughter will have some online lessons.',
          'SARA: The signal is strong in the living room, but in the bedrooms it can be weak. Some guests use the garden in summer because the router is near the window.',
          'DAVID: Not a problem. What about the beach?',
          'SARA: The path to the beach takes ten minutes downhill. Coming back is uphill, so families usually take the coastal bus back for one pound.',
          'DAVID: Perfect. Let me book it. When do I pay?',
          'SARA: A deposit of twenty percent now, the rest two weeks before arrival. I will send an email with the details.'
        ],
        groups: [
          {
            title: 'Вопросы 1–5. Заполни форму. Не более ОДНОГО слова или числа.',
            type: 'gap',
            questions: [
              { q: 'Cottage name: ____ View', a: ['harbour', 'harbor'], why: '«I recommend Harbour View».' },
              { q: 'Arrival date: ____ August', a: ['9', '9th', 'ninth'], why: '«from the ninth of August».' },
              { q: 'Price for the week: £____', a: ['780'], why: '«seven hundred and eighty pounds».' },
              { q: 'Not included in the price: ____', a: ['towels'], why: '«bed linen, but not towels».' },
              { q: 'Pet cleaning fee: £____', a: ['30', 'thirty'], why: '«a cleaning fee of thirty pounds».' }
            ]
          },
          {
            title: 'Вопросы 6–10. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '6. A second car can park', opts: ['behind the cottage', 'in the village square', 'on the beach', 'next to the office'], a: 'in the village square', why: '«The second car can park in the village square».' },
              { q: '7. The Wi-Fi signal is strongest in', opts: ['the bedrooms', 'the garden', 'the living room', 'the kitchen'], a: 'the living room', why: '«The signal is strong in the living room».' },
              { q: '8. The walk to the beach takes about', opts: ['5 minutes', '10 minutes', '15 minutes', '20 minutes'], a: '10 minutes', why: '«The path to the beach takes ten minutes downhill».' },
              { q: '9. Families usually return from the beach', opts: ['on foot', 'by bus', 'by car', 'by boat'], a: 'by bus', why: '«families usually take the coastal bus back».' },
              { q: '10. The deposit is', opts: ['10%', '20%', '30%', '50%'], a: '20%', why: '«A deposit of twenty percent now».' }
            ]
          }
        ]
      },
      {
        no: 2,
        title: 'Part 2 — Радиопередача о городской ферме',
        intro: 'Радиорепортаж о новой городской ферме Эшвуд. Вопросы 11–20.',
        script: [
          'Good evening. In today’s community report, we visit Ashwood City Farm, which opened its gates to the public last weekend.',
          'The farm sits on a former car park between the railway and the school. Volunteers cleared the concrete, brought in soil, and now the site grows vegetables for the whole neighbourhood.',
          'At the entrance you will find the Welcome Barn. That wooden building used to be a warehouse; now it hosts courses on composting and beekeeping every Saturday morning.',
          'Walk past the barn and you will see the Chicken Coop on your left. Twenty hens live there, and local children collect the eggs on Sundays.',
          'Straight ahead are the Raised Beds. Families rent a bed for a small yearly fee and grow whatever they like: tomatoes, beans, herbs.',
          'On the right, behind a low fence, is the Orchard. It was planted in memory of the town’s first mayor, and the first apples are expected next autumn.',
          'At the back of the site is the Rain Tank. It collects water from the barn roof, and a wind pump lifts it to the beds. The farm hopes to stop using city water completely by next year.',
          'Now, practical information. The farm is free to enter and opens every day from eight in the morning until dusk.',
          'Volunteers meet on Wednesday and Saturday mornings. No experience is needed; gloves and tools are provided, but please wear boots.',
          'The farm runs a small market stall on Fridays, where you can buy seasonal vegetables. Everything is picked the same morning.',
          'One request from the team: dogs must stay on the path, because free dogs have already frightened the hens twice.',
          'And a date for your diary: the autumn festival with food and music will take place on the twenty-third of September. Tickets will be sold at the market stall.'
        ],
        groups: [
          {
            title: 'Вопросы 11–16. Что находится в каждой точке фермы? Выбери шесть названий из списка A–I.',
            type: 'mc',
            opts: ['A Welcome Barn', 'B Chicken Coop', 'C Raised Beds', 'D Orchard', 'E Rain Tank', 'F Market stall', 'G Playground', 'H Office', 'I Greenhouse'],
            questions: [
              { q: '11. At the entrance', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'A', why: '«At the entrance you will find the Welcome Barn».' },
              { q: '12. On the left, past the barn', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'B', why: '«you will see the Chicken Coop on your left».' },
              { q: '13. Straight ahead', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'C', why: '«Straight ahead are the Raised Beds».' },
              { q: '14. On the right, behind a low fence', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'D', why: '«On the right, behind a low fence, is the Orchard».' },
              { q: '15. At the back of the site', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'E', why: '«At the back of the site is the Rain Tank».' },
              { q: '16. Where vegetables are sold on Fridays', opts: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], a: 'F', why: '«a small market stall on Fridays».' }
            ]
          },
          {
            title: 'Вопросы 17–20. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '17. The Welcome Barn was previously', opts: ['a school', 'a warehouse', 'a stable', 'a shop'], a: 'a warehouse', why: '«That wooden building used to be a warehouse».' },
              { q: '18. The Orchard was planted in memory of', opts: ['a volunteer', 'the first mayor', 'a farmer', 'the head teacher'], a: 'the first mayor', why: '«planted in memory of the town’s first mayor».' },
              { q: '19. Volunteers should bring', opts: ['gloves', 'boots', 'tools', 'seeds'], a: 'boots', why: '«gloves and tools are provided, but please wear boots».' },
              { q: '20. The autumn festival is on', opts: ['3 September', '13 September', '23 September', '30 September'], a: '23 September', why: '«on the twenty-third of September».' }
            ]
          }
        ]
      },
      {
        no: 3,
        title: 'Part 3 — Обсуждение полевой поездки',
        intro: 'Студенты Лиза и Том обсуждают геологическую поездку. Вопросы 21–30.',
        script: [
          'LISA: Tom, did you sign the form for the field trip to the coast?',
          'TOM: Not yet. I am not sure it is worth missing the lab sessions.',
          'LISA: I thought the same, but Professor Hale said the trip counts towards our coursework marks.',
          'TOM: Really? How much?',
          'LISA: Twenty percent. And she sends the lab results to everyone afterwards, so we will not miss the material.',
          'TOM: That changes things. What will we actually do there?',
          'LISA: On the first day we survey the cliffs and collect samples of limestone. On the second day we measure the wave-cut platform and record the tide data.',
          'TOM: And the weather? I heard the coast is windy.',
          'LISA: It is, but the university gives us waterproof notebooks. My friend did the trip last year and says the hardest part was not the wind but the early start: the bus leaves at six thirty.',
          'TOM: Six thirty! I live on the other side of town.',
          'LISA: Several students are staying overnight in the hostel near the station. It costs twelve pounds with breakfast.',
          'TOM: That is a good idea. What should I bring apart from boots?',
          'LISA: A sun hat. It sounds funny, but you will stand on the platform for hours and the wind hides the sun.',
          'TOM: Noted. I will sign the form tonight and book a hostel bed before they run out.'
        ],
        groups: [
          {
            title: 'Вопросы 21–26. Кто высказывает мысль? A — Lisa, B — Tom, C — оба / нейтрально.',
            type: 'mc',
            opts: ['A — Lisa', 'B — Tom', 'C — Professor Hale'],
            questions: [
              { q: '21. doubts the value of the trip at first', opts: ['A', 'B', 'C'], a: 'B', why: 'Том: «I am not sure it is worth missing the lab sessions».' },
              { q: '22. reports that the trip affects coursework marks', opts: ['A', 'B', 'C'], a: 'A', why: 'Лиза: «Professor Hale said the trip counts towards our coursework marks».' },
              { q: '23. describes the two working days of the trip', opts: ['A', 'B', 'C'], a: 'A', why: 'Лиза перечисляет план по дням.' },
              { q: '24. worries about living far from the bus stop', opts: ['A', 'B', 'C'], a: 'B', why: 'Том: «I live on the other side of town».' },
              { q: '25. mentions a former participant’s advice', opts: ['A', 'B', 'C'], a: 'A', why: '«My friend did the trip last year».' },
              { q: '26. plans to register immediately', opts: ['A', 'B', 'C'], a: 'B', why: 'Том: «I will sign the form tonight».' }
            ]
          },
          {
            title: 'Вопросы 27–30. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '27. The trip counts for', opts: ['10% of the mark', '20% of the mark', '30% of the mark', '50% of the mark'], a: '20% of the mark', why: '«Twenty percent».' },
              { q: '28. On the first day students collect', opts: ['tide data', 'limestone samples', 'fossils', 'wave measurements'], a: 'limestone samples', why: '«collect samples of limestone».' },
              { q: '29. The bus to the coast leaves at', opts: ['6:00', '6:30', '7:00', '7:30'], a: '6:30', why: '«the bus leaves at six thirty».' },
              { q: '30. The hostel costs', opts: ['£8 with breakfast', '£12 with breakfast', '£12 without breakfast', '£20 with dinner'], a: '£12 with breakfast', why: '«It costs twelve pounds with breakfast».' }
            ]
          }
        ]
      },
      {
        no: 4,
        title: 'Part 4 — Лекция о медоносных пчёлах',
        intro: 'Фрагмент лекции о медоносных пчёлах и опылении. Вопросы 31–40.',
        script: [
          'Today’s lecture concerns the honeybee, an insect that agriculture depends on far more than most people realise.',
          'A honeybee colony contains one queen, several hundred males called drones, and up to sixty thousand female worker bees.',
          'The workers do everything: they clean the hive, guard the entrance, build the wax cells, and forage for nectar and pollen.',
          'Pollination happens accidentally. As a bee moves from flower to flower, grains of pollen stick to the hairs on its body and are carried to the next flower, fertilising it.',
          'Economically this service is enormous. About one third of the food we eat depends on animal pollination, and the honeybee is the most important pollinator in temperate climates.',
          'How do bees find flowers? They communicate. When a scout bee discovers a rich source of nectar, it returns to the hive and performs the famous waggle dance. The angle of the dance shows the direction relative to the sun, and the length of the waggle shows the distance.',
          'Recent research adds a detail: bees can also sense the electrical charge of a flower. After a bee visits a flower, the charge changes, and other bees can tell that the flower was recently emptied.',
          'Unfortunately, honeybee colonies are under pressure. A parasitic mite called varroa weakens colonies by feeding on their blood, and pesticides can damage the bees’ navigation, so they fail to find the way home.',
          'What can be done? Planting flower strips along fields gives bees food between crops. Restricting certain pesticides at the time of flowering protects the foragers. And supporting local beekeepers keeps colonies under observation.',
          'In the seminar we will examine a case study of almond orchards in California, where bees are transported in trucks every February. Think in advance: what risks does such migration create for the bees?'
        ],
        groups: [
          {
            title: 'Вопросы 31–40. Заполни пропуски ОДНИМ словом (не более одного слова).',
            type: 'gap',
            questions: [
              { q: '31. A colony contains one queen and up to sixty thousand ____', a: ['workers', 'worker bees'], why: '«up to sixty thousand female worker bees».' },
              { q: '32. Workers build the ____ cells', a: ['wax'], why: '«build the wax cells».' },
              { q: '33. Grains of ____ stick to the hairs of the bee', a: ['pollen'], why: '«grains of pollen stick to the hairs».' },
              { q: '34. About one ____ of our food depends on pollination', a: ['third'], why: '«About one third of the food we eat».' },
              { q: '35. The scout bee performs the waggle ____', a: ['dance'], why: '«performs the famous waggle dance».' },
              { q: '36. The length of the waggle shows the ____', a: ['distance'], why: '«the length of the waggle shows the distance».' },
              { q: '37. Bees can sense the electrical ____ of a flower', a: ['charge'], why: '«sense the electrical charge of a flower».' },
              { q: '38. The varroa ____ weakens colonies', a: ['mite'], why: '«A parasitic mite called varroa».' },
              { q: '39. Pesticides can damage bees’ ____', a: ['navigation'], why: '«damage the bees’ navigation».' },
              { q: '40. Flower ____ along fields give bees food', a: ['strips'], why: '«Planting flower strips along fields».' }
            ]
          }
        ]
      }
    ]
  };

  return [V1, V2];
})();

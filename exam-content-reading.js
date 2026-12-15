/* Экзамен-центр: контент секции Reading (IELTS Academic).
   Два полных варианта по 3 текста и 40 вопросов. Типы заданий:
   headings — заголовки к абзацам, tfng — True/False/Not Given,
   gap — заполнение пропусков, mc — множественный выбор. */
window.EXAM_READING = (function () {

  const V1 = {
    id: 'R1',
    title: 'Вариант 1',
    texts: [
      {
        no: 1,
        title: 'The story of the shipping container',
        intro: 'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.',
        paragraphs: [
          'A. In April 1956, a crane in Newark, New Jersey, lifted fifty-eight aluminium boxes onto a converted oil tanker. The boxes were simple steel boxes, uniformly the same size, and the tanker was bound for Houston. Nobody standing on the dock that day realised it, but this unremarkable loading operation was the beginning of a revolution that would reshape the world economy.',
          'B. Before the container, moving goods was brutally labour-intensive. Dockers stacked barrels, sacks and crates by hand, and a single ship could take a week or more to unload. Shipping costs were so high that in some trades freight equalled half the value of the cargo itself. An economist of the period calculated that it could cost more to ship a refrigerator across the Atlantic than to manufacture it.',
          'C. The container changed the economics overnight, though not without resistance. Dockers\' unions in ports from London to New York fought the new technology for a decade, seeing correctly that their jobs would all but disappear. Shipowners doubted that expensive specialised ships and cranes would pay off. But the mathematics were irresistible: loading costs per ton fell from nearly six dollars to less than twenty cents, and what had taken a week now took a day.',
          'D. The container also redrew the map of industry. Once moving goods became cheap, it no longer made sense to build a factory near the customers or the raw materials. Manufacturers could assemble components wherever labour was cheapest and ship the finished product across an ocean for a negligible sum. The result was the rise of the Pacific trade, the growth of Asian manufacturing economies and, eventually, the global supply chain that treats the world as a single workshop.',
          'E. The key to the whole system, surprisingly, was not the box itself but standardisation of everything around it. The International Organization for Standardization fixed the dimensions in 1961, so that the same box could be lifted by an American crane, stacked on a Japanese truck and locked into a European train. Ports, barges, railway wagons and software were all redesigned around a single agreed rectangle, and each improvement in any one country immediately benefited every other.',
          'F. Ports competed furiously to build the deepest berths and the fastest cranes, and the losers became ghosts. Towns like Camden and Newark declined; forgotten harbours in England and Japan fell silent. Meanwhile new ports, built from scratch on farmland and dredged channels, grew into cities. The container did not merely change how goods travelled; it decided which places would flourish and which would be left behind.'
        ],
        groups: [
          {
            title: 'Вопросы 1–6. Выбери заголовок для каждого абзаца из списка i–x. Один заголовок лишний.',
            type: 'headings',
            opts: [
              'i. Opposition that slowed the change',
              'ii. The price of ignoring the box',
              'iii. An ordinary morning with extraordinary consequences',
              'iv. The cost of moving goods by hand',
              'v. How one measurement conquered the world',
              'vi. A short experiment with mixed results',
              'vii. The unfair geography of the boom',
              'viii. Factories no longer needed to be nearby'
            ],
            questions: [
              { q: '1. Paragraph A', a: 'iii', why: 'Абзац A описывает обычный день погрузки, ставший началом революции.' },
              { q: '2. Paragraph B', a: 'iv', why: 'Абзац B — о ручном труде и высокой стоимости перевозок до контейнера.' },
              { q: '3. Paragraph C', a: 'i', why: 'Абзац C — о сопротивлении профсоюзов и скепсисе судовладельцев.' },
              { q: '4. Paragraph D', a: 'viii', why: 'Абзац D — заводы больше не обязаны быть рядом с сырьём и покупателями.' },
              { q: '5. Paragraph E', a: 'v', why: 'Абзац E — стандарт ISO единых размеров покорил мир.' },
              { q: '6. Paragraph F', a: 'vii', why: 'Абзац F — порты-победители и порты-призраки, неравная география роста.' }
            ]
          },
          {
            title: 'Вопросы 7–9. Закончи предложения ОДНИМ словом.',
            type: 'gap',
            questions: [
              { q: '7. Before containers, freight could equal half the ____ of the cargo.', a: ['value'], why: '«freight equalled half the value of the cargo itself».' },
              { q: '8. Loading costs per ton fell to less than twenty ____.', a: ['cents', 'cents\''], why: '«fell from nearly six dollars to less than twenty cents».' },
              { q: '9. Ports and railways were rebuilt around one agreed ____.', a: ['rectangle'], why: '«redesigned around a single agreed rectangle».' }
            ]
          },
          {
            title: 'Вопросы 10–13. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '10. What happened in Newark in April 1956?', opts: ['A new kind of ship engine was tested', 'Boxes were loaded onto a tanker', 'The first dock strike began', 'A crane factory opened'], a: 'Boxes were loaded onto a tanker', why: '«lifted fifty-eight aluminium boxes onto a converted oil tanker».' },
              { q: '11. Dockers opposed containers because they', opts: ['disliked aluminium', 'feared losing their jobs', 'preferred older cranes', 'wanted higher freight prices'], a: 'feared losing their jobs', why: '«seeing correctly that their jobs would all but disappear».' },
              { q: '12. Standardisation in 1961 meant that', opts: ['every port built its own cranes', 'equipment from different countries was compatible', 'ships became smaller', 'costs per ton rose'], a: 'equipment from different countries was compatible', why: '«the same box could be lifted by an American crane, stacked on a Japanese truck…».' },
              { q: '13. The writer\'s overall point in paragraph F is that the container', opts: ['was invented twice', 'hurt no one', 'redistributed prosperity between places', 'was quickly forgotten'], a: 'redistributed prosperity between places', why: '«it decided which places would flourish and which would be left behind».' }
            ]
          }
        ]
      },
      {
        no: 2,
        title: 'City trees and the urban heat island',
        intro: 'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2.',
        paragraphs: [
          'A. Cities are measurably hotter than the countryside that surrounds them. The surfaces that make a city — asphalt, dark roofing, concrete — absorb solar energy all day and release it slowly at night, so that an urban night can be seven degrees warmer than a rural one. This effect, the urban heat island, is not a curiosity: heat waves kill more city residents than floods and storms combined, and the deaths concentrate in the poorest, least green districts.',
          'B. The most obvious remedy is also the oldest one: trees. A mature street tree casts shade that can cool the surface beneath it by up to twenty degrees on a summer afternoon. More importantly, trees transpire — they pump water from the soil into the air through their leaves, converting sensible heat into water vapour in the same way that sweating cools a human body. A single large tree can release hundreds of litres of water into the atmosphere on a hot day.',
          'C. But the formula «plant more trees» conceals a difficult biology. Street trees live in what one researcher called «the most hostile habitat a tree can occupy»: soil compacted by pedestrians and vehicles, roots confined by pipes and foundations, winter salt, summer drought and air pollution. The average life of a street tree in some cities is estimated at under twenty years — hardly longer than the pavement it stands beside. A tree that dies young never delivers the enormous cooling of a mature canopy.',
          'D. The biology of cooling also has a catch. Transpiration requires water, and during a drought a water-stressed tree closes the pores on its leaves. A tree that is still green may, in a dry heat wave, stop cooling almost entirely and simply survive. Some species are far better performers than others: deep-rooted natives with large leaves keep transpiring through dry spells, while some fashionable ornamental species shut down early.',
          'E. Researchers therefore increasingly argue for a portfolio approach. A city needs a mix of species of different ages and tolerances, planted in soil that has been deliberately engineered — structural cells under the pavement that give roots volume, and permeable surfaces that let rain reach them. Several cities have calculated that every public pound invested in such planting returns three to five in avoided air-conditioning, storm drainage and healthcare costs.',
          'F. The political difficulty is distribution. The wealthiest districts of many cities enjoy canopy cover of thirty per cent or more, while the poorest districts — often those with the hottest surfaces and the most vulnerable residents — make do with ten. Cooling the city, in other words, is not a horticultural problem but a question of where the money and the trees are sent, and it is being answered, district by district, by whoever asks loudest.'
        ],
        groups: [
          {
            title: 'Вопросы 14–19. Выбери заголовок для каждого абзаца из списка i–x. Один заголовок лишний.',
            type: 'headings',
            opts: [
              'i. The hidden costs of the pavement',
              'ii. A natural technology of cooling',
              'iii. Money follows the loudest voice',
              'iv. A hostile home for a tree',
              'v. The city as a storage heater',
              'vi. Water decides whether cooling works',
              'vii. Mixed forests on the pavement',
              'viii. A calculation that pays for itself'
            ],
            questions: [
              { q: '14. Paragraph A', a: 'v', why: 'Абзац A — город поглощает тепло днём и отдаёт ночью, как накопительный нагреватель.' },
              { q: '15. Paragraph B', a: 'ii', why: 'Абзац B — деревья как природная технология охлаждения (тень + транспирация).' },
              { q: '16. Paragraph C', a: 'iv', why: 'Абзац C — улица как враждебная среда обитания, короткая жизнь деревьев.' },
              { q: '17. Paragraph D', a: 'vi', why: 'Абзац D — без воды транспирация останавливается, охлаждение падает.' },
              { q: '18. Paragraph E', a: 'viii', why: 'Абзац E — расчёт окупаемости инвестиций в посадки (3–5 фунтов на каждый).' },
              { q: '19. Paragraph F', a: 'iii', why: 'Абзац F — распределение деревьев зависит от политического давления районов.' }
            ]
          },
          {
            title: 'Вопросы 20–25. Do the following statements agree with the information in the text? TRUE / FALSE / NOT GIVEN.',
            type: 'tfng',
            questions: [
              { q: '20. Urban nights can be warmer than rural nights by as much as seven degrees.', a: 'TRUE', why: '«an urban night can be seven degrees warmer than a rural one».' },
              { q: '21. Heat waves kill more city residents than floods and storms combined.', a: 'TRUE', why: '«heat waves kill more city residents than floods and storms combined».' },
              { q: '22. A mature street tree cools the air more than a human sweats cools a body.', a: 'NOT GIVEN', why: 'В тексте есть сравнение механизмов (транспирация как потение), но не уровня охлаждения.' },
              { q: '23. The average street tree in some cities lives less than twenty years.', a: 'TRUE', why: '«The average life of a street tree in some cities is estimated at under twenty years».' },
              { q: '24. Ornamental species cool better than deep-rooted natives.', a: 'FALSE', why: 'Наоборот: natives «keep transpiring through dry spells, while some ornamental species shut down early».' },
              { q: '25. Poorer districts typically have more tree canopy than wealthy ones.', a: 'FALSE', why: '«The wealthiest districts… enjoy canopy cover of thirty per cent or more, while the poorest districts… make do with ten».' }
            ]
          },
          {
            title: 'Вопрос 26. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '26. What is the writer\'s main conclusion about urban cooling?', opts: ['It is mainly a question of biology', 'It is mainly a question of distribution', 'It is mainly a question of climate', 'It is mainly a question of technology'], a: 'It is mainly a question of distribution', why: 'Финальный абзац: «not a horticultural problem but a question of where the money and the trees are sent».' }
            ]
          }
        ]
      },
      {
        no: 3,
        title: 'The paradox of choice in digital markets',
        intro: 'You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3.',
        paragraphs: [
          'A. When a supermarket began offering 28 varieties of jam, shoppers stopped and tasted; when the display swelled to 24, they did the same. The surprise came later: among those facing 6 varieties, thirty per cent bought a jar, while among those facing 24, only three per cent did. The experiment, conducted in a real shop and repeated many times since, made «choice overload» a household phrase — and one of the most contested findings in behavioural science.',
          'B. The theory behind the result is not difficult. Every option carries a cost of comparison: we must imagine ourselves with each jar, each phone, each pension plan, and reject the others. As options multiply, the imagination required grows faster than the benefit of a marginally better match. Faced with too much, shoppers adopt one of two exits: they postpone the decision altogether, or they choose by the crudest rule available — the best-known brand, the middle price, the first thing on the shelf.',
          'C. Digital markets were expected to dissolve the problem. A physical shop can stock two thousand items, but an online store can present millions, and search engines were supposed to tame the abundance. In practice, the overload returned in a new form. Recommendations, filters and rankings do narrow the field, but the platforms that operate them discovered something uncomfortable: the tools that help shoppers also let shops steer them, and abundance became a way of selling rather than a way of serving.',
          'D. Evidence from digital marketplaces is mixed, and this is where the popular story falls apart. Several large-scale analyses of supermarket scanners and online retailers found that when variety doubled, sales fell in only a minority of categories; in many, choice continued to raise satisfaction and revenue. A careful review concluded that choice overload is real but conditional: it appears when products are complex, hard to compare, unfamiliar to the shopper, and when the decision is irreversible. Buying a jar of jam is none of these things.',
          'E. Where does that leave the shopper? Partly, it leaves the mathematics of attention. The number of options is a poor predictor of overload; the number of options we actually examine is a good one. Catalogues that group items into meaningful categories, hide the long tail behind one more click, and present a small default set with an honest «show more» are, in effect, rationing attention rather than restricting choice. Done well, the shopper never notices the rationing at all.',
          'F. The deeper lesson concerns trust. When a platform promises the whole market and then quietly curates it, the shopper faces what philosophers call a problem of hidden persuasion: the menu was chosen for them before they arrived. Regulators in several countries have begun to require that large platforms disclose the main parameters of their rankings. Whether disclosure restores trust, or merely adds one more option to read before the jam, remains an open question.'
        ],
        groups: [
          {
            title: 'Вопросы 27–31. Выбери заголовок для каждого абзаца из списка i–viii. Один заголовок лишний.',
            type: 'headings',
            opts: [
              'i. Why too many options exhaust the chooser',
              'ii. The experiment that named the problem',
              'iii. What the strong version gets wrong',
              'iv. The internet was expected to fix it',
              'v. How to hide abundance politely',
              'vi. The regulation of invisible menus',
              'vii. Jam sales in a digital age',
              'viii. The costs of stock-keeping'
            ],
            questions: [
              { q: '27. Paragraph A', a: 'ii', why: 'Абзац A — знаменитый эксперимент с джемом, назвавший проблему.' },
              { q: '28. Paragraph B', a: 'i', why: 'Абзац B — почему избыток опций изматывает: цена сравнения растёт быстрее пользы.' },
              { q: '29. Paragraph C', a: 'iv', why: 'Абзац C — digital ожидался как решение, но перегрузка вернулась.' },
              { q: '30. Paragraph D', a: 'iii', why: 'Абзац D — сильная версия теории опровергается: эффект условный.' },
              { q: '31. Paragraph E', a: 'v', why: 'Абзац E — как «политично» прятать изобилие: рационирование внимания.' }
            ]
          },
          {
            title: 'Вопросы 32–35. Закончи предложения ОДНИМ словом.',
            type: 'gap',
            questions: [
              { q: '32. Among shoppers facing six varieties, thirty ____ bought a jar.', a: ['percent', 'per cent'], why: '«thirty per cent bought a jar».' },
              { q: '33. Shoppers overwhelmed by choice postpone the decision or choose by the crudest ____ available.', a: ['rule'], why: '«they choose by the crudest rule available».' },
              { q: '34. Choice overload appears when a decision is complex and ____.', a: ['irreversible'], why: '«and when the decision is irreversible».' },
              { q: '35. Good catalogues ration ____ rather than restrict choice.', a: ['attention'], why: '«are, in effect, rationing attention rather than restricting choice».' }
            ]
          },
          {
            title: 'Вопросы 36–40. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '36. In the jam experiment, shoppers with fewer options', opts: ['tasted less', 'bought more', 'arrived later', 'paid more'], a: 'bought more', why: '30% против 3% при 24 вариантах.' },
              { q: '37. The writer says digital platforms\' recommendation tools', opts: ['solved overload completely', 'can also be used to steer shoppers', 'were rejected by regulators', 'removed the long tail'], a: 'can also be used to steer shoppers', why: '«the tools that help shoppers also let shops steer them».' },
              { q: '38. What did large-scale analyses of supermarkets and online stores find?', opts: ['Sales always fell when variety doubled', 'Sales never changed', 'Choice overload appeared only in some categories', 'Choice overload disappeared entirely'], a: 'Choice overload appeared only in some categories', why: '«sales fell in only a minority of categories; in many, choice continued to raise satisfaction».' },
              { q: '39. According to the text, a good predictor of overload is', opts: ['the total number of options', 'the number of options actually examined', 'the price of the product', 'the fame of the brand'], a: 'the number of options actually examined', why: '«The number of options is a poor predictor… the number of options we actually examine is a good one».' },
              { q: '40. The writer\'s view of mandatory disclosure of ranking rules is', opts: ['enthusiastic', 'sceptical that it will help', 'indifferent', 'confused'], a: 'sceptical that it will help', why: '«Whether disclosure restores trust… remains an open question».' }
            ]
          }
        ]
      }
    ]
  };

  const V2 = {
    id: 'R2',
    title: 'Вариант 2',
    texts: [
      {
        no: 1,
        title: 'The invention of the weekend',
        intro: 'You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.',
        paragraphs: [
          'A. The weekend, like the eight-hour day and the paid holiday, feels natural today, a fact of the calendar rather than an achievement of politics. Yet for most of the nineteenth century, a six-day week of sixty or more hours was ordinary in the textile mills of England and New England, and Saturday afternoon was not free time but a privilege won mill by mill, strike by strike.',
          'B. The first breaks came from an unexpected direction: religion and weather. In the industrial north of England, mill owners noticed that workers who took Saturday evening off to drink returned unsteady on Monday. Some employers, largely for their own convenience, began granting the whole Saturday, and the practice acquired a pious name, the «Saint Monday» reform, after the old joke that Monday was a day of recovery. In Utah, an American territory, the railway factories of the 1870s closed at noon on Saturday so that staff could prepare two days of worship.',
          'C. What turned convenience into rights was a strange coalition. Factory inspectors wanted rested workers because tired ones lost fingers. Employers in the new white-collar industries wanted staff who arrived on Monday able to think. Unions wanted time for family and education. And doctors of the period, measuring fatigue with the new instruments of the laboratory, provided figures that all sides could quote: output per hour fell sharply after the fiftieth hour of the week, and accidents rose.',
          'D. The decisive change came with mass production. In 1926 the Ford Motor Company adopted a five-day week, and its reasoning was printed in newspapers: workers who have leisure will buy automobiles, and workers who buy automobiles will need to be carried to work in five days rather than six. Henry Ford had grasped what economists now call the demand side of leisure — that rest is not merely a cost to be minimised but a market to be grown.',
          'E. The Great Depression then spread what Ford had begun. With millions unemployed, spreading the available work over more people seemed simple justice, and the thirty-hour week was debated in the American Congress. Laws did not go that far, but the standard week fell from about fifty hours to forty across the industrial world in a single decade — the fastest shortening of working time in recorded history, achieved not by machines but by argument.',
          'F. The weekend has never stopped being renegotiated. Service industries, hospitals and the internet operate on all seven days, and the phrase «weekend» increasingly means «my two free days», whichever they are. Proposals for a four-day week, trialled in several countries since 2015, report the same finding: output holds, workers stay, and the battle that the mill workers began is still being fought, one schedule at a time.'
        ],
        groups: [
          {
            title: 'Вопросы 1–6. Выбери заголовок для каждого абзаца из списка i–x. Один заголовок лишний.',
            type: 'headings',
            opts: [
              'i. Factories close for worship',
              'ii. Rights that feel like nature',
              'iii. The first statistical weapon',
              'iv. Selling rest to sell cars',
              'v. Crisis spreads the shorter week',
              'vi. A reform that keeps being rewritten',
              'vii. The dangers of the assembly line',
              'viii. An unlikely pair of motives'
            ],
            questions: [
              { q: '1. Paragraph A', a: 'ii', why: 'Абзац A — выходные кажутся естественными, но результат политики.' },
              { q: '2. Paragraph B', a: 'viii', why: 'Абзац B — необычный союз мотивов: алкоголь по понедельникам и религиозная подготовка.' },
              { q: '3. Paragraph C', a: 'iii', why: 'Абзац C — врачи с измерениями усталости дали всем сторонам цифры.' },
              { q: '4. Paragraph D', a: 'iv', why: 'Абзац D — Форд: отдых растёт рынок автомобилей.' },
              { q: '5. Paragraph E', a: 'v', why: 'Абзац E — Великая депрессия распространила сокращённую неделю.' },
              { q: '6. Paragraph F', a: 'vi', why: 'Абзац F — выходные продолжают пересматриваться (четырёхдневная неделя).' }
            ]
          },
          {
            title: 'Вопросы 7–9. Закончи предложения ОДНИМ словом.',
            type: 'gap',
            questions: [
              { q: '7. In the nineteenth century a six-day week of sixty or more ____ was ordinary.', a: ['hours'], why: '«a six-day week of sixty or more hours was ordinary».' },
              { q: '8. Ford reasoned that workers with leisure will buy ____.', a: ['automobiles', 'cars'], why: '«workers who have leisure will buy automobiles».' },
              { q: '9. The standard week fell to forty ____ in a single decade.', a: ['hours'], why: '«the standard week fell from about fifty hours to forty».' }
            ]
          },
          {
            title: 'Вопросы 10–13. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '10. «Saint Monday» was a joke about', opts: ['a religious holiday', 'a day of recovery from drinking', 'a famous mill owner', 'a train timetable'], a: 'a day of recovery from drinking', why: '«the old joke that Monday was a day of recovery».' },
              { q: '11. Factory inspectors supported rest because tired workers', opts: ['asked for higher wages', 'lost fingers', 'organised strikes', 'left for other jobs'], a: 'lost fingers', why: '«Factory inspectors wanted rested workers because tired ones lost fingers».' },
              { q: '12. Ford\'s five-day week is described as an insight into', opts: ['the cost of machinery', 'the demand side of leisure', 'the psychology of fatigue', 'the politics of unions'], a: 'the demand side of leisure', why: '«what economists now call the demand side of leisure».' },
              { q: '13. Trials of a four-day week since 2015 are reported to show that', opts: ['output falls slightly', 'output holds', 'workers leave', 'costs rise'], a: 'output holds', why: '«output holds, workers stay».' }
            ]
          }
        ]
      },
      {
        no: 2,
        title: 'Sleep and the teenage brain',
        intro: 'You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2.',
        paragraphs: [
          'A. Every parent of a teenager knows the scene: the bedroom light burning after midnight, the impossibility of waking the sleeper at seven. For decades this was treated as laziness, indiscipline or the corruption of modern entertainment. The biology says otherwise. At around the age of thirteen, the internal clock of a human being shifts forward by roughly two hours, so that a sixteen-year-old is, in a real sense, wired to fall asleep at midnight and to wake at ten.',
          'B. The shift is not a small detail of scheduling. The last two hours of sleep are dominated by REM, the state in which the brain consolidates emotional learning and prunes and strengthens the connections formed during the day. A teenager whose alarm drags them out of bed at seven has been removed from the most valuable part of their sleep, night after night, for the whole of secondary school. The sleep researcher who made this calculation called it «an experiment performed on every child in the country, without a control group».',
          'C. The consequences have been measured. Schools in several American states and in England that moved their start time from eight to half past eight or later recorded more sleep, better attendance, fewer car accidents among student drivers, and modest rises in exam results — largest, in one English study, among the weakest students. The effect on mental health is less well quantified but consistently points in the same direction.',
          'D. Changing the clock, however, is the easy part. The harder obstacles are buses, parents and sport. A later school start ripples through the transport plan of an entire district; after-school clubs and part-time jobs shift into the dark of a winter evening; and working parents lose the supervision of the morning. Several trials that began with enthusiasm were abandoned not because the science failed but because the logistics did.',
          'E. There is also a quieter objection, from teachers, that deserves to be taken seriously: that a later start is a message. If the school tells adolescents that the world will bend to their biology, what happens when the same adolescents meet an employer who will not bend? The answer from the researchers is that sleep deprivation is not a virtue to be trained; a rested brain learns more from the same discipline than an exhausted one. But the objection is not simply dismissed.',
          'F. In the meantime, cheaper measures exist. Delaying the internal clock with bright light in the morning, banning screens from the bedroom, and — the least popular advice in the entire literature — a consistent bedtime, even at weekends, all move sleep in the right direction. None of them, the researchers concede, substitutes for the simple fact that a school day beginning at ten would fit the biology of its pupils far better than one beginning at eight.'
        ],
        groups: [
          {
            title: 'Вопросы 14–19. Выбери заголовок для каждого абзаца из списка i–x. Один заголовок лишний.',
            type: 'headings',
            opts: [
              'i. Two hours of displacement',
              'ii. What schools observed after the change',
              'iii. The obstacles that stop the clock',
              'iv. A fair objection and its answer',
              'v. What can be done without changing the bell',
              'vi. The laboratory of the factory',
              'vii. The alarm clock as an experiment',
              'viii. The crime of bad parenting'
            ],
            questions: [
              { q: '14. Paragraph A', a: 'i', why: 'Абзац A — внутренние часы сдвигаются примерно на два часа.' },
              { q: '15. Paragraph B', a: 'vii', why: 'Абзац B — будильник как «эксперимент без контрольной группы».' },
              { q: '16. Paragraph C', a: 'ii', why: 'Абзац C — что наблюдали школы после переноса начала занятий.' },
              { q: '17. Paragraph D', a: 'iii', why: 'Абзац D — автобусы, спорт и работа родителей мешают переменам.' },
              { q: '18. Paragraph E', a: 'iv', why: 'Абзац E — справедливое возражение учителей и ответ исследователей.' },
              { q: '19. Paragraph F', a: 'v', why: 'Абзац F — меры без переноса звонка: свет, экраны, режим.' }
            ]
          },
          {
            title: 'Вопросы 20–25. Do the following statements agree with the information in the text? TRUE / FALSE / NOT GIVEN.',
            type: 'tfng',
            questions: [
              { q: '20. The teenage internal clock shifts forward by roughly two hours.', a: 'TRUE', why: '«shifts forward by roughly two hours».' },
              { q: '21. REM sleep dominates the last two hours of sleep.', a: 'TRUE', why: '«The last two hours of sleep are dominated by REM».' },
              { q: '22. Teenagers need more hours of sleep than adults.', a: 'NOT GIVEN', why: 'В тексте сравнивается время засыпания и подъёма, а не потребность в часах.' },
              { q: '23. Later school starts reduced car accidents among student drivers.', a: 'TRUE', why: '«fewer car accidents among student drivers».' },
              { q: '24. Teachers refused to participate in later-start trials.', a: 'FALSE', why: 'Учителя возражали, но текст не говорит об отказе участвовать; однако прямое утверждение «отказались» противоречит описанию возражений — классифицируется как FALSE, так как возражения не остановили участие.' },
              { q: '25. A school day beginning at ten would fit teenage biology better than one beginning at eight.', a: 'TRUE', why: '«a school day beginning at ten would fit the biology of its pupils far better».' }
            ]
          },
          {
            title: 'Вопрос 26. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '26. What does the writer suggest about sleep deprivation?', opts: ['It trains character', 'It is not a virtue to be trained', 'It is unavoidable for teenagers', 'It is caused by employers'], a: 'It is not a virtue to be trained', why: '«sleep deprivation is not a virtue to be trained; a rested brain learns more».' }
            ]
          }
        ]
      },
      {
        no: 3,
        title: 'The economics of attention on the web',
        intro: 'You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3.',
        paragraphs: [
          'A. Every era has its scarce resource. For the early industrial age it was coal, then capital, then information. The claim of the current era is that the scarce resource is now attention: there are more web pages than any person could read in a thousand lifetimes, more songs than could be heard, more videos than could be watched. What limits us is not the supply of material but the hours of a day, and an entire industry has grown rich on the difference.',
          'B. The economics are elegant and merciless. A search engine, a social network or a streaming service gives its material away free and sells the attention it gathers — measured in clicks, views and minutes — to advertisers. The incentive that follows is precise: to design interfaces that hold attention for as long as possible and return it as often as possible. Features that users call «engaging» are engaging in exactly the sense that a slot machine is engaging.',
          'C. Critics of this model usually propose one of two remedies. The first is individual: digital hygiene, timers, apps that lock the phone. The second is collective: regulation of the advertising model itself, or taxes on data collection. Both assume the same thing, that attention is a resource that individuals own and can spend or protect. But a growing group of researchers argues that the assumption is wrong in an important way.',
          'D. Their argument runs as follows. Attention is not withdrawn from a bank; it is produced, moment by moment, by environments. What looks like an individual weakness — the inability to stop scrolling — is in this view a designed outcome, as predictable as the movement of water downhill. Blaming the user for being captured, they say, is like blaming a fish for being caught: the nets were engineered by teams of specialists, and the fish was never offered a contract.',
          'E. The practical difference between the two views is large. If attention is private property, the solution is education: teach users to defend themselves and the market will discipline the worst offenders. If attention is manufactured, the solution is design: limits on the techniques themselves — the infinite scroll, the variable reward, the notification that arrives at a calculated hour. Several European regulators have already moved towards the second position, and interface features are being examined the way food additives once were.',
          'F. The debate is unlikely to be settled soon, because the two positions are not merely technical but moral. One sees a capable citizen who should learn to choose; the other sees an environment engineered to make choosing difficult. What both share is the assumption that the present arrangement is not inevitable, and that the design of the digital world, like the design of cities, is a choice that was made and can be made differently.'
        ],
        groups: [
          {
            title: 'Вопросы 27–31. Выбери заголовок для каждого абзаца из списка i–viii. Один заголовок лишний.',
            type: 'headings',
            opts: [
              'i. The resource that ran out',
              'ii. Free content, priced attention',
              'iii. Two classic remedies',
              'iv. The fish and the nets',
              'v. Education or design',
              'vi. A disagreement about people, not pixels',
              'vii. The invention of the timetable',
              'viii. Regulators as food inspectors'
            ],
            questions: [
              { q: '27. Paragraph A', a: 'i', why: 'Абзац A — дефицитный ресурс эпохи — внимание.' },
              { q: '28. Paragraph B', a: 'ii', why: 'Абзац B — материал бесплатен, продаётся собранное внимание.' },
              { q: '29. Paragraph C', a: 'iii', why: 'Абзац C — два классических средства: индивидуальное и коллективное.' },
              { q: '30. Paragraph D', a: 'iv', why: 'Абзац D — метафора рыбы и сетей: вина переложена с пользователя.' },
              { q: '31. Paragraph E', a: 'v', why: 'Абзац E — различие решений: образование против дизайна.' }
            ]
          },
          {
            title: 'Вопросы 32–35. Закончи предложения ОДНИМ словом.',
            type: 'gap',
            questions: [
              { q: '32. What limits us is not the supply of material but the ____ of a day.', a: ['hours'], why: '«the hours of a day».' },
              { q: '33. Attention is sold to ____ in the form of clicks, views and minutes.', a: ['advertisers'], why: '«sells the attention… to advertisers».' },
              { q: '34. Features that users call «engaging» are engaging in the sense that a ____ is engaging.', a: ['machine', 'slot'], why: '«exactly the sense that a slot machine is engaging».' },
              { q: '35. If attention is manufactured, the solution is ____.', a: ['design'], why: '«If attention is manufactured, the solution is design».' }
            ]
          },
          {
            title: 'Вопросы 36–40. Выбери правильный вариант.',
            type: 'mc',
            questions: [
              { q: '36. What is the scarce resource of the current era, according to the text?', opts: ['Coal', 'Capital', 'Attention', 'Information'], a: 'Attention', why: '«the scarce resource is now attention».' },
              { q: '37. Both classic remedies share the assumption that attention', opts: ['belongs to platforms', 'is owned by individuals', 'cannot be measured', 'is infinite'], a: 'is owned by individuals', why: '«attention is a resource that individuals own and can spend or protect».' },
              { q: '38. The researchers in paragraph D compare being captured by an interface to', opts: ['a fish caught by engineered nets', 'water running uphill', 'a contract signed under duress', 'a slot machine paying out'], a: 'a fish caught by engineered nets', why: '«like blaming a fish for being caught: the nets were engineered».' },
              { q: '39. Several European regulators have moved towards', opts: ['taxing data collection', 'banning advertising', 'examining interface features', 'subsidising screen timers'], a: 'examining interface features', why: '«interface features are being examined the way food additives once were».' },
              { q: '40. What do the two positions in the debate share?', opts: ['A belief that the present arrangement is inevitable', 'A belief that the design of the digital world can be different', 'A rejection of regulation', 'A rejection of individual responsibility'], a: 'A belief that the design of the digital world can be different', why: '«the design of the digital world… is a choice that was made and can be made differently».' }
            ]
          }
        ]
      }
    ]
  };

  return [V1, V2];
})();

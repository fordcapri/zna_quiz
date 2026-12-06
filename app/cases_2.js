/* ZNA Quiz – Fälle 5 bis 8. Inhalte aus den ZNA-Leitfäden (Langversionen). Fiktive Patienten, Werte für das Spiel gewählt.
   Entwurf: ärztlich zu prüfen. */

CASES.push({
  id: 'dka', kurz: 'Übelkeit und tiefe Atmung', pat: '24-jähriger Mann', leitfaden: 'Hyperglykämie', fach: 'Endokrinologie',
  titel: 'Diabetische Ketoazidose (Erstmanifestation Typ 1)',
  uebergabe: '24-jähriger Mann, von der Freundin gebracht. Seit drei Wochen Durst und häufiges Wasserlassen, acht Kilogramm Gewichtsverlust. Seit gestern Übelkeit, Bauchschmerzen und Erbrechen, heute schläfrig mit auffallend tiefer Atmung.',
  deadline: 40, zielMin: 30,
  vitals: {
    start:  { hf: 124, spo2: 98, sys: 102, dia: 60, af: 30, temp: 36.9 },
    worse:  { hf: 138, spo2: 98, sys: 88, dia: 50, af: 34, temp: 36.8 },
    better: { hf: 100, spo2: 98, sys: 114, dia: 68, af: 22, temp: 36.9 }
  },
  ecg: { start: {}, worse: {}, better: {} },
  anamnese: [
    { q: 'Wie begannen die Beschwerden?', a: 'Seit drei Wochen starker Durst, nachts mehrfach Wasserlassen, acht Kilogramm abgenommen. Seit gestern Übelkeit, Bauchschmerzen, mehrfach Erbrechen, heute müde.' },
    { q: 'Vorerkrankungen und Medikamente?', a: 'Bisher gesund, keine Dauermedikation. Nimmt keine Tabletten gegen Zucker. Die Mutter hat Hashimoto-Thyreoiditis.' },
    { q: 'Auslöser?', a: 'Vor einer Woche Halsschmerzen mit leichtem Fieber. Keine Drogen, kaum Alkohol.' },
    { q: 'Allergien?', a: 'Keine bekannt.' }
  ],
  untersuchung: 'Schläfrig, erweckbar, orientiert (GCS 14). Tiefe, schnelle Atmung (Kussmaul), Azetongeruch. Schleimhäute trocken, stehende Hautfalten. Abdomen weich, diffus druckschmerzhaft ohne Abwehrspannung. Lunge frei.',
  tests: {
    bz: { txt: 'Blutzucker 487 mg/dl.' },
    ekg: { txt: 'Sinustachykardie 124/min, keine Auffälligkeiten der Erregungsrückbildung.' },
    bga: { art: 'venös', rows: [['pH', '7,12', '7,35–7,45', 'c'], ['pCO₂', '24', 'mmHg', 'l'], ['HCO₃⁻', '6,2', 'mmol/l', 'c'], ['BE', '−22', 'mmol/l', 'c'], ['Laktat', '2,4', 'mmol/l', 'h'], ['K⁺', '4,9', 'mmol/l', ''], ['Na⁺', '131', 'mmol/l', 'l'], ['Glukose', '487', 'mg/dl', 'c']] },
    ketone: { rows: [['β-Hydroxybutyrat (Blut)', '6,8', '< 0,6 mmol/l', 'c']], note: 'Ketone über 3 mmol/l: passt zur Ketoazidose.' },
    labor: { rows: [['Leukozyten', '15,2', '/nl', 'h'], ['Kreatinin', '1,4', 'mg/dl', 'h'], ['CRP', '8', 'mg/l', ''], ['HbA1c', '13,2', '%', 'c'], ['Lipase', 'normal', '', '']] },
    urin: { rows: [['Glukose', '++++', '', 'c'], ['Ketone', '+++', '', 'c'], ['Leukozyten', 'negativ', '', '']] },
    sono: { txt: 'V. cava inferior schmal (Exsikkose), Herz unauffällig, kein Harnstau, Abdomen ohne freie Flüssigkeit.' }
  },
  wichtig: ['bz', 'bga', 'ketone', 'labor'], unnoetig: ['ct', 'ddimer', 'tryptase'],
  dx: [
    { t: 'Diabetische Ketoazidose (Erstmanifestation Typ 1)', ok: true },
    { t: 'Hyperosmolares hyperglykämisches Syndrom' }, { t: 'Akute Pankreatitis' }, { t: 'Sepsis' },
    { t: 'Alkoholintoxikation' }, { t: 'Hypoglykämie' }
  ],
  dxWhy: 'Blutzucker über 250 mg/dl mit pH unter 7,3, Bikarbonat unter 18 mmol/l und Ketonen von 3 mmol/l oder mehr: diabetische Ketoazidose. Junger Mensch mit Gewichtsverlust und akutem Beginn: Neuerkrankung Typ 1 wahrscheinlich.',
  therapie: [
    { id: 'vol', t: 'Vollelektrolytlösung (z. B. Jonosteril) 1 Liter in der ersten Stunde', r: 1, must: 1, why: 'Schritt 1 bei DKA: Volumen, 1 Liter in der ersten Stunde, danach nach Bedarf.' },
    { id: 'ins', t: 'Altinsulin i. v. 0,1 IE/kg/h per Perfusor (nach Kontrolle des Kaliums)', r: 1, must: 1, w: 3, needs: ['bga'], needsMsg: 'Das Kalium war vor dem Insulin nicht bekannt.', why: 'Kalium vor Insulin: bei K⁺ unter 3,3 mmol/l Insulin nicht starten. Danach 0,1 IE/kg/h, Ziel Blutzuckerabfall 50 bis 70 mg/dl pro Stunde.' },
    { id: 'k', t: 'Kalium in die Infusion (20 bis 30 mmol/l), da K⁺ 3,3 bis 5,3', r: 1, why: 'Bei Kalium zwischen 3,3 und 5,3 mmol/l wird es der Infusion zugesetzt, über 5,3 nur kontrolliert.' },
    { id: 'mon', t: 'Engmaschig überwachen: BZ stündlich, BGA und K⁺ alle 2 bis 4 Stunden, Urinausscheidung', r: 1, why: 'Monitoring gehört zu den Sofortmaßnahmen bei DKA.' },
    { id: 'ausl', t: 'Auslöser suchen (Infekt, ACS, Pankreatitis, Insulinpause)', r: 1, why: 'Der Auslöser wird immer gesucht.' },
    { id: 'sc', t: 'Altinsulin s. c. nach der 30er-Regel ((BZ − 160) ÷ 30 = 10 IE)', r: -1, w: 3, why: 'Bei DKA und HHS gilt kein s. c. Korrekturschema. Es ist nur für stabile Patienten ohne Ketoazidose gedacht.' },
    { id: 'glu', t: 'Glukose 10 % sofort parallel zum Insulin', r: -1, why: 'Glukose erst, sobald der Blutzucker unter 250 mg/dl (DKA) fällt. Hier liegt er bei 487.' },
    { id: 'bic', t: 'Natriumbikarbonat i. v. gegen die Azidose', r: -1, why: 'Bikarbonat nur bei pH unter 6,9. Hier pH 7,12.' },
    { id: 'glarg', t: 'Nur Basalinsulin Glargin s. c. statt Perfusor', r: -1, why: 'Bei DKA ist Insulin i. v. nötig. Basalinsulin kommt erst bei der Überleitung.' }
  ],
  reaktion: { good: 'Unter Volumen und Insulin beginnt der Blutzucker zu fallen, die Atmung wird ruhiger.', bad: 'Kreislauf und Vigilanz verschlechtern sich weiter, die Atmung wird erschöpfter.' },
  dispo: [3, 2],
  dispoWhy: 'DKA (pH 7,12): Monitor, Überwachungsplatz, danach Intensiv oder IMC. Stündliche BZ-Kontrolle und Insulin-Perfusor sind auf der Normalstation nicht sicher. Neu-Typ-1: stationäre Einstellung und Schulung.',
  merke: 'Kalium vor Insulin. Kein s. c. Schema bei DKA und HHS. Bikarbonat nur bei pH unter 6,9.'
});

CASES.push({
  id: 'copd', kurz: 'Luftnot und Husten', pat: '71-jähriger Mann', leitfaden: 'COPD-Exazerbation', fach: 'Lunge',
  titel: 'COPD-Exazerbation mit hyperkapnischer Azidose',
  uebergabe: '71-jähriger Mann mit bekannter COPD. Seit vier Tagen Husten mit gelb-grünem Auswurf, seit heute Nacht zunehmende Luftnot. Der Rettungsdienst hat 4 l/min Sauerstoff über die Nasenbrille gegeben. Er wirkt müde und schläfrig.',
  deadline: 30, zielMin: 25,
  vitals: {
    start:  { hf: 112, spo2: 91, sys: 148, dia: 84, af: 30, temp: 37.9 },
    worse:  { hf: 126, spo2: 87, sys: 160, dia: 90, af: 36, temp: 38.0 },
    better: { hf: 96, spo2: 93, sys: 134, dia: 78, af: 22, temp: 37.7 }
  },
  ecg: { start: { pA: 0.22 }, worse: { pA: 0.25 }, better: { pA: 0.18 } },
  anamnese: [
    { q: 'Wie begannen die Beschwerden?', a: 'Seit vier Tagen mehr Husten, gelb-grüner Auswurf, seit der Nacht Luftnot schon beim Sitzen. Kein Brustschmerz, kein Blut im Auswurf.' },
    { q: 'Vorerkrankungen?', a: 'COPD GOLD 3, zwei Exazerbationen im letzten Jahr, arterielle Hypertonie. Raucher mit 45 Packungsjahren. Keine Sauerstoff-Dauertherapie.' },
    { q: 'Medikamente?', a: 'Tiotropium/Olodaterol inhalativ, Salbutamol bei Bedarf. Keine Blutverdünner.' },
    { q: 'Therapiewunsch?', a: 'Der Patient: „Beatmung ja, wenn es sein muss, aber keine lange Intensivtherapie.“ Keine Patientenverfügung.' },
    { q: 'Beinschwellung, Thrombose, OP?', a: 'Keine Beinschwellung, keine Operation, keine Reise in letzter Zeit.' }
  ],
  untersuchung: 'Schläfrig, erweckbar, orientiert (GCS 14). Atemhilfsmuskulatur aktiv, verlängertes Exspirium, Giemen und Brummen beidseits, leises Atemgeräusch basal. Fassförmiger Thorax. Keine Beinödeme, Halsvenen nicht gestaut.',
  tests: {
    bz: { txt: 'Blutzucker 132 mg/dl.' },
    ekg: { txt: 'Sinustachykardie 112/min, P pulmonale, Steiltyp. Keine Ischämiezeichen.' },
    bga: { art: 'arteriell', rows: [['pH', '7,27', '7,35–7,45', 'c'], ['pCO₂', '74', 'mmHg', 'c'], ['pO₂', '61', 'mmHg (unter 4 l O₂)', 'l'], ['HCO₃⁻', '33', 'mmol/l', 'h'], ['BE', '+5', 'mmol/l', 'h'], ['Laktat', '1,5', 'mmol/l', ''], ['K⁺', '4,3', 'mmol/l', '']] },
    labor: { rows: [['Leukozyten', '14,1', '/nl', 'h'], ['CRP', '8,4', 'mg/dl', 'h'], ['Kreatinin', '1,0', 'mg/dl', ''], ['Hb', '15,6', 'g/dl', '']] },
    trop: { rows: [['hs-Troponin T', '12', '< 14 ng/l', '']] },
    roe: { txt: 'Überblähte Lungen, tiefstehende Zwerchfelle, kein Pneumothorax, kein sicheres Infiltrat, keine Stauung.' },
    sono: { txt: 'Beidseits Pleuragleiten, kein Pneumothorax, keine B-Linien (keine Stauung), RV nicht dilatiert, kein Perikarderguss.' }
  },
  wichtig: ['bga', 'roe', 'ekg', 'sono'], unnoetig: ['ct', 'tryptase', 'ketone'],
  dx: [
    { t: 'COPD-Exazerbation mit hyperkapnischer Azidose', ok: true },
    { t: 'Lungenarterienembolie' }, { t: 'Kardiales Lungenödem' }, { t: 'Spannungspneumothorax' },
    { t: 'Asthmaanfall' }, { t: 'Pneumonie ohne COPD-Bezug' }
  ],
  dxWhy: 'Akute Verschlechterung über Tage mit mehr Dyspnoe, Husten und eitrigem Auswurf bei bekannter COPD. Die BGA zeigt Hyperkapnie mit Azidose (pH 7,27, pCO₂ 74). Mimics wurden ausgeschlossen: kein Infiltrat, kein Pneumothorax, keine Stauung, kein Hinweis auf Embolie.',
  therapie: [
    { id: 'niv', t: 'Nichtinvasive Beatmung (NIV) starten', r: 1, must: 1, w: 3, needs: ['bga'], needsMsg: 'Die Indikation (Azidose) wurde nicht per BGA gesichert.', why: 'Bei Hyperkapnie mit Azidose (pH ≤ 7,35 und PaCO₂ ≥ 45 mmHg) ist NIV die initiale Beatmungsform. Kontrolle nach 1 bis 2 Stunden.' },
    { id: 'bd', t: 'Salbutamol und Ipratropium vernebeln (luftgetrieben, nicht sauerstoffgetrieben)', r: 1, must: 1, why: 'SABA plus kurzwirksames Anticholinergikum. Lieber luftgetrieben vernebeln.' },
    { id: 'pred', t: 'Prednisolon 40 mg pro Tag für 5 Tage', r: 1, must: 1, why: '40 mg Prednisolon-Äquivalent über 5 Tage bei moderater oder schwerer Exazerbation. Oral gleich wirksam wie i. v.' },
    { id: 'abx', t: 'Antibiotikum i. v. (Piperacillin/Tazobactam 4,5 g), Dauer 5 Tage', r: 1, must: 1, why: 'Indikation: mehr Dyspnoe plus eitrigeres Sputum, außerdem Beatmungspflicht. Stationär laut Hausstandard Piperacillin/Tazobactam.' },
    { id: 'o2', t: 'Sauerstoff reduzieren und kontrolliert titrieren (SpO₂ ab 90 %), BGA wiederholen', r: 1, why: 'Sauerstoff nur kontrolliert, BGA wiederholen (CO₂-Retention). Zielwert im Hausstandard: SpO₂ ab 90 %.' },
    { id: 'nmh', t: 'Thromboseprophylaxe mit NMH s. c.', r: 1, why: 'Bei stationärer Aufnahme: Thromboseprophylaxe.' },
    { id: 'o2hoch', t: 'Sauerstoff 15 l/min über Maske', r: -1, why: 'Hochdosierter Sauerstoff verschlechtert die CO₂-Retention. Sauerstoff nur kontrolliert.' },
    { id: 'theo', t: 'Theophyllin i. v.', r: -1, why: 'Methylxanthine werden wegen Nebenwirkungen nicht empfohlen.' },
    { id: 'dox', t: 'Doxapram als Atemstimulans', r: -1, why: 'Atemstimulanzien sind bei akutem Atemversagen nicht empfohlen.' },
    { id: 'lang', t: 'Prednisolon 100 mg i. v. über 14 Tage', r: -1, why: 'Nicht länger als 5 Tage: längere Kurse erhöhen das Risiko für Pneumonie und Sterblichkeit.' },
    { id: 'tubus', t: 'Sofort intubieren und invasiv beatmen', r: -1, why: 'NIV zuerst. Intubiert wird ohne Verzögerung bei NIV-Versagen, außer in palliativer Situation. Therapieziel vorab klären.' }
  ],
  reaktion: { good: 'Unter NIV und Bronchodilatation sinkt die Atemfrequenz, die Atemarbeit lässt nach, der Patient wird wacher.', bad: 'Die Atemarbeit nimmt zu, der Patient wird schläfriger. Die CO₂-Retention verschlechtert sich.' },
  dispo: [2, 3],
  dispoWhy: 'Hyperkapnische Azidose unter NIV: Überwachungsbereich (IMC) oder Intensivstation. Reevaluation 1 bis 2 Stunden nach NIV-Beginn. Bei NIV-Versagen zügig intubieren, außer es ist eine palliative Situation. Therapieziel vorab erfragen.',
  merke: 'Sauerstoff kontrolliert, BGA wiederholen. Bei Azidose NIV nicht verzögern. Steroid nicht länger als 5 Tage.'
});

CASES.push({
  id: 'anaph', kurz: 'Atemnot nach Insektenstich', pat: '34-jährige Frau', leitfaden: 'Allergische Reaktion und Anaphylaxie', fach: 'Allergie',
  titel: 'Anaphylaxie Grad III nach Insektenstich',
  uebergabe: '34-jährige Frau, vom Rettungsdienst. Vor 15 Minuten im Biergarten von einer Wespe in den Unterarm gestochen. Nach wenigen Minuten Juckreiz am ganzen Körper, Quaddeln, dann Luftnot, Schwindel und ein Engegefühl im Hals.',
  deadline: 15, zielMin: 10,
  vitals: {
    start:  { hf: 134, spo2: 89, sys: 78, dia: 40, af: 28, temp: 36.8 },
    worse:  { hf: 148, spo2: 82, sys: 60, dia: 30, af: 32, temp: 36.8 },
    better: { hf: 108, spo2: 96, sys: 110, dia: 66, af: 20, temp: 36.8 }
  },
  ecg: { start: {}, worse: {}, better: {} },
  anamnese: [
    { q: 'Was ist passiert?', a: 'Wespenstich am rechten Unterarm vor etwa 15 Minuten, die Wespe wurde gesehen. Zuerst Jucken am ganzen Körper, dann Quaddeln, Luftnot, Schwindel, Kloß im Hals.' },
    { q: 'Vorerkrankungen?', a: 'Leichtes Asthma, Salbutamol bei Bedarf. Sonst gesund.' },
    { q: 'Medikamente?', a: 'Orale Kontrazeptiva, Salbutamol bei Bedarf. Kein Betablocker, kein ACE-Hemmer.' },
    { q: 'Frühere Reaktionen?', a: 'Vor zwei Jahren nach einem Wespenstich nur eine große lokale Schwellung. Kein Notfallset, keine bekannte Allergie.' }
  ],
  untersuchung: 'Ängstlich, unruhig, Ansprache möglich (GCS 15). Generalisierte Urtikaria, Gesicht gerötet, Lippen geschwollen. Heiserkeit, Uvula leicht geschwollen. Giemen beidseits. Haut kühl, Rekapillarisierung 3 Sekunden.',
  tests: {
    ekg: { txt: 'Sinustachykardie 134/min, keine ST-Veränderungen.' },
    bga: { art: 'arteriell', rows: [['pH', '7,31', '7,35–7,45', 'l'], ['pCO₂', '46', 'mmHg', 'h'], ['pO₂', '58', 'mmHg', 'l'], ['HCO₃⁻', '20', 'mmol/l', 'l'], ['Laktat', '3,2', 'mmol/l', 'h'], ['K⁺', '3,9', 'mmol/l', '']] },
    sono: { txt: 'Hyperdynamer, kleiner linker Ventrikel, V. cava inferior schmal (Hypovolämie), kein Erguss, kein Pneumothorax.' },
    tryptase: { txt: 'Probe abgenommen, Uhrzeit und Abstand zum Beginn notiert. Ein Ergebnis liegt erst später vor. Die Therapie wird dadurch nie verzögert.' },
    roe: { txt: 'Überblähung ohne Infiltrat. Kein Beitrag zur Akuttherapie.' }
  },
  wichtig: ['tryptase'], unnoetig: ['ct', 'ddimer', 'roe', 'trop', 'labor'],
  dx: [
    { t: 'Anaphylaxie (Grad III) nach Insektenstich', ok: true },
    { t: 'Asthmaanfall' }, { t: 'Vasovagale Synkope' }, { t: 'Hereditäres Angioödem' },
    { t: 'Kardiogener Schock' }, { t: 'Panikattacke' }
  ],
  dxWhy: 'Akuter Beginn nach bekanntem Auslöser mit Haut- und Schleimhautzeichen plus Atemwegsbeteiligung (Giemen, Heiserkeit) und Kreislaufbeteiligung (Hypotonie, Tachykardie). Die Diagnose ist klinisch, ein Labor wird nicht abgewartet.',
  therapie: [
    { id: 'adr', t: 'Adrenalin 0,5 mg i. m. (0,5 ml, 1 mg/ml unverdünnt), anterolateraler Oberschenkel', r: 1, must: 1, w: 4, why: 'Sofort Adrenalin i. m. Erwachsene 0,5 mg. Ohne Besserung nach 5 Minuten wiederholen.' },
    { id: 'lagern', t: 'Flach lagern, Beine hoch, nicht aufstehen lassen', r: 1, why: 'Flach lagern. Bei Atemnot ohne Hypotonie sitzend. Aufstehen oder Aufsetzen kann zum Kreislaufkollaps führen.' },
    { id: 'o2', t: 'Sauerstoff 15 l/min, dann Ziel SpO₂ 94 bis 98 %', r: 1, why: 'Sauerstoff 15 l/min, dann Zielsättigung 94 bis 98 %.' },
    { id: 'vol', t: 'Zugang (≥ 18 G) und balancierte Vollelektrolytlösung 500 bis 1000 ml', r: 1, must: 1, why: 'Erwachsene 500 bis 1000 ml und wiederholen. Bei Schock oft 1 bis 3 Liter.' },
    { id: 'salb', t: 'Salbutamol inhalativ bei Bronchialobstruktion (z. B. 4 bis 8 Hübe mit Spacer)', r: 1, why: 'Bei Bronchialobstruktion zusätzlich, nie statt Adrenalin.' },
    { id: 'adr2', t: 'Adrenalin i. m. nach 5 Minuten wiederholen, wenn keine Besserung', r: 1, why: 'Wiederholung nach 5 Minuten ohne Besserung. Bei Atem- oder Kreislaufsymptomen trotz 2 Dosen: Adrenalin-Perfusor.' },
    { id: 'ah', t: 'Antihistaminikum (Dimetinden) und Prednisolon i. v. – nach Adrenalin, Sauerstoff und Volumen', r: 1, why: 'Antiallergika erst nach Adrenalin, Sauerstoff und Volumen. Die Leitlinien sind bei Glukokortikoiden uneinheitlich.' },
    { id: 'adriv', t: 'Adrenalin 1 mg unverdünnt als i. v. Bolus', r: -1, w: 4, why: 'Nie 1 mg/ml unverdünnt i. v. Der i. v. Bolus ist nur Erfahrenen, verdünnt (50 µg) und unter Monitoring vorbehalten.' },
    { id: 'adrsc', t: 'Adrenalin s. c. in den Oberarm', r: -1, why: 'Nicht subkutan. Die Aufnahme ist schlechter, die Wirkung verzögert.' },
    { id: 'predz', t: 'Prednisolon 250 mg zuerst, Adrenalin nur bei Verschlechterung', r: -1, w: 4, why: 'Adrenalin zuerst. Glukokortikoide wirken zu spät und sind nachrangig.' },
    { id: 'sitz', t: 'Patientin aufsetzen und Kreislauf mit Gehen anregen', r: -1, why: 'Nicht aufsetzen oder aufstehen lassen.' },
    { id: 'hes', t: 'Hydroxyethylstärke 500 ml als Volumen', r: -1, why: 'Kein HES, keine Gelatine, kein Dextran.' }
  ],
  reaktion: { good: 'Nach Adrenalin steigen Blutdruck und Sättigung, die Luftnot lässt nach, die Quaddeln blassen ab.', bad: 'Blutdruck und Sättigung fallen weiter, die Patientin wird kaltschweißig und apathisch.' },
  dispo: [1, 2],
  dispoWhy: 'Schwere Reaktion: Überwachung mindestens 6 Stunden (2 Adrenalingaben), nach S2k bei schwerer Reaktion 24 Stunden stationär. Biphasische Reaktionen treten bei 5 bis 20 % auf. Intensivstation bei refraktärem Verlauf und nach Reanimation. Notfallset, Anaphylaxiepass und Allergologie vor der Entlassung.',
  merke: 'Adrenalin i. m. zuerst. Antiallergika erst danach. Keine Tryptase-Abwartezeit. Nie 1 mg/ml unverdünnt i. v.'
});

CASES.push({
  id: 'tca', kurz: 'Bewusstseinsstörung nach Tabletten', pat: '31-jährige Frau', leitfaden: 'Intoxikation', fach: 'Toxikologie',
  titel: 'Intoxikation mit trizyklischem Antidepressivum',
  uebergabe: '31-jährige Frau, von der Mitbewohnerin schläfrig gefunden. Neben ihr ein Abschiedsbrief und leere Blister. Die Mitbewohnerin hat Fotos der Packungen mitgebracht: Amitriptylin 75 mg, etwa 40 Tabletten fehlen. Einnahme vermutlich vor 90 Minuten.',
  deadline: 30, zielMin: 25,
  vitals: {
    start:  { hf: 126, spo2: 95, sys: 92, dia: 54, af: 20, temp: 38.0 },
    worse:  { hf: 142, spo2: 90, sys: 76, dia: 40, af: 12, temp: 38.6 },
    better: { hf: 104, spo2: 97, sys: 112, dia: 68, af: 18, temp: 37.6 }
  },
  ecg: { start: { qw: 2.0, tA: 0.2 }, worse: { qw: 3.2, tA: 0.1 }, better: { qw: 1.1, tA: 0.28 } },
  anamnese: [
    { q: 'Was wurde eingenommen?', a: 'Amitriptylin 75 mg (Retard nicht angegeben), etwa 40 Tabletten fehlen (rund 3 g, bei 65 kg über 45 mg/kg). Dazu laut Mitbewohnerin eine Flasche Wein. Keine weiteren Packungen gefunden.' },
    { q: 'Wann?', a: 'Die Mitbewohnerin hat die Patientin um 20:30 Uhr noch wach gesehen, um 21:50 Uhr schläfrig gefunden. Einnahme vermutlich vor etwa 90 Minuten.' },
    { q: 'Vorerkrankungen?', a: 'Depression, Migräne. Verordnet ist Amitriptylin 25 mg abends. Keine weiteren Medikamente. Schwangerschaft nicht bekannt.' },
    { q: 'Warum?', a: 'Suizidale Absicht (Abschiedsbrief).' }
  ],
  untersuchung: 'Somnolent, auf Ansprache erweckbar, GCS 12. Pupillen weit, träge reagierend. Haut warm und trocken. Harnblase gefüllt tastbar, Darmgeräusche abgeschwächt. Reflexe lebhaft. Keine Einstiche, keine Pflaster.',
  tests: {
    bz: { txt: 'Blutzucker 98 mg/dl.' },
    ekg: { txt: 'Sinustachykardie 126/min, QRS-Komplex verbreitert (138 ms), terminale R-Zacke in aVR, QTc 480 ms.' },
    bga: { art: 'arteriell', rows: [['pH', '7,31', '7,35–7,45', 'l'], ['pCO₂', '44', 'mmHg', 'h'], ['pO₂', '82', 'mmHg', ''], ['HCO₃⁻', '19', 'mmol/l', 'l'], ['Laktat', '2,8', 'mmol/l', 'h'], ['K⁺', '3,6', 'mmol/l', ''], ['Na⁺', '140', 'mmol/l', ''], ['Glukose', '98', 'mg/dl', '']] },
    labor: { rows: [['Leukozyten', '12,4', '/nl', 'h'], ['Kreatinin', '0,8', 'mg/dl', ''], ['CK', '210', 'U/l', 'h'], ['INR', '1,0', '', ''], ['ASAT/ALAT', 'normal', '', '']] },
    tox: { rows: [['Paracetamol', 'unter Nachweisgrenze', '', ''], ['Ethanol', '0,8', '‰', 'h'], ['Urin-Schnelltest', 'TCA positiv', 'Hinweis, kein Beweis', 'h']], note: 'Der Urin-Schnelltest kann falsch positiv oder falsch negativ sein. Die Klinik und das EKG zählen.' },
    trop: { rows: [['hs-Troponin T', '9', '< 14 ng/l', '']] },
    sono: { txt: 'Herzfunktion erhalten, V. cava schmal, Harnblase stark gefüllt, keine freie Flüssigkeit.' }
  },
  wichtig: ['ekg', 'bga', 'tox', 'bz'], unnoetig: ['ct', 'ddimer', 'tryptase'],
  dx: [
    { t: 'Intoxikation mit trizyklischem Antidepressivum', ok: true },
    { t: 'Opioidintoxikation' }, { t: 'Benzodiazepin-Intoxikation' }, { t: 'Serotoninsyndrom' },
    { t: 'Alkoholintoxikation' }, { t: 'Paracetamolintoxikation' }
  ],
  dxWhy: 'Anticholinerges Toxidrom (Delir und Somnolenz, Tachykardie, Mydriasis, trockene Haut, Harnverhalt) plus Natriumkanalblockade im EKG (QRS über 100 ms, R in aVR). Opioide würden Miosis machen, Benzodiazepine keine Tachykardie mit breitem QRS.',
  therapie: [
    { id: 'bic', t: 'Natriumbikarbonat 8,4 % 1 bis 2 mmol/kg (ml/kg) als Bolus, EKG kontrollieren', r: 1, must: 1, w: 4, needs: ['ekg'], needsMsg: 'Der QRS-Befund lag nicht vor.', why: 'Bei QRS über 100 ms, Hypotonie oder Arrhythmie: NaHCO₃-Bolus unter EKG. pH höchstens 7,50 bis 7,55, Kalium ersetzen.' },
    { id: 'monitor', t: 'Monitor, 2 Zugänge, Eigenschutz, Giftnotruf anrufen (0228 19240)', r: 1, must: 1, why: 'Früh den Giftnotruf anrufen (Alter, Gewicht, Substanz, Menge, Zeit, Befund bereithalten).' },
    { id: 'bzd', t: 'Benzodiazepin i. v. titriert bei Krampf oder Agitation', r: 1, why: 'Bei Krampf Benzodiazepin.' },
    { id: 'vol', t: 'Kristalloide bei Hypotonie, früh Vasopressor, wenn nötig', r: 1, why: 'Volumen bei Hypotonie, früh Vasopressor.' },
    { id: 'psy', t: 'Patientin nicht allein lassen, psychiatrische Beurteilung einplanen', r: 1, why: 'Jede absichtliche Intoxikation wird vor Entlassung psychiatrisch beurteilt, bis dahin nicht allein lassen.' },
    { id: 'kohle', t: 'Aktivkohle 50 g über Magensonde bei der somnolenten Patientin, ohne Atemwegssicherung', r: -1, w: 3, why: 'Keine Kohle, wenn Schutzreflexe fehlen oder zu erlöschen drohen (ohne Intubation). Magensonde nie nur für Kohle ohne Intubation legen.' },
    { id: 'phy', t: 'Physostigmin 2 mg i. v. gegen die anticholinergen Zeichen', r: -1, w: 3, why: 'Physostigmin ist bei TCA, Bradykardie und Krampfneigung nicht anzuwenden: bei Natriumkanalblockern Physostigmin und Flumazenil vermeiden.' },
    { id: 'flum', t: 'Flumazenil 0,2 mg i. v. bei Bewusstseinsstörung', r: -1, why: 'Nicht bei unklarem Koma, Mischintoxikation und Krampfneigung. Bei TCA vermeiden.' },
    { id: 'spuel', t: 'Magenspülung durchführen', r: -1, why: 'Magenspülung nicht routinemäßig, kein induziertes Erbrechen.' },
    { id: 'nalo', t: 'Naloxon 0,4 mg i. v. „auf Verdacht“', r: -1, why: 'Kein Opioid-Toxidrom: die Pupillen sind weit, nicht eng, und die Atemfrequenz ist normal.' }
  ],
  reaktion: { good: 'Nach dem Bikarbonat-Bolus werden die Kammerkomplexe schmaler, der Blutdruck steigt, die Tachykardie lässt nach.', bad: 'Der QRS-Komplex verbreitert sich weiter, der Blutdruck fällt, die Patientin wird komatös.' },
  dispo: [3],
  dispoWhy: 'QRS-Verlängerung, Hypotonie und Krampfgefahr: Intensivstation. Auch bei beschwerdefreier Patientin mit normalem EKG mindestens 6 Stunden Monitor. Danach psychiatrische Beurteilung vor jeder Entlassung.',
  merke: 'QRS über 100 ms: Natriumbikarbonat. Kein Physostigmin, kein Flumazenil. Kohle nur bei sicherem Atemweg. Behandle den Menschen, nicht den Laborwert.'
});

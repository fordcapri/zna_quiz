/* ZNA Quiz – Fälle 1 bis 4. Inhalte aus den ZNA-Leitfäden (Langversionen). Fiktive Patienten, Werte für das Spiel gewählt.
   Entwurf: ärztlich zu prüfen. Aufbau eines Falls: siehe index.html (Kommentar "Fallformat"). */
const CASES = [];

CASES.push({
  id: 'stemi', kurz: 'Thoraxschmerz', pat: '58-jähriger Mann', leitfaden: 'STEMI', fach: 'Herz-Kreislauf',
  titel: 'Akuter Hinterwandinfarkt (STEMI)',
  uebergabe: '58-jähriger Mann, mit dem Taxi gekommen. Seit etwa 80 Minuten Druckgefühl hinter dem Brustbein mit Ausstrahlung in den linken Arm und Kiefer, kaltschweißig, Übelkeit. Keine Besserung in Ruhe.',
  deadline: 30, zielMin: 20,
  vitals: {
    start:  { hf: 58, spo2: 96, sys: 132, dia: 80, af: 18, temp: 36.7 },
    worse:  { hf: 44, spo2: 93, sys: 84, dia: 50, af: 22, temp: 36.6 },
    better: { hf: 66, spo2: 97, sys: 128, dia: 78, af: 16, temp: 36.7 }
  },
  ecg: { start: { st: 0.32 }, worse: { st: 0.4, pA: 0.05 }, better: { st: 0.12 } },
  anamnese: [
    { q: 'Wie sind die Beschwerden?', a: 'Beginn vor 80 Minuten in Ruhe, Schmerzstärke 8 von 10, Druck wie ein Band, keine Atemabhängigkeit, kein Zusammenhang mit Bewegung.' },
    { q: 'Vorerkrankungen und Risiko?', a: 'Arterielle Hypertonie, Hypercholesterinämie ohne Behandlung, Raucher (30 Packungsjahre). Vater Herzinfarkt mit 54 Jahren.' },
    { q: 'Medikamente?', a: 'Ramipril 5 mg morgens. Keine Blutverdünner.' },
    { q: 'Blutungsrisiko?', a: 'Keine Blutungen, kein Schlaganfall, keine Operation oder Verletzung in letzter Zeit.' },
    { q: 'Allergien?', a: 'Keine bekannt.' }
  ],
  untersuchung: 'Wach, orientiert (GCS 15), blass, kaltschweißig. Herztöne rein, rhythmisch. Lunge beidseits vesikulär, keine Rasselgeräusche. Keine Beinödeme, Pulse seitengleich tastbar. Abdomen weich.',
  tests: {
    ekg: { txt: 'Sinusrhythmus 58/min. ST-Hebungen in II, III und aVF (bis 3 mm) mit spiegelbildlichen ST-Senkungen in I und aVL. Erweiterte Ableitungen (V3R, V4R, V7 bis V9) ohne zusätzlichen Befund.' },
    trop: { rows: [['hs-Troponin T', '86', '< 14 ng/l', 'h']], note: 'Der Wert bestätigt den Infarkt, ändert aber die Strategie nicht.' },
    bga: { art: 'kapillär', rows: [['pH', '7,40', '7,35–7,45', ''], ['pCO₂', '38', 'mmHg', ''], ['pO₂', '82', 'mmHg', ''], ['Laktat', '1,8', '< 2,0 mmol/l', ''], ['K⁺', '4,1', '3,5–5,0 mmol/l', ''], ['Glukose', '128', 'mg/dl', '']] },
    labor: { rows: [['Leukozyten', '11,2', '/nl', 'h'], ['Hb', '14,8', 'g/dl', ''], ['Kreatinin', '1,0', 'mg/dl', ''], ['CRP', '< 5', 'mg/l', ''], ['INR', '1,0', '', '']] },
    sono: { txt: 'Hypokinesie der Hinterwand, LV-Funktion leicht reduziert (EF etwa 50 %). Kein Perikarderguss, RV nicht dilatiert.' },
    roe: { txt: 'Herz normal groß, keine Stauung, kein Infiltrat. Befund nach 15 Minuten, ohne Konsequenz.' },
    ct: { txt: 'Keine Aortendissektion, keine Lungenembolie. Der Patient war 35 Minuten im CT, das Katheterlabor hat gewartet.' }
  },
  wichtig: ['ekg', 'trop'], unnoetig: ['ct', 'ddimer', 'roe'],
  dx: [
    { t: 'Akuter Hinterwandinfarkt (STEMI)', ok: true },
    { t: 'NSTEMI' }, { t: 'Akute Aortendissektion Typ A' }, { t: 'Akute Perikarditis' },
    { t: 'Lungenarterienembolie' }, { t: 'Refluxösophagitis' }
  ],
  dxWhy: 'ST-Hebungen in II, III, aVF mit spiegelbildlichen Senkungen und typische Klinik innerhalb von 12 Stunden: Arbeitsdiagnose STEMI. Das EKG soll innerhalb von 10 Minuten nach Erstkontakt vorliegen.',
  therapie: [
    { id: 'katheter', t: 'Katheterlabor informieren, Patient für primäre PCI vorbereiten', r: 1, must: 1, w: 3, why: 'Primäre PCI, wenn die Diagnose bis zur PCI unter 120 Minuten möglich ist (I A). Das Labor wird vorab informiert, nicht erst nach der Erstversorgung.' },
    { id: 'ass', t: 'Acetylsalicylsäure 250 mg i. v. (oder 300 mg p. o.)', r: 1, must: 1, why: 'ASS ist neben Heparin das Einzige, was vor der PCI in der ZNA gegeben wird (I A).' },
    { id: 'ufh', t: 'Unfraktioniertes Heparin 5.000 IE i. v.', r: 1, must: 1, why: 'Hausstandard: sofort in der ZNA, außer der Rettungsdienst hat es schon gegeben.' },
    { id: 'monitor', t: 'Monitor, Defibrillator-Pads sofort kleben, 2 Zugänge', r: 1, why: 'Monitor und Defibrillator sofort bei jedem STEMI-Verdacht (I B). Fast Patches werden immer sofort geklebt.' },
    { id: 'opioid', t: 'Opioid i. v. zur Schmerzlinderung erwägen', r: 1, why: 'Zur Schmerzlinderung erwägen (IIa C).' },
    { id: 'tica', t: 'Ticagrelor 180 mg p. o. schon in der ZNA', r: -1, why: 'Hausstandard: außer ASS und Heparin wird vor der PCI nichts gegeben. Die Vorbehandlung ist nur eine Kann-Empfehlung (IIb B).' },
    { id: 'o2', t: 'Sauerstoff 15 l/min über Maske', r: -1, why: 'Sauerstoff nur bei SaO₂ unter 90 %. Routinemäßig ohne Hypoxämie nicht empfohlen (III A). Hier SpO₂ 96 %.' },
    { id: 'lyse', t: 'Systemische Fibrinolyse (Alteplase)', r: -1, w: 3, why: 'Nur wenn keine PCI innerhalb von 120 Minuten möglich ist. Am Standort nicht vorgesehen.' },
    { id: 'fonda', t: 'Fondaparinux s. c.', r: -1, why: 'Bei primärer PCI nicht empfohlen (III B).' },
    { id: 'warten', t: 'Zweite Troponinbestimmung abwarten, dann Katheter entscheiden', r: -1, w: 3, why: 'Die Uhr läuft ab Diagnose. Bei ST-Hebung wird nicht auf den Troponinverlauf gewartet.' }
  ],
  reaktion: { good: 'Die Schmerzen lassen nach, der Kreislauf ist stabil. Das Katheterlabor übernimmt.', bad: 'Zunehmende Bradykardie und Hypotonie, der Patient wird unruhig. Die Reperfusion verzögert sich.' },
  dispo: [3],
  dispoWhy: 'Nach erfolgreicher, unkomplizierter Reperfusion mindestens 24 Stunden CCU oder Intensivstation, danach weitere 24 bis 48 Stunden Überwachungsbett. Der Weg führt zuerst ins Herzkatheterlabor.',
  merke: 'Die Uhr läuft ab Diagnose. Vor der PCI nur ASS und Heparin. Sauerstoff nur bei Hypoxämie.'
});

CASES.push({
  id: 'lae', kurz: 'Luftnot und Synkope', pat: '52-jährige Frau', leitfaden: 'Lungenarterienembolie', fach: 'Lunge',
  titel: 'Lungenarterienembolie mit Rechtsherzbelastung',
  uebergabe: '52-jährige Frau, vom Hausarzt eingewiesen. Seit zwei Tagen zunehmende Luftnot, heute früh kurze Synkope beim Aufstehen, stechender Schmerz rechts beim Einatmen. Vor 12 Tagen Kniegelenkersatz links, seither kaum mobil, das linke Bein ist dicker.',
  deadline: 40, zielMin: 30,
  vitals: {
    start:  { hf: 118, spo2: 89, sys: 112, dia: 72, af: 26, temp: 37.4 },
    worse:  { hf: 134, spo2: 83, sys: 82, dia: 50, af: 32, temp: 37.4 },
    better: { hf: 102, spo2: 94, sys: 120, dia: 76, af: 22, temp: 37.3 }
  },
  ecg: { start: { tA: 0.1 }, worse: { tA: 0.0 }, better: { tA: 0.15 } },
  anamnese: [
    { q: 'Wie begannen die Beschwerden?', a: 'Seit zwei Tagen zunehmend Luftnot beim Gehen, heute in Ruhe. Beim Aufstehen kurz schwarz vor Augen, Sturz ohne Kopfverletzung. Husten ohne Auswurf, kein Blut.' },
    { q: 'Risikofaktoren?', a: 'Knie-Endoprothese links vor 12 Tagen, seitdem überwiegend Bettruhe. Linkes Bein seit vier Tagen geschwollen und gespannt. Keine frühere Thrombose, keine Krebserkrankung.' },
    { q: 'Medikamente?', a: 'Ibuprofen bei Bedarf. Keine Blutverdünner, keine Hormone (kein Östrogen).' },
    { q: 'Blutungsrisiko?', a: 'Keine aktive Blutung, kein Schlaganfall in der Vorgeschichte. Operationswunde reizlos.' },
    { q: 'Vorerkrankungen?', a: 'Keine chronische Herz- oder Lungenerkrankung. Nichtraucherin.' }
  ],
  untersuchung: 'Wach, orientiert, deutlich dyspnoisch, Lippen leicht livide. Lunge beidseits belüftet, keine Rasselgeräusche. Halsvenen gestaut. Linker Unterschenkel geschwollen, überwärmt und druckschmerzhaft, Operationsnarbe reizlos.',
  tests: {
    ekg: { txt: 'Sinustachykardie 118/min, inkompletter Rechtsschenkelblock, T-Inversionen V1 bis V3, angedeutetes S1Q3T3.' },
    bga: { art: 'arteriell', rows: [['pH', '7,47', '7,35–7,45', 'h'], ['pCO₂', '31', 'mmHg', 'l'], ['pO₂', '56', 'mmHg (Raumluft)', 'c'], ['HCO₃⁻', '22', 'mmol/l', ''], ['Laktat', '2,3', '< 2,0 mmol/l', 'h'], ['K⁺', '3,9', 'mmol/l', ''], ['Glukose', '118', 'mg/dl', '']] },
    labor: { rows: [['Leukozyten', '10,1', '/nl', ''], ['Hb', '12,9', 'g/dl', ''], ['Kreatinin', '0,8', 'mg/dl', ''], ['CRP', '28', 'mg/l', 'h'], ['INR', '1,0', '', '']] },
    trop: { rows: [['hs-Troponin T', '52', '< 14 ng/l', 'h']], note: 'Troponin positiv: Zeichen der Rechtsherzbelastung.' },
    ddimer: { rows: [['D-Dimer', '4,8', '< 0,5 mg/l FEU', 'c']], note: 'Bei hoher klinischer Wahrscheinlichkeit ist ein D-Dimer nicht nötig. Es ändert nichts am Vorgehen.' },
    sono: { txt: 'Rechter Ventrikel dilatiert (RV/LV über 1), McConnell-Zeichen, D-förmiger linker Ventrikel, V. cava inferior gestaut. Kompressionssonographie Bein links: V. poplitea nicht komprimierbar (proximale Thrombose).' },
    roe: { txt: 'Kein Infiltrat, kein Pneumothorax, kein Erguss. Unspezifisch.' },
    ct: { txt: 'CT-Pulmonalisangiographie: Embolie in der rechten Pulmonalarterie bis in die Lappenarterien, RV/LV-Verhältnis 1,3.' }
  },
  wichtig: ['sono', 'ct', 'trop', 'bga'], unnoetig: ['ddimer'],
  dx: [
    { t: 'Lungenarterienembolie mit Rechtsherzbelastung', ok: true },
    { t: 'Pneumonie rechts' }, { t: 'Akutes Koronarsyndrom' }, { t: 'Spannungspneumothorax' },
    { t: 'Dekompensierte Herzinsuffizienz' }, { t: 'Hyperventilation bei Angst' }
  ],
  dxWhy: 'Wells: Zeichen einer Thrombose (3), Embolie wahrscheinlicher als Alternativen (3), Herzfrequenz über 100 (1,5), Operation vor weniger als 4 Wochen (1,5), zusammen 9 Punkte: hohe Wahrscheinlichkeit. sPESI 2 (Herzfrequenz ≥ 110, SpO₂ < 90 %). Rechtsherzbelastung im Echo plus positives Troponin: intermediär-hohes Risiko.',
  therapie: [
    { id: 'ak', t: 'Sofort therapeutisch antikoagulieren (Enoxaparin 1 mg/kg s. c. oder UFH 80 IE/kg Bolus, dann 18 IE/kg/h)', r: 1, must: 1, w: 3, why: 'Bei hoher oder mittlerer Wahrscheinlichkeit schon vor der Bildgebung antikoagulieren (I C).' },
    { id: 'o2', t: 'Sauerstoff nach Bedarf (Ziel SpO₂ über 90 %)', r: 1, why: 'Hypoxämie behandeln, bei Schock ggf. High-Flow.' },
    { id: 'pert', t: 'Intensivmedizin und Spezialisten früh einbinden, Monitor', r: 1, why: 'Bei Rechtsherzbelastung Spezialist und Überwachungsplatz früh einbinden. Rescue-Lyse bleibt bei Verschlechterung möglich (I B).' },
    { id: 'lyse', t: 'Systemische Lyse mit Alteplase 100 mg', r: -1, w: 3, why: 'Routinelyse bei intermediär-hohem Risiko nicht empfohlen (III B). Große Operation vor weniger als 3 Wochen ist eine absolute Kontraindikation.' },
    { id: 'vol', t: 'Volumenbolus 2 Liter Kristalloide', r: -1, why: 'Volumengabe vorsichtig, höchstens 500 ml. Zu viel Volumen belastet den rechten Ventrikel.' },
    { id: 'intub', t: 'Sedierung und Intubation zur Sicherheit', r: -1, w: 3, why: 'Sedierung und Intubation meiden, solange eine RV-Dysfunktion besteht: Kreislaufstillstand nach Narkoseeinleitung ist beschrieben.' },
    { id: 'abx', t: 'Breitspektrum-Antibiotikum bei Verdacht auf Pneumonie', r: -1, why: 'Kein Hinweis auf eine Pneumonie (CRP nur leicht erhöht, Röntgen ohne Infiltrat).' },
    { id: 'vcf', t: 'Vena-cava-Filter einlegen', r: -1, why: 'Nicht routinemäßig, nur bei absoluter Kontraindikation gegen Antikoagulation.' }
  ],
  reaktion: { good: 'Unter Heparin und Sauerstoff stabilisiert sich der Kreislauf, die Sättigung steigt.', bad: 'Die Rechtsherzbelastung nimmt zu: Blutdruck und Sättigung fallen weiter.' },
  dispo: [2, 3],
  dispoWhy: 'Intermediär-hohes Risiko (Rechtsherzbelastung und positives Troponin): stationär mit Monitorüberwachung (IMC oder Intensiv), Rescue-Lyse bei Verschlechterung. Frühentlassung wäre nur bei niedrigem Risiko (sPESI 0, Hestia negativ) sicher.',
  merke: 'Bei hoher Wahrscheinlichkeit erst antikoagulieren, dann Bildgebung. Keine Routinelyse bei intermediär-hohem Risiko. Sedierung und Intubation sind gefährlich.'
});

CASES.push({
  id: 'sepsis', kurz: 'Fieber und Verwirrtheit', pat: '76-jährige Frau', leitfaden: 'Sepsis', fach: 'Infektiologie',
  titel: 'Septischer Schock bei Urosepsis',
  uebergabe: '76-jährige Frau, vom Rettungsdienst aus der Wohnung. Seit zwei Tagen Fieber, Schüttelfrost und Brennen beim Wasserlassen, seit heute früh verwirrt und kaum Flüssigkeit aufgenommen. Die Tochter hat den Notruf gewählt.',
  deadline: 30, zielMin: 25,
  vitals: {
    start:  { hf: 124, spo2: 93, sys: 84, dia: 46, af: 26, temp: 39.4 },
    worse:  { hf: 140, spo2: 90, sys: 68, dia: 36, af: 30, temp: 39.6 },
    better: { hf: 108, spo2: 96, sys: 108, dia: 60, af: 22, temp: 38.9 }
  },
  ecg: { start: {}, worse: {}, better: {} },
  anamnese: [
    { q: 'Wie begannen die Beschwerden?', a: 'Seit zwei Tagen Brennen beim Wasserlassen und häufiger Harndrang, Fieber und Schüttelfrost. Heute früh verwirrt, erkennt die Tochter zeitweise nicht.' },
    { q: 'Vorerkrankungen?', a: 'Diabetes mellitus Typ 2, arterielle Hypertonie, wiederkehrende Harnwegsinfekte.' },
    { q: 'Medikamente und Allergien?', a: 'Metformin, Ramipril. Keine Antibiotika in den letzten Wochen. Keine Allergien bekannt.' },
    { q: 'Therapieziele?', a: 'Die Tochter sagt: Die Mutter wünscht ausdrücklich alle Maßnahmen, auch Intensivstation. Keine Patientenverfügung mit Einschränkungen.' }
  ],
  untersuchung: 'Somnolent, zeitlich und örtlich desorientiert (GCS 13), Haut heiß und trocken, Rekapillarisierungszeit 4 Sekunden. Schleimhäute trocken. Klopfschmerz im rechten Nierenlager. Lunge frei, Abdomen weich. NEWS2 nach Aufnahmewerten: 15 Punkte.',
  tests: {
    ekg: { txt: 'Sinustachykardie 122/min, keine ST-Streckenveränderungen.' },
    bga: { art: 'arteriell', rows: [['pH', '7,29', '7,35–7,45', 'c'], ['pCO₂', '30', 'mmHg', 'l'], ['pO₂', '68', 'mmHg', 'l'], ['HCO₃⁻', '14', 'mmol/l', 'l'], ['Laktat', '4,6', '< 2,0 mmol/l', 'c'], ['K⁺', '4,8', 'mmol/l', ''], ['Na⁺', '134', 'mmol/l', 'l'], ['Glukose', '246', 'mg/dl', 'h']] },
    labor: { rows: [['Leukozyten', '21,8', '/nl', 'c'], ['CRP', '214', 'mg/l', 'c'], ['Procalcitonin', '18,4', 'ng/ml', 'c'], ['Kreatinin', '2,3', 'mg/dl (sonst 0,9)', 'c'], ['Harnstoff', '78', 'mg/dl', 'h'], ['Bilirubin', '1,9', 'mg/dl', 'h'], ['Thrombozyten', '98', '/nl', 'l'], ['INR', '1,4', '', 'h']] },
    trop: { rows: [['hs-Troponin T', '38', '< 14 ng/l', 'h']], note: 'Leicht erhöht, am ehesten septisch bedingt, ohne EKG-Zeichen eines Infarkts.' },
    urin: { rows: [['Leukozyten', '++++', '', 'c'], ['Nitrit', 'positiv', '', 'c'], ['Bakterien', 'massenhaft', '', 'c'], ['Glukose', '++', '', 'h']] },
    sono: { txt: 'Keine Harnstauung. V. cava inferior schmal, kollabiert. Hyperdynamer linker Ventrikel, kein Perikarderguss.' },
    bk: { txt: 'Zwei Blutkultur-Sets abgenommen. Das Ergebnis liegt erst nach Tagen vor.' }
  },
  wichtig: ['bk', 'bga', 'labor', 'urin'], unnoetig: ['ddimer', 'tryptase'],
  dx: [
    { t: 'Septischer Schock bei Urosepsis', ok: true },
    { t: 'Pyelonephritis ohne Organdysfunktion' }, { t: 'Diabetische Ketoazidose' }, { t: 'Kardiogener Schock' },
    { t: 'Anaphylaktischer Schock' }, { t: 'Exsikkose mit Delir ohne Infekt' }
  ],
  dxWhy: 'Infekt plus akute Organdysfunktion (Verwirrtheit, Hypotonie, Kreatininanstieg, Thrombozytopenie) und Hypotonie mit Laktat über 2 mmol/l: Sepsis, bei Vasopressorbedarf trotz Volumen septischer Schock. Der NEWS2 liegt bei 15.',
  therapie: [
    { id: 'abx', t: 'Antibiotikum i. v. so schnell wie möglich, Ziel innerhalb 1 Stunde', r: 1, must: 1, w: 3, needs: ['bk'], needsMsg: 'Die Blutkulturen fehlten vor der ersten Antibiotikagabe.', why: 'Beim septischen Schock Antiinfektiva idealerweise innerhalb 1 Stunde (stark). Vorher mindestens 2 Blutkultur-Sets, aber ohne die Therapie aufzuhalten.' },
    { id: 'vol', t: 'Balancierte Kristalloide, Richtwert 30 ml/kg in den ersten 3 Stunden', r: 1, must: 1, why: 'Balancierte Kristalloide als Mittel der ersten Wahl, Richtwert 30 ml/kg bei Hypoperfusion oder Schock.' },
    { id: 'nor', t: 'Noradrenalin, Ziel-MAP 65 mmHg (auch peripher-venös)', r: 1, must: 1, why: 'Noradrenalin ist Vasopressor erster Wahl, nicht auf den ZVK warten.' },
    { id: 'reeval', t: 'Hämodynamik wiederholt beurteilen, Laktat kontrollieren', r: 1, why: 'Weitere Volumengaben nur bei fortbestehender Hypoperfusion, Steuerung nach Laktat und Rekapillarisierungszeit.' },
    { id: 'hes', t: 'Hydroxyethylstärke 6 % als Volumen', r: -1, why: 'Die Leitlinie rät ab (stark).' },
    { id: 'warten', t: 'Antibiotikum erst nach Erregernachweis in der Urinkultur', r: -1, w: 3, why: 'Beim Schock zählt die Stunde. Der Erreger wird nicht abgewartet.' },
    { id: 'vitc', t: 'Hochdosiert Vitamin C i. v.', r: -1, why: 'Die Leitlinie rät ab (schwach).' },
    { id: 'bic', t: 'Natriumbikarbonat zur Kreislaufstabilisierung', r: -1, why: 'Bikarbonat nur zur Hämodynamikverbesserung wird nicht empfohlen.' },
    { id: 'hc', t: 'Hydrocortison 200 mg sofort, vor Volumen und Vasopressor', r: -1, why: 'Hydrocortison erst bei anhaltendem Vasopressorbedarf trotz Volumen (schwach).' }
  ],
  reaktion: { good: 'Nach Volumen, Antibiotikum und Noradrenalin steigt der Blutdruck, die Patientin wird wacher.', bad: 'Der Kreislauf kippt weiter, Laktat und Herzfrequenz steigen.' },
  dispo: [3],
  dispoWhy: 'Septischer Schock mit Vasopressorbedarf: Intensivstation. Ein NEWS2 von 7 und mehr bedeutet Notfallreaktion und Verlegung auf IMC oder Intensiv.',
  merke: 'Reihenfolge: Zugang, Blutkulturen, Laktat, dann Antibiotika. Schock: Antiinfektiva innerhalb 1 Stunde. NEWS2 bei jedem Verdacht, im Brief.'
});

CASES.push({
  id: 'hyperk', kurz: 'Schwäche und Herzstolpern', pat: '71-jähriger Mann', leitfaden: 'Hyperkaliämie', fach: 'Niere und Elektrolyte',
  titel: 'Schwere Hyperkaliämie mit EKG-Veränderungen',
  uebergabe: '71-jähriger Mann, vom Hausarzt geschickt. Seit drei Tagen Schwäche und Übelkeit, wenig Urin, heute „Herzstolpern“ und kraftlose Beine. Wegen eines Harnwegsinfekts seit fünf Tagen ein neues Antibiotikum.',
  deadline: 25, zielMin: 15,
  vitals: {
    start:  { hf: 42, spo2: 95, sys: 100, dia: 60, af: 16, temp: 36.4 },
    worse:  { hf: 34, spo2: 93, sys: 78, dia: 40, af: 14, temp: 36.3 },
    better: { hf: 68, spo2: 96, sys: 122, dia: 72, af: 15, temp: 36.5 }
  },
  ecg: { start: { qw: 1.9, tA: 0.85, tw: 0.045, pA: 0.04 }, worse: { qw: 4.4, tA: 0.7, tw: 0.08, pA: 0 }, better: { qw: 1, tA: 0.3, tw: 0.06, pA: 0.12 } },
  anamnese: [
    { q: 'Wie begannen die Beschwerden?', a: 'Seit drei Tagen schwach und übel, die Beine tragen kaum. Seit zwei Tagen kaum noch Urin. Heute Herzstolpern und Schwindel.' },
    { q: 'Vorerkrankungen?', a: 'Chronische Nierenerkrankung Stadium 4 (Kreatinin sonst 2,8), arterielle Hypertonie, Diabetes mellitus. Nicht dialysepflichtig.' },
    { q: 'Medikamente?', a: 'Ramipril 10 mg, Spironolacton 25 mg, Ibuprofen bei Rückenschmerzen. Seit fünf Tagen Cotrimoxazol (Trimethoprim) wegen Harnwegsinfekt.' },
    { q: 'Allergien?', a: 'Keine bekannt.' }
  ],
  untersuchung: 'Wach, schwach, orientiert (GCS 15). Puls langsam, unregelmäßig. Lunge frei. Keine Ödeme, Harnblase nicht gefüllt. Muskelkraft Beine herabgesetzt (4 von 5), Reflexe abgeschwächt.',
  tests: {
    ekg: { txt: 'Bradykardie 42/min, flache P-Wellen, PR-Zeit verlängert (240 ms), QRS verbreitert (140 ms), hohe spitze T-Wellen in V2 bis V4.' },
    bga: { art: 'venös', rows: [['K⁺', '7,6', '3,5–5,0 mmol/l', 'c'], ['pH', '7,21', '7,35–7,45', 'c'], ['pCO₂', '36', 'mmHg', ''], ['HCO₃⁻', '14', 'mmol/l', 'l'], ['Na⁺', '131', 'mmol/l', 'l'], ['Laktat', '1,9', 'mmol/l', ''], ['Glukose', '142', 'mg/dl', 'h']] },
    labor: { rows: [['Kalium (Serum)', '7,4', 'mmol/l', 'c'], ['Kreatinin', '6,1', 'mg/dl (sonst 2,8)', 'c'], ['Harnstoff', '189', 'mg/dl', 'c'], ['Leukozyten', '9,0', '/nl', ''], ['Hb', '10,4', 'g/dl', 'l']] },
    trop: { rows: [['hs-Troponin T', '28', '< 14 ng/l', 'h']], note: 'Leicht erhöht, bei Niereninsuffizienz häufig.' },
    urin: { rows: [['Menge', 'wenig', '', 'h'], ['Leukozyten', '+', '', 'h'], ['Nitrit', 'negativ', '', '']] },
    sono: { txt: 'Harnblase leer, keine Stauungsnieren, Herzfunktion normal, kein Erguss.' }
  },
  wichtig: ['ekg', 'bga'], unnoetig: ['ct', 'ddimer', 'roe'],
  dx: [
    { t: 'Schwere Hyperkaliämie mit EKG-Veränderungen', ok: true },
    { t: 'Akutes Koronarsyndrom mit AV-Block' }, { t: 'Hyperkalzämie' }, { t: 'Digitalisintoxikation' },
    { t: 'Hyponatriämie' }, { t: 'Sick-Sinus-Syndrom' }
  ],
  dxWhy: 'Spitze T-Wellen, flache P-Wellen, verlängerte PR-Zeit und breiter QRS mit Bradykardie bei Niereninsuffizienz und passender Medikation (ACE-Hemmer, Spironolacton, Trimethoprim, NSAR). Klinischer Verdacht plus EKG-Veränderung: behandeln, nicht auf das Labor warten.',
  therapie: [
    { id: 'ca', t: 'Calciumglukonat 10 % 30 ml i. v. über 10 Minuten unter EKG-Monitor', r: 1, must: 1, w: 3, why: 'Bei EKG-Veränderung sofort Calcium i. v. zum Schutz des Herzens. Wiederholen, wenn die Veränderungen bleiben.' },
    { id: 'ins', t: 'Insulin-Glukose: 10 IE Altinsulin mit 25 g Glukose i. v.', r: 1, must: 1, needs: ['bz', 'bga'], needsMsg: 'Der Blutzucker wurde vorher nicht gemessen (Hypoglykämie-Risiko).', why: 'Kalium in die Zellen verschieben. Glukose vorher messen, danach über 6 Stunden kontrollieren.' },
    { id: 'dial', t: 'Nephrologie und Intensivmedizin: Dialyse frühzeitig anmelden', r: 1, must: 1, why: 'Bei Anurie oder fortgeschrittener Niereninsuffizienz und K⁺ über 6,5 ist eine Dialyse früh zu klären.' },
    { id: 'salb', t: 'Salbutamol 10 bis 20 mg vernebelt als Zusatz', r: 1, why: 'Nur als Zusatz, nie als alleinige Therapie bei schwerer Hyperkaliämie.' },
    { id: 'szc', t: 'Natriumzirkoniumcyclosilikat (SZC) 10 g p. o.', r: 1, why: 'Notfallbehandlung bei K⁺ ab 6,5 (empfohlen). Binder senken den Bedarf an wiederholten Insulin-Glukose-Gaben.' },
    { id: 'stop', t: 'Auslöser stoppen: Ramipril, Spironolacton, Ibuprofen, Cotrimoxazol', r: 1, why: 'Ohne Beseitigung der Ursache steigt das Kalium wieder (Rebound).' },
    { id: 'bic', t: 'Natriumbikarbonat 8,4 % als Bolus', r: -1, why: 'Nicht routinemäßig i. v. zur Akutbehandlung (schwache Empfehlung).' },
    { id: 'resin', t: 'Calciumresonium rektal', r: -1, why: 'Kein Stellenwert mehr in der Akuttherapie.' },
    { id: 'warten', t: 'Mit Calcium auf den Serumwert aus dem Labor warten', r: -1, w: 3, why: 'Klinischer Verdacht plus EKG-Veränderung: behandeln, nicht auf das Labor warten.' }
  ],
  reaktion: { good: 'Die Kammerkomplexe werden schmaler, die Herzfrequenz steigt, der Blutdruck erholt sich.', bad: 'Der QRS-Komplex verbreitert sich weiter, die Bradykardie nimmt zu. Der Patient droht zu dekompensieren.' },
  dispo: [3, 2],
  dispoWhy: 'Schwere Hyperkaliämie mit instabilem Kreislauf und EKG-Veränderung: Intensiv oder IMC. Dialyse und Kontrollen von K⁺ nach 1, 2, 4, 6 und 24 Stunden, mit Rücksprache beim Oberarzt.',
  merke: 'Calcium schützt nur das Herz und wirkt 30 bis 60 Minuten. Danach sofort Kalium senken. Salbutamol nie allein.'
});

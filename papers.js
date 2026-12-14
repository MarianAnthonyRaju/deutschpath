/* Independent, deterministic exam forms. No runtime APIs or generated network content. */
const Papers=(()=>{
'use strict';
const levels=['A1','A2','B1','B2','C1','C2'];
// Reading, listening, writing, speaking, speaking preparation
const times=[[25,20,20,15,0],[30,30,30,15,0],[65,40,60,15,15],[65,40,75,15,15],[65,40,75,20,20],[80,35,80,15,15]];
const formats=[
 [[5,5,5],[6,4,5],[2,1,2]],
 [[5,5,5,5],[5,5,5,5],[2,1,1,2]],
 [[6,6,7,7,4],[10,5,7,8],[2,1,1,2]],
 [[9,6,6,6,3],[10,6,6,8],[1,2,1,2]],
 [[8,7,8,7],[6,9,8,7],[1,2,1,2]],
 [[10,6,6,8],[15,5,10],[1,1,2]]
];
const words=s=>s.split(' ');
const rows=s=>s.trim().split('\n').map(x=>x.split('|'));
const names=words('Nora Emil Can Jule Luis Mira Theo Nele Mats Amira Jonas Kira Luca Leni Paul Elif Finn Dina Kai Sara Ben Fatma Levin Eva Leon Ida Cem Anja Max Ina Elias Pia Jakob Ayla Tim Julia Jan Sonja Moritz Maia Omar Nina Ole Maja David Lea Felix Katja Sami Lara Klaus Petra Daniel Amelie Ivo Daria Alex Jana Luiska Rami');
const towns=words('Bonn Mainz Essen Erfurt Dresden Bremen Kiel Ulm Weimar Leipzig Jena Rostock Passau Hannover Kassel Hamburg Freiburg Potsdam Berlin München Stuttgart Lübeck Koblenz Heidelberg Aachen Trier Würzburg Köln Augsburg Celle');
const days=words('Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag');
const months=words('Januar Februar März April Mai Juni Juli August September Oktober November Dezember');
const places='am Bahnhof|vor der Schule|im Café am See|an der Post|am Rathaus|im Stadtpark|an der Kirche|im Museum|vor der Bibliothek|an der Brücke|am Hafen|vor dem Kino|im Hof|an der Bushaltestelle|vor der Bäckerei|am Marktplatz|am Haupteingang|im Garten|im Foyer|am Brunnen'.split('|');
const items='eine Flasche Wasser|eine Jacke|ein Foto|einen Stift|eine Tasse|ein Handtuch|eine Tasche|ein Heft|einen Ausweis|eine Fahrkarte|einen Hut|eine Decke|eine Karte|einen Schlüssel|ein Buch|einen Ball|ein Radio|einen Apfel|ein Brötchen|eine Kamera'.split('|');
const travel='mit dem Rad|mit dem Bus|mit der Bahn|zu Fuß|mit dem Auto|mit der Straßenbahn'.split('|');
const hobbies=rows(`
Brot backen|Bäckerei|frisches Brot|Backkurs
im Chor singen|Musikschule|neue Lieder|Chorprobe
Fotos machen|Fotostudio|schöne Bilder|Fotowanderung
Tennis spielen|Sportverein|Tennisschläger|Tennistraining
Deutsch lernen|Sprachschule|deutsche Wörter|Sprachkurs
ein Kleid nähen|Schneiderei|bunte Stoffe|Nähkurs
im See schwimmen|Schwimmclub|kaltes Wasser|Schwimmkurs
Gemüse pflanzen|Gärtnerei|junge Pflanzen|Gartentag
ein Fahrrad reparieren|Radwerkstatt|kaputte Räder|Reparaturkurs
Schach spielen|Schachclub|schwere Aufgaben|Schachabend
Suppe kochen|Kochschule|einfache Rezepte|Kochtreff
einen Film drehen|Filmclub|kurze Filme|Filmprojekt
tanzen lernen|Tanzschule|schnelle Musik|Tanzabend
am Fluss wandern|Wanderverein|lange Wege|Wandertag
Deutsch sprechen|Sprachcafé|kleine Gespräche|Gesprächsrunde
Tiere zeichnen|Kunstschule|bunte Stifte|Zeichenkurs
am See angeln|Angelverein|große Fische|Angeltag
Schränke bauen|Tischlerei|helle Möbel|Holzwerkstatt
Geschichten schreiben|Buchhandlung|spannende Texte|Schreibkurs
durch die Stadt laufen|Laufgruppe|neue Strecken|Stadtlauf
Gitarre spielen|Gitarrenschule|alte Gitarren|Gitarrenkurs
ein Boot fahren|Bootsschule|kleine Boote|Bootsfahrt
im Theater spielen|Theatergruppe|lustige Rollen|Theaterprobe
auf dem Markt helfen|Markthalle|frisches Obst|Markttag
Blumen kaufen|Blumenladen|rote Rosen|Blumenmarkt
einen Hund pflegen|Tierheim|junge Hunde|Hundetraining
Tassen machen|Töpferei|schöne Tassen|Töpferkurs
Karten lesen|Reisebüro|alte Stadtpläne|Stadtführung
einen Computer benutzen|Medienzentrum|neue Computer|Computerkurs
Kaffee kochen|Kaffeerösterei|guten Kaffee|Kaffeekurs
`);
// Each dossier links a concrete proposal to a purpose, an objection, an alternative and an observable outcome.
const topics=rows(`
Nachtbusse|Freitagnacht zwei weitere Busse einsetzen|Schichtarbeitern den Heimweg erleichtern|Auf dem Rückweg bleiben die Busse leer|Ein Rufbus fährt nur bei Bedarf|Fahrgäste nach Mitternacht
Werkzeugverleih|Bohrmaschinen kostenlos verleihen|unnötige Käufe vermeiden|Die Geräte kommen oft beschädigt zurück|Ein Pfand deckt kleinere Schäden|vermiedene Neuanschaffungen
Kino im Dorf|Filme im Gemeindehaus zeigen|Kultur aufs Land bringen|Die Lizenzen sind teuer|Drei Gemeinden teilen sich die Kosten|verkaufte Eintrittskarten
Autofreier Sonntag|das Zentrum monatlich sperren|Kindern mehr Platz geben|Lieferdienste verlieren Zeit|Lieferwagen dürfen bis zehn Uhr durchfahren|spielende Kinder
Leihgärten|Brachflächen an Familien vergeben|frisches Gemüse bezahlbar machen|Im Sommer fehlt Wasser|Eine Zisterne sammelt Regenwasser|geerntete Gemüsekisten
Mittagstisch|die Kantine für Gäste öffnen|Menschen aus der Nachbarschaft zusammenbringen|Mittags gibt es lange Schlangen|Gäste kommen erst nach der Mittagspause|gemeinsame Mahlzeiten
Mehrwegbecher|im Stadion Pfandbecher einführen|Plastikmüll reduzieren|Die Rückgabe dauert lange|Mobile Teams sammeln die Becher ein|zurückgegebene Becher
Lesezeit|jeden Schultag mit einer Geschichte beginnen|die Freude am Lesen fördern|Für andere Fächer bleibt weniger Zeit|Ältere Kinder lesen in der Pause vor|freiwillig gelesene Bücher
Freie Lernräume|Schulräume abends öffnen|ungestörtes Lernen ermöglichen|Abends fehlt Aufsichtspersonal|Studierende übernehmen den Schließdienst|belegte Arbeitsplätze
Musik im Park|sonntags Konzerte anbieten|lokale Bands bekannt machen|Die Nachbarschaft klagt über Lärm|Die Auftritte enden vor dem Abendessen|neue Konzertgäste
Digitale Sprechstunde|Termine per Video anbieten|lange Anfahrten vermeiden|Vielen fehlt eine stabile Verbindung|Ein Raum im Rathaus bietet schnelles Internet|eingesparte Fahrten
Radwege|eine Fahrspur für Fahrräder reservieren|Unfälle verhindern|An Kreuzungen fehlt der Überblick|Neue Ampeln trennen die Verkehrsströme|gemeldete Zusammenstöße
Vier Arbeitstage|die Arbeitswoche verkürzen|Beschäftigte entlasten|Die einzelnen Arbeitstage werden länger|Kürzere Sitzungen schaffen Zeit|geleistete Überstunden
Wohnungstausch|eine Tauschbörse für Wohnungen gründen|Wohnraum besser verteilen|Neue Verträge werden teurer|Die Stadt garantiert die bisherige Miete|erfolgreiche Umzüge
Stadtbäume|Parkplätze bepflanzen|die Straßen im Sommer kühlen|Unter der Straße verlaufen Leitungen|Große Kübel bieten Platz für Wurzeln|schattige Sitzplätze
Bürgerbudget|Anwohner über einen Teil des Haushalts entscheiden lassen|politische Beteiligung stärken|Nur wenige Gruppen reichen Ideen ein|Offene Werkstätten helfen beim Antrag|eingereichte Vorschläge
Reparaturbonus|Rechnungen für Reparaturen bezuschussen|Elektroschrott vermeiden|Die Anträge sind kompliziert|Betriebe ziehen den Rabatt direkt ab|reparierte Geräte
Wasserstationen|öffentliche Trinkbrunnen bauen|Wasser unterwegs zugänglich machen|Die Wartung kostet viel Geld|Lokale Firmen übernehmen Patenschaften|gefüllte Flaschen
Hausaufgaben|Übungsstunden in den Unterricht verlegen|ungleiche Startbedingungen ausgleichen|Schnelle Schüler verlieren die Geduld|Zusatzaufgaben stehen zur Wahl|abgeschlossene Übungen
Regionale Küche|in Schulen regional einkaufen|kurze Lieferwege fördern|Im Winter fehlt die Auswahl|Die Küche lagert Gemüse selbst ein|regionale Lieferungen
Bücherbus|abgelegene Orte regelmäßig anfahren|den Zugang zu Literatur erleichtern|Die Haltezeiten sind zu kurz|Leser bestellen ihre Titel vorab|ausgeliehene Romane
Gründach|Flachdächer bepflanzen|Regenwasser zurückhalten|Alte Gebäude tragen das Gewicht kaum|Leichte Pflanzmatten ersetzen schwere Erde|begrünte Dächer
Berufseinstieg|bezahlte Praktika vermitteln|den Übergang in den Beruf erleichtern|Kleine Firmen scheuen die Kosten|Ein Fonds übernimmt die ersten Wochen|feste Stellen nach dem Praktikum
Paketstationen|Sendungen an Sammelpunkten abgeben|Lieferverkehr verringern|Große Pakete sind schwer zu tragen|Ein Lastenrad steht am Abholort bereit|gebündelte Zustellungen
Stille Stunde|in Geschäften die Musik ausschalten|reizempfindlichen Menschen den Einkauf erleichtern|Laute Durchsagen bleiben bestehen|Hinweise erscheinen auf Bildschirmen|ruhige Einkaufsstunden
Offenes Atelier|Werkstätten für Besucher öffnen|Handwerk sichtbar machen|Unterbrechungen stören die Arbeit|Für Führungen gibt es feste Zeitfenster|besuchte Werkstätten
Licht in der Stadt|Straßenlampen nachts dimmen|Insekten schützen|Manche Wege wirken unsicher|Sensoren schalten bei Bewegung mehr Licht ein|nächtliche Lichtstunden
Schulgarten|mit Klassen Obst anbauen|Kindern die Herkunft ihrer Nahrung zeigen|In den Ferien kümmert sich niemand um die Beete|Familien wechseln sich beim Gießen ab|beteiligte Schulklassen
Wanderwege|beliebte Wege zeitweise schließen|seltene Vögel schützen|Gäste weichen auf sensible Flächen aus|Schilder weisen sichere Alternativen aus|ungestörte Brutplätze
Untertitel|lokale Filme untertiteln|Kino für mehr Menschen öffnen|Automatische Texte enthalten Fehler|Ein Redaktionsteam prüft jeden Film|korrigierte Textstellen
Bürgerradio|Sendezeit an Vereine vergeben|unbekannte Stimmen hörbar machen|Nur erfahrene Gruppen bewerben sich|Ein Einführungskurs vermittelt die Technik|neue Sendereihen
Pflegezeit|flexible Dienste vereinbaren|Angehörige bei der Pflege unterstützen|Kurzfristig bleiben Schichten unbesetzt|Ein freiwilliger Vertretungspool springt ein|übernommene Dienste
Gastfamilien|Austauschgäste privat unterbringen|Sprachpraxis im Alltag ermöglichen|Viele Familien haben kein Gästezimmer|Tagespatenschaften ersetzen die Übernachtung|vermittelte Begegnungen
Stadionwärme|Abwärme für Wohnungen nutzen|Heizkosten senken|An spielfreien Tagen fehlt Energie|Ein Speicher überbrückt längere Pausen|versorgte Haushalte
Freie Software|offene Programme in Schulen einsetzen|Abhängigkeiten von Anbietern reduzieren|Bekannte Dateiformate machen Probleme|Ein Umstellungsdienst hilft beim Import|umgestellte Rechner
Kleiderbörse|gebrauchte Kleidung tauschen|Textilabfälle verringern|Unbeliebte Größen bleiben liegen|Eine Änderungsschneiderei passt Stücke an|weitergegebene Kleidungsstücke
Lernen im Betrieb|Arbeitszeit für Fortbildung reservieren|Fachwissen aktuell halten|Im Tagesgeschäft fallen Kurse aus|Teams vereinbaren verbindliche Lernzeiten|absolvierte Kurse
Schwimmbäder|frühe Schwimmzeiten anbieten|Berufstätigen mehr Sport ermöglichen|Morgens fehlt die Aufsicht|Zwei Bäder teilen sich den Frühdienst|verkaufte Frühkarten
Baustoffbörse|gebrauchte Bauteile vermitteln|Rohstoffe beim Bauen schonen|Die Qualität ist schwer zu beurteilen|Ein Labor prüft die Bauteile|wiederverwendete Fenster
Schulweg|Kinder in Gruppen begleiten|den Verkehr vor Schulen reduzieren|Eltern arbeiten zu unterschiedlichen Zeiten|Freiwillige aus dem Viertel helfen aus|gemeinsame Fußwege
`);

topics.push(...rows(`
Offene Archive|historische Briefe digitalisieren|private Erinnerungen bewahren|Angehörige fürchten eine ungewollte Veröffentlichung|Sperrfristen schützen persönliche Angaben|freigegebene Dokumente
Schulnoten|Ziffern durch Lernberichte ersetzen|individuelle Fortschritte sichtbar machen|Betriebe vermissen vergleichbare Angaben|Gemeinsame Kriterien strukturieren die Berichte|ausführliche Rückmeldungen
Leere Läden|Geschäfte vorübergehend vermieten|verlassene Einkaufsstraßen beleben|Kurze Verträge schrecken Gründer ab|Eine Verlängerungsoption schafft Planungssicherheit|dauerhaft genutzte Ladenflächen
Forschungspreise|auch ergebnisoffene Studien auszeichnen|negative Befunde zugänglich machen|Gutachter bevorzugen spektakuläre Ergebnisse|Die Jury bewertet zunächst nur die Methode|veröffentlichte Nullbefunde
Sitzbänke|Ruheplätze entlang der Hauptstraße schaffen|älteren Menschen längere Wege ermöglichen|Die Gehwege sind schmal|Klappbänke nutzen freie Hauswände|eingerichtete Ruheplätze
Mehrsprachigkeit|Verwaltungstexte übersetzen|Sprachbarrieren abbauen|Fachbegriffe sorgen für Missverständnisse|Ein Glossar erklärt schwierige Wörter|mehrsprachige Formulare
Bühnenzugang|Eintrittspreise frei wählen lassen|Theaterbesuche erschwinglich machen|Die Einnahmen schwanken stark|Ein Förderverein garantiert einen Mindestbetrag|erstmalige Theaterbesuche
Ortsgeschichte|Zeitzeugen im Unterricht befragen|Geschichte anschaulich vermitteln|Erinnerungen widersprechen sich|Archivmaterial ergänzt die Interviews|ausgewertete Interviews
Fernarbeit|ländliche Gemeinschaftsbüros einrichten|Pendelzeiten verkürzen|Viele Plätze bleiben zeitweise frei|Ein Buchungssystem erlaubt die gemeinsame Nutzung|vermiedene Pendelfahrten
Zeitspenden|freiwillige Arbeit in Stunden verrechnen|gegenseitige Hilfe erleichtern|Pflegearbeit wird unterschätzt|Ein Beirat prüft strittige Bewertungen|eingelöste Zeitguthaben
Preisbindung|Mieten für Ateliers begrenzen|Kunstschaffende im Zentrum halten|Vermieter lehnen lange Bindungen ab|Die Stadt übernimmt einen Teil der Renovierung|verlängerte Mietverträge
Pausenkultur|feste bildschirmfreie Zeiten einführen|die Konzentration stärken|Kunden erwarten rasche Antworten|Eine Vertretung übernimmt dringende Anfragen|ungestörte Pausen
Fahrgemeinschaften|freie Autositze vermitteln|den Berufsverkehr entlasten|Rückfahrten sind schwer planbar|Ein Gutschein sichert im Notfall die Heimfahrt|geteilte Fahrten
Sprachmodelle|maschinelle Übersetzungen kennzeichnen|Quellen nachvollziehbar machen|Bei Mischtexten fehlt eine klare Grenze|Ein Protokoll nennt die bearbeiteten Passagen|dokumentierte Eingriffe
Küstenschutz|Deiche ins Landesinnere verlegen|Flüssen mehr Raum geben|Betriebe verlieren Ackerland|Ein Flächentausch sichert Ersatz|gewonnene Überflutungsflächen
Lange Öffnungszeiten|Museen am Abend öffnen|neue Besuchergruppen erreichen|Das Personal fürchtet zusätzliche Belastung|Freiwillige Abenddienste werden besser bezahlt|abendliche Eintritte
Kunst im Bau|Künstler schon an der Planung beteiligen|öffentliche Räume lebendiger gestalten|Entwürfe werden spät geändert|Eine frühe Modellphase klärt Konflikte|gemeinsame Entwürfe
Offene Daten|städtische Messwerte veröffentlichen|Entscheidungen überprüfbar machen|Einzelne Werte werden falsch gedeutet|Begleittexte erklären die Messverfahren|erläuterte Datensätze
Bodenschutz|versiegelte Höfe aufbrechen|Regen vor Ort versickern lassen|Die Zufahrt muss erhalten bleiben|Durchlässige Steine tragen auch schwere Fahrzeuge|entsiegelte Innenhöfe
Einbürgerung|Patenschaften für Neuankömmlinge schaffen|Kontakte am Wohnort fördern|Die Begleitung endet häufig zu früh|Monatliche Treffen halten den Austausch aufrecht|dauerhafte Partnerschaften
`));
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const upper=s=>s[0].toUpperCase()+s.slice(1);
const abc='ABCDEFGHIJKLMNO';
function make(level,num){
 const L=levels.indexOf(level),n=num-1,id=L*10+n;
 if(L<0||!Number.isInteger(n)||n<0||n>9)throw Error('Unknown paper');
 let seed=91303+id*257;
 const rand=m=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed/4294967296*m)};
 const pick=a=>a[rand(a.length)];
 const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
 const who=i=>names[(id*7+i*13)%60],town=i=>towns[(n+L*11+i*7)%30],h=i=>hobbies[(id*7+i*11)%30],topic=i=>topics[(id*17+i*7)%60];
 const sections=[[],[],[],[]];let mod=0;
 function part(label,blocks){
   const idx=sections[mod].length;
   sections[mod].push({label,blocks,plays:mod===1?formats[L][2][idx]:0});
 }
 function Q(prompt,right,others,why,keep=null){
   const opts=keep||shuffle([right,...others]);
   return {prompt,opts,key:opts.indexOf(right),why}
 }
 const block=(text,...qs)=>({text,qs});
 const binary=(prompt,ok,why,yn=false)=>{const a=yn?['Ja','Nein']:['Richtig','Falsch'];return Q(prompt,a[ok?0:1],[],why,a)};
 const fact=(prompt,arr,why)=>Q(prompt,arr[0],arr.slice(1),why);
 function event(i){
  const day=rand(7),time=8+rand(10),price=5+rand(34),place=rand(20),item=rand(6),drive=rand(6);
  const d=[days[day],days[(day+1)%7],days[(day+6)%7]],t=[time+' Uhr',time+1+' Uhr',time-1+' Uhr'],p=[price+' Euro',price+4+' Euro',price-3+' Euro'];
  const z=seq(3,j=>places[(place+7*j)%20]),b=seq(3,j=>['eine Flasche Wasser','einen Stift','ein Heft','einen Ausweis','eine Tasche','eine Einladungskarte'][(item+j)%6]),v=seq(3,j=>travel[(drive+2*j)%6]);
  const [doit,org,thing,name]=h(i),person=who(i),city=town(i);
  const facts=[
   [`An welchem Tag findet die Veranstaltung „${name}“ in ${city} statt?`,d,'Am introduces the confirmed day. The earlier plan has changed.'],
   [`Wann beginnt „${name}“ in ${city}?`,t,'Beginn means start. Arrival and the time on the old notice can differ.'],
   [`Wie viel zahlt ein Erwachsener bei „${name}“ in ${city}?`,p,'The lower rate applies only to children. Check the adult price.'],
   [`Wo trifft sich die Gruppe „${name}“ in ${city}?`,z,'Treffpunkt is the meeting place. A location after nicht is excluded.'],
   [`Was soll ${person} für „${name}“ mitbringen?`,b,'Soll … mitbringen tells you what to bring. What is already there can stay at home.'],
   [`Wie kommt ${person} zum Treffpunkt in ${city}?`,v,'Listen for the final travel decision. The first plan can be abandoned.']
  ];
  const detail=[
   pick([`Der Termin ist jetzt am ${d[0]}, nicht am ${d[1]}.`,`Am ${d[2]} geht es leider nicht. Wir kommen am ${d[0]}.`,`Im Plan steht noch ${d[1]}. Richtig ist aber ${d[0]}.`]),
   pick([`Um ${t[2]} ist die Tür offen. Wir starten um ${t[0]}.`,`Bitte seid kurz vor ${t[0]} da. Um Punkt ${t[0]} geht es los.`,`Der Beginn ist um ${t[0]} und nicht erst um ${t[1]}.`]),
   pick([`Kinder bezahlen ${p[2]}, Erwachsene ${p[0]}.`,`Eine Karte für Erwachsene kostet ${p[0]}. Für Kinder sind es nur ${p[2]}.`]),
   pick([`Treffpunkt ist ${z[0]}, nicht ${z[1]}.`,`Wir sehen uns ${z[0]}. Bitte nicht ${z[2]} warten!`]),
   `${person} soll ${b[0]} mitbringen. Wir haben hier schon ${b[1]}.`,
   `${person} wollte ${v[1]} kommen, kommt aber jetzt ${v[0]}.`
  ];
  const statements=[
   x=>`„${name}“ in ${city} ist am ${x}.`,x=>`„${name}“ in ${city} fängt um ${x} an.`,
   x=>`Bei „${name}“ in ${city} zahlen Erwachsene ${x}.`,x=>`Für „${name}“ trifft man sich in ${city} ${x}.`,
   x=>`${person} soll für „${name}“ ${x} mitnehmen.`,x=>`${person} kommt zur Veranstaltung in ${city} ${x}.`
  ];
  function tf(j,yn=false){const ok=rand(2)===1;return binary((mod===1?"Durchsage · ":"")+statements[j](facts[j][1][ok?0:1]),ok,detail[j]+' — '+facts[j][2],yn)}
  function mc(j){const [q,a,w]=facts[j];return fact((mod===1?'Nachricht aus '+city+' · ':'')+q,a,detail[j]+' — '+w)}
  return {person,city,name,org,thing,doit,d,t,p,z,b,v,detail,tf,mc}
 }
 function short(i,kind){
  const e=event(i),k=rand(6),j=(k+1+rand(5))%6;
  const lead=pick([`Hier ist ${who(i+20)} aus ${e.city}. Es geht um „${e.name}“.`,`Eine Nachricht vom Team „${e.name}“ in ${e.city}.`,`Hallo zusammen! Habt ihr schon von der Änderung bei „${e.name}“ in ${e.city} gehört?`]);
  let line=[e.detail[j],e.detail[k]];if(rand(2))line.reverse();
  const text=kind==='dialog'?`Sag mal, was gibt es Neues bei „${e.name}“ in ${e.city}?\n– ${line[0]}\n– Ach, wirklich? Und sonst?\n– ${line[1]}`:lead+' '+line.join(' ');
  return block(text,...(kind==='pair'?[e.tf(j),e.mc(k)]:[kind==='tf'?e.tf(k):e.mc(k)]))
 }
 function letter(i,count,kind){
  const e=event(i),indices=shuffle([0,1,2,3,4,5]);
  const intro=kind==='interview'?`Herzlich willkommen im Radio ${e.city}. Was planen Sie für „${e.name}“?\nWir möchten mit der ganzen Gruppe ${e.doit}.`:
   `Hallo ${who(i+8)},\nendlich gibt es in ${e.city} wieder das Angebot „${e.name}“. Wir wollen zusammen ${e.doit}. Ich habe gestern mit der Leitung gesprochen. Hier sind die wichtigsten Informationen.`;
  const body=indices.map((x,k)=>k===3?(kind==='interview'?'\nWas müssen wir noch wissen?\n':'\n\nFast hätte ich noch etwas vergessen. ')+e.detail[x]:e.detail[x]).join(' ');
  return block(intro+' '+body+(kind==='interview'?' Vielen Dank für die Informationen!':`\nHast du Zeit? Schreib mir bald!\nViele Grüße\n${who(i+7)}`),...indices.slice(0,count).map(x=>kind==='mc'?e.mc(x):e.tf(x,kind==='interview')))
 }
 function shopping(i,count){
  const choices=shuffle(seq(count+2,j=>h(i+j))), no=rand(count);
  const text=choices.slice(0,-1).map(([doit,org,thing,title],j)=>`${abc[j]} · ${org} ${town(i+j)} — ${title}\nBei uns geht es um ${thing}. ${pick(['Auch für Anfänger.','Bitte vorher anmelden.','Nur mit Anmeldung.','Plätze sind noch frei.'])} Beginn am ${pick(days)} um ${9+rand(10)} Uhr.`).join('\n\n');
  const opts=[...abc.slice(0,count+1),'X'];
  const ids=shuffle(seq(count,j=>j===no?count+1:j));
  return block(text,...ids.map((x,j)=>{
    const a=choices[x],key=x>count?'X':abc[x];
    return Q(`${who(i+j)} möchte bei einem Aufenthalt in ${town(i)} ${a[0]}. Welche Anzeige passt?`,key,[],key==='X'?`No offer covers „${a[0]}“. X is the no-match option.`:`„${a[3]}“ and „${a[2]}“ point to „${a[0]}“.`,opts)
  }))
 }

 // A report is built from linked evidence and rival interpretations.
 function report(i,len,style='press'){
  const [title,action,goal,risk,fix,measure]=topic(i),city=town(i),author=who(i);
  const pilot=pick(['sechs Wochen','drei Monate','ein halbes Jahr','vier Monate','acht Wochen']);
  const method=pick(['anonyme Fragebögen','persönliche Interviews','Telefonbefragungen','kurze Onlineumfragen']);
  const lead=pick(['ein Elternrat','eine Bürgerinitiative','ein Verein','eine Projektgruppe der Hochschule','eine Jugendgruppe']);
  const source=pick(['ein Stiftungszuschuss','eine private Spende','ein Preisgeld','ein Landeszuschuss']);
  const plus=12+rand(37),before=80+rand(40);
  const deep=L>=3, speaker=style==='interview',talk=mod===1,tag=`${title} in ${city}`;
  const four=L===5&&!talk;
  const list=[];
  function item(clue,q,ans,b,c,d,hint,tf,neg){
   list.push({clue,q,ans,b,c,d,hint,tf,neg})
  }
  item(pick([`Nicht etwa die Verwaltung gab den Anstoß. Es war ${lead}, und zwar schon lange vor der ersten Sitzung im Rathaus.`,`Als das Rathaus seine Pläne vorstellte, war die Idee keineswegs neu. Bereits im Herbst hatte ${lead} den Vorschlag gemacht.`]),
   `Von wem ging die Initiative „${title}“ in ${city} aus?`,upper(lead),'Vom Stadtrat','Von der Stadtverwaltung','Von einer Unternehmensberatung','Distinguish who proposed the idea from who announced it.',`Den Anstoß gab ${lead}.`,'Die Idee kam ursprünglich aus dem Rathaus.');
  item(`Wir wollen in ${city} ${action}. Damit möchten wir vor allem ${goal}. Geringere Verwaltungskosten wären ein angenehmer Nebeneffekt, mehr aber auch nicht.`,
   `Welches Ziel steht bei „${title}“ im Vordergrund?`,upper(goal),'Die Verwaltung entlasten','Zusätzliche Einnahmen erzielen','Neue Stellen finanzieren','Vor allem identifies the main goal. A Nebeneffekt is secondary.',`Im Mittelpunkt steht das Ziel „${upper(goal)}“.`,'Die Kosten der Verwaltung zu senken hat oberste Priorität.');
  item(`Für den Versuch hatten wir zunächst ein ganzes Jahr vorgesehen. Bewilligt wurde dann aber eine deutlich kürzere Laufzeit. Wir hatten genau ${pilot} Zeit.`,
   `Wie lange durfte das Team in ${city} „${title}“ erproben?`,upper(pilot),'Ein ganzes Jahr','Zwei Jahre','Zehn Monate','Zunächst is the initial plan. Bewilligt describes the approved period.',`Der Versuch war auf ${pilot} begrenzt.`,'Die ursprünglich vorgesehene Laufzeit blieb unverändert.');
  item(`Die Stadt stellte uns einen Raum zur Verfügung. Die eigentlichen Anlaufkosten deckte hingegen ${source}. Auf Mitgliedsbeiträge waren wir zu diesem Zeitpunkt noch nicht angewiesen.`,
   `Was finanzierte den Start von „${title}“ in ${city}?`,upper(source),'Mitgliedsbeiträge','Ein Darlehen der Stadt','Ein Vorschuss der Beschäftigten','The room is an in-kind contribution. Hingegen points to the actual funding.',`Für die ersten Ausgaben genügte ${source}.`,'Zu Beginn bezahlten die Mitglieder sämtliche Ausgaben.');
  item(`In der ersten offenen Runde kam immer wieder derselbe Einwand auf. ${risk}. Ein Leserbrief bemängelte außerdem die Werbung, doch damit stand der Verfasser allein.`,
   `Welche Sorge kam in der Debatte um „${title}“ wiederholt zur Sprache?`,risk+'.','Die Werbung erreiche niemanden.','Es gebe keine rechtliche Grundlage.','Es fehle an politischen Kontakten.','Immer wieder signals a recurring concern. The letter represents a single opinion.',risk+'.','Mehrere Personen kritisierten die Werbung.');
  item(`Daraufhin haben wir uns auf folgende Änderung verständigt. ${fix}. Eine Mehrheit für einen Abbruch gab es ebenso wenig wie für eine Verdoppelung des Budgets.`,
   `Wie reagiert die Projektgruppe „${title}“ auf die Kritik?`,fix+'.','Sie stellt die Arbeit ein.','Sie erhöht die Mittel um hundert Prozent.','Sie vertagt jede Entscheidung.','Ebenso wenig wie rejects both alternatives. The concrete change is the agreed response.',fix+'.','Die Verantwortlichen einigten sich auf einen sofortigen Abbruch.');
  item(`Die Rückmeldungen wurden durch ${method} erhoben. Die Wortmeldungen im Rathaus nahmen wir bewusst nicht in die Auswertung auf, weil sich dort vorwiegend dieselben Personen äußerten.`,
   `Worauf beruht die Auswertung der Rückmeldungen zu „${title}“?`,upper(method),'Aufzeichnungen der Ratssitzungen','Öffentliche Wortmeldungen','Presseberichte','Erhoben describes how feedback was collected. Public comments were explicitly excluded.',`Das Team nutzte für die Erhebung ${method}.`,'Die Beiträge aus dem Rathaus flossen in die Auswertung ein.');
  item(`In der Tabelle findet sich die Rubrik „${upper(measure)}“. Wir zählten zunächst ${before}, zuletzt ${before+plus}. Es geht hier um absolute Werte, nicht um Prozentangaben.`,
   `Wie veränderte sich die Kennzahl „${upper(measure)}“ in ${city}?`,`Sie stieg um ${plus}.`,`Sie stieg auf ${plus}.`,`Sie sank um ${plus}.`,`Sie stieg um ${plus} Prozent.`,'Um is the difference, auf the end value. Subtract the first absolute count from the second.',`Die zweite Zählung ergab ${plus} mehr als die erste.`,`Der Endwert lag bei ${plus}.`);
  const bias=pick([['Im zweiten Durchgang wurden auch die Außenbezirke berücksichtigt','Das erfasste Gebiet hat sich vergrößert'],['Nur im zweiten Zeitraum zählten wir auch an Wochenenden','Die berücksichtigten Wochentage unterscheiden sich'],['Während der zweiten Erhebung lief eine große Werbekampagne','Öffentliche Aufmerksamkeit könnte das Ergebnis beeinflusst haben'],['Ein Teil der ersten Erhebungsbögen ging beim Umzug verloren','Die Ausgangsdaten sind unvollständig']]);
  item(`Man könnte versucht sein, die Differenz allein unserem Vorgehen zuzuschreiben. Dabei bliebe jedoch etwas außer Betracht. ${bias[0]}. Ob wir unter identischen Bedingungen dieselbe Veränderung beobachtet hätten, wissen wir schlicht nicht.`,
   `Warum relativiert ${author} den Befund zu „${title}“?`,bias[1]+'.','Alle Werte beruhen auf Schätzungen.','Es fehlen jegliche Vergleichswerte.','Eine sinkende Nachfrage wurde verschwiegen.','A change in the comparison conditions limits causal inference. It does not make all figures worthless.',bias[1]+'.','Der Vergleich belegt zweifelsfrei die Wirkung des Projekts.');
  const follow=pick([['eine zweite Erhebung unter gleichen Bedingungen','Die Untersuchung mit gleichem Verfahren wiederholen'],['eine unabhängige Begutachtung der Daten','Außenstehende mit der Prüfung beauftragen'],['eine Anhörung bisher unbeteiligter Gruppen','Auch Menschen außerhalb des Projekts anhören']]);
  item(`Für ${city} wünsche ich mir deshalb zunächst ${follow[0]}. Darin einen Abschied von der Idee zu sehen, hieße meine Zurückhaltung mit Ablehnung zu verwechseln.`,
   `Wofür plädiert ${author} zum Schluss des Beitrags über „${title}“?`,follow[1]+'.','Jede weitere Erhebung ablehnen.','Das Modell sofort überall einführen.','Den ursprünglichen Vorschlag zurückziehen.','The author distinguishes caution from rejection. Look for the step following zunächst.',`${author} fordert zunächst ${follow[0]}.`,`${author} will das Vorhaben endgültig aufgeben.`);
  // Change the underlying decisions, not just the order of the answers.
  function switchFact(j,clue,answer,hint,yes,no){
   const x=list[j];Object.assign(x,{clue,ans:x[answer], [answer]:x.ans,hint,tf:yes,neg:no})
  }
  if(rand(2))switchFact(0,`Lange hieß es, ${lead} habe die Idee ins Spiel gebracht. Ein Blick ins Archiv zeigt etwas anderes. Die Stadtverwaltung hatte ein entsprechendes Konzept bereits im Vorjahr vorgelegt.`,'c','The archival record contradicts the familiar account.','Die Verwaltung legte den ersten Plan vor.',`Die Initiative ging ursprünglich von folgender Gruppe aus: ${lead}.`);
  if(rand(3)===0)switchFact(1,`Wir werden ${action}. Häufig wird als Begründung angeführt, man wolle ${goal}. Der ausschlaggebende Grund war für uns jedoch die Entlastung der Verwaltung.`,'b','Ausschlaggebend marks the deciding factor, rather than the one usually cited.','Weniger Aufwand für die Verwaltung ist das Hauptziel.',`Vorrangig möchte man ${goal}.`);
  if(rand(2))switchFact(2,`Ursprünglich hatten wir nur ${pilot} vorgeschlagen. Der Rat wollte alle Jahreszeiten einbeziehen und genehmigte daher zwölf Monate.`,'b','A year is twelve months. The council extended the proposal.','Der Test umfasste sämtliche Jahreszeiten.',`Der Versuch dauerte nur ${pilot}.`);
  if(rand(2))switchFact(3,`Lange sah es so aus, als würde ${source} ausreichen. Als das Geld dann doch erst im Folgejahr eintraf, hatten wir den Start längst mit den Beiträgen unserer Mitglieder finanziert.`,'b','Erst im Folgejahr places the outside payment after the launch.','Die Mitglieder trugen die anfänglichen Kosten.','Das Geld von außen stand rechtzeitig zum Start bereit.');
  if(rand(2))switchFact(4,`In einer einzelnen Zuschrift hieß es, das Vorhaben sei kaum durchführbar. „${risk}.“ In fast allen anderen Briefen ging es um etwas ganz anderes. Unsere Anzeigen hätten ihre Zielgruppe verfehlt.`,'b','Fast alle outweighs the single letter quoted first.','Die Reichweite der Werbung wurde mehrfach kritisiert.',`Die meisten Zuschriften lauteten sinngemäß „${risk}.“`);
  if(rand(3)===0)switchFact(5,`Ein Vorschlag lag bereits vor. ${fix}. Wir haben ihn allerdings nicht verabschiedet. Stattdessen verschoben wir die Entscheidung bis zur nächsten Sitzung.`,'d','Verschoben means postponed. A proposal is not an adopted decision.','Die Entscheidung über das weitere Vorgehen steht aus.','Die vorgeschlagene Lösung wurde bereits beschlossen.');
  if(rand(2))switchFact(6,`Eigentlich hatten wir ${method} vorgesehen. Wegen der knappen Frist verzichteten wir darauf und werteten nur die Wortbeiträge aus den öffentlichen Veranstaltungen aus. Aufgezeichnet wurden die Sitzungen des Rates übrigens nicht.`,'c','Verzichteten wir darauf cancels the planned method. The spoken feedback was used.','Öffentliche Wortmeldungen waren die einzige Quelle.',`Das Team setzte auf ${method}.`);
  if(rand(2))switchFact(7,`Bei der Kennzahl „${upper(measure)}“ hatten wir zu Beginn ${before+plus} verzeichnet. Am Ende waren es nur noch ${before}. Es handelt sich um Stückzahlen.`,'c',`The count fell from ${before+plus} to ${before}. Um marks the difference.`,`Der erfasste Wert nahm um ${plus} ab.`,'Der letzte Wert war größer als der erste.');
  if(rand(3)===0)switchFact(9,`Eine Kollegin wünscht sich ${follow[0]}. Ich persönlich halte das inzwischen für überflüssig. Keine weitere Erhebung, bitte! Wir haben doch genug Material, das bislang niemand ausgewertet hat.`,'b','Ich persönlich separates the narrator’s view from the colleague’s.','Das vorhandene Material reicht nach Ansicht der befragten Person aus.','Die befragte Person hält eine zusätzliche Untersuchung für unverzichtbar.');
  list[5].q=`Welche Entscheidung fällt bei „${title}“ nach der Aussprache?`;
  list[7].q=`Was ergibt der Vergleich der absoluten Werte für „${upper(measure)}“?`;
  list[8].q=`Was erschwert nach Ansicht von ${author} den Vergleich bei „${title}“?`;
  list[0].q=`Von wem stammte der erste Vorschlag für „${title}“?`;
  list.forEach(x=>x.q=`${city} · ${author} — ${x.q}`);
  const order=[0,1,...shuffle([2,3]),4,5,6,7,8,9];


  const intro=speaker?`Heute ist ${author} aus ${city} zu Gast. Unser Thema lautet „${title}“. Wer hatte eigentlich die erste Idee?`:
    talk?`Guten Abend. Mein Name ist ${author}. Ich möchte Ihnen von einer Erfahrung berichten, die wir in ${city} mit dem Projekt „${title}“ gemacht haben.`:
    `${tag} · Ein Bericht von ${author}\n\n`+pick([`Als ich das erste Mal vor dem Ausschuss stand, kam ich kaum zu Wort. Heute soll ich erklären, was aus unserem Vorschlag geworden ist.`,`Auf meinem Schreibtisch liegt noch der zerknitterte Zettel, auf dem wir die ersten Ideen skizziert haben. Mit dem fertigen Projekt hat er wenig gemeinsam.`,`Es ist merkwürdig, was von einem Versuch in Erinnerung bleibt. In der Zeitung stand nur eine Zahl. Wer damals dabei war, erzählt eine längere Geschichte.`]);
  const context=['','Wozu das Ganze?','Wie viel Zeit blieb Ihnen?','Und die Finanzierung?','Was waren die Vorbehalte?','Hatte die Kritik Folgen?','Wie kamen die Rückmeldungen zustande?','Was sagen die Zahlen?','Ist der Befund eindeutig?','Was wäre der nächste Schritt?'];
  const extras=[
   'Die Frage der Urheberschaft mag nebensächlich erscheinen. Wer sich übergangen fühlt, zieht sich jedoch häufig gerade dann zurück, wenn Erfahrung besonders wertvoll wäre.',
   'Wie hätten wir uns wohl entschieden, wenn finanzielle Erwägungen den Ausschlag gegeben hätten? Vermutlich wäre der Antrag bereits im Vorfeld gescheitert.',
   'In den ersten Tagen mussten wir improvisieren. Kaum war ein Ablauf eingespielt, stand schon die erste Zwischenbilanz an.',
   'Die Zusage galt ausdrücklich nur für den Auftakt. Wie der laufende Betrieb finanziert werden könnte, blieb vorerst offen.',
   'Der Einwand traf einen empfindlichen Punkt. Wir hatten uns bis dahin vor allem mit Menschen ausgetauscht, die das Vorhaben ohnehin begrüßten.',
   'Es wäre unehrlich, diesen Schritt im Nachhinein als Teil des ursprünglichen Konzepts auszugeben.',
   'Das Verfahren hat seine Grenzen. Repräsentativität beansprucht die Untersuchung dennoch nicht.',
   'Schon im Entwurf für die Pressemitteilung war von einem Durchbruch die Rede. Mir ging diese Lesart zu weit.',
   'Ein zeitliches Zusammentreffen ist allemal leichter zu belegen als ein ursächlicher Zusammenhang. Ausgerechnet dieser Unterschied fiel in der öffentlichen Debatte unter den Tisch.',
   'Es wäre schließlich wenig gewonnen, wenn ausgerechnet die Bereitschaft zur Selbstkorrektur als Indiz für mangelndes Vertrauen in die eigene Arbeit gälte.'
  ];
  const sel=shuffle(order).slice(0,len).sort((a,b)=>order.indexOf(a)-order.indexOf(b));
  const visible=len<6?order.filter(j=>sel.includes(j)||j===1||j===7&&sel.includes(8)||j===4&&sel.includes(5)):order;
  const text=intro+'\n\n'+visible.map((j,k)=>(speaker&&k?'– '+context[j]+'\n– ':'')+list[j].clue+(deep&&len>=5&&(L===5||rand(2))&&![3,5,6,9].includes(j)?' '+extras[j]:'')).join(speaker?'\n\n':' ');
  const missing=shuffle(sel).slice(0,2);
  const unknown=['Die Leitung wurde neu gewählt.','Der Abschlussbericht wird übersetzt.','Die Sitzung wurde gefilmt.','Eine zweite Stadt hat bereits zugesagt.','Es gibt eine Warteliste für das nächste Jahr.'];
  return block(text,...sel.map(j=>{
    const x=list[j], ok=rand(2),statement=`${tag} · ${ok?x.tf:x.neg}`;
    const why=x.clue+' — '+x.hint;
    if(style==='radio')return binary(statement,ok,why);
    if(style==='three'){
      const o=['Stimmt','Stimmt nicht','Dazu wird nichts gesagt'],absent=missing.includes(j);
      return Q(absent?tag+' · '+unknown[(n+missing.indexOf(j))%5]:statement,o[absent?2:ok?0:1],[],absent?'The interview neither confirms nor denies this point. An unsupported claim is different from a contradiction.':why,o)
    }
    return Q(x.q,x.ans,four?[x.b,x.c,x.d]:[x.b,x.c],why)
  }))
 }

 // Position matching in interviews, reader letters and notices.
 function voices(i,count,k,mode='people'){
  const [title,action,goal,risk,fix,metric]=topic(i);
  const T=town(i),audio=mod===1,offers=mode==='offers',books=mode==='books',none=mode==='none';
  const labels=seq(k,j=>offers?abc[j]:books?'Buch '+abc[j]:who(i+j));
  const themes=shuffle([
   [`Für mich zählt das ursprüngliche Versprechen. Wir wollen doch ${goal}. Die Diskussion über laufende Kosten führt daran vorbei.`,`Der ursprüngliche Zweck „${upper(goal)}“ gerät aus dem Blick.`,'The speaker returns to the initial aim and criticises the shift to cost.'],
   [`Immer wieder höre ich, die Schwierigkeiten seien nur theoretischer Natur. Aus eigener Erfahrung weiß ich es besser. ${risk}.`,`„${risk}“ ist für diese Person ein selbst erlebtes Problem.`,'Aus eigener Erfahrung indicates first-hand knowledge.'],
   [`Ich würde die Idee weiterentwickeln. Mein Vorschlag lautet, die Sache folgendermaßen zu regeln. ${fix}. Das ließe sich schon nächste Woche ausprobieren.`,`Ein kurzfristiger Versuch wird angeregt. Konkret heißt es „${fix}“.`,'The change is proposed for a trial as early as next week.'],
   [`Im Bericht taucht nur die Kategorie „${upper(metric)}“ auf. Die eigentliche Frage ist doch, wie sich der Alltag der Beteiligten geändert hat. Davon erfährt man nichts.`,`Die Statistik zu „${upper(metric)}“ sagt zu wenig über die persönliche Wirkung aus.`,'The criticism concerns what the indicator misses.'],
   [`Was mich an der Sache ärgert, ist der Zeitpunkt der Einladung. Als wir zum ersten Mal Stellung nehmen durften, waren die Verträge bereits unterschrieben.`,`Die Betroffenen hätten früher mitreden müssen.`,'Bereits unterschrieben means people were consulted after commitments were made.'],
   [`Mein erster Eindruck war denkbar schlecht. Erst als ich im Nachbarort gesehen habe, wie selbstverständlich dort alles funktioniert, habe ich meine Meinung geändert.`,`Ein Besuch an einem anderen Ort hat anfängliche Skepsis beseitigt.`,'The change in attitude follows direct observation elsewhere.'],
   [`Niemand bestreitet den Nutzen. Aber wer sich nur an Werktagen vormittags anmelden kann, braucht entweder viel Glück oder einen sehr verständnisvollen Arbeitgeber.`,`Das Zeitfenster für die Anmeldung benachteiligt Berufstätige.`,'The reference to an employer is a criticism of restricted access.'],
   [`Wir reden ständig über das erste Jahr. Eine Zusage für die Zeit danach schien es zunächst zu geben. Bei genauerem Hinsehen gab es allerdings nur unverbindliche Absichtserklärungen.`,`Die längerfristige Unterstützung ist noch nicht gesichert.`,'An Absichtserklärung expresses intent rather than a guarantee.'],
   [`Ein ähnlicher Versuch ist bei uns gescheitert. Das hat kaum jemand mitbekommen, weil die Ergebnisse in einer Schublade verschwanden. Genau diesen Fehler sollten wir vermeiden.`,`Auch ein Misserfolg sollte öffentlich dokumentiert werden.`,'The drawer metaphor points to unpublished negative results.'],
   [`Die Idee ist gut. Ich würde sie vorerst auf einen einzigen Standort beschränken. Erst wenn wir wissen, was dort schiefläuft, sollten wir über den Rest der Stadt reden.`,`Ein örtlich begrenzter Einstieg ist sinnvoll.`,'One site serves as a pilot before a wider rollout.'],
   [`Ich wäre gern bereit, einmal im Monat persönlich einzuspringen. Aber ich will nicht, dass auf diese Weise reguläre Stellen verschwinden.`,`Freiwillige Hilfe darf bezahlte Arbeit nicht ersetzen.`,'Reguläre Stellen are existing paid jobs.'],
   [`In unserer Sitzung kamen ausschließlich die zu Wort, die ohnehin jeden Tag dabei sind. Wer seit Monaten nicht mehr kommt, hätte uns vielleicht am meisten zu sagen.`,`Ehemalige Teilnehmende sollten gezielt befragt werden.`,'The missing group is made up of people who stopped attending.']
  ]);
  if(offers||books){
   const details=shuffle([
   ['Sie begleiten die ersten Schritte neuer Mitglieder.','Die Einführung von Neulingen steht im Zentrum.'],
   ['Im Mittelpunkt steht die Suche nach privaten Geldgebern.','Es geht um die Gewinnung von Sponsoren.'],
   ['Bisher unveröffentlichte Briefe werden ausgewertet.','Private Korrespondenz dient als Quelle.'],
   ['Die Öffentlichkeit erfährt in kurzen Filmen von der Arbeit.','Öffentlichkeitsarbeit erfolgt mit bewegten Bildern.'],
   ['Die Ergebnisse zweier Städte werden einander gegenübergestellt.','Der Ansatz ist kommunal vergleichend.'],
   ['Neue Methoden werden unter realen Bedingungen erprobt.','Praxistests spielen eine zentrale Rolle.'],
   ['Ehemalige Beschäftigte erzählen aus ihrem Berufsleben.','Berufserinnerungen kommen zur Sprache.'],
   ['Der Schwerpunkt liegt auf Konflikten zwischen den Generationen.','Spannungen zwischen Jung und Alt werden thematisiert.'],
   ['Die Verständlichkeit der Fachsprache wird kritisch geprüft.','Sprachliche Hürden sollen erkannt werden.'],
   ['Der Blick richtet sich auf die Folgen für kleine Betriebe.','Die Situation kleiner Unternehmen ist entscheidend.']]);
   details.forEach(([a,b],j)=>themes[j]=[a,b,'Compare the specific activity with its paraphrase.']);
  }
  const rows=labels.map(()=>[]),qs=[],limit=none?count-2:count;
  const slots=shuffle(seq(limit,j=>j%k));
  for(let j=0;j<count;j++){
   const [src,stmt,why]=themes[j],pos=slots[j],key=j>=limit?'X':labels[pos];
   if(j<limit)rows[pos].push(src);
   qs.push(Q(`${title} · ${T} — ${stmt}`,key,[],j>=limit?'No speaker makes this claim. A related opinion alone is insufficient.':src+' — '+why,none?[...labels,'X']:labels));
  }
  let text=`${title} in ${T}. Soll die Stadt ${action}?\n\n`;
  if(offers||books)text=books?`Heute geht es um drei Neuerscheinungen zum Thema „${title}“.\n\n`:`Ausschreibungen des Verbunds „${title}“ in ${T}. Vier Projekte suchen Mitarbeitende.\n\n`;
  text+=rows.map((x,j)=>labels[j]+(offers||books?' — '+topic(i+1+j)[0]:'')+': '+x.join(' ')).join('\n\n');
  return block(text,...shuffle(qs))
 }
 function cloze(i){
  const [title,action,goal,risk,fix,metric]=topic(i),city=town(i);
  const data=[
  [`Die Stadt ${city} will ${action}. Zur [ ] steht dabei mehr als ein technisches Detail.`,'Diskussion','Rede/Absicht/Wahl','Zur Diskussion stehen means to be under discussion.'],
  [`Den [ ] für die öffentliche Debatte gab eine Petition mit ${230+rand(500)} Unterschriften.`,'Anstoß','Zuspruch/Beifall/Rückzug','Den Anstoß geben means to provide the impetus.'],
  [`Man will vor allem ${goal}. Dieser Vorschlag stieß bei der Anhörung auf breite [ ].`,'Zustimmung','Rücksicht/Nachfrage/Absicht','Auf Zustimmung stoßen means to meet with approval.'],
  [`Dass ein ernstes Problem besteht, steht außer [ ]. ${risk}.`,'Frage','Bitte/Antwort/Entscheidung','Außer Frage stehen means to be beyond doubt.'],
  [`Die zuständige Kommission zog daraufhin eine Alternative in [ ]. ${fix}.`,'Betracht','Bezug/Mitleid/Anspruch','In Betracht ziehen means to consider.'],
  [`Um den Aufwand zu beziffern, gab die Stadt ein Gutachten in [ ].`,'Auftrag','Betrieb/Anspruch/Frage','In Auftrag geben means to commission a study.'],
  [`Erste Zahlen zur Kategorie „${upper(metric)}“ lassen noch keinen [ ] auf die Dauerwirkung zu.`,'Rückschluss','Ausschuss/Zutritt/Entwurf','Einen Rückschluss auf etwas zulassen means to permit an inference.'],
  [`Die Verantwortlichen sehen sich daher außer [ ], schon heute eine endgültige Empfehlung abzugeben.`,'Stande','Kraft/Ordnung/Betrieb','Sich außer Stande sehen means to feel unable to do something.']
  ];
  const alt=[
  ['Im Stadtrat von '+city+' ist eine Debatte über „'+title+'“ im [ ]. Die Kommune will '+action+'.','Gange','Laufen/Verfahren/Antrag','Im Gange sein means to be underway.'],
  ['Eine Bürgerinitiative hat die Angelegenheit ins [ ] gebracht.','Rollen','Lenken/Setzen/Fahren','Ins Rollen bringen means to get things moving.'],
  ['Man möchte vor allem '+goal+'. Bislang kam dieser Aspekt zu [ ].','kurz','knapp/wenig/schmal','Zu kurz kommen means to receive insufficient attention.'],
  [risk+'. Diesem Einwand sollte man [ ] tragen.','Rechnung','Verantwortung/Sorge/Achtung','Einem Einwand Rechnung tragen means to take account of it.'],
  ['Ein anderer Weg zeichnet sich [ ]. '+fix+'.','ab','aus/an/vor','Sich abzeichnen means to begin to emerge.'],
  ['Zur Prüfung der Kosten wurde eine Studie in die [ ] geleitet.','Wege','Weiten/Schritte/Zeiten','Etwas in die Wege leiten means to initiate it.'],
  ['Die Zahlen zum Stichwort „'+upper(metric)+'“ sind mit Vorsicht zu [ ].','genießen','feiern/würdigen/gönnen','Mit Vorsicht zu genießen calls for caution.'],
  ['Eine Entscheidung steht deshalb noch [ ].','aus','auf/bei/vor','Ausstehen means still to be pending.']
  ];
  const variants=rows(`
In CITY wird der Ruf nach Veränderungen [ ].|laut|hoch/tief/stark|Laut werden means to be voiced publicly.
Der Antrag fand im Rat großen [ ].|Anklang|Einklang/Klang/Verlauf|Anklang finden means to be well received.
Im [ ] steht das folgende Ziel.|Mittelpunkt|Anspruch/Ergebnis/Entschluss|Im Mittelpunkt stehen marks a focus.
Der Vorschlag hat auch eine [ ].|Kehrseite|Abkehr/Umkehr/Einkehr|A Kehrseite is a downside.
Nun kommt eine weitere Möglichkeit ins [ ].|Spiel|Verfahren/Wort/Feld|Ins Spiel kommen introduces a new option.
Die Stadt nimmt dafür Geld in die [ ].|Hand|Wahl/Tasche/Seite|Geld in die Hand nehmen means to commit funding.
Die Wirkung lässt sich nur schwer [ ].|beziffern|verziffern/nummerieren/aufzählen|Beziffern means to quantify.
Die Bilanz steht noch auf wackligen [ ].|Beinen|Schritten/Schuhen/Knien|Auf wackligen Beinen stehen means to lack a firm foundation.
In CITY nimmt ein Vorhaben konkrete [ ] an.|Gestalt|Haltung/Sicht/Rolle|Gestalt annehmen means to take shape.
Das Thema beschäftigt die Stadt seit [ ].|Langem|Langsame/Langes/Langen|Seit Langem uses the dative.
Die Verantwortlichen verfolgen ein ehrgeiziges [ ].|Ziel|Ergebnis/Vorbild/Verhalten|Ein Ziel verfolgen means to pursue an aim.
Bei der Umsetzung gerät ein Problem ins [ ].|Blickfeld|Augenlicht/Ansehen/Gesicht|Ins Blickfeld geraten means to come into view.
Man hat sich auf Folgendes [ ].|verständigt|verstanden/eingesehen/veranlasst|Sich auf etwas verständigen means to agree on an approach.
Wie die Finanzierung gelingt, bleibt [ ].|abzuwarten|abzuhalten/abzustellen/abzulegen|Bleibt abzuwarten means it remains to be seen.
Die Auswertung steckt noch in den [ ].|Kinderschuhen|Kinderzimmern/Kindertagen/Kinderbüchern|In den Kinderschuhen stecken means to be at an early stage.
Die Zweifel sind noch nicht [ ].|ausgeräumt|aufgeräumt/eingerichtet/eingeräumt|Zweifel ausräumen means to dispel doubts.
In CITY wird ein Vorhaben in die Tat [ ].|umgesetzt|angesetzt/eingestellt/aufgesetzt|In die Tat umsetzen means to put into practice.
Ein erster Anlauf war im [ ] verlaufen.|Sande|Boden/Wasser/Wind|Im Sande verlaufen means to come to nothing.
Diesmal wird ein konkretes Ziel ins Auge [ ].|gefasst|gehalten/gelegt/genommen|Ins Auge fassen means to envisage.
Eine Schwierigkeit tritt nun offen [ ].|zutage|zustande/zurück/zurecht|Zutage treten means to become apparent.
Ein Ausweg liegt auf der [ ].|Hand|Seite/Spur/Zunge|Auf der Hand liegen means to be obvious.
Diese Variante schlägt finanziell zu [ ].|Buche|Blatt/Geld/Werke|Zu Buche schlagen means to have a noticeable impact.
Die bisherigen Daten reichen bei [ ] nicht aus.|Weitem|Vielem/Weiterem/Häufigem|Bei Weitem nicht means far from.
Der Erfolg bleibt mit einem Fragezeichen [ ].|versehen|gesehen/versehrt/übersehen|Mit etwas versehen means marked with something.
Eine Idee aus CITY sorgt für [ ].|Aufsehen|Anblick/Aussicht/Sicht|Für Aufsehen sorgen means to attract attention.
Den Verantwortlichen läuft die Zeit [ ].|davon|damit/darauf/dazwischen|Die Zeit läuft davon means time is running out.
Über die Zielsetzung besteht [ ].|Einigkeit|Gemeinsamkeit/Vereinigung/Einzelheit|Einigkeit bestehen means there is agreement.
Die Realität macht den Beteiligten einen [ ] durch die Rechnung.|Strich|Schnitt/Schritt/Punkt|A Strich through a calculation upsets a plan.
Der Rat hat einen Gegenvorschlag [ ].|unterbreitet|verbreitet/aufbereitet/ausgebreitet|Einen Vorschlag unterbreiten means to submit a proposal.
Der Aufwand hält sich in [ ].|Grenzen|Enden/Kanten/Sätzen|Sich in Grenzen halten means to remain manageable.
Die Datenerhebung ist in [ ] geraten.|Verzug|Abzug/Einzug/Umzug|In Verzug geraten means to fall behind schedule.
Es bleibt ein Rest an [ ].|Ungewissheit|Unwissend/Unklaren/Ungewisse|Ungewissheit is the noun for uncertainty.
In CITY steht eine Änderung [ ].|bevor|vorher/gegenüber/dabei|Bevorstehen means to be imminent.
Das Projekt wurde erst kürzlich ins Leben [ ].|gerufen|gesagt/gesprochen/geschrieben|Ins Leben rufen means to establish.
Ein Ziel hat hier [ ].|Vorrang|Vorgang/Vorfall/Vorlauf|Vorrang haben means to take priority.
Doch es gibt einen wunden [ ].|Punkt|Teil/Ort/Platz|Ein wunder Punkt is a sensitive issue.
Ein neuer Ansatz soll Abhilfe [ ].|schaffen|treffen/stellen/ziehen|Abhilfe schaffen means to remedy a problem.
Die Kosten lassen sich schwer [ ].|abschätzen|abschaffen/ausstellen/einschreiben|Kosten abschätzen means to estimate costs.
Eine erste Bilanz wurde bereits [ ].|gezogen|genommen/gesetzt/gebracht|Bilanz ziehen means to take stock.
Die Erwartungen wurden nur zum Teil [ ].|erfüllt|gefüllt/befüllt/ausgefüllt|Erwartungen erfüllen means to meet expectations.
In CITY steht eine Neuerung auf der [ ].|Tagesordnung|Tageszeit/Tagesstätte/Tagesform|Auf der Tagesordnung stehen means to be on the agenda.
Der Rat hat grünes Licht [ ].|gegeben|geschenkt/gebracht/gestellt|Grünes Licht geben means to approve.
Die Stadt setzt sich dafür ein, ein Ziel zu [ ].|erreichen|erhören/erwischen/erhalten|Ein Ziel erreichen means to achieve an aim.
Eine Hürde darf man nicht außer Acht [ ].|lassen|setzen/stellen/treten|Außer Acht lassen means to disregard.
Man will einen anderen Weg [ ].|einschlagen|aufschlagen/abschlagen/zuschlagen|Einen Weg einschlagen means to take a course of action.
Die Finanzierung steht noch nicht [ ].|fest|hart/streng/starr|Feststehen means to be settled.
Die Aussagekraft der Daten ist [ ].|begrenzt|gegrenzt/umgrenzt/ausgegrenzt|Begrenzt means limited in scope.
Das letzte Wort ist noch nicht [ ].|gesprochen|geredet/erzählt/berichtet|The matter has not been finally decided.
In CITY ist eine Frage in den Vordergrund [ ].|gerückt|bewegt/gestanden/gelegt|In den Vordergrund rücken means to become prominent.
Die Debatte hat an Fahrt [ ].|gewonnen|ergattert/erworben/gekriegt|An Fahrt gewinnen means to gather momentum.
Man hat sich viel [ ].|vorgenommen|übernommen/benommen/aufgenommen|Sich etwas vornehmen means to set an intention.
Die Praxis sieht freilich anders [ ].|aus|ein/zu/an|Aussehen describes how something appears.
Man sucht nach einer Lösung, die allen [ ] wird.|gerecht|richtig/gleich/echt|Jemandem gerecht werden means to meet someone’s needs.
Dazu bedarf es weiterer [ ].|Mittel|Mitteln/Mittelnachweis/Mittelns|Bedürfen takes the genitive, here plural.
Ein erster Vergleich gibt [ ] über die Entwicklung.|Aufschluss|Aufbruch/Auftritt/Aufschub|Aufschluss geben means to shed light.
Die Folgen lassen sich noch nicht [ ].|absehen|ansehen/übersehen/nachsehen|Folgen absehen means to foresee consequences.
CITY geht neue [ ].|Wege|Wagen/Räume/Straßen|Neue Wege gehen is an idiom for innovation.
Es gab im Vorfeld erhebliche [ ].|Vorbehalte|Vorgehen/Vorrang/Vorbild|Vorbehalte are reservations.
Inzwischen hat man das Ziel klar [ ].|umrissen|zerrissen/abgerissen/eingerissen|Umreißen means to outline.
Nun macht sich ein Versäumnis [ ].|bemerkbar|bemerkenswert/merkwürdig/aufmerksam|Sich bemerkbar machen means to become noticeable.
Eine Korrektur erscheint [ ].|geboten|gebeten/angeboten/gebunden|Geboten expresses necessity in this context.
Die Finanzierung erfolgt unter [ ].|Vorbehalt|Vorsicht/Vorrat/Vorgabe|Unter Vorbehalt means subject to conditions.
Die ersten Befunde geben Anlass zur [ ].|Hoffnung|Hoffen/hoffentlich/hoffnungsvoll|Zur requires a feminine noun here.
Ein endgültiges Urteil wäre noch [ ].|verfrüht|früher/frühestens/vorgestern|Verfrüht describes a premature conclusion.
`);
  const tails=[`Die Kommune will ${action}.`,'',`Es geht darum, ein konkretes Anliegen umzusetzen. Man möchte ${goal}.`,risk+'.',fix+'.','',`Im Mittelpunkt der Auswertung steht die Kategorie „${upper(metric)}“.`,''];
  const use=n===0?data:n===1?alt:variants.slice(8*(n-2),8*(n-1)).map(([s,...a],j)=>[(s.replace('CITY',city)+' '+tails[j]).trim(),...a]);

  return block(use.map(([s],j)=>s.replace('[ ]','['+(j+1)+']')).join(' '),...use.map(([s,r,w,why],j)=>Q(title+' · '+s.replace('[ ]','[…]'),r,w.split('/'),why+' '+s.replace('[ ]',r))))
 }
 function cohesion(i,k,mode){
  const [title,action,goal,risk,fix,metric]=topic(i),c=town(i),p=who(i);
  const pairs=[
   [`Ehe sich in ${c} etwas tat, lag ein schmales Heft im Rathaus aus.`,'Darin konnten Interessierte ihre Einwände handschriftlich festhalten.','Schon nach wenigen Tagen war keine Seite mehr frei.','Darin refers to the booklet and the pages that fill up.'],
   [`An der Wand des Sitzungsraums hingen zwei Entwürfe.`,'Der linke stammte von einem Planungsbüro, der rechte aus der Nachbarschaft.','Letzterer erhielt schließlich die meisten Stimmen.','Links and rechts distinguish the two drafts. Letzterer refers to the second.'],
   [`Mit der Umsetzung betraute man ${p}, die einzige Person im Team mit praktischer Erfahrung.`,'Ausgerechnet diese Fachkraft fiel jedoch unmittelbar nach der Zusage aus.','Eine Vertretung musste also dringend gefunden werden.','Fachkraft refers to the appointee and explains the need for cover.'],
   [`Ein Leserbrief brachte das Problem auf den Punkt. „${risk}.“`,'Dem hielt die Verwaltung einen konkreten Lösungsvorschlag entgegen.','Er lautete in seiner kürzesten Form so. „'+fix+'.“','Dem picks up the objection. Er refers to the proposed solution.'],
   [`Ein Jahr später wollte ich wissen, wie man die Wirkung von „${title}“ messe.`,'Als Antwort schickte man mir eine einzige Tabelle.','Ihre Überschrift lautete „'+upper(metric)+'“.','Ihre refers back to the feminine noun Tabelle.'],
   [`Die erste Auswertung erfasste nur die Innenstadt von ${c}.`,'Die Außenbezirke fehlten dagegen vollständig.','Dort wurde erst ab dem folgenden Frühjahr gezählt.','Dort refers to the previously omitted districts.'],
   ['Ich bat um ein Gespräch mit den beiden Verantwortlichen.','Nur eine von ihnen erklärte sich zu einem Treffen bereit.','Die andere verwies mich wortlos an die Pressestelle.','Eine and die andere divide a pair.'],
   ['Am Ende der Sitzung wurde ein Antrag auf Vertagung gestellt.','Er wurde mit der denkbar knappsten Mehrheit angenommen.','Eine einzige Stimme hatte also für den Aufschub gereicht.','The masculine pronoun picks up Antrag. A narrow vote explains the delay.'],
   ['Ein kleines Aufnahmegerät stand zwischen den Kaffeetassen.','Seine Batterien waren allerdings schon nach zehn Minuten leer.','Den Rest musste ich aus dem Gedächtnis rekonstruieren.','A failed recorder explains the lack of a record.'],
   ['Neben dem Eingang hatte man eine kleine Rampe errichtet.','Sie erwies sich bei Regen als ausgesprochen glatt.','Erst ein rauer Belag machte den Zugang auch bei Nässe sicher.','The slippery ramp motivates a change of surface.'],
   ['Ein Lokalblatt veröffentlichte am Montag eine Gegendarstellung.','Darin nahm die Redaktion ihre Behauptung vom Freitag zurück.','Die ursprüngliche Meldung war da längst überregional verbreitet.','The correction refers to a published claim.'],
   ['Für die Abschlussrunde hatte das Team drei Sprachen vorgesehen.','Für eine davon fand sich kurzfristig niemand zum Dolmetschen.','Also musste ein Teil der Gäste mit einer schriftlichen Übersetzung vorliebnehmen.','Eine davon refers to one language and explains the written substitute.']
  ];
  const chosen=shuffle(pairs).slice(0,k);
  const collection=shuffle([...chosen.map(a=>a[1]),...['Eine Woche später wurde der Preis unter den Gewinnern aufgeteilt.','Beide Fahrzeuge mussten in die Werkstatt.','Seine Melodie war noch Jahre später bekannt.'].slice(0,L===5?1:L===4?3:2)]);
  const lead=`Notizen aus der Projektchronik „${title}“ in ${c}\nDie Stadt will ${action} und damit ${goal}. Bei meinen Recherchen stieß ich auf folgende Episoden.\n\n`;
  return block(lead+chosen.map(([a,b,d],j)=>a+' ['+(j+1)+'] '+d).join('\n\n'),...chosen.map(([a,b,d,why],j)=>Q(`${title} · ${a} […] ${d}`,b,[],why,collection)))
 }

function opinions(i){
  const [title,action,goal,risk,fix]=topic(i);
  const options=[
   [`Der Plan ist überfällig. Wir sollten endlich ${action}.`,true,'Überfällig means the writer feels this should already have happened.'],
   [`Ich will auch ${goal}. Aber mit diesem Vorschlag geht es nicht. Ich werde dagegen stimmen.`,false,'The goal is supported, but the proposal is explicitly rejected.'],
   [`${risk}. Trotzdem halte ich die Idee für richtig.`,true,'Trotzdem signals support despite the objection.'],
   [`Erst war ich dafür. Aber jetzt kenne ich die Kosten und habe es mir anders überlegt.`,false,'Erst was the earlier position. The speaker has changed their mind.'],
   ['Ich würde dafür sogar einen Teil meiner Freizeit opfern. Wer hilft mir dabei?',true,'Willingness to give up free time indicates support.'],
   [`Man sagt uns, die Lösung sei einfach. ${fix}. Mich überzeugt das nicht. Lieber lassen wir alles so, wie es ist.`,false,'Lieber introduces a preference for the status quo.'],
   ['So viel Geld für ein Experiment? Dafür gibt es wichtigere Aufgaben. Ohne mich!',false,'Ohne mich rejects participation in the proposal.'],
   ['Perfekt ist der Entwurf nicht. Bei der Abstimmung bekommt er aber meine Stimme.',true,'Bekommt meine Stimme means the proposal receives the vote.'],
   ['Das habe ich früher selbst gefordert. Heute würde ich den Antrag ablehnen.',false,'Heute contrasts the present position with past support.'],
   ['Die Zweifel verstehe ich gut. Für mich überwiegen die Vorteile.',true,'Überwiegen means the advantages carry greater weight.']
  ];
  return shuffle(options).slice(0,7).map(([s,yes,w],j)=>block(who(i+j)+' aus '+town(i+j)+' · '+s,binary(`Soll die Stadt ${action}? Ist ${who(i+j)} dafür?`,yes,s+' — '+w,true)))
 }
 function directory(i){
  const all=shuffle(seq(10,j=>h(i+j))),labels=['Erdgeschoss','1. Stock','2. Stock','3. Stock','4. Stock'];
  return block(`Haus der Freizeit in ${town(i)}\n\n`+labels.map((l,j)=>l+' · '+all.slice(2*j,2*j+2).map(a=>a[1]+' ('+a[2]+')').join(' / ')).join('\n'),
   ...shuffle(labels).map((a,j)=>{
    const k=labels.indexOf(a)*2+rand(2),[act,org,thing]=all[k];
    return Q(`${who(i+j)} möchte in ${town(i)} ${act}. Wohin muss die Person gehen?`,a,shuffle(labels.filter(x=>x!==a)).slice(0,2),org+' · '+thing+' — Match the activity to the service and then read its floor.')
   }))
 }
 function matchAudio(i){
  const arr=shuffle(seq(8,j=>h(i+j))),opts=arr.map(a=>a[3]),nums=shuffle(seq(8,j=>j)).slice(0,5);
  const text=`Wer macht in den Ferien was? Hast du die anderen schon gefragt?\nJa, ich habe heute alle angerufen. `+
    nums.map((a,j)=>`${who(i+j)} möchte ${arr[a][0]}. ${pick(['Das war schon lange der Plan.','Der Termin ist schon gebucht.','Das kostet zum Glück nicht viel.','Das geht auch am Wochenende.'])}`).join(' ');
  return block(text,...shuffle(nums.map((a,j)=>Q(`Ferien in ${town(i)} · Welches Angebot wählt ${who(i+j)}?`,opts[a],[],`${who(i+j)} möchte ${arr[a][0]}. Match the infinitive phrase to the name of the activity.`,opts))))
 }
 function rules(i,k){
  const [act,org,thing,title]=h(i),day=pick(days),end=15+rand(5),fee=10+rand(20),c=town(i);
  const list=shuffle([
   [`Anmeldungen für „${title}“ sind ausschließlich online möglich. Telefonisch erteilen wir lediglich Auskünfte.`,'Anmeldung','Anträge werden nur im Internet angenommen.','Ein Anruf genügt für die Anmeldung.','Anträge sind vor Ort einzureichen.','Lediglich limits phone service to information.'],
   [`Wer die Teilnahme absagt, zahlt ab dem dritten Tag vor Beginn eine Gebühr von ${fee} Euro.`,'Stornierung',`Bei einer Absage am Vortag werden ${fee} Euro fällig.`,'Jede Absage ist kostenfrei.','Nur am Veranstaltungstag fällt eine Gebühr an.','Ab dem dritten Tag includes the day immediately before the event.'],
   [`Gäste dürfen die Räume am ${day} bis ${end} Uhr nutzen. Das Personal bleibt eine Stunde länger.`,'Öffnungszeiten',`Besucher müssen am ${day} bis ${end} Uhr gehen.`,`Alle dürfen bis ${end+1} Uhr bleiben.`,`Das Personal hat am ${day} frei.`,'The later hour only applies to staff.'],
   ['Eine Weitergabe der persönlichen Karte führt zum Ausschluss.','Zutritt','Ausweise sind nicht übertragbar.','Geschwister dürfen die Karte teilen.','Die Karte ist nur für Gäste nötig.','Weitergabe is passing a card to somebody else.'],
   ['Aufnahmen bedürfen der schriftlichen Zustimmung aller abgebildeten Personen.','Bildrechte','Alle fotografierten Personen müssen schriftlich einwilligen.','Die Kursleitung allein erteilt die Erlaubnis.','Mündliche Zustimmung reicht aus.','Aller and schriftlich are both necessary conditions.'],
   ['Bei Verlust eines Schlüssels ist die Leitung unverzüglich zu informieren.','Meldepflicht','Ein verlorener Schlüssel muss sofort gemeldet werden.','Eine Meldung am Monatsende reicht.','Nur der Hausmeister darf einen Verlust melden.','Unverzüglich means without delay.'],
   ['Getränke sind nur in verschließbaren Flaschen gestattet. Essen bleibt auf den Hof beschränkt.','Verpflegung','Nur draußen im Hof darf gegessen werden.','Offene Tassen sind überall erlaubt.','Getränke sind ausnahmslos verboten.','Beschränkt limits eating to the courtyard.']
  ]).slice(0,k);
  return block(`${org} ${c} · Teilnahmebedingungen für „${title}“\n\n`+list.map((a,j)=>'Nr. '+(j+1)+' '+a[0]).join('\n\n'),...list.map(([t,name,right,b,d,w],j)=>Q(`${title} in ${c} · Welche Regel gilt für „${name}“?`,right,[b,d],t+' — '+w)))
 }
 function synopsis(i,count){
  const data=seq(count+2,j=>topic(i+j));
  if(L===5){
   const opts=shuffle(data.map(a=>a[4]+'.'));
   return block('Sechs kommunale Vorhaben · Welcher Lösungsvorschlag passt zu welchem Problembefund?\n\n'+data.slice(0,count).map(([t,a,g,r,f],j)=>abc[j]+' · '+t+'\nDie Stadt '+town(i+j)+' will '+a+' und damit '+g+'. Gegen eine unveränderte Umsetzung spricht jedoch ein konkreter Befund. '+r+'.').join('\n\n'),
   ...data.slice(0,count).map(([t,a,g,r,f],j)=>Q(t+' · Welche Maßnahme entschärft das in '+town(i+j)+' beschriebene Problem?',f+'.',[],r+'. — '+f+'. Match the precise obstacle to its remedy.',opts)))
  }
  const opts=shuffle(data.map(a=>upper(a[2])));
  return block(`Projekte aus der Region um ${town(i)} · Welches Ziel passt zu welchem Abschnitt?\n\n`+data.slice(0,count).map(([t,a,g,r,f],j)=>`${abc[j]} · ${t}\nIn ${town(i+j)} will man ${a}. Doch es gibt einen Einwand. ${r}. Die Antwort des Teams lautet wie folgt. ${f}.`).join('\n\n'),
   ...data.slice(0,count).map(([t,a,g,r,f],j)=>Q(`${t} in ${town(i+j)} · Was möchte man mit der Maßnahme erreichen?`,upper(g),[],`„${a}“ is the proposed action. Its intended outcome is „${g}“. The last sentence deals with an obstacle.`,opts)))
 }
 function debate(i){
  const [t,a,g,r,f,m]=topic(i),x=who(i),y=who(i+1),labels=[x,y,'Beide'];
  const items=shuffle([
   [`Wir sollten ${a}.`,'Der vorgeschlagene Schritt ist sinnvoll.'],
   [`Wichtig ist vor allem, dass wir eines erreichen, nämlich ${g}.`,'Die genannte Zielsetzung hat Vorrang.'],
   [`${r}. Dieses Risiko wird unterschätzt.`,'Die Bedenken werden zu wenig beachtet.'],
   [`${f}. Das halte ich für einen guten Kompromiss.`,'Der konkrete Lösungsvorschlag ist akzeptabel.'],
   [`Die Rubrik „${upper(m)}“ sagt allein wenig aus.`,'Die Kennzahl reicht als Bewertungsgrundlage nicht aus.'],
   ['Ich hätte mir vor der Abstimmung eine öffentliche Anhörung gewünscht.','Eine frühere Beteiligung wäre angebracht gewesen.'],
   ['Für eine endgültige Bilanz ist es jetzt noch zu früh.','Ein abschließendes Urteil sollte warten.']
  ]).slice(0,5);
  const qs=[];
  const text=`${x} und ${y} diskutieren über „${t}“ in ${town(i)}.\n`+items.map(([s,q],j)=>{
    const pos=rand(3),first=pos===2?j%2:pos;
    const line=labels[first]+': '+s+'\n'+labels[1-first]+': '+pick(pos===2?['Das sehe ich ganz genauso.','Da bin ich deiner Meinung.','Dem schließe ich mich an.']:['In diesem Punkt widerspreche ich dir.','Das sehe ich anders.','Dem kann ich nicht zustimmen.']);
    qs.push(Q(t+' · '+q,labels[pos],[],line+' — '+(pos===2?'The second speaker explicitly agrees.':'The second speaker rejects this claim.'),labels));return line
  }).join('\n');
  return block(text,...qs)
 }
 function blog(){
  const [title,opening,change,obstacle,help,result,plan]=rows(`
Meine erste Sendung|im Radio nur die Technik ausprobieren|die Moderatorin kurzfristig krank wurde|die Liste mit den Fragen verschwunden war|Ein Studiogast erzählte spontan von seiner ersten Band|eine halbe Stunde lang live auf Sendung|im nächsten Monat selbst ein Interview vorbereiten
Ein Markt ohne Geld|auf dem Tauschmarkt alte Bücher abgeben|jemand einen Stand für Kinder brauchte|die vorbereiteten Spiele im Regen nass geworden waren|Eine Nachbarin brachte Kartons und bunte Stifte|bis zum Abend mit den Kindern beschäftigt|beim nächsten Mal eine Bastelaktion anbieten
Auf zwei Rädern|allein zum See radeln|mich unterwegs eine Gruppe von Urlaubern nach dem Weg fragte|die Brücke über den Fluss gerade repariert wurde|Ein Angler zeigte uns einen Weg durch den Wald|zum ersten Mal als Reiseführer unterwegs|einen kleinen Radwanderplan zeichnen
Mein Platz auf der Bühne|hinter der Bühne Kostüme sortieren|der Schauspieler für eine kleine Rolle fehlte|ich nur wenige Stunden für den Text hatte|Eine Kollegin übte in der Pause mit mir|am selben Abend vor hundert Zuschauern auf der Bühne|mich für einen Theaterkurs anmelden
Eine Nacht im Museum|bei der Museumsnacht am Eingang stehen|eine Schulklasse zu spät zur Führung kam|der Raum mit den alten Fotos schon abgeschlossen war|Der Hausmeister öffnete uns die Werkstatt|mit der Klasse fast eine Stunde in der Werkstatt|eine Führung für Jugendliche entwerfen
Ein unerwartetes Abendessen|bei der neuen Nachbarin ein Paket abholen|ihre Freunde im Zug festsaßen|das Essen für acht Personen schon auf dem Tisch stand|Ein Mitbewohner lud die anderen Familien aus dem Haus ein|das ganze Wochenende mit neuen Freunden zusammen|ein Fest im Innenhof organisieren
Der Tag im Tierheim|im Tierheim nur ein paar Decken abgeben|ein Mitarbeiter mich um Hilfe bat|zwei junge Hunde nicht ins Auto steigen wollten|Eine Pflegerin lockte die Tiere mit kleinen Keksen|bei der Fahrt in das neue Zuhause der Hunde dabei|jeden zweiten Samstag im Tierheim aushelfen
Zwischen den Regalen|in der Bücherei einen Roman zurückgeben|ein Besucher dringend ein Buch in meiner Muttersprache suchte|der Katalog an diesem Tag nicht funktionierte|Eine Bibliothekarin holte eine alte Liste aus dem Büro|eine ganze Stunde auf der Suche nach diesem Titel|eine Liste mit übersetzten Buchtiteln erstellen
Erster Schnee|am Bahnhof meine Schwester abholen|alle Züge wegen des Schnees ausfielen|viele Reisende nicht wussten, wo sie schlafen sollten|Die Stadt öffnete die nahe Sporthalle|bis Mitternacht als freiwilliger Helfer in der Halle|mich beim örtlichen Hilfsverein melden
Ein Bild vom Hafen|am Hafen ein paar Fotos für mich machen|eine ältere Frau mich auf meine Kamera ansprach|sie kein einziges Foto von ihrem früheren Arbeitsplatz hatte|Ein Kapitän erlaubte uns den Zugang zu seinem Schiff|am Ende des Tages um viele Geschichten reicher|die besten Hafenbilder öffentlich zeigen
`)[n];
  const narrative=`${title} · Blog von ${who(40)} aus ${town(40)}\n\nEigentlich wollte ich gestern ${opening.replace('nur ','')}. Ich hatte mir extra den ganzen Nachmittag frei genommen. Schon nach wenigen Minuten änderte sich mein Plan, weil ${change}. Was hättet ihr an meiner Stelle gemacht? Ich musste nicht lange überlegen. Natürlich wollte ich helfen.\n\nGanz so einfach war es dann doch nicht. Die größte Schwierigkeit bestand darin, dass ${obstacle}. Zum Glück kam Hilfe. ${help}. Ohne diese Unterstützung hätte ich wahrscheinlich aufgegeben. So aber war ich ${result}. Als ich später nach Hause kam, hatte ich zwar großen Hunger, war aber richtig zufrieden.\n\nOb ich das alles noch einmal machen würde? Bestimmt. Ich möchte sogar ${plan}. Bezahlt werde ich dafür nicht. Das ist für mich auch völlig in Ordnung.`;
  const yes=[
   `Ursprünglich wollte ${who(40)} ${opening}.`,
   `${who(40)} änderte den Plan, weil ${change}.`,
   `Ein Problem war, dass ${obstacle}.`,
   help+'.',
   `Trotz des Hungers war ${who(40)} am Ende zufrieden.`,
   `In Zukunft möchte ${who(40)} ${plan}.`];
  const no=[
   'Der Einsatz war schon im Voraus bezahlt.',
   `Erst am nächsten Tag änderte ${who(40)} den ursprünglichen Plan.`,
   `Die größte Schwierigkeit war für ${who(40)} der fehlende freie Nachmittag.`,
   `${who(40)} musste die Situation ganz ohne Unterstützung bewältigen.`,
   `${who(40)} kam satt und enttäuscht nach Hause.`,
   `Für den nächsten Einsatz erwartet ${who(40)} eine Bezahlung.`];
  no[0]=`${who(40)} wollte von Anfang an den Nachmittag mit einem bezahlten Auftrag verbringen.`;
  const hints=['Eigentlich introduces the original intention.','The weil clause explains the sudden change within minutes.','Die größte Schwierigkeit marks the main obstacle.','The intervention came from another person.','Zwar … aber contrasts hunger with satisfaction.','Möchte sogar introduces a future intention. Payment is explicitly excluded.'];
  return block(narrative,...yes.map((a,j)=>{const ok=(j+n)%6!==0&&((j+n)%6===1||rand(2));return binary(title+' · '+(ok?a:no[j]),ok, a+' — '+hints[j])}))
 }

 function beginner(){
  if(L===0){
   part('Nachrichten · Richtig oder falsch?',[letter(0,2,'tf'),letter(1,3,'tf')]);
   part('Welche Internetseite passt?',seq(5,j=>{
    const a=h(2+j),b=h(9+j),c=town(2+j),labels=['A','B'],k=rand(2);
    const src=(k?[b,a]:[a,b]).map((x,v)=>labels[v]+' · '+x[1]+' '+c+' — '+x[3]+'. Hier finden Sie Informationen zum Thema „'+x[2]+'“.').join('\n\n');
    return block(src,Q(`${who(2+j)} möchte in ${c} ${a[0]}. Welche Seite hilft?`,labels[k],[],`„${a[3]}“ is the offer for „${a[0]}“. The other page advertises „${b[3]}“.`,labels))
   }));
   part('Hinweise · Richtig oder falsch?',seq(5,j=>{const e=event(14+j),k=rand(5);return block(e.city+' · '+e.name+'\n'+e.detail[k],e.tf(k))}));
   mod=1;part('Kurze Gespräche',seq(6,j=>short(20+j,'dialog')));part('Durchsagen',seq(4,j=>short(26+j,'tf')));part('Nachrichten',seq(5,j=>short(30+j,'mc')));
  }else{
   part('Eine Nachricht aus dem Stadtteil',[letter(0,5,'mc')]);part('Wegweiser',[directory(1)]);
   part('Private E-Mail',[letter(11,5,'mc')]);part('Anzeigen · Einmal passt X',[shopping(12,5)]);
   mod=1;part('Kurze Mitteilungen',seq(5,j=>short(19+j,'mc')));part('Personen und Angebote',[matchAudio(24)]);
   part('Alltagsgespräche',seq(5,j=>short(32+j,'dialog')));part('Interview · Ja oder nein?',[letter(37,5,'interview')])
  }
 }
 function advanced(){
  if(L===2){
   part('Erfahrungsbericht · Richtig oder falsch?',[blog()]);
   part('Presseberichte',[report(1,3),report(2,3)]);part('Kleinanzeigen · Einmal passt X',[shopping(3,7)]);
   part('Lesermeinungen',[...opinions(4)]);part('Hausordnung',[rules(12,4)]);
  }else if(L===3){
   part('Vier Stimmen · Wer sagt was?',[voices(0,9,4)]);part('Sätze einsetzen',[cohesion(1,6)]);
   part('Zeitungsartikel',[report(2,6)]);part('Überschriften zuordnen',[synopsis(3,6)]);part('Ordnung und Vorschriften',[rules(11,3)]);
  }else if(L===4){
   part('Wortschatz im Kontext',[cloze(0)]);part('Fachartikel',[report(1,7)]);
   part('Textzusammenhang',[cohesion(2,8)]);part('Positionen · X bei fehlender Aussage',[voices(3,7,3,'none')]);
  }else{
   part('Essay und Argumentation',[report(0,10)]);part('Kernaussagen zuordnen',[synopsis(1,6)]);
   part('Reportage ergänzen',[cohesion(9,6)]);part('Ausschreibungen',[voices(10,8,4,'offers')]);
  }
  mod=1;
  if(L===2||L===3){
   part('Gespräche und Mitteilungen',seq(5,j=>short(14+j,'pair')));
   if(L===2){part('Vortrag',[report(20,5)]);part('Gespräch · Richtig oder falsch?',[report(21,7,'radio')]);part('Diskussion',[voices(22,8,3)])}
   else{part('Radiointerview',[report(20,6,'interview')]);part('Diskussionsrunde',[voices(21,6,3)]);part('Vortrag',[report(22,8)])}
  }else if(L===4){
   part('Podcast · Drei Bücher',[voices(14,6,3,'books')]);part('Interview · Stimmt die Aussage?',[report(18,9,'three')]);
   part('Gespräch in vier Abschnitten',seq(4,j=>report(19+j,2,'interview')));part('Vortrag',[report(23,7)])
  }else{
   part('Radioausschnitte · Richtig oder falsch?',seq(5,j=>report(15+j,3,'radio')));part('Meinungen vergleichen',[debate(20)]);part('Interview',[report(21,10,'interview')]);
  }
 }

 function productive(){
  const [t,a,g,r,f,m]=topic(30),[u,b,c,d,e]=topic(31),[v,w,x,y,z]=topic(32);
  const [act,org,thing,hobby]=h(23),[act2,org2,thing2,hobby2]=h(26);
  const city=town(23),person=who(19),friend=who(26),day=pick(days),time=10+rand(8),date=(n+6)+'. '+months[(n+L)%12];
  mod=2;
  function task(title,prompt,points,model,range='',fields=null){
   sections[mod].push({label:title,prompt,points:points.split('|'),model,range,fields})
  }
  function formal(target){
    const issue=pick(['Die Bestätigung ist nie angekommen.','Die angegebene Uhrzeit stimmt nicht.','Der angegebene Raum ist nicht zugänglich.','Der Termin wurde ohne Rückfrage geändert.','Die Teilnahmegebühr wurde zweimal abgebucht.']);
    task('Formelle Nachricht',`Sie haben sich für „${hobby}“ in ${city} angemeldet. ${issue} Schreiben Sie an die Leitung der Einrichtung „${org}“.`,'Schildern Sie den Vorfall genau.|Erläutern Sie die Folgen für Ihre Planung.|Bitten Sie um eine konkrete Lösung.|Schlagen Sie eine Frist für die Antwort vor.',`Sehr geehrte Damen und Herren,\nam ${date} habe ich mich für „${hobby}“ angemeldet. Leider gibt es ein Problem. ${issue} Da ich meine Anreise noch organisieren muss, wäre ich Ihnen für eine Klärung bis ${day} sehr dankbar. Könnten Sie bitte meine Anmeldung prüfen und mir schriftlich antworten?\nMit freundlichen Grüßen\n${person}`,target)
  }
  if(L===0){
   const family=pick(words('Klein Vogel Winter Fuchs Braun Koch')),people=2+rand(5);
   task('Anmeldeformular',`Sie helfen ${person} ${family}. Die Gruppe kommt aus ${city}. ${people} Personen möchten am ${date} beim Angebot „${hobby}“ mitmachen. Tragen Sie die fehlenden Angaben ein.`,'Übertragen Sie die fünf Angaben.|Schreiben Sie die Anzahl als Zahl.',`${family} · ${person} · ${city} · ${people} · ${date}`,'',[['Familienname',family],['Vorname',person],['Wohnort',city],['Anzahl der Personen',String(people)],['Termin (z. B. 5. Mai)',date]]);
   task('Kurze Nachricht',`Sie möchten am ${day} mit ${friend} zusammen ${act2}. Schreiben Sie eine Nachricht.`,'Warum schreiben Sie?|Wann und wo treffen Sie sich?|Was soll die andere Person mitbringen?',`Hallo ${friend},\nhast du am ${day} Zeit? Ich möchte mit dir ${act2}. Wir treffen uns um ${time} Uhr ${places[n]}. Bring bitte ${items[n]} mit.\nLiebe Grüße\n${person}`,'ca. 30 Wörter')
  }else if(L===1){
   task('SMS',`Sie sind mit ${friend} zum Thema „${hobby}“ verabredet. Sie kommen zu spät.`,'Entschuldigen Sie sich.|Erklären Sie den Grund.|Nennen Sie die neue Uhrzeit.',`Hallo ${friend}, leider fährt mein Bus heute nicht. Es tut mir leid! Ich komme erst um ${time} Uhr. Kannst du auf mich warten?`,'20–30 Wörter');
   task('E-Mail',`Sie möchten in ${city} ${act2}. Schreiben Sie an die Einrichtung „${org2}“.`,'Erklären Sie Ihr Interesse.|Fragen Sie nach dem Preis.|Bitten Sie um einen Termin.',`Guten Tag,\nich möchte gern ${act2}. Ihr Angebot „${hobby2}“ interessiert mich sehr. Wie viel kostet die Teilnahme? Kann ich am ${day} um ${time} Uhr vorbeikommen?\nVielen Dank und freundliche Grüße\n${person}`,'30–40 Wörter')
  }else if(L===2){
   task('Persönliche E-Mail',`Sie waren bei „${hobby}“ in ${city}. ${friend} konnte nicht dabei sein.`,'Beschreiben Sie den Tag.|Was hat Ihnen besonders gefallen und warum?|Machen Sie einen Vorschlag für das nächste Treffen.',`Hallo ${friend}, schade, dass du am ${day} nicht dabei sein konntest. Besonders gefallen hat mir, wie schnell wir als Gruppe ins Gespräch gekommen sind. Beim nächsten Mal könnten wir zusammen ${act2}.`,'ca. 80 Wörter');
   task('Diskussionsbeitrag',`In einem Forum steht zu „${t}“ folgender Kommentar. „${r}. Deshalb bin ich dagegen.“ Was meinen Sie?`,'Nehmen Sie zur Aussage Stellung.|Begründen Sie Ihre Position mit einem Beispiel.',`Ich kann den Einwand verstehen. Trotzdem sollten wir ${a}. Wir wollen ja ${g}. Eine Lösung wäre denkbar. ${f}.`,'ca. 80 Wörter');
   task('Höfliche Absage',`Frau Wagner hat Sie am ${date} zu „${hobby2}“ eingeladen. Sie sind verhindert.`,'Entschuldigen Sie sich höflich.|Nennen Sie den Grund.',`Sehr geehrte Frau Wagner,\nvielen Dank für die Einladung. Leider kann ich am ${date} nicht kommen, weil ich an diesem Tag arbeiten muss. Es tut mir leid, dass ich absagen muss.\nMit freundlichen Grüßen\n${person}`,'ca. 40 Wörter')
  }else if(L<5){
   task('Forumsbeitrag',`Sollte man in ${city} ${a}? Schreiben Sie für ${L===3?'ein Stadtforum':'die Diskussionsseite einer Hochschule'} zum Thema „${t}“. Kritische Stimmen sagen „${r}.“`,`Äußern und begründen Sie Ihre Haltung.|Erörtern Sie den Einwand.|Nennen Sie eine Alternative, um das Ziel „${upper(g)}“ zu erreichen.|${L===4?'Wägen Sie die Folgen für verschiedene Gruppen ab.':'Beschreiben Sie die Vorteile Ihrer Alternative.'}`,`Wer in ${city} über „${t}“ diskutiert, sollte zunächst die Frage nach dem Ziel stellen. Wir wollen ${g}. Dagegen wird häufig eingewandt, die Umsetzung sei zu schwierig. Ein möglicher Ausweg scheint mir folgender. ${f}.`,L===3?'mindestens 150 Wörter':'ca. 230 Wörter');formal(L===3?'mindestens 100 Wörter':'ca. 120 Wörter')
  }else{
   const count=18+n*3;
   const forms=[
    [`Die Stadt will ${a}.`,'beabsichtigt',`Die Stadt beabsichtigt eine Umsetzung des Vorhabens „${t}“.`],
    [`${person} prüft den Entwurf für „${t}“.`,'geprüft',`Der Entwurf für „${t}“ wird von ${person} geprüft.`],
    [`Obwohl ${city} wenig Geld hat, unterstützt die Stadt den Versuch.`,'Trotz',`Trotz knapper Mittel unterstützt ${city} den Versuch.`],
    [`Man muss die Kosten bis zum ${date} klären.`,'sind',`Die Kosten sind bis zum ${date} zu klären.`],
    [`Nachdem der Rat zugestimmt hatte, begann in ${city} die Planung.`,'Zustimmung',`Nach der Zustimmung des Rates begann in ${city} die Planung.`],
    [`Niemand bezweifelt, dass ${person} geeignet ist.`,'Zweifel',`Die Eignung von ${person} steht außer Zweifel.`],
    [`Die ${count} Anträge können noch bearbeitet werden.`,'lassen',`Die ${count} Anträge lassen sich noch bearbeiten.`],
    [`Weil sich ${friend} verspätete, fiel die Aussprache aus.`,'wegen',`Die Aussprache fiel wegen der Verspätung von ${friend} aus.`],
    [`Der Ausschuss empfahl, das Vorhaben „${t}“ fortzusetzen.`,'Fortsetzung',`Der Ausschuss empfahl die Fortsetzung des Vorhabens „${t}“.`],
    [`Ohne die Hilfe von ${person} wäre der Versuch in ${city} gescheitert.`,'geholfen',`Hätte ${person} nicht geholfen, wäre der Versuch in ${city} gescheitert.`]
   ];
   task('Umformungen',`Überarbeiten Sie den Bericht „${t}“. Verwenden Sie das vorgegebene Wort unverändert und erhalten Sie die Bedeutung.`,'Formulieren Sie alle zehn Sätze um.|Prüfen Sie Zeitform, Kasus und Satzbau.',forms.map((f,j)=>(j+1)+'. '+f[2]).join('\n'),'20 Minuten empfohlen',forms.map(([s,key,model])=>[s+' ('+key+')',model]));
   task('Essay · Wählen Sie ein Thema',`A · ${u}. Sollte man ${b}?\n„Wir wollen ${c}.“ — „${d}.“ — „${e}.“\n\nB · ${v}. Sollte man ${w}?\n„Wir wollen ${x}.“ — „${y}.“ — „${z}.“`,'Schreiben Sie für eine überregionale Zeitung.|Verarbeiten Sie alle drei Stimmen Ihres Themas in eigenen Worten.|Beziehen Sie begründet Stellung und prüfen Sie einen Gegenentwurf.',`Die Auseinandersetzung um „${u}“ leidet darunter, dass die Wünschbarkeit des Ziels mit der Eignung eines einzelnen Mittels verwechselt wird. Gerade wer sich dafür einsetzt, muss den stärksten Einwand ernst nehmen. ${d}.`,'ca. 350 Wörter')
  }
  mod=3;
  const [s,sa,sg,sr,sf]=topic(34),[o,oa,og,or,of]=topic(35);
  if(L===0){
   task('Sich vorstellen',`Sie sind in ${city} beim Angebot „${hobby}“. Stellen Sie sich vor.`,'Name, Alter, Land und Wohnort|Sprachen, Beruf und Hobby|Buchstabieren Sie Ihren Namen und nennen Sie eine erfundene Telefonnummer.',`Ich heiße ${person}. Ich wohne in ${city}. In meiner Freizeit möchte ich gern ${act}.`);
   task('Informationen austauschen',`Thema „${hobby2}“. Karten „Preis“ und „${day}“.`,'Stellen Sie zu jeder Karte eine Frage.|Ihr Partner fragt „Wann hast du Zeit?“ Antworten Sie.',`Was kostet die Teilnahme? Geht es am ${day}? Ich habe ab ${time} Uhr Zeit.`);
   task('Bitten und reagieren',`Sie brauchen ${items[n]} und ${items[10+n]}.`,'Formulieren Sie zwei Bitten.|Reagieren Sie auf „Können Sie mir bitte helfen?“',`Können Sie mir bitte ${items[n]} geben? Haben Sie vielleicht ${items[n+10]} für mich? Ja, sehr gern!`)
  }else if(L===1){
   task('Persönliche Fragen',`Fragen Sie ${person} nach Wohnort, Wochenende, „${hobby}“ und Lieblingsessen.`,'Stellen Sie vier Fragen.|Beantworten Sie die Fragen anschließend selbst.',`Wo wohnst du? Was machst du am Wochenende? Interessierst du dich für das Angebot „${hobby}“? Was isst du am liebsten?`);
   task('Von sich erzählen',`Wie verbringen Sie einen freien ${day} in ${city}?`,'Mit wem? Wo?|Aktivitäten und Essen|Wie oft und warum?',`Wenn ich frei habe, treffe ich oft ${friend}. Wir möchten zusammen ${act2}, weil uns das Spaß macht.`)
  }
  if(L===1||L===2)task('Gemeinsam planen',`Sie möchten mit ${friend} in ${city} ${act}. Ihr Gegenüber ist am ${day} erst ab ${time} Uhr frei. Sie müssen zwei Stunden später nach Hause.`,'Schlagen Sie einen Treffpunkt und eine Zeit vor.|Planen Sie Fahrt, Kosten und Aufgaben.|Reagieren Sie auf „Ich habe nur zehn Euro.“',`Wie wäre es mit ${time} Uhr ${places[n]}? Wir könnten gemeinsam zu Fuß gehen. Wenn zehn Euro nicht reichen, finden wir eine günstigere Möglichkeit.`);
  if(L>=2){
   task('Vortrag mit Themenwahl',`A · ${s} — Sollte man ${sa}?\nB · ${o} — Sollte man ${oa}?`,L===2?'Gliedern Sie den Vortrag.|Eigene Erfahrung und Situation im Heimatland|Vorteile, Nachteile und Ihre Meinung|Schließen Sie den Vortrag ab.':'Führen Sie in die Streitfrage ein.|Vergleichen Sie mehrere Ansätze.|Erläutern Sie einen davon anhand eines Beispiels.|Begründen Sie Ihre Gewichtung und ziehen Sie ein Fazit.',`Ich möchte heute über „${s}“ sprechen. Das Ziel ist klar. Wir wollen ${sg}. Die Schwierigkeit sehe ich an anderer Stelle. ${sr}. Deshalb schlage ich einen Kompromiss vor. ${sf}.`);
   if(L===2)task('Rückmeldung und Frage',`Ihr Gegenüber sagt „${or}.“ Sie werden gefragt „Wie würden Sie das in ${city} lösen?“`,'Geben Sie Feedback.|Stellen Sie eine Rückfrage.|Antworten Sie mit einem Beispiel.',`Das Beispiel fand ich anschaulich. Welche Alternativen gibt es? Ich könnte mir für ${city} Folgendes vorstellen. ${of}.`)
   else task('Diskussion',`Sollte man ${topic(36)[1]}? Ihr Gegenüber argumentiert „${topic(36)[3]}.“`,'Gehen Sie auf den Einwand ein.|Verteidigen Sie Ihre Position und stellen Sie eine Rückfrage.|Fassen Sie die Übereinstimmungen und Unterschiede zusammen.',`Ihr Einwand leuchtet mir ein. Wenn wir allerdings ${topic(36)[2]} wollen, sollten wir auch diese Möglichkeit prüfen. ${topic(36)[4]}. Unter welchen Bedingungen könnten Sie dem zustimmen?`)
  }
 }
 if(L<2)beginner();else advanced();
 productive();
 return {id:level+'-'+num,level,num,title:L<2?h(0)[3]:topic(0)[0],times:times[L],sections}
}
return {make,levels,times,formats}
})();


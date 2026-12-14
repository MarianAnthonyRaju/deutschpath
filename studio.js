/* DeutschPath · original extended sets, 09 and 10. Indices 0–7 stay stable. */
const extendedSets = {
  "A1": [
    {
      "title": "Im Sportverein",
      "reading": {
        "title": "Nachricht von Ali",
        "text": "Hallo Eva, am Freitag ist die Halle zu. Wir spielen deshalb am Samstag Fußball. Wir treffen uns um halb drei vor der Schule. Das Spiel beginnt um drei auf dem Sportplatz. Bring bitte Wasser mit. Bälle haben wir genug. Mein Bruder fährt uns nach dem Spiel mit dem Auto nach Hause. Bis dann! Ali",
        "questions": [
          {
            "q": "Am Freitag kann man in der Halle spielen.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "The hall is closed. In “ist zu”, zu means closed, not a direction.",
            "skill": "True or false"
          },
          {
            "q": "Das Fußballspiel ist am Samstag.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Deshalb introduces the change caused by Friday’s closure. Saturday is the new day.",
            "skill": "True or false"
          },
          {
            "q": "Die Gruppe trifft sich um 15 Uhr.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Halb drei is halfway to three, so the meeting is at 14.30. Three o’clock is kick-off.",
            "skill": "True or false"
          },
          {
            "q": "Alle treffen sich vor der Schule.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Vor der Schule locates the meeting. The pitch is where they play later.",
            "skill": "True or false"
          },
          {
            "q": "Eva soll Wasser zum Spiel mitnehmen.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Ali already has enough balls. In “Bring bitte Wasser mit”, mit belongs to mitbringen.",
            "skill": "True or false"
          },
          {
            "q": "Alis Bruder bringt die Gruppe nach Hause.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Fährt uns means he gives them a lift. Nach dem Spiel places it after the match.",
            "skill": "True or false"
          }
        ]
      },
      "listening": {
        "title": "Drei Nachrichten",
        "text": "Hallo, hier ist Lena. Der Schwimmkurs ist heute nicht um acht, sondern um neun. Bitte kommt zum Eingang am Park. Der Eingang an der Straße ist zu.\n\nGuten Tag, hier ist der Sportverein. Ihr roter Rucksack ist bei uns im Büro. Sie können ihn bis sechzehn Uhr abholen. Danach schließen wir.\n\nHi Max, ich bin am Bahnhof. Der Bus kommt erst in zwanzig Minuten. Ich gehe jetzt zu Fuß. Bitte warte beim Bäcker auf mich.",
        "questions": [
          {
            "q": "Wann beginnt der Schwimmkurs?",
            "options": [
              "Um acht",
              "Um zehn",
              "Um neun"
            ],
            "correct": 2,
            "why": "Nicht … sondern corrects eight to nine. The new time follows sondern.",
            "skill": "Detail and inference",
            "ref": "Hallo, hier ist Lena. Der Schwimmkurs ist heute nicht um acht, sondern um neun. Bitte kommt zum Eingang am Park. Der Eingang an der Straße ist zu."
          },
          {
            "q": "Wo ist der offene Eingang?",
            "options": [
              "Am Park",
              "An der Straße",
              "Am Bahnhof"
            ],
            "correct": 0,
            "why": "Am Park means by the park. The street entrance is closed.",
            "skill": "Detail and inference",
            "ref": "Hallo, hier ist Lena. Der Schwimmkurs ist heute nicht um acht, sondern um neun. Bitte kommt zum Eingang am Park. Der Eingang an der Straße ist zu."
          },
          {
            "q": "Was liegt im Büro?",
            "options": [
              "Ein Ball",
              "Ein Schlüssel",
              "Ein Rucksack"
            ],
            "correct": 2,
            "why": "Rot describes the backpack. Listen for the noun after the colour.",
            "skill": "Detail and inference",
            "ref": "Guten Tag, hier ist der Sportverein. Ihr roter Rucksack ist bei uns im Büro. Sie können ihn bis sechzehn Uhr abholen. Danach schließen wir."
          },
          {
            "q": "Bis wann kann man die Sache abholen?",
            "options": [
              "Bis 16 Uhr",
              "Bis 6 Uhr",
              "Bis 17 Uhr"
            ],
            "correct": 0,
            "why": "Bis gives a deadline. Sechzehn is sixteen, so the office closes at four in the afternoon.",
            "skill": "Detail and inference",
            "ref": "Guten Tag, hier ist der Sportverein. Ihr roter Rucksack ist bei uns im Büro. Sie können ihn bis sechzehn Uhr abholen. Danach schließen wir."
          },
          {
            "q": "Wie kommt die Person vom Bahnhof weiter?",
            "options": [
              "Mit dem Bus",
              "Mit dem Zug",
              "Zu Fuß"
            ],
            "correct": 2,
            "why": "The bus is mentioned because it takes too long. Ich gehe states the decision.",
            "skill": "Detail and inference",
            "ref": "Hi Max, ich bin am Bahnhof. Der Bus kommt erst in zwanzig Minuten. Ich gehe jetzt zu Fuß. Bitte warte beim Bäcker auf mich."
          },
          {
            "q": "Wo soll Max warten?",
            "options": [
              "Beim Bäcker",
              "Am Bahnhof",
              "Im Bus"
            ],
            "correct": 0,
            "why": "The speaker is at the station. The request after bitte tells Max where to wait.",
            "skill": "Detail and inference",
            "ref": "Hi Max, ich bin am Bahnhof. Der Bus kommt erst in zwanzig Minuten. Ich gehe jetzt zu Fuß. Bitte warte beim Bäcker auf mich."
          }
        ]
      },
      "writing": {
        "title": "Im Sportverein",
        "prompt": "Sie können am Samstag nicht zum Training kommen. Schreiben Sie an Ali.",
        "points": [
          "Apologise",
          "Explain why",
          "Suggest a day"
        ],
        "keywords": [
          [
            "leid",
            "entschuldig"
          ],
          [
            "weil",
            "arbeit",
            "krank"
          ],
          [
            "sonntag",
            "montag",
            "dienstag",
            "wann"
          ]
        ],
        "model": "Hallo Ali, es tut mir leid. Am Samstag kann ich nicht kommen, weil ich arbeiten muss. Können wir am Sonntag zusammen Fußball spielen? Liebe Grüße, Eva",
        "min": 25,
        "max": 40
      },
      "speaking": {
        "title": "Im Sportverein",
        "prompt": "Fragen Sie im Verein nach einem Schwimmkurs und bitten Sie um ein Formular.",
        "points": [
          "Name the activity",
          "Ask the price",
          "Request a form"
        ],
        "keywords": [
          [
            "schwimm"
          ],
          [
            "kost",
            "teuer",
            "preis"
          ],
          [
            "formular"
          ]
        ],
        "model": "Guten Tag, ich suche einen Schwimmkurs. Was kostet der Kurs? Können Sie mir bitte ein Formular geben?",
        "min": 15,
        "max": 50
      }
    },
    {
      "title": "Zu Besuch",
      "reading": {
        "title": "Zwei Anzeigen · Welche passt?",
        "text": "A · Pension Linde. Einzelzimmer ab 45 Euro. Frühstück kostet 6 Euro extra. Hunde sind willkommen. Anreise bis 18 Uhr.\n\nB · Hotel Mond. Doppelzimmer für 90 Euro mit Frühstück. Keine Tiere. Die Rezeption ist Tag und Nacht geöffnet. Kinder unter sechs Jahren schlafen kostenlos.",
        "questions": [
          {
            "q": "Sie kommen erst um 22 Uhr an.",
            "options": [
              "A",
              "B"
            ],
            "correct": 1,
            "why": "Tag und Nacht means all day and night. The pension accepts arrivals only until 18.00.",
            "skill": "Matching",
            "ref": "B · Hotel Mond. Doppelzimmer für 90 Euro mit Frühstück. Keine Tiere. Die Rezeption ist Tag und Nacht geöffnet. Kinder unter sechs Jahren schlafen kostenlos."
          },
          {
            "q": "Sie reisen mit Ihrem Hund.",
            "options": [
              "A",
              "B"
            ],
            "correct": 0,
            "why": "The pension welcomes dogs. Keine Tiere rules out all animals at the hotel.",
            "skill": "Matching",
            "ref": "A · Pension Linde. Einzelzimmer ab 45 Euro. Frühstück kostet 6 Euro extra. Hunde sind willkommen. Anreise bis 18 Uhr."
          },
          {
            "q": "Sie möchten ein Zimmer für eine Person für 45 Euro buchen.",
            "options": [
              "A",
              "B"
            ],
            "correct": 0,
            "why": "Einzelzimmer means single room. Ab marks a starting price.",
            "skill": "Matching",
            "ref": "A · Pension Linde. Einzelzimmer ab 45 Euro. Frühstück kostet 6 Euro extra. Hunde sind willkommen. Anreise bis 18 Uhr."
          },
          {
            "q": "Sie suchen ein Doppelzimmer mit Frühstück im Preis.",
            "options": [
              "A",
              "B"
            ],
            "correct": 1,
            "why": "Mit Frühstück includes breakfast. Extra means a separate charge at the pension.",
            "skill": "Matching",
            "ref": "B · Hotel Mond. Doppelzimmer für 90 Euro mit Frühstück. Keine Tiere. Die Rezeption ist Tag und Nacht geöffnet. Kinder unter sechs Jahren schlafen kostenlos."
          },
          {
            "q": "Ihr vierjähriges Kind soll gratis übernachten.",
            "options": [
              "A",
              "B"
            ],
            "correct": 1,
            "why": "Four is under six. Kostenlos is another word for gratis.",
            "skill": "Matching",
            "ref": "B · Hotel Mond. Doppelzimmer für 90 Euro mit Frühstück. Keine Tiere. Die Rezeption ist Tag und Nacht geöffnet. Kinder unter sechs Jahren schlafen kostenlos."
          },
          {
            "q": "Sie möchten für das Frühstück genau sechs Euro extra bezahlen.",
            "options": [
              "A",
              "B"
            ],
            "correct": 0,
            "why": "The six-euro supplement is at the pension. The hotel includes breakfast in the price.",
            "skill": "Matching",
            "ref": "A · Pension Linde. Einzelzimmer ab 45 Euro. Frühstück kostet 6 Euro extra. Hunde sind willkommen. Anreise bis 18 Uhr."
          }
        ]
      },
      "listening": {
        "title": "Unterwegs",
        "text": "Guten Tag, Frau Kurz. Hier ist das Hotel Mond. Ihr Zimmer ist ab vierzehn Uhr frei. Sie bekommen Zimmer zwölf im ersten Stock.\n\nHallo Lisa! Ich komme mit dem Zug aus Bonn. Hol mich bitte nicht am Bahnhof ab. Wir treffen uns um sechs im Café am Markt.\n\nLiebe Gäste, das Frühstück gibt es heute im Garten. Kaffee und Tee sind frei. Ein Glas Saft kostet zwei Euro.",
        "questions": [
          {
            "q": "Ab wann ist das Zimmer frei?",
            "options": [
              "Ab 12 Uhr",
              "Ab 13 Uhr",
              "Ab 14 Uhr"
            ],
            "correct": 2,
            "why": "Vierzehn Uhr is two in the afternoon. Twelve is a room number.",
            "skill": "Detail and inference",
            "ref": "Guten Tag, Frau Kurz. Hier ist das Hotel Mond. Ihr Zimmer ist ab vierzehn Uhr frei. Sie bekommen Zimmer zwölf im ersten Stock."
          },
          {
            "q": "In welchem Stock liegt das Zimmer?",
            "options": [
              "Im ersten",
              "Im zweiten",
              "Im zwölften"
            ],
            "correct": 0,
            "why": "Ersten is the ordinal first. Zimmer zwölf identifies the room, not the floor.",
            "skill": "Detail and inference",
            "ref": "Guten Tag, Frau Kurz. Hier ist das Hotel Mond. Ihr Zimmer ist ab vierzehn Uhr frei. Sie bekommen Zimmer zwölf im ersten Stock."
          },
          {
            "q": "Lisa soll zum Bahnhof kommen.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Nicht negates the request to pick the visitor up. The station is a tempting wrong location.",
            "skill": "True or false",
            "ref": "Hallo Lisa! Ich komme mit dem Zug aus Bonn. Hol mich bitte nicht am Bahnhof ab. Wir treffen uns um sechs im Café am Markt."
          },
          {
            "q": "Wann sehen sich die beiden im Café?",
            "options": [
              "Um sechs",
              "Um vier",
              "Um zwei"
            ],
            "correct": 0,
            "why": "Listen for um before the time. Aus Bonn tells you where the visitor started.",
            "skill": "Detail and inference",
            "ref": "Hallo Lisa! Ich komme mit dem Zug aus Bonn. Hol mich bitte nicht am Bahnhof ab. Wir treffen uns um sechs im Café am Markt."
          },
          {
            "q": "Heute frühstücken die Gäste draußen.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Im Garten means in the garden, so draußen is an equivalent description.",
            "skill": "True or false",
            "ref": "Liebe Gäste, das Frühstück gibt es heute im Garten. Kaffee und Tee sind frei. Ein Glas Saft kostet zwei Euro."
          },
          {
            "q": "Was kostet extra?",
            "options": [
              "Kaffee",
              "Tee",
              "Saft"
            ],
            "correct": 2,
            "why": "Frei means free of charge here. Only the juice has a price.",
            "skill": "Detail and inference",
            "ref": "Liebe Gäste, das Frühstück gibt es heute im Garten. Kaffee und Tee sind frei. Ein Glas Saft kostet zwei Euro."
          }
        ]
      },
      "writing": {
        "title": "Zu Besuch",
        "prompt": "Sie möchten ein Zimmer buchen. Schreiben Sie an die Pension Linde.",
        "points": [
          "Give the date",
          "Say how many people",
          "Ask about breakfast"
        ],
        "keywords": [
          [
            "mai",
            "juni",
            "juli",
            "august",
            "freitag"
          ],
          [
            "person",
            "allein",
            "zweit",
            "zimmer"
          ],
          [
            "frühstück"
          ]
        ],
        "model": "Guten Tag, ich möchte am Freitag, dem 8. Mai, für zwei Nächte ein Einzelzimmer buchen. Ich komme allein. Was kostet das Frühstück? Vielen Dank und freundliche Grüße, Anna Roth",
        "min": 25,
        "max": 40
      },
      "speaking": {
        "title": "Zu Besuch",
        "prompt": "Stellen Sie sich an der Rezeption vor. Buchstabieren Sie Ihren Nachnamen und fragen Sie nach dem Schlüssel.",
        "points": [
          "Give your name",
          "Spell your surname",
          "Ask for the key"
        ],
        "keywords": [
          [
            "heiße",
            "name",
            "bin"
          ],
          [
            "buchstab",
            "i -",
            "r -",
            "r o",
            "schreib"
          ],
          [
            "schlüssel"
          ]
        ],
        "model": "Guten Tag, ich heiße Anna Roth. Ich buchstabiere meinen Namen gern. R O T H. Bekomme ich bitte meinen Schlüssel?",
        "min": 15,
        "max": 50
      }
    }
  ],
  "A2": [
    {
      "title": "Ein Rad für das Wochenende",
      "reading": {
        "title": "Wohin gehen Sie? Wählen Sie A, B, C oder X für kein passendes Angebot.",
        "text": "A · Radstation am Bahnhof. Wir vermieten Fahrräder für Erwachsene, auch sonntags. Für Familien haben wir Kindersitze. Bitte bringen Sie einen Ausweis mit.\n\nB · Werkstatt am Ring. Wir reparieren Ihr Fahrrad noch am selben Tag. Montag bis Freitag bis 19 Uhr geöffnet. Ersatzteile kosten extra.\n\nC · Radschule West. Erwachsene lernen hier samstags in kleinen Gruppen Rad fahren. Eigene Räder sind nicht nötig. Der erste Unterricht ist gratis.",
        "questions": [
          {
            "q": "Sie möchten am Sonntag ein Rad für einen Ausflug leihen.",
            "options": [
              "A",
              "B",
              "C",
              "X"
            ],
            "correct": 0,
            "why": "Vermieten means to rent out. The school provides bikes only during lessons.",
            "skill": "Matching",
            "ref": "A · Radstation am Bahnhof. Wir vermieten Fahrräder für Erwachsene, auch sonntags. Für Familien haben wir Kindersitze. Bitte bringen Sie einen Ausweis mit."
          },
          {
            "q": "Sie suchen am Dienstagabend um sechs Hilfe bei einer Reparatur.",
            "options": [
              "A",
              "B",
              "C",
              "X"
            ],
            "correct": 1,
            "why": "Tuesday at 18.00 falls inside the weekday opening times. The other places do not offer repairs.",
            "skill": "Matching",
            "ref": "B · Werkstatt am Ring. Wir reparieren Ihr Fahrrad noch am selben Tag. Montag bis Freitag bis 19 Uhr geöffnet. Ersatzteile kosten extra."
          },
          {
            "q": "Sie möchten als Anfängerin kostenlos eine Stunde ausprobieren.",
            "options": [
              "A",
              "B",
              "C",
              "X"
            ],
            "correct": 2,
            "why": "Der erste Unterricht means the first lesson. It is free even without your own bicycle.",
            "skill": "Matching",
            "ref": "C · Radschule West. Erwachsene lernen hier samstags in kleinen Gruppen Rad fahren. Eigene Räder sind nicht nötig. Der erste Unterricht ist gratis."
          },
          {
            "q": "Sie möchten am Sonntag Ihr Rad reparieren lassen.",
            "options": [
              "A",
              "B",
              "C",
              "X"
            ],
            "correct": 3,
            "why": "The station opens on Sundays but only rents bikes. The workshop closes at weekends.",
            "skill": "Matching"
          },
          {
            "q": "Sie brauchen für Ihr kleines Kind einen Sitz auf dem Leihrad.",
            "options": [
              "A",
              "B",
              "C",
              "X"
            ],
            "correct": 0,
            "why": "A Kindersitz is a seat for a child. The reference to adults describes the size of the bikes.",
            "skill": "Matching",
            "ref": "A · Radstation am Bahnhof. Wir vermieten Fahrräder für Erwachsene, auch sonntags. Für Familien haben wir Kindersitze. Bitte bringen Sie einen Ausweis mit."
          },
          {
            "q": "Sie sind 40 und können noch nicht Rad fahren.",
            "options": [
              "A",
              "B",
              "C",
              "X"
            ],
            "correct": 2,
            "why": "The school explicitly teaches adults. Hiring a bike gives you no instruction.",
            "skill": "Matching",
            "ref": "C · Radschule West. Erwachsene lernen hier samstags in kleinen Gruppen Rad fahren. Eigene Räder sind nicht nötig. Der erste Unterricht ist gratis."
          }
        ]
      },
      "listening": {
        "title": "Anrufe vor der Tour",
        "text": "Hallo Niko, wir wollten doch zum See fahren. Dort ist der Weg noch gesperrt. Wir fahren lieber durch den Wald. Wir treffen uns am Samstag um Viertel vor zehn vor meinem Haus.\n\nHier ist die Radstation. Ihr Rad steht bereit. Die Miete beträgt zwölf Euro am Tag. Die zwanzig Euro für den Schlüssel bekommen Sie zurück, wenn Sie ihn wieder abgeben.\n\nHallo, hier ist Pia. Bitte kauf kein Brot, das bringe ich schon mit. Uns fehlt nur noch Käse. Und nimm eine Jacke mit. Am Nachmittag soll es regnen.",
        "questions": [
          {
            "q": "Weshalb fahren die Freunde nicht zum See?",
            "options": [
              "Ein Rad fehlt",
              "Ein Weg ist gesperrt",
              "Es schneit"
            ],
            "correct": 1,
            "why": "Gesperrt means closed to traffic. The forest is the alternative, not the cause.",
            "skill": "Detail and inference",
            "ref": "Hallo Niko, wir wollten doch zum See fahren. Dort ist der Weg noch gesperrt. Wir fahren lieber durch den Wald. Wir treffen uns am Samstag um Viertel vor zehn vor meinem Haus."
          },
          {
            "q": "Wann trifft sich die Gruppe?",
            "options": [
              "Um 9.45 Uhr",
              "Um 10.15 Uhr",
              "Um 10.45 Uhr"
            ],
            "correct": 0,
            "why": "Viertel vor zehn subtracts fifteen minutes from ten. Nach would add them.",
            "skill": "Detail and inference",
            "ref": "Hallo Niko, wir wollten doch zum See fahren. Dort ist der Weg noch gesperrt. Wir fahren lieber durch den Wald. Wir treffen uns am Samstag um Viertel vor zehn vor meinem Haus."
          },
          {
            "q": "Was kostet das Fahrrad für einen Tag ohne Pfand?",
            "options": [
              "12 Euro",
              "20 Euro",
              "32 Euro"
            ],
            "correct": 0,
            "why": "The daily Miete is twelve. The other twenty euros are a refundable deposit.",
            "skill": "Detail and inference",
            "ref": "Hier ist die Radstation. Ihr Rad steht bereit. Die Miete beträgt zwölf Euro am Tag. Die zwanzig Euro für den Schlüssel bekommen Sie zurück, wenn Sie ihn wieder abgeben."
          },
          {
            "q": "Wann bekommt man die zwanzig Euro wieder?",
            "options": [
              "Bei der Schlüsselrückgabe",
              "Beim Abholen",
              "Bei der Reservierung"
            ],
            "correct": 0,
            "why": "The wenn clause gives the condition. Ihn stands for the masculine noun Schlüssel.",
            "skill": "Detail and inference",
            "ref": "Hier ist die Radstation. Ihr Rad steht bereit. Die Miete beträgt zwölf Euro am Tag. Die zwanzig Euro für den Schlüssel bekommen Sie zurück, wenn Sie ihn wieder abgeben."
          },
          {
            "q": "Was soll Niko noch einkaufen?",
            "options": [
              "Brot",
              "Käse",
              "Eine Jacke"
            ],
            "correct": 1,
            "why": "Pia already has bread. The jacket should be brought along, not bought.",
            "skill": "Detail and inference",
            "ref": "Hallo, hier ist Pia. Bitte kauf kein Brot, das bringe ich schon mit. Uns fehlt nur noch Käse. Und nimm eine Jacke mit. Am Nachmittag soll es regnen."
          },
          {
            "q": "Für den Nachmittag wird Regen erwartet.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Soll expresses a forecast here. It does not mean an obligation.",
            "skill": "True or false",
            "ref": "Hallo, hier ist Pia. Bitte kauf kein Brot, das bringe ich schon mit. Uns fehlt nur noch Käse. Und nimm eine Jacke mit. Am Nachmittag soll es regnen."
          }
        ]
      },
      "writing": {
        "title": "Ein Rad für das Wochenende",
        "prompt": "Sie kommen zur Radtour später. Schreiben Sie eine SMS an Pia.",
        "points": [
          "Give a reason",
          "Give your arrival time",
          "Minimise the delay with a plan"
        ],
        "keywords": [
          [
            "weil",
            "bus",
            "zug",
            "rad"
          ],
          [
            "uhr",
            "halb",
            "viertel"
          ],
          [
            "warte",
            "fahrt",
            "treffe",
            "komme nach"
          ]
        ],
        "model": "Hallo Pia, mein Bus hat Verspätung. Ich bin erst um zehn Uhr da. Fahrt schon los, ich treffe euch am Waldrand!",
        "min": 20,
        "max": 30
      },
      "speaking": {
        "title": "Ein Rad für das Wochenende",
        "prompt": "Planen Sie zu zweit einen Fahrradausflug. Ihr Partner möchte erst mittags losfahren.",
        "points": [
          "Discuss start time",
          "Suggest a route",
          "Reach agreement"
        ],
        "keywords": [
          [
            "mittag",
            "uhr",
            "früh"
          ],
          [
            "see",
            "wald",
            "park",
            "fluss"
          ],
          [
            "einverstanden",
            "passt",
            "gut",
            "okay"
          ]
        ],
        "model": "Mittags ist es sehr heiß. Können wir schon um zehn Uhr losfahren? Am Fluss ist es schön kühl. Passt dir das? Dann nehmen wir diesen Weg.",
        "min": 25,
        "max": 75
      }
    },
    {
      "title": "Der erste Arbeitstag",
      "reading": {
        "title": "Mail aus der Bäckerei",
        "text": "Liebe Frau Li, eigentlich sollten Sie am Mittwoch anfangen. Weil wir dann eine neue Maschine bekommen, starten Sie bitte erst am Donnerstag. Die erste Schicht beginnt um sieben. Seien Sie bitte eine halbe Stunde früher da, damit ich Ihnen alles zeigen kann. Benutzen Sie die Tür im Hof, der Laden ist dann noch geschlossen. Eine weiße Jacke liegt für Sie bereit. Bequeme schwarze Schuhe bringen Sie selbst mit. In der Pause können Sie in unserer Küche essen. Donnerstags gibt es dort eine kostenlose Suppe. Viele Grüße, Petra Kern",
        "questions": [
          {
            "q": "Wann arbeitet Frau Li zum ersten Mal?",
            "options": [
              "Am Donnerstag",
              "Am Mittwoch",
              "Am Freitag"
            ],
            "correct": 0,
            "why": "Eigentlich introduces the original plan. Erst am Donnerstag replaces Wednesday.",
            "skill": "Detail and inference"
          },
          {
            "q": "Warum beginnt Frau Li später als geplant?",
            "options": [
              "Wegen eines Feiertags",
              "Wegen einer Krankheit",
              "Wegen einer Lieferung"
            ],
            "correct": 2,
            "why": "Bekommen signals that the machine is arriving. Nothing suggests it is broken.",
            "skill": "Detail and inference"
          },
          {
            "q": "Wann soll Frau Li an der Bäckerei sein?",
            "options": [
              "Um 7 Uhr",
              "Um 6.30 Uhr",
              "Um 7.30 Uhr"
            ],
            "correct": 1,
            "why": "The shift starts at seven. Eine halbe Stunde früher moves her arrival back thirty minutes.",
            "skill": "Detail and inference"
          },
          {
            "q": "Frau Li geht durch den Laden hinein.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "The shop is closed. Die Tür im Hof is the door in the courtyard.",
            "skill": "True or false"
          },
          {
            "q": "Was muss Frau Li selbst mitnehmen?",
            "options": [
              "Eine Jacke",
              "Schuhe",
              "Eine Maschine"
            ],
            "correct": 1,
            "why": "Bereitliegen means the jacket is ready for her. Selbst points to the shoes.",
            "skill": "Detail and inference"
          },
          {
            "q": "Am ersten Arbeitstag kann sie kostenlos Suppe essen.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Combine the new starting day and the Thursday offer. Kostenlos means free of charge.",
            "skill": "True or false"
          }
        ]
      },
      "listening": {
        "title": "Kurze Mitteilungen",
        "text": "Hier spricht Frau Kern. Die Jacke in Größe vierzig ist leider zu groß. Ich habe jetzt eine in Größe achtunddreißig bestellt. Sie kommt am Freitag.\n\nHallo, hier ist Jan. Kannst du am Montag meine Schicht am Nachmittag übernehmen? Dafür arbeite ich am Samstagmorgen für dich.\n\nAchtung, Fahrgäste! Wegen Bauarbeiten fährt die Linie fünf heute nur bis zur Post. Zum Marktplatz kommen Sie von dort mit der Linie acht.",
        "questions": [
          {
            "q": "Welche Größe hat Frau Kern neu bestellt?",
            "options": [
              "38",
              "40",
              "48"
            ],
            "correct": 0,
            "why": "Forty describes the jacket that is too big. Jetzt marks the new order.",
            "skill": "Detail and inference",
            "ref": "Hier spricht Frau Kern. Die Jacke in Größe vierzig ist leider zu groß. Ich habe jetzt eine in Größe achtunddreißig bestellt. Sie kommt am Freitag."
          },
          {
            "q": "Die neue Kleidung kommt am Freitag.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Sie refers back to the newly ordered jacket, not the employee.",
            "skill": "True or false",
            "ref": "Hier spricht Frau Kern. Die Jacke in Größe vierzig ist leider zu groß. Ich habe jetzt eine in Größe achtunddreißig bestellt. Sie kommt am Freitag."
          },
          {
            "q": "Wann braucht Jan Hilfe?",
            "options": [
              "Am Montagnachmittag",
              "Am Samstagmorgen",
              "Am Montagmorgen"
            ],
            "correct": 0,
            "why": "The first question is his request. Dafür introduces his offer in exchange.",
            "skill": "Detail and inference",
            "ref": "Hallo, hier ist Jan. Kannst du am Montag meine Schicht am Nachmittag übernehmen? Dafür arbeite ich am Samstagmorgen für dich."
          },
          {
            "q": "Jan bietet an, am Samstag zu arbeiten.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Für dich means on your behalf, so this is the shift Jan offers to cover.",
            "skill": "True or false",
            "ref": "Hallo, hier ist Jan. Kannst du am Montag meine Schicht am Nachmittag übernehmen? Dafür arbeite ich am Samstagmorgen für dich."
          },
          {
            "q": "Wo muss man auf dem Weg zum Marktplatz umsteigen?",
            "options": [
              "Am Bahnhof",
              "An der Post",
              "Am Marktplatz"
            ],
            "correct": 1,
            "why": "Nur bis limits the first line’s route. Von dort tells you where the connection starts.",
            "skill": "Detail and inference",
            "ref": "Achtung, Fahrgäste! Wegen Bauarbeiten fährt die Linie fünf heute nur bis zur Post. Zum Marktplatz kommen Sie von dort mit der Linie acht."
          },
          {
            "q": "Welche Linie fährt weiter zum Marktplatz?",
            "options": [
              "Die Acht",
              "Die Fünf",
              "Die Drei"
            ],
            "correct": 0,
            "why": "Five ends early. The number after mit der Linie identifies the connecting service.",
            "skill": "Detail and inference",
            "ref": "Achtung, Fahrgäste! Wegen Bauarbeiten fährt die Linie fünf heute nur bis zur Post. Zum Marktplatz kommen Sie von dort mit der Linie acht."
          }
        ]
      },
      "writing": {
        "title": "Der erste Arbeitstag",
        "prompt": "Sie haben am Freitag einen Termin. Bitten Sie Frau Kern per E-Mail um einen Schichttausch.",
        "points": [
          "Explain your appointment",
          "Suggest another shift",
          "Ask for confirmation"
        ],
        "keywords": [
          [
            "termin",
            "arzt"
          ],
          [
            "samstag",
            "montag",
            "stattdessen"
          ],
          [
            "antwort",
            "bescheid",
            "möglich"
          ]
        ],
        "model": "Sehr geehrte Frau Kern, ich habe am Freitag einen Arzttermin und kann leider nicht kommen. Kann ich stattdessen am Samstag arbeiten? Bitte geben Sie mir kurz Bescheid. Vielen Dank und freundliche Grüße, Mei Li",
        "min": 30,
        "max": 40
      },
      "speaking": {
        "title": "Der erste Arbeitstag",
        "prompt": "Erzählen Sie von einem Arbeitstag. Fragen Sie dann Ihren Partner nach seiner Pause.",
        "points": [
          "Start time",
          "Describe a task",
          "Ask about a break"
        ],
        "keywords": [
          [
            "uhr",
            "beginne"
          ],
          [
            "arbeite",
            "backe",
            "verkaufe",
            "mache"
          ],
          [
            "pause"
          ]
        ],
        "model": "Ich beginne um sieben Uhr. Zuerst backe ich Brot, danach verkaufe ich Brötchen. Um zwölf esse ich mit meinen Kollegen. Wann machst du Pause?",
        "min": 25,
        "max": 75
      }
    }
  ],
  "B1": [
    {
      "title": "Ein Garten für alle",
      "reading": {
        "title": "Aus Ninas Blog",
        "text": "Einen eigenen Garten hätte ich gern, aber dafür reicht mein Geld zurzeit nicht. Als meine Nachbarin von einer Gruppe erzählte, die hinter dem alten Kino Gemüse anbaut, war ich sofort neugierig. Ich hatte vorher höchstens einmal Kräuter auf der Fensterbank gezogen. Beim ersten Treffen wollte ich am liebsten nur zuschauen. Doch kaum hatte ich meinen Namen gesagt, drückte mir jemand eine Schaufel in die Hand. Die ersten Wochen waren wir jeden Abend dort. Inzwischen reicht ein Dienst pro Woche, weil wir uns beim Gießen abwechseln. Verkaufen dürfen wir nichts. Einen Teil der Ernte nehmen wir mit, den Rest bekommt die Schulküche nebenan. Neulich hat mich die Schule zum Mittagessen eingeladen. Meine eigenen Tomaten hätte ich in der Suppe allerdings nie erkannt!",
        "questions": [
          {
            "q": "Nina kann sich momentan keinen eigenen Garten leisten.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Dafür reicht mein Geld nicht means she cannot afford it. Zurzeit limits this to the present.",
            "skill": "True or false"
          },
          {
            "q": "Die Nachbarin hat Nina auf die Gruppe aufmerksam gemacht.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Von etwas erzählen means to tell someone about it. The neighbour supplied the information.",
            "skill": "True or false"
          },
          {
            "q": "Vor dem Projekt hatte Nina viel Erfahrung im Gemüseanbau.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Höchstens sets an upper limit. A few herbs on a windowsill hardly count as extensive experience.",
            "skill": "True or false"
          },
          {
            "q": "Beim ersten Treffen blieb Nina Zuschauerin.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Wollte describes her intention. Kaum … signals that someone put her to work almost immediately.",
            "skill": "True or false"
          },
          {
            "q": "Heute muss jedes Mitglied jeden Abend gießen.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Inzwischen marks the current routine. Sich abwechseln means to take turns.",
            "skill": "True or false"
          },
          {
            "q": "Auch die Schule bekommt Gemüse aus dem Garten.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Den Rest bekommt die Schulküche refers to the part of the harvest left after members take their share.",
            "skill": "True or false"
          }
        ]
      },
      "listening": {
        "title": "Aus dem Vereinsleben",
        "text": "Achtung, liebe Gartenfreunde! Der Vortrag über Obstbäume findet wegen des Wetters im Gemeindehaus statt. Der Beginn bleibt bei achtzehn Uhr. Die Führung durch den Garten fällt dagegen ganz aus.\n\nHallo Nina, hier ist Cem. Am Mittwoch muss ich länger im Büro bleiben. Könntest du meinen Gießdienst übernehmen? Wenn du möchtest, springe ich dafür am Freitag für dich ein.\n\nEine Information für alle Helferinnen und Helfer. Für das Erntefest brauchen wir keine Kuchen mehr. Wer noch etwas mitbringen möchte, meldet sich bitte bis Dienstag bei Rosa. Besonders fehlen uns große Schüsseln.",
        "questions": [
          {
            "q": "Der Vortrag beginnt später als geplant.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Bleibt bei confirms that the time stays the same. Only the venue changes.",
            "skill": "True or false",
            "ref": "Achtung, liebe Gartenfreunde! Der Vortrag über Obstbäume findet wegen des Wetters im Gemeindehaus statt. Der Beginn bleibt bei achtzehn Uhr. Die Führung durch den Garten fällt dagegen ganz aus."
          },
          {
            "q": "Was passiert mit der Führung?",
            "options": [
              "Sie beginnt um 18 Uhr",
              "Sie wird nach drinnen verlegt",
              "Sie entfällt"
            ],
            "correct": 2,
            "why": "Fällt … aus means cancelled. Dagegen contrasts the tour with the talk.",
            "skill": "Detail and inference",
            "ref": "Achtung, liebe Gartenfreunde! Der Vortrag über Obstbäume findet wegen des Wetters im Gemeindehaus statt. Der Beginn bleibt bei achtzehn Uhr. Die Führung durch den Garten fällt dagegen ganz aus."
          },
          {
            "q": "Cem kann am Mittwoch nicht wie geplant helfen.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Länger im Büro bleiben conflicts with his garden duty. Friday is his proposed swap.",
            "skill": "True or false",
            "ref": "Hallo Nina, hier ist Cem. Am Mittwoch muss ich länger im Büro bleiben. Könntest du meinen Gießdienst übernehmen? Wenn du möchtest, springe ich dafür am Freitag für dich ein."
          },
          {
            "q": "Was bietet Cem an?",
            "options": [
              "Am Mittwoch früher zu kommen",
              "Die Pflanzen zu kaufen",
              "Ninas Dienst am Freitag zu machen"
            ],
            "correct": 2,
            "why": "Für jemanden einspringen means to cover for someone. Dafür introduces the favour in return.",
            "skill": "Detail and inference",
            "ref": "Hallo Nina, hier ist Cem. Am Mittwoch muss ich länger im Büro bleiben. Könntest du meinen Gießdienst übernehmen? Wenn du möchtest, springe ich dafür am Freitag für dich ein."
          },
          {
            "q": "Für das Fest fehlt es noch an Kuchen.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Keine … mehr rules out more cakes even though Kuchen is the first item mentioned.",
            "skill": "True or false",
            "ref": "Eine Information für alle Helferinnen und Helfer. Für das Erntefest brauchen wir keine Kuchen mehr. Wer noch etwas mitbringen möchte, meldet sich bitte bis Dienstag bei Rosa. Besonders fehlen uns große Schüsseln."
          },
          {
            "q": "Was sollen Freiwillige vor dem Fest tun?",
            "options": [
              "Bis Dienstag Kuchen backen",
              "Schüsseln bei Rosa abholen",
              "Rosa rechtzeitig kontaktieren"
            ],
            "correct": 2,
            "why": "Sich bei jemandem melden means to contact someone. Tuesday is the deadline, not the day of collection.",
            "skill": "Detail and inference",
            "ref": "Eine Information für alle Helferinnen und Helfer. Für das Erntefest brauchen wir keine Kuchen mehr. Wer noch etwas mitbringen möchte, meldet sich bitte bis Dienstag bei Rosa. Besonders fehlen uns große Schüsseln."
          }
        ]
      },
      "writing": {
        "title": "Ein Garten für alle",
        "prompt": "Sie haben einen Gemeinschaftsgarten besucht. Schreiben Sie einem Freund eine E-Mail mit circa 80 Wörtern.",
        "points": [
          "Describe the visit",
          "Explain what surprised you",
          "Invite your friend"
        ],
        "keywords": [
          [
            "besuch",
            "garten",
            "gestern"
          ],
          [
            "überrasch",
            "erwart",
            "erstaunt",
            "gedacht"
          ],
          [
            "komm",
            "lust",
            "möchtest"
          ]
        ],
        "model": "Lieber Leon, gestern war ich zum ersten Mal im Garten hinter dem Kino. Wir haben dort Tomaten gepflanzt und zusammen gekocht. Ich hätte nie gedacht, dass mitten in der Stadt so viele verschiedene Gemüsesorten wachsen. Am meisten hat mich überrascht, wie schnell ich mit den anderen ins Gespräch gekommen bin. Hast du Lust, nächsten Samstag mitzukommen? Wir könnten uns um zehn an der Haltestelle treffen. Gib mir bitte bis Donnerstag Bescheid. Liebe Grüße, Nina",
        "min": 70,
        "max": 90
      },
      "speaking": {
        "title": "Ein Garten für alle",
        "prompt": "Planen Sie mit Ihrer Partnerin ein Fest im Garten. Sie hat nur vormittags Zeit.",
        "points": [
          "Agree on a date and time",
          "Divide the work",
          "Plan for rain"
        ],
        "keywords": [
          [
            "samstag",
            "sonntag",
            "uhr"
          ],
          [
            "ich",
            "kannst",
            "übernimm"
          ],
          [
            "regen",
            "regnet",
            "drinnen"
          ]
        ],
        "model": "Wie wäre es mit Samstag um zehn? Dann hast du noch Zeit. Ich kümmere mich um die Getränke. Kannst du die Nachbarn einladen? Falls es regnet, könnten wir in der Schule feiern. Was meinst du?",
        "min": 45,
        "max": 120
      }
    },
    {
      "title": "Zeit für einen Kurs",
      "reading": {
        "title": "Kursprogramm · Welches Angebot passt? X bedeutet kein passendes Angebot.",
        "text": "A · Lichtblick. Fotografieren mit dem eigenen Smartphone. Vier Mittwochabende im Stadtmuseum. Für Anfänger geeignet. Die Ausstellung ist im Preis inbegriffen.\n\nB · Holz und Handwerk. Sie haben bereits Erfahrung mit kleinen Möbeln? Bauen Sie samstags einen Schrank. Werkzeug ist vorhanden, das Holz bezahlen Sie zusätzlich.\n\nC · Kochrunde. Einmal im Monat sonntags online gemeinsam kochen. Sie kaufen die Zutaten nach unserer Liste ein. Alle Rezepte sind vegetarisch.\n\nD · Nähtreff. Sie lernen dienstags ab 18 Uhr, Kleidung zu ändern. Wir verleihen Nähmaschinen kostenlos. Vorkenntnisse brauchen Sie keine.",
        "questions": [
          {
            "q": "Paul möchte abends lernen, seine Hose kürzer zu machen.",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "X"
            ],
            "correct": 3,
            "why": "Kleidung ändern includes shortening trousers. Both the topic and evening schedule match.",
            "skill": "Matching",
            "ref": "D · Nähtreff. Sie lernen dienstags ab 18 Uhr, Kleidung zu ändern. Wir verleihen Nähmaschinen kostenlos. Vorkenntnisse brauchen Sie keine."
          },
          {
            "q": "Eda kann nicht vor Ort teilnehmen und isst kein Fleisch.",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "X"
            ],
            "correct": 2,
            "why": "Online removes the need to travel and vegetarisch excludes meat. Both requirements matter.",
            "skill": "Matching",
            "ref": "C · Kochrunde. Einmal im Monat sonntags online gemeinsam kochen. Sie kaufen die Zutaten nach unserer Liste ein. Alle Rezepte sind vegetarisch."
          },
          {
            "q": "Ben sucht am Wochenende seinen allerersten Kurs im Möbelbau.",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "X"
            ],
            "correct": 4,
            "why": "B is on Saturday but requires previous experience. Allererst means he has none.",
            "skill": "Matching"
          },
          {
            "q": "Ana möchte mit dem Handy bessere Bilder machen und Kunst sehen.",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "X"
            ],
            "correct": 0,
            "why": "Handy and Smartphone are synonyms here. Admission to the exhibition is included.",
            "skill": "Matching",
            "ref": "A · Lichtblick. Fotografieren mit dem eigenen Smartphone. Vier Mittwochabende im Stadtmuseum. Für Anfänger geeignet. Die Ausstellung ist im Preis inbegriffen."
          },
          {
            "q": "Luis hat schon Tische gebaut, besitzt aber keine Werkzeuge.",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "X"
            ],
            "correct": 1,
            "why": "Previous furniture work qualifies him. Werkzeug ist vorhanden means tools are available.",
            "skill": "Matching",
            "ref": "B · Holz und Handwerk. Sie haben bereits Erfahrung mit kleinen Möbeln? Bauen Sie samstags einen Schrank. Werkzeug ist vorhanden, das Holz bezahlen Sie zusätzlich."
          },
          {
            "q": "Sara hat nur am Sonntag Zeit und möchte nähen lernen.",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "X"
            ],
            "correct": 4,
            "why": "D covers sewing but meets on Tuesday. Sunday’s course is about food.",
            "skill": "Matching"
          }
        ]
      },
      "listening": {
        "title": "Interview im Lokalradio",
        "text": "Wie kam es zur Kochrunde, Frau Lang? Als unsere Küche renoviert wurde, hätten wir den Kurs für drei Monate absagen müssen. Da schlug ein Teilnehmer vor, uns einfach im Internet zu treffen.\n\nUnd jetzt ist die Küche fertig? Ja, längst. Trotzdem haben wir die Onlinegruppe behalten. Zwei Teilnehmer sind inzwischen weggezogen und könnten sonst nicht mehr mitmachen. Für Anfänger bieten wir zusätzlich Treffen in der Küche an.\n\nWas war am Anfang schwierig? Ich war mit den einzelnen Schritten oft schon fertig, bevor alle den richtigen Topf gefunden hatten. Jetzt schicke ich vorher ein Foto von allem, was wir brauchen. Seitdem müssen wir viel seltener unterbrechen.",
        "questions": [
          {
            "q": "Was war der Anlass für die Onlinegruppe?",
            "options": [
              "Ein Umzug der Leiterin",
              "Arbeiten in der Küche",
              "Zu wenig Anmeldungen"
            ],
            "correct": 1,
            "why": "Renoviert wurde identifies the original cause. Moving away comes later.",
            "skill": "Detail and inference"
          },
          {
            "q": "Der Vorschlag für den Onlinekurs kam aus der Gruppe.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Ein Teilnehmer is the subject of schlug … vor. The teacher was asked about somebody else’s idea.",
            "skill": "True or false"
          },
          {
            "q": "Die Küche wird immer noch renoviert.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Ja, längst answers whether the kitchen is finished. Trotzdem signals the unexpected continuation online.",
            "skill": "True or false"
          },
          {
            "q": "Wem hilft die Onlinegruppe besonders?",
            "options": [
              "Personen ohne Internet",
              "Ehemaligen Ortsbewohnern",
              "Leuten ohne Küche"
            ],
            "correct": 1,
            "why": "Weggezogen means they moved away. Remote access keeps former locals in the group.",
            "skill": "Detail and inference"
          },
          {
            "q": "Warum musste Frau Lang anfangs oft warten?",
            "options": [
              "Die Verbindung brach ab",
              "Die anderen suchten noch ihre Geräte",
              "Das Essen war zu heiß"
            ],
            "correct": 1,
            "why": "The pot gives a concrete example of the equipment people had to find.",
            "skill": "Detail and inference"
          },
          {
            "q": "Was hat sich durch die Fotos geändert?",
            "options": [
              "Die Gruppe trifft sich öfter",
              "Der Unterricht läuft flüssiger",
              "Alle kaufen dieselben Töpfe"
            ],
            "correct": 1,
            "why": "Seltener unterbrechen means fewer interruptions. There is no change in the meeting schedule.",
            "skill": "Detail and inference"
          }
        ]
      },
      "writing": {
        "title": "Zeit für einen Kurs",
        "prompt": "Schreiben Sie im Forum zum Thema „Kann man praktische Fähigkeiten online lernen?“ Verfassen Sie circa 80 Wörter.",
        "points": [
          "Give a position",
          "Describe a concrete example",
          "Discuss a limitation"
        ],
        "keywords": [
          [
            "finde",
            "meinung",
            "denke"
          ],
          [
            "beispiel",
            "kurs",
            "kochen",
            "nähen"
          ],
          [
            "aber",
            "allerdings",
            "jedoch",
            "fehlt"
          ]
        ],
        "model": "Ich finde, dass man praktische Dinge auch online lernen kann. Zum Beispiel habe ich in einem Kochkurs gelernt, wie man frische Nudeln macht. Zu Hause konnte ich gleich mit meinen eigenen Geräten üben. Wenn etwas zu schnell ging, habe ich das Video einfach angehalten. Allerdings konnte die Lehrerin meinen Teig nicht anfassen. Sie sah also nicht, ob er zu trocken war. Für die ersten Schritte wäre ein Treffen vor Ort deshalb sinnvoll gewesen.",
        "min": 70,
        "max": 90
      },
      "speaking": {
        "title": "Zeit für einen Kurs",
        "prompt": "Halten Sie einen kurzen Vortrag über Kurse im Internet. Beantworten Sie danach die Frage „Wie wichtig ist der persönliche Kontakt?“",
        "points": [
          "Share an experience",
          "Weigh benefits and drawbacks",
          "Answer the question"
        ],
        "keywords": [
          [
            "ich",
            "erfahrung"
          ],
          [
            "vorteil",
            "aber",
            "nachteil"
          ],
          [
            "kontakt",
            "persönlich",
            "gruppe"
          ]
        ],
        "model": "Ich habe online nähen gelernt. Ein Vorteil war, dass ich schwierige Schritte wiederholen konnte. Aber als meine Maschine plötzlich stehen blieb, hätte ich gern jemanden gefragt. Deshalb ist mir persönlicher Kontakt besonders am Anfang wichtig.",
        "min": 45,
        "max": 120
      }
    }
  ],
  "B2": [
    {
      "title": "Die kürzere Arbeitswoche",
      "reading": {
        "title": "Vier Stimmen · Wer vertritt welche Position? Mehrfachnennungen sind möglich.",
        "text": "A · Nele. Seit wir freitags schließen, sitze ich donnerstags bis spät im Büro. Die Stundenzahl ist schließlich gleich geblieben. Von einem zusätzlichen freien Tag war ich begeistert, bis mir klar wurde, dass ich dafür an vier Abenden eine Betreuung organisieren muss.\n\nB · André. Unsere Agentur hat die Arbeitszeit tatsächlich verkürzt. Wir sagen inzwischen Termine ab, bei denen ohnehin nur der Stand der Dinge vorgelesen wurde. Was mich stört, ist die Erwartung, dass jedes Team das schaffen muss. Wer am Empfang arbeitet, kann Besucher schließlich kaum schneller begrüßen.\n\nC · Derya. Uns wurde geraten, die freien Tage untereinander aufzuteilen. Für die Kundschaft ist das ideal. Intern fehlt uns seither ausgerechnet die halbe Stunde, in der früher alle gleichzeitig da waren und kleine Probleme nebenbei gelöst haben.\n\nD · Jo. Ich hätte gern die Wahl, jeden Tag etwas früher zu gehen. Mein Zug fährt nur stündlich. Schon zwanzig Minuten weniger im Betrieb würden mir täglich eine Stunde zu Hause schenken. Ein ganzer freier Freitag könnte das für mich kaum aufwiegen.",
        "questions": [
          {
            "q": "Wer vermisst den informellen Austausch im gesamten Team?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 2,
            "why": "Nebenbei describes spontaneous conversations. The group no longer shares the same half hour.",
            "skill": "Matching",
            "ref": "C · Derya. Uns wurde geraten, die freien Tage untereinander aufzuteilen. Für die Kundschaft ist das ideal. Intern fehlt uns seither ausgerechnet die halbe Stunde, in der früher alle gleichzeitig da waren und kleine Probleme nebenbei gelöst haben."
          },
          {
            "q": "Bei wem ist die Wochenarbeitszeit unverändert?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 0,
            "why": "Gleich geblieben refers to the number of hours. A free Friday can hide four longer days.",
            "skill": "Matching",
            "ref": "A · Nele. Seit wir freitags schließen, sitze ich donnerstags bis spät im Büro. Die Stundenzahl ist schließlich gleich geblieben. Von einem zusätzlichen freien Tag war ich begeistert, bis mir klar wurde, dass ich dafür an vier Abenden eine Betreuung organisieren muss."
          },
          {
            "q": "Wer bezweifelt die Übertragbarkeit des eigenen Erfolgs?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 1,
            "why": "The receptionist is a counterexample to the agency’s success. The objection concerns generalisation.",
            "skill": "Matching",
            "ref": "B · André. Unsere Agentur hat die Arbeitszeit tatsächlich verkürzt. Wir sagen inzwischen Termine ab, bei denen ohnehin nur der Stand der Dinge vorgelesen wurde. Was mich stört, ist die Erwartung, dass jedes Team das schaffen muss. Wer am Empfang arbeitet, kann Besucher schließlich kaum schneller begrüßen."
          },
          {
            "q": "Wer würde die gewonnene Zeit lieber gleichmäßig verteilen?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 3,
            "why": "Jeden Tag etwas früher is a daily reduction. C describes different days off across employees.",
            "skill": "Matching",
            "ref": "D · Jo. Ich hätte gern die Wahl, jeden Tag etwas früher zu gehen. Mein Zug fährt nur stündlich. Schon zwanzig Minuten weniger im Betrieb würden mir täglich eine Stunde zu Hause schenken. Ein ganzer freier Freitag könnte das für mich kaum aufwiegen."
          },
          {
            "q": "Wer sieht einen Vorteil für Außenstehende, aber einen Nachteil für Beschäftigte?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 2,
            "why": "Kundschaft and intern mark two perspectives. Customers benefit while colleagues lose contact.",
            "skill": "Matching",
            "ref": "C · Derya. Uns wurde geraten, die freien Tage untereinander aufzuteilen. Für die Kundschaft ist das ideal. Intern fehlt uns seither ausgerechnet die halbe Stunde, in der früher alle gleichzeitig da waren und kleine Probleme nebenbei gelöst haben."
          },
          {
            "q": "Für wen bringt das Modell zusätzliche private Verpflichtungen mit sich?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 0,
            "why": "Betreuung organisieren means arranging care. D discusses a train connection, not a new duty.",
            "skill": "Matching",
            "ref": "A · Nele. Seit wir freitags schließen, sitze ich donnerstags bis spät im Büro. Die Stundenzahl ist schließlich gleich geblieben. Von einem zusätzlichen freien Tag war ich begeistert, bis mir klar wurde, dass ich dafür an vier Abenden eine Betreuung organisieren muss."
          }
        ]
      },
      "listening": {
        "title": "Betriebsradio · Ein Modell auf Probe",
        "text": "Anfangs hatten wir befürchtet, dass uns vor allem am Freitag Aufträge entgehen würden. Tatsächlich wurden montags mehr Anrufe abgebrochen. Erst ein Blick in die Dienstpläne zeigte, dass die meisten Beschäftigten ihr langes Wochenende lieber am Montag ausklingen ließen.\n\nDaraufhin haben wir keine festen Anwesenheitstage eingeführt. Stattdessen veröffentlichen wir donnerstags, wie viele Leute in der kommenden Woche für jeden Dienst eingetragen sind. Meistens melden sich von selbst genug Freiwillige für die Lücken.\n\nOb wir dadurch produktiver geworden sind? Die Zahl der abgeschlossenen Fälle ist gestiegen. Allerdings haben wir im selben Zeitraum die kompliziertesten Anfragen an eine Fachstelle abgegeben. Ich würde also davor warnen, die beiden Zahlen ohne Weiteres miteinander zu vergleichen.",
        "questions": [
          {
            "q": "Die meisten Anrufe gingen wie erwartet freitags verloren.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Befürchtet reports a fear. Tatsächlich switches to the observed Monday problem.",
            "skill": "True or false"
          },
          {
            "q": "Wodurch erklärt sich der Engpass?",
            "options": [
              "Die Technik versagte",
              "Viele wählten denselben freien Tag",
              "Die Nachfrage sank am Montag"
            ],
            "correct": 1,
            "why": "The rosters show a staffing gap on a popular day off, not a change in equipment.",
            "skill": "Detail and inference"
          },
          {
            "q": "Die Leitung schreibt allen denselben Präsenztag vor.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Keine negates fixed days. The published schedule is information, not a compulsory rota.",
            "skill": "True or false"
          },
          {
            "q": "Welche Wirkung hat die Übersicht?",
            "options": [
              "Beschäftigte gleichen Engpässe selbst aus",
              "Alle Dienste beginnen donnerstags",
              "Freie Tage entfallen automatisch"
            ],
            "correct": 0,
            "why": "Von selbst implies voluntary action. Thursday is the publication day only.",
            "skill": "Detail and inference"
          },
          {
            "q": "Was hat sich nachweislich erhöht?",
            "options": [
              "Der Aufwand je Anfrage",
              "Die Anzahl erledigter Fälle",
              "Die Zahl der Fachkräfte"
            ],
            "correct": 1,
            "why": "The count of completed cases rose. Staff numbers and effort per case were not measured.",
            "skill": "Detail and inference"
          },
          {
            "q": "Weshalb bleibt der Produktivitätsgewinn fraglich?",
            "options": [
              "Die Fälle sind heute anders zusammengesetzt",
              "Es fehlen sämtliche Vergleichszahlen",
              "Die Fachstelle wurde geschlossen"
            ],
            "correct": 0,
            "why": "Difficult cases went elsewhere. The easier mix could inflate the count independently of productivity.",
            "skill": "Detail and inference"
          }
        ]
      },
      "writing": {
        "title": "Die kürzere Arbeitswoche",
        "prompt": "Verfassen Sie einen Forumsbeitrag zur Viertagewoche mit mindestens 150 Wörtern. Gehen Sie auch auf eine Alternative ein.",
        "points": [
          "State a view and justify it",
          "Discuss an operational drawback",
          "Propose an alternative and its benefit"
        ],
        "keywords": [
          [
            "meinung",
            "halte",
            "finde",
            "weil"
          ],
          [
            "aber",
            "allerdings",
            "problem",
            "risiko"
          ],
          [
            "statt",
            "alternativ",
            "vorteil",
            "könnte"
          ]
        ],
        "model": "Eine Viertagewoche halte ich dann für sinnvoll, wenn tatsächlich weniger gearbeitet wird. Wer vier lange Schichten übernimmt, gewinnt zwar einen freien Tag, hat aber an den übrigen Tagen kaum noch Zeit für die Familie. Das habe ich selbst erlebt, als wir in unserer Abteilung einen Monat lang verschiedene Arbeitszeiten getestet haben. Besonders schwierig war es, die Kinder rechtzeitig abzuholen. Auch für die Kundschaft kann ein gemeinsamer freier Freitag problematisch sein. Eine dringende Anfrage bleibt unter Umständen drei Tage lang liegen. Statt den Betrieb an einem Tag ganz zu schließen, könnte man die tägliche Arbeitszeit verkürzen und den Beginn der Schichten flexibel gestalten. So wäre das Büro weiterhin erreichbar. Allerdings müsste das Team vorher klären, welche Aufgaben entfallen können. In unserem Fall hat es geholfen, zwei regelmäßige Besprechungen durch eine kurze schriftliche Übersicht zu ersetzen. Nach drei Monaten würde ich die Beschäftigten und die Kundschaft getrennt befragen, bevor das Modell dauerhaft eingeführt wird.",
        "min": 150,
        "max": 200
      },
      "speaking": {
        "title": "Die kürzere Arbeitswoche",
        "prompt": "Diskutieren Sie mit einem Kollegen, ob die Firma freitags schließen soll. Er sagt „Nur ein gemeinsamer freier Tag bringt uns wirklich Ruhe.“",
        "points": [
          "Respond to the claim",
          "Give a counterexample",
          "Negotiate a compromise"
        ],
        "keywords": [
          [
            "verstehe",
            "recht",
            "stimmt"
          ],
          [
            "aber",
            "allerdings",
            "beispiel"
          ],
          [
            "vorschlag",
            "könnten",
            "testen"
          ]
        ],
        "model": "Ich verstehe, dass du einen Tag ohne Nachrichten möchtest. Aber was machen wir bei einem dringenden Auftrag? Wir könnten einen kleinen Bereitschaftsdienst einrichten und allen anderen garantieren, dass sie freitags nicht erreichbar sein müssen. Würdest du das einen Monat lang testen?",
        "min": 80,
        "max": 190
      }
    },
    {
      "title": "Eine Straße wird zum Platz",
      "reading": {
        "title": "Reportage · Welche Sätze passen in die Lücken?",
        "text": "Noch im März drängten sich vor der Schule Autos dicht an dicht. [1] Inzwischen spielen dort Kinder Tischtennis. Die Tische lassen sich in wenigen Minuten wegrollen. [2] Schließlich muss die Feuerwehr jederzeit durchkommen. Die Geschäftsleute hatten zunächst Umsatzeinbußen befürchtet. [3] Eine Buchhändlerin dagegen verkaufte deutlich weniger Schulhefte als sonst. Sie machte jedoch eine andere Beobachtung. [4] Diese Veranstaltungen will sie deshalb künftig auch im Winter anbieten. Ob der Platz bleibt, entscheidet der Rat im Herbst. [5] Bei der letzten Zählung hatte es ausgerechnet den ganzen Nachmittag geregnet. [6] Erst dann, so die Vorsitzende, lasse sich die Nutzung einigermaßen zuverlässig einschätzen.",
        "questions": [
          {
            "q": "Welcher Satz erklärt den Wandel vor der Schule [1]?",
            "options": [
              "Erst nächstes Jahr soll die Straße gesperrt werden.",
              "Seit April ist die Straße für den Autoverkehr gesperrt.",
              "Der Verkehr hat seither weiter zugenommen."
            ],
            "correct": 1,
            "why": "March contrasts with inzwischen. The change must already have happened for children to play there.",
            "skill": "Text cohesion"
          },
          {
            "q": "Welche Aussage schließt an die Beschreibung der Tische an [2]?",
            "options": [
              "Diese Beweglichkeit war eine Bedingung der Stadt.",
              "Ihre Farbe bestimmte das Jugendparlament.",
              "Dabei sollen sie dauerhaft im Boden verankert werden."
            ],
            "correct": 0,
            "why": "Diese Beweglichkeit refers back to rolling them away. Schließlich supplies the reason they must move.",
            "skill": "Text cohesion"
          },
          {
            "q": "Was passt zum Gegensatz mit der Buchhändlerin [3]?",
            "options": [
              "Sie alle mussten ihre Läden schließen.",
              "Die Buchhändlerin verkaufte kaum noch Hefte.",
              "Bei den meisten blieben die Einnahmen jedoch stabil."
            ],
            "correct": 2,
            "why": "Dagegen requires a contrast. Stable sales for most shops make her decline exceptional.",
            "skill": "Text cohesion"
          },
          {
            "q": "Was ist mit Veranstaltungen gemeint [4]?",
            "options": [
              "Die Hefte wurden im Einkauf teurer.",
              "Neben der Tür standen mehrere Fahrräder.",
              "Zu ihren Lesungen kamen plötzlich doppelt so viele Familien."
            ],
            "correct": 2,
            "why": "Diese Veranstaltungen needs an event as its antecedent. Only public readings qualify.",
            "skill": "Text cohesion"
          },
          {
            "q": "Worüber berät der Rat vor seiner Entscheidung [5]?",
            "options": [
              "Die Entscheidung fiel bereits im Frühjahr.",
              "Bis dahin fehlen ihm noch verlässliche Besucherzahlen.",
              "Damit endet die Pflicht zur Datenerhebung."
            ],
            "correct": 1,
            "why": "The rainy count explains why reliable figures are missing. Bis dahin refers to autumn.",
            "skill": "Text cohesion"
          },
          {
            "q": "Welche Konsequenz ergibt sich aus dem Regentag [6]?",
            "options": [
              "Daher soll bei unterschiedlichem Wetter erneut gezählt werden.",
              "Deswegen gilt die bisherige Zahl als endgültig.",
              "Die Straße wird bereits morgen wieder geöffnet."
            ],
            "correct": 0,
            "why": "Erst dann points forward to a condition. Further counts reduce dependence on one wet afternoon.",
            "skill": "Text cohesion"
          }
        ]
      },
      "listening": {
        "title": "Stadtgespräch · Drei Wortmeldungen",
        "text": "Hier ist Mara vom Elternrat. Ich will die Autos nicht einfach in die nächste Straße verdrängen. Deshalb schlage ich einen Treffpunkt am Bahnhof vor, von dem aus Erwachsene die Kinder abwechselnd zu Fuß begleiten.\n\nIch bin Jens und betreibe das Café. Mehr Gäste habe ich kaum, doch sie bleiben länger. Ausgerechnet mittags fehlen uns nun Plätze, während die zusätzlichen Tische abends leer stehen.\n\nMein Name ist Esra, ich arbeite in der Stadtplanung. Uns interessieren auch diejenigen, die den Platz meiden. Eine Befragung direkt am Brunnen würde gerade diese Gruppe übersehen. Wir werfen deshalb jedem dritten Haushalt im Viertel einen Fragebogen in den Briefkasten.",
        "questions": [
          {
            "q": "Mara möchte verhindern, dass sich der Verkehr nur verlagert.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Verdrängen means pushing the traffic elsewhere. Her proposal addresses that specific risk.",
            "skill": "True or false"
          },
          {
            "q": "Was sollen die Erwachsenen übernehmen?",
            "options": [
              "Einen Bus finanzieren",
              "Abwechselnd eine Gruppe begleiten",
              "Vor der Schule parken"
            ],
            "correct": 1,
            "why": "Abwechselnd makes this a shared duty. The station is a meeting point, not evidence of a train journey.",
            "skill": "Detail and inference"
          },
          {
            "q": "Jens führt den Platzmangel auf erheblich mehr Gäste zurück.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Kaum limits the increase in customer numbers. The length of each visit has changed instead.",
            "skill": "True or false"
          },
          {
            "q": "Wann gibt es bei Jens freie Tische?",
            "options": [
              "Abends",
              "Mittags",
              "Nur vor der Öffnung"
            ],
            "correct": 0,
            "why": "Während contrasts crowded lunchtimes with unused evening tables.",
            "skill": "Detail and inference"
          },
          {
            "q": "Wen möchte Esra ausdrücklich einbeziehen?",
            "options": [
              "Nur tägliche Besucher",
              "Menschen, die dem Platz fernbleiben",
              "Ausschließlich Ladeninhaber"
            ],
            "correct": 1,
            "why": "Meiden means deliberately avoiding the square. A survey there misses these people.",
            "skill": "Detail and inference"
          },
          {
            "q": "Alle Haushalte im Viertel bekommen einen Fragebogen.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Jedem dritten means every third household. It does not include everyone.",
            "skill": "True or false"
          }
        ]
      },
      "writing": {
        "title": "Eine Straße wird zum Platz",
        "prompt": "Sie haben eine Lesung im Freien organisiert. Schreiben Sie der Buchhandlung mindestens 100 Wörter. Wegen des Regens müssen Sie umplanen.",
        "points": [
          "Explain the problem and apologise",
          "Request indoor space",
          "Offer practical help"
        ],
        "keywords": [
          [
            "regen",
            "wetter",
            "leid"
          ],
          [
            "raum",
            "räume",
            "drinnen",
            "buchhandlung"
          ],
          [
            "helfe",
            "übernehme",
            "stühle",
            "informier"
          ]
        ],
        "model": "Sehr geehrte Frau Berger, für Samstag haben wir gemeinsam eine Lesung auf dem neuen Platz geplant. Leider ist für den gesamten Nachmittag starker Regen angekündigt. Es tut mir leid, dass ich mich so kurzfristig bei Ihnen melde. Wäre es möglich, die Veranstaltung in Ihre Buchhandlung zu verlegen? Bisher haben sich zwanzig Personen angemeldet. Wenn Sie einverstanden sind, übernehme ich die Vorbereitung des Raums und bringe zusätzliche Stühle mit. Außerdem informiere ich alle Gäste über den neuen Treffpunkt. Könnten Sie mir bitte bis morgen Mittag mitteilen, ob der Raum zur Verfügung steht? Für Ihre Unterstützung bedanke ich mich herzlich. Mit freundlichen Grüßen, Kim Wagner",
        "min": 100,
        "max": 145
      },
      "speaking": {
        "title": "Eine Straße wird zum Platz",
        "prompt": "Halten Sie einen kurzen Vortrag zum Thema „Schulwege ohne Auto“. Stellen Sie mehrere Möglichkeiten vor und beschreiben Sie eine genauer.",
        "points": [
          "Compare two options",
          "Give a benefit and limitation",
          "Explain implementation"
        ],
        "keywords": [
          [
            "bus",
            "rad",
            "fuß"
          ],
          [
            "vorteil",
            "aber",
            "allerdings"
          ],
          [
            "gruppe",
            "treffpunkt",
            "eltern"
          ]
        ],
        "model": "Für längere Wege bietet sich der Schulbus an, bei kurzen Strecken eine Gehgruppe. Das Fahrrad macht Kinder selbstständig, setzt aber sichere Wege voraus. Eine Gehgruppe wäre sofort möglich. Eltern vereinbaren einen Treffpunkt und wechseln sich bei der Begleitung ab. Wie ließe sich das bei wechselnden Arbeitszeiten organisieren?",
        "min": 80,
        "max": 190
      }
    }
  ],
  "C1": [
    {
      "title": "Was Zahlen erzählen",
      "reading": {
        "title": "Lückentext · Wählen Sie für jede Lücke die passende Ergänzung.",
        "text": "Jahrelang galt die Zahl der Entleihungen als verlässlicher [1] für den Erfolg einer Bibliothek. Seit die Häuser auch Arbeitsplätze anbieten, greift diese Rechnung jedoch zu [2]. Wer vor Ort einen Aufsatz verfasst, taucht in der Ausleihstatistik nicht auf. Die Stadt hat deshalb eine Befragung in [3] gegeben. Deren Ergebnisse legen den Schluss [4], dass vor allem Studierende von den verlängerten Öffnungszeiten profitieren. Ob die Mittel damit gerecht verteilt sind, steht auf einem anderen [5]. Die Verwaltung will bei der nächsten Entscheidung jedenfalls auch die Bedürfnisse derjenigen in den Blick [6], die bislang zu Hause bleiben.",
        "questions": [
          {
            "q": "Welches Substantiv passt zu „verlässlicher“ [1]?",
            "options": [
              "Maßstab",
              "Vorsatz",
              "Einwand",
              "Abstand"
            ],
            "correct": 0,
            "why": "Ein Maßstab für etwas is a criterion for judging it. A Vorsatz is a resolution and an Einwand is an objection.",
            "skill": "Text cohesion"
          },
          {
            "q": "Wie endet die Redewendung in Lücke [2]?",
            "options": [
              "knapp",
              "klein",
              "kurz",
              "wenig"
            ],
            "correct": 2,
            "why": "Zu kurz greifen means to fall short as an explanation. Knapp expresses scarcity but does not complete this idiom.",
            "skill": "Text cohesion"
          },
          {
            "q": "Was hat die Stadt erteilt [3]?",
            "options": [
              "Auftrag",
              "Anspruch",
              "Aussicht",
              "Anlass"
            ],
            "correct": 0,
            "why": "Eine Befragung in Auftrag geben means commissioning it. In Anspruch nehmen requires a different verb.",
            "skill": "Text cohesion"
          },
          {
            "q": "Wie wird eine Schlussfolgerung angedeutet [4]?",
            "options": [
              "offen",
              "frei",
              "fest",
              "nahe"
            ],
            "correct": 3,
            "why": "Einen Schluss nahelegen means to suggest a conclusion without proving it. The prefix separates here.",
            "skill": "Text cohesion"
          },
          {
            "q": "Worauf steht die Frage der Verteilung bildlich [5]?",
            "options": [
              "Punkt",
              "Blattpapier",
              "Gleis",
              "Blatt"
            ],
            "correct": 3,
            "why": "Auf einem anderen Blatt stehen separates a further issue from the previous finding. It is a fixed expression.",
            "skill": "Text cohesion"
          },
          {
            "q": "Was will die Verwaltung mit den Bedürfnissen tun [6]?",
            "options": [
              "nehmen",
              "werfen",
              "setzen",
              "fassen"
            ],
            "correct": 0,
            "why": "Etwas in den Blick nehmen means to examine it. Einen Blick auf etwas werfen uses another case and preposition.",
            "skill": "Text cohesion"
          }
        ]
      },
      "listening": {
        "title": "Fachgespräch über die Stadtbibliothek",
        "text": "Mit der Einführung von Türsensoren hatten wir endlich eine Zahl, die sich täglich veröffentlichen ließ. Wir konnten leider nicht sagen, ob hundert verschiedene Menschen das Haus betraten oder ob einige für jede Kaffeepause auf den Platz hinausgingen und anschließend zurückkehrten.\n\nEine Kollegin schlug personalisierte Karten vor. Datenschutzrechtlich wäre das nach Auskunft unserer Berater unter bestimmten Voraussetzungen denkbar gewesen. Wir wollten allerdings niemanden schon an der Schwelle zwingen, sich auszuweisen. Gerade der zwanglose Zugang zeichnet unser Haus aus.\n\nWir beobachten inzwischen an ausgewählten Tagen, wie viele Arbeitsplätze zu verschiedenen Uhrzeiten besetzt sind. Die Frage, ob unsere Gäste in Ruhe arbeiten konnten, beantworten diese Stichproben freilich ebenso wenig. Dazu führen wir ergänzend kurze Gespräche.",
        "questions": [
          {
            "q": "Was erfassen die Sensoren unmittelbar?",
            "options": [
              "Eintritte ins Gebäude",
              "Individuelle Aufenthaltszeiten",
              "Die Zahl unterschiedlicher Gäste"
            ],
            "correct": 0,
            "why": "Each return after coffee registers again. The unit counted is an entry, not a unique person.",
            "skill": "Detail and inference"
          },
          {
            "q": "Die Kaffeepausen veranschaulichen einen möglichen Messfehler.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "The example illustrates double counting if entrances are interpreted as distinct visitors.",
            "skill": "True or false"
          },
          {
            "q": "Woran scheiterte der Kartenvorschlag letztlich?",
            "options": [
              "An einem ausnahmslosen Verbot",
              "Am Widerstand der Berater",
              "Am Selbstverständnis des Hauses"
            ],
            "correct": 2,
            "why": "Denkbar gewesen leaves the legal possibility open. The speaker values access without identification.",
            "skill": "Detail and inference"
          },
          {
            "q": "Die Berater hielten die Karten unter Auflagen für möglich.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Unter bestimmten Voraussetzungen is equivalent to subject to conditions. It is not unconditional clearance.",
            "skill": "True or false"
          },
          {
            "q": "Was lässt sich aus den Stichproben ablesen?",
            "options": [
              "Wie stark die Plätze zeitweise belegt sind",
              "Wie konzentriert die Gäste lesen",
              "Wie lange jede Person bleibt"
            ],
            "correct": 0,
            "why": "Besetzt measures occupancy at particular moments. It cannot measure attention or individual duration.",
            "skill": "Detail and inference"
          },
          {
            "q": "Warum finden zusätzlich Gespräche statt?",
            "options": [
              "Um die Karten auszustellen",
              "Um die erlebten Arbeitsbedingungen zu erfassen",
              "Um die Sensoren zu reparieren"
            ],
            "correct": 1,
            "why": "Freilich ebenso wenig introduces a remaining limitation. Conversations address the experience of quiet.",
            "skill": "Detail and inference"
          }
        ]
      },
      "writing": {
        "title": "Was Zahlen erzählen",
        "prompt": "Verfassen Sie für ein Hochschulforum einen Beitrag von etwa 230 Wörtern über die Bewertung öffentlicher Bibliotheken. Beziehen Sie eine Gegenposition ein.",
        "points": [
          "Distinguish usage and impact",
          "Weigh a counterargument",
          "Recommend a method"
        ],
        "keywords": [
          [
            "nutzung",
            "wirkung",
            "besuch"
          ],
          [
            "zwar",
            "allerdings",
            "einwand"
          ],
          [
            "befrag",
            "gespräch",
            "erheb",
            "kombin"
          ]
        ],
        "model": "Steigende Besucherzahlen lassen sich politisch leicht vermitteln. Über die Wirkung einer Bibliothek sagen sie zunächst wenig aus. Zwar benötigt die Stadt vergleichbare Daten, um über knappe Mittel zu entscheiden. Gerade deshalb sollte sie aber offenlegen, welche Frage eine Kennzahl überhaupt beantworten kann. Eine Kombination aus Belegungsdaten und kurzen Gesprächen würde sichtbar machen, ob zusätzliche Öffnungszeiten denen zugutekommen, die zu Hause keinen ruhigen Arbeitsplatz haben.",
        "min": 210,
        "max": 250
      },
      "speaking": {
        "title": "Was Zahlen erzählen",
        "prompt": "Nehmen Sie Stellung zur Aussage „Nur messbare Leistungen sollten öffentlich finanziert werden.“ Reagieren Sie auf die Nachfrage, wie Sie Willkür verhindern würden.",
        "points": [
          "Define the criterion",
          "Present an example",
          "Answer the challenge"
        ],
        "keywords": [
          [
            "mess",
            "leistung"
          ],
          [
            "bibliothek",
            "beispiel",
            "kultur"
          ],
          [
            "willkür",
            "kriterien",
            "transparent"
          ]
        ],
        "model": "Messbarkeit ist für mich ein Hilfsmittel, kein Förderzweck. Eine Bibliothek kann ausgeliehene Bücher zählen, aber kaum die Neugier, die sie weckt. Um Willkür vorzubeugen, würde ich Kriterien und Gewichtung vorab veröffentlichen und eine unabhängige Begründung verlangen.",
        "min": 120,
        "max": 240
      }
    },
    {
      "title": "Wenn Wissen verloren geht",
      "reading": {
        "title": "Fachforum · Welchem Beitrag ist die Aussage zuzuordnen?",
        "text": "A · Seifert. Wir haben jeden Handgriff gefilmt. Dass der entscheidende im Film kaum zu erkennen war, fiel erst einer Auszubildenden auf. Sie fragte, woran ich denn merke, dass der Teig fertig sei. Ich hatte bis dahin nie darüber nachgedacht, was mir der Widerstand unter den Fingern verriet.\n\nB · Yilmaz. Bei uns gilt als großzügig, wer sein Wissen teilt. Solange allerdings bei Beförderungen nur die eigenen Abschlüsse zählen, wird aus der viel beschworenen Großzügigkeit ein beruflicher Nachteil. Ich würde zunächst einmal die Bewertungspraxis ändern.\n\nC · König. Früher begleiteten neue Kollegen mehrere Teams. Heute werden sie vom ersten Tag an einer festen Person zugeteilt. Das schafft Vertrauen. Es führt aber dazu, dass Nachwuchskräfte eine persönliche Vorliebe gelegentlich für eine technische Notwendigkeit halten.\n\nD · Tran. Als die älteste Kollegin ausschied, drohte ein ganzer Erfahrungsschatz verloren zu gehen. Zumindest dachten wir das. Bei der Durchsicht ihrer Notizen stellte sich heraus, dass mehrere ihrer bewährten Tricks lediglich Schwächen einer längst ersetzten Maschine ausglichen.",
        "questions": [
          {
            "q": "Wer relativiert einen zunächst befürchteten Verlust?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 3,
            "why": "Zumindest dachten wir das withdraws the initial assumption. Several techniques solved a problem that no longer existed.",
            "skill": "Matching",
            "ref": "D · Tran. Als die älteste Kollegin ausschied, drohte ein ganzer Erfahrungsschatz verloren zu gehen. Zumindest dachten wir das. Bei der Durchsicht ihrer Notizen stellte sich heraus, dass mehrere ihrer bewährten Tricks lediglich Schwächen einer längst ersetzten Maschine ausglichen."
          },
          {
            "q": "Wer sieht einen Widerspruch zwischen Anerkennung und Anreizen?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 1,
            "why": "Praise for generosity conflicts with promotion criteria. The issue is institutional incentives.",
            "skill": "Matching",
            "ref": "B · Yilmaz. Bei uns gilt als großzügig, wer sein Wissen teilt. Solange allerdings bei Beförderungen nur die eigenen Abschlüsse zählen, wird aus der viel beschworenen Großzügigkeit ein beruflicher Nachteil. Ich würde zunächst einmal die Bewertungspraxis ändern."
          },
          {
            "q": "Wo hat eine unerfahrene Person verborgenes Wissen sichtbar gemacht?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 0,
            "why": "The trainee’s question exposed tactile knowledge the expert had never articulated.",
            "skill": "Matching",
            "ref": "A · Seifert. Wir haben jeden Handgriff gefilmt. Dass der entscheidende im Film kaum zu erkennen war, fiel erst einer Auszubildenden auf. Sie fragte, woran ich denn merke, dass der Teig fertig sei. Ich hatte bis dahin nie darüber nachgedacht, was mir der Widerstand unter den Fingern verriet."
          },
          {
            "q": "Wer beschreibt eine Kehrseite stabiler persönlicher Bindungen?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 2,
            "why": "Das schafft Vertrauen concedes a benefit. A single mentor can also make preferences look mandatory.",
            "skill": "Matching",
            "ref": "C · König. Früher begleiteten neue Kollegen mehrere Teams. Heute werden sie vom ersten Tag an einer festen Person zugeteilt. Das schafft Vertrauen. Es führt aber dazu, dass Nachwuchskräfte eine persönliche Vorliebe gelegentlich für eine technische Notwendigkeit halten."
          },
          {
            "q": "Wer stellt die fortdauernde Relevanz einzelner Verfahren infrage?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 3,
            "why": "Längst ersetzt means replaced long ago. The workarounds may now be obsolete.",
            "skill": "Matching",
            "ref": "D · Tran. Als die älteste Kollegin ausschied, drohte ein ganzer Erfahrungsschatz verloren zu gehen. Zumindest dachten wir das. Bei der Durchsicht ihrer Notizen stellte sich heraus, dass mehrere ihrer bewährten Tricks lediglich Schwächen einer längst ersetzten Maschine ausglichen."
          },
          {
            "q": "Wer thematisiert Grenzen einer visuellen Dokumentation?",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "correct": 0,
            "why": "A camera shows actions but cannot reproduce the resistance felt by the baker’s fingers.",
            "skill": "Matching",
            "ref": "A · Seifert. Wir haben jeden Handgriff gefilmt. Dass der entscheidende im Film kaum zu erkennen war, fiel erst einer Auszubildenden auf. Sie fragte, woran ich denn merke, dass der Teig fertig sei. Ich hatte bis dahin nie darüber nachgedacht, was mir der Widerstand unter den Fingern verriet."
          }
        ]
      },
      "listening": {
        "title": "Podcast · Die Übergabe",
        "text": "Unsere erste Übergabewoche geriet zur Leistungsschau. Niemand wollte den Jüngeren ausgerechnet den Auftrag zeigen, der beinahe gescheitert wäre. Dabei hätte man an ihm mehr über unseren Betrieb erfahren als an sämtlichen Vorzeigeprojekten.\n\nWir baten daher zwei Mitarbeiter, denselben Vorgang unabhängig voneinander zu schildern. Zu unserer Überraschung wichen die Berichte schon dort voneinander ab, wo es vermeintlich nur um die Reihenfolge der Anrufe ging. Die Frage, wer zuerst Bescheid wusste, erklärte schließlich, weshalb beide völlig anders gehandelt hatten.\n\nFür die nächste Runde wünschen sich einige eine verbindliche Musterlösung. Mir wäre lieber, wir hielten fest, welche Information wem zu welchem Zeitpunkt fehlte. Sonst tun wir im Nachhinein so, als hätten damals alle gewusst, was wir heute wissen.",
        "questions": [
          {
            "q": "Welchen Vorwurf enthält „Leistungsschau“?",
            "options": [
              "Die Teilnehmer hatten zu wenig Erfahrung",
              "Erfolge wurden einseitig präsentiert",
              "Die Veranstaltung war schlecht besucht"
            ],
            "correct": 1,
            "why": "The label is critical because near failures were left out. It does not criticise the staff’s ability.",
            "skill": "Detail and inference"
          },
          {
            "q": "Der Sprecher hält den problematischen Auftrag für besonders lehrreich.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Hätte … mehr erfahren expresses a missed learning opportunity, not a completed exercise.",
            "skill": "True or false"
          },
          {
            "q": "Was sollte durch getrennte Schilderungen ermöglicht werden?",
            "options": [
              "Ein Vergleich der Perspektiven",
              "Eine gemeinsame Musterantwort",
              "Eine Verkürzung der Übergabe"
            ],
            "correct": 0,
            "why": "Unabhängig voneinander preserves each account before it can be influenced by the other.",
            "skill": "Detail and inference"
          },
          {
            "q": "Wodurch wurden die unterschiedlichen Reaktionen verständlich?",
            "options": [
              "Durch den Zeitpunkt des Informationszugangs",
              "Durch verschiedene Dienstgrade",
              "Durch eine fehlerhafte Telefonanlage"
            ],
            "correct": 0,
            "why": "Who knew first explains the decisions. The calls matter for their timing, not a technical fault.",
            "skill": "Detail and inference"
          },
          {
            "q": "Der Sprecher befürwortet eine verbindliche Lösung für alle.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Einige voices other people’s wishes. Mir wäre lieber marks his alternative.",
            "skill": "True or false"
          },
          {
            "q": "Welchen Denkfehler möchte er vermeiden?",
            "options": [
              "Einzelne Schritte überhaupt festzuhalten",
              "Heutiges Wissen rückwirkend vorauszusetzen",
              "Unterschiedliche Berichte zu vergleichen"
            ],
            "correct": 1,
            "why": "Im Nachhinein flags hindsight. Decisions should be judged using the information available then.",
            "skill": "Detail and inference"
          }
        ]
      },
      "writing": {
        "title": "Wenn Wissen verloren geht",
        "prompt": "Verfassen Sie eine formelle Nachricht von etwa 120 Wörtern an die Abteilungsleitung. Bitten Sie um feste Zeiten für die Einarbeitung.",
        "points": [
          "Describe the current conflict",
          "Request a specific arrangement",
          "Explain the benefit"
        ],
        "keywords": [
          [
            "zeit",
            "projekt",
            "auftrag"
          ],
          [
            "bitte",
            "stunde",
            "woche"
          ],
          [
            "fehler",
            "entlast",
            "qualität"
          ]
        ],
        "model": "Sehr geehrte Frau Simon, seit Anfang Mai begleite ich zwei neue Kollegen. Da die laufenden Projekte unverändert weitergeführt werden, finden wichtige Rückfragen häufig erst nach Dienstschluss Platz. Ich möchte Sie daher bitten, jeweils am Mittwoch zwei Stunden für die Einarbeitung vorzusehen. In diesem Zeitraum könnte das Nachbarteam die dringenden Anfragen übernehmen. Durch die gemeinsame Bearbeitung schwieriger Fälle ließen sich Fehler vermeiden und wiederkehrende Fragen bündeln. Gern würde ich nach vier Wochen mit Ihnen besprechen, ob die Regelung unser Team tatsächlich entlastet. Mit freundlichen Grüßen, Sam Kern",
        "min": 105,
        "max": 135
      },
      "speaking": {
        "title": "Wenn Wissen verloren geht",
        "prompt": "Diskutieren Sie, ob erfahrene Beschäftigte zum Wissenstransfer verpflichtet werden sollten. Ihr Gegenüber hält freiwillige Angebote für ausreichend.",
        "points": [
          "Address voluntary participation",
          "Weigh competing interests",
          "Offer a policy"
        ],
        "keywords": [
          [
            "freiwillig"
          ],
          [
            "aber",
            "jedoch",
            "zwar"
          ],
          [
            "arbeitszeit",
            "regel",
            "vereinbar"
          ]
        ],
        "model": "Freiwillige Angebote haben den Vorteil, dass engagierte Menschen zusammenfinden. Sie erreichen aber gerade jene Abteilungen selten, die unter Zeitdruck stehen. Ich würde die Weitergabe als Arbeitszeit anerkennen und lediglich den Umfang verbindlich regeln. Die Form könnten die Beteiligten selbst wählen.",
        "min": 120,
        "max": 240
      }
    }
  ],
  "C2": [
    {
      "title": "Der Wert des Umwegs",
      "reading": {
        "title": "Feuilleton · Die vermeintliche Abkürzung",
        "text": "Als mir die Redaktion nahelegte, meine Spaziergänge durch die Stadt künftig von einer Anwendung aufzeichnen zu lassen, war ich angetan. Endlich würde ich nachweisen können, wie viel Arbeit in einer halben Seite Prosa steckt. Dass sich die Arbeit in Kilometern ausdrücken ließe, glaubte ich freilich erst, als ich die Abrechnung vor mir sah. Für den Tag, an dem mir der Schluss meines Textes eingefallen war, wies sie ganze achtunddreißig Meter aus. Ich hatte den Vormittag auf einer Bank verbracht.\n\nSeither lese ich mit einem gewissen Wohlwollen die Beschwerden über die Unzuverlässigkeit solcher Geräte. Nicht dass meines auch nur einen Schritt unterschlagen hätte. Es hatte bloß mit entwaffnender Genauigkeit die falsche Frage beantwortet. Ein Kollege riet mir, künftig auch die Dauer meiner Aufenthalte erfassen zu lassen. Ein Fortschritt, gewiss. Ich müsste dann nur noch eine Möglichkeit finden, das Warten auf einen Einfall vom Warten auf die Linie sieben zu unterscheiden. Wobei mir, wenn ich ehrlich bin, gerade in der Straßenbahn die besten ersten Sätze einfallen.",
        "questions": [
          {
            "q": "Weshalb reizt den Verfasser die Aufzeichnung zunächst?",
            "options": [
              "Sie soll unsichtbaren Aufwand belegen",
              "Sie soll seinen Arbeitsweg verkürzen",
              "Sie soll die Redaktion ersetzen"
            ],
            "correct": 0,
            "why": "Nachweisen können reveals a wish to show labour behind a short piece, not to make the walk faster.",
            "skill": "Detail and inference"
          },
          {
            "q": "Was leistet die Angabe der achtunddreißig Meter?",
            "options": [
              "Sie unterläuft die angenommene Beziehung zwischen Weg und Ertrag",
              "Sie beziffert die Länge eines Irrwegs",
              "Sie belegt eine technische Störung"
            ],
            "correct": 0,
            "why": "The most productive moment happened on a bench. The tiny distance challenges distance as a proxy.",
            "skill": "Detail and inference"
          },
          {
            "q": "Der Verfasser vermutet, sein Gerät habe einzelne Schritte übersehen.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Nicht dass rejects that explanation. Unterschlagen here means failing to record something.",
            "skill": "True or false"
          },
          {
            "q": "Worauf zielt die Formulierung „entwaffnende Genauigkeit“?",
            "options": [
              "Auf die Ungenauigkeit der Abrechnung",
              "Auf die Absicht der Redaktion, ihn zu täuschen",
              "Auf die Diskrepanz zwischen Präzision und Aussagekraft"
            ],
            "correct": 2,
            "why": "A precise measurement can answer an irrelevant question. The irony depends on the device working well.",
            "skill": "Detail and inference"
          },
          {
            "q": "Wie ist „Ein Fortschritt, gewiss“ im Zusammenhang zu verstehen?",
            "options": [
              "Als Zugeständnis mit ironischem Vorbehalt",
              "Als vorbehaltlose Zustimmung",
              "Als Widerruf der gesamten Anekdote"
            ],
            "correct": 0,
            "why": "The difficulty introduced by müsste dann nur noch undercuts the apparent praise.",
            "skill": "Detail and inference"
          },
          {
            "q": "Was bewirkt der letzte Satz?",
            "options": [
              "Er erklärt das Verkehrsmittel zur Voraussetzung des Schreibens",
              "Er bestätigt die Überlegenheit der Zeitmessung",
              "Er macht selbst die eben vorgeschlagene Unterscheidung fragwürdig"
            ],
            "correct": 2,
            "why": "Ideas arise in transit too. The final concession destabilises even the author’s own distinction.",
            "skill": "Detail and inference"
          }
        ]
      },
      "listening": {
        "title": "Radiokolumne · Die Stille im Lesesaal",
        "text": "Man hat uns versprochen, mit den neuen Fenstern werde endlich Ruhe einkehren. Das Versprechen wurde gehalten, und seither hört man im Lesesaal jedes Umblättern. Ich will damit den Straßenlärm keineswegs zum Kulturgut erheben.\n\nBemerkenswert scheint mir vielmehr, wie rasch wir uns darüber verständigt hatten, was verschwinden sollte, und wie wenig darüber, was an seine Stelle träte. Die einen verlangten Filz unter den Stühlen, die anderen wünschten sich das gleichmäßige Rauschen der alten Lüftung zurück.\n\nDie Leitung hat nun eine stille Stunde angekündigt. Ich werde hingehen. Mich interessiert, ob man in dieser Stunde den Unterschied zwischen einem Geräusch, das stört, und einem, das einen daran erinnert, dass man hier nicht allein ist, tatsächlich hören kann.",
        "questions": [
          {
            "q": "Die Fenster haben die zugesagte Wirkung verfehlt.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Das Versprechen wurde gehalten explicitly confirms the intended effect. The new problem is an unintended consequence.",
            "skill": "True or false"
          },
          {
            "q": "Welche Funktion hat der Verweis auf das Umblättern?",
            "options": [
              "Er zeigt eine veränderte Wahrnehmung des Verbliebenen",
              "Er belegt eine Zunahme der Besucherzahl",
              "Er rechtfertigt ein Verbot gedruckter Bücher"
            ],
            "correct": 0,
            "why": "The quieter background makes ordinary sounds newly conspicuous. There is no evidence of more readers.",
            "skill": "Detail and inference"
          },
          {
            "q": "Die Sprecherin plädiert für eine Rückkehr des Straßenlärms.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Keineswegs explicitly distances her from that conclusion. The ventilation is a separate example.",
            "skill": "True or false"
          },
          {
            "q": "Worin bestand der frühere Konsens?",
            "options": [
              "In der Ablehnung des bisherigen Zustands",
              "In der Wahl eines Ersatzgeräuschs",
              "In der Forderung nach einer stillen Stunde"
            ],
            "correct": 0,
            "why": "Was verschwinden sollte was agreed. What should replace it remained unresolved.",
            "skill": "Detail and inference"
          },
          {
            "q": "Was verbindet die gegensätzlichen Vorschläge im Lesesaal?",
            "options": [
              "Beide reagieren auf das neue Klangbild",
              "Beide wollen sämtliche Geräusche tilgen",
              "Beide lehnen technische Eingriffe ab"
            ],
            "correct": 0,
            "why": "Felt reduces sound while ventilation adds it. Their shared point is responding to the changed atmosphere.",
            "skill": "Detail and inference"
          },
          {
            "q": "Welche Haltung prägt den Schluss?",
            "options": [
              "Empörung über die Leitung",
              "Erkundende Skepsis gegenüber einer eindeutigen Grenzziehung",
              "Gewissheit über den Nutzen der Regelung"
            ],
            "correct": 1,
            "why": "Ob … tatsächlich leaves the question open. Her planned attendance signals curiosity rather than endorsement.",
            "skill": "Detail and inference"
          }
        ]
      },
      "writing": {
        "title": "Der Wert des Umwegs",
        "prompt": "Schreiben Sie für eine Kulturzeitschrift einen Essay von etwa 350 Wörtern zu der These „Was sich messen lässt, lässt sich auch bewerten.“",
        "points": [
          "Separate precision from validity",
          "Develop a counterexample",
          "Qualify the thesis"
        ],
        "keywords": [
          [
            "präzision",
            "genau",
            "mess"
          ],
          [
            "etwa",
            "beispiel",
            "fall"
          ],
          [
            "sofern",
            "allerdings",
            "grenze"
          ]
        ],
        "model": "Wer die Länge eines Spaziergangs misst, hat über den Wert der unterwegs gewonnenen Einsicht noch nichts gesagt. Die Versuchung, beides gleichzusetzen, wächst ausgerechnet mit der Präzision des Instruments. Allerdings wäre es ebenso bequem, sich jeder Rechenschaft mit dem Hinweis auf das Unmessbare zu entziehen. Eine Zahl gewinnt dort an Urteilskraft, wo sich unabhängig von ihr begründen lässt, weshalb gerade das Gezählte von Belang ist.",
        "min": 320,
        "max": 380
      },
      "speaking": {
        "title": "Der Wert des Umwegs",
        "prompt": "Verteidigen oder widerlegen Sie die These „Umwege sind ein Privileg.“ Entgegnen Sie dem Einwand, Zeitdruck fördere die Kreativität.",
        "points": [
          "Clarify privilege",
          "Engage the objection",
          "Draw a distinction"
        ],
        "keywords": [
          [
            "privileg",
            "zeit"
          ],
          [
            "druck",
            "einwand",
            "frist"
          ],
          [
            "hingegen",
            "unterscheid",
            "zwischen"
          ]
        ],
        "model": "Ein Privileg ist weniger der Umweg als die Freiheit, ihn folgenlos abzubrechen. Der Einwand, eine knappe Frist schärfe den Blick, trifft durchaus zu. Zu unterscheiden wäre allerdings zwischen dem Druck, eine Idee auszuarbeiten, und dem Zwang, ihre Brauchbarkeit zu belegen, bevor man sie überhaupt verfolgen durfte.",
        "min": 180,
        "max": 330
      }
    },
    {
      "title": "Wem gehört die Übersetzung?",
      "reading": {
        "title": "Drei Essays · Ordnen Sie die Aussagen zu.",
        "text": "A · Reuter. Dem Übersetzer wird gern bescheinigt, man merke dem Text die Übersetzung gar nicht an. Ein schöneres Lob ließe sich für einen Fälscher schwerlich finden. Verstehen Sie mich recht, ich sehne mich nicht nach knarrenden Sätzen. Mich befremdet bloß die Selbstverständlichkeit, mit der wir dem Original jede Zumutung zugestehen, der Übertragung hingegen schon das geringste Stolpern als Versehen ankreiden.\n\nB · Winter. Bei der Neuübersetzung eines Romans fällt uns das Alter der Vorgängerin auf. Das des Romans bleibt uns merkwürdig gleichgültig. Wir bestaunen die Patina des einen und wischen sie bei der anderen eilfertig ab. Dabei könnte uns gerade die überholte Wendung verraten, was eine Generation an diesem Buch zu lesen vermochte und was ihr verschlossen blieb.\n\nC · Aydin. Meine schönste Entdeckung verdanke ich einer Fußnote, deren Verfasser sich für das Fehlen einer Entsprechung entschuldigte. Er bot drei unzulängliche Lösungen an. Erst als ich zwischen ihnen hin und her las, bekam ich eine Ahnung von der Präzision des fremden Wortes. Hätte er sich beherzt für eine entschieden, wäre mir die Lücke, und mit ihr der Reichtum, entgangen.",
        "questions": [
          {
            "q": "Wer deutet eine konventionelle Anerkennung zur zweifelhaften Auszeichnung um?",
            "options": [
              "A",
              "B",
              "C"
            ],
            "correct": 0,
            "why": "The compliment is transferred to a forger. That comparison makes the conventional praise suspect.",
            "skill": "Matching",
            "ref": "A · Reuter. Dem Übersetzer wird gern bescheinigt, man merke dem Text die Übersetzung gar nicht an. Ein schöneres Lob ließe sich für einen Fälscher schwerlich finden. Verstehen Sie mich recht, ich sehne mich nicht nach knarrenden Sätzen. Mich befremdet bloß die Selbstverständlichkeit, mit der wir dem Original jede Zumutung zugestehen, der Übertragung hingegen schon das geringste Stolpern als Versehen ankreiden."
          },
          {
            "q": "Wer zieht aus einem eingestandenen Unvermögen einen Erkenntnisgewinn?",
            "options": [
              "A",
              "B",
              "C"
            ],
            "correct": 2,
            "why": "The note admits that no equivalent works. Comparing the failed attempts supplies the insight.",
            "skill": "Matching",
            "ref": "C · Aydin. Meine schönste Entdeckung verdanke ich einer Fußnote, deren Verfasser sich für das Fehlen einer Entsprechung entschuldigte. Er bot drei unzulängliche Lösungen an. Erst als ich zwischen ihnen hin und her las, bekam ich eine Ahnung von der Präzision des fremden Wortes. Hätte er sich beherzt für eine entschieden, wäre mir die Lücke, und mit ihr der Reichtum, entgangen."
          },
          {
            "q": "Wer liest sprachliche Alterung als Zeugnis früherer Rezeption?",
            "options": [
              "A",
              "B",
              "C"
            ],
            "correct": 1,
            "why": "Eine Generation points to what readers once understood. The old phrasing is historical evidence.",
            "skill": "Matching",
            "ref": "B · Winter. Bei der Neuübersetzung eines Romans fällt uns das Alter der Vorgängerin auf. Das des Romans bleibt uns merkwürdig gleichgültig. Wir bestaunen die Patina des einen und wischen sie bei der anderen eilfertig ab. Dabei könnte uns gerade die überholte Wendung verraten, was eine Generation an diesem Buch zu lesen vermochte und was ihr verschlossen blieb."
          },
          {
            "q": "Wer bestreitet, dass Irritation zwangsläufig auf einen Fehler schließen lasse?",
            "options": [
              "A",
              "B",
              "C"
            ],
            "correct": 0,
            "why": "Stolpern may reflect a difficulty in the source. The author resists automatically blaming the translator.",
            "skill": "Matching",
            "ref": "A · Reuter. Dem Übersetzer wird gern bescheinigt, man merke dem Text die Übersetzung gar nicht an. Ein schöneres Lob ließe sich für einen Fälscher schwerlich finden. Verstehen Sie mich recht, ich sehne mich nicht nach knarrenden Sätzen. Mich befremdet bloß die Selbstverständlichkeit, mit der wir dem Original jede Zumutung zugestehen, der Übertragung hingegen schon das geringste Stolpern als Versehen ankreiden."
          },
          {
            "q": "Wer erkennt im Nebeneinander des Unzulänglichen einen Vorzug gegenüber einer Festlegung?",
            "options": [
              "A",
              "B",
              "C"
            ],
            "correct": 2,
            "why": "The counterfactual Hätte er sich … entschieden explains what a single solution would have hidden.",
            "skill": "Matching",
            "ref": "C · Aydin. Meine schönste Entdeckung verdanke ich einer Fußnote, deren Verfasser sich für das Fehlen einer Entsprechung entschuldigte. Er bot drei unzulängliche Lösungen an. Erst als ich zwischen ihnen hin und her las, bekam ich eine Ahnung von der Präzision des fremden Wortes. Hätte er sich beherzt für eine entschieden, wäre mir die Lücke, und mit ihr der Reichtum, entgangen."
          },
          {
            "q": "Wer legt anhand einer Metapher einen selektiven Umgang mit Altersspuren offen?",
            "options": [
              "A",
              "B",
              "C"
            ],
            "correct": 1,
            "why": "Patina describes age figuratively. It is treasured in the novel and scrubbed off its translation.",
            "skill": "Matching",
            "ref": "B · Winter. Bei der Neuübersetzung eines Romans fällt uns das Alter der Vorgängerin auf. Das des Romans bleibt uns merkwürdig gleichgültig. Wir bestaunen die Patina des einen und wischen sie bei der anderen eilfertig ab. Dabei könnte uns gerade die überholte Wendung verraten, was eine Generation an diesem Buch zu lesen vermochte und was ihr verschlossen blieb."
          }
        ]
      },
      "listening": {
        "title": "Gespräch mit einer Lektorin",
        "text": "Wenn ich eine Übersetzung zum ersten Mal lese, lege ich das Original beiseite. Das ist, wie mir gelegentlich vorgehalten wird, ein recht kühnes Verfahren, sofern man übersieht, dass ich ausdrücklich vom ersten Lesen spreche.\n\nStocke ich an einer Stelle, markiere ich sie. Beim zweiten Durchgang sehe ich nach, ob der Satz im Original ähnlich widerständig ist. Ist er es, beginnt die eigentliche Schwierigkeit. Eine sperrige Formulierung kann schließlich aus ganz anderen Gründen sperrig sein als diejenige, der sie nachgebildet wurde.\n\nManchmal schicke ich eine Passage, die glatt durchging, mit mehr Anmerkungen zurück als eine, an der ich mich abgemüht habe. Ich würde daraus keine Empfehlung zur Schwerverständlichkeit ableiten. Wohl aber die Bitte, dem eigenen Einverständnis gelegentlich ebenso zu misstrauen wie dem eigenen Unbehagen.",
        "questions": [
          {
            "q": "Die Lektorin verzichtet grundsätzlich auf den Vergleich mit der Vorlage.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 1,
            "why": "Ausdrücklich vom ersten Lesen restricts the claim to one stage. Grundsätzlich removes that restriction.",
            "skill": "True or false"
          },
          {
            "q": "Was wirft die Lektorin ihren Kritikern indirekt vor?",
            "options": [
              "Ihre Anmerkungen zu vervielfältigen",
              "Die Vorlage falsch zu zitieren",
              "Eine Einschränkung ihres Verfahrens zu übergehen"
            ],
            "correct": 2,
            "why": "Sofern man übersieht frames the objection as dependent on ignoring a qualification.",
            "skill": "Detail and inference"
          },
          {
            "q": "Wann setzt für sie die eigentliche Schwierigkeit ein?",
            "options": [
              "Wenn das Original fehlt",
              "Wenn beide Fassungen Widerstand leisten",
              "Wenn ein Satz in beiden Sprachen mühelos lesbar ist"
            ],
            "correct": 1,
            "why": "Ist er es refers to the source sentence being similarly difficult. Shared difficulty starts the inquiry.",
            "skill": "Detail and inference"
          },
          {
            "q": "Was reicht der Lektorin als Nachweis der Angemessenheit nicht aus?",
            "options": [
              "Ein vergleichbarer Grad an Sperrigkeit",
              "Die Kenntnis des Originals",
              "Die Rücksprache mit der Autorin"
            ],
            "correct": 0,
            "why": "Similar roughness may have different causes. The text challenges equivalence of effect alone.",
            "skill": "Detail and inference"
          },
          {
            "q": "Auch mühelos lesbare Passagen können besonders viele Anmerkungen erhalten.",
            "options": [
              "Richtig",
              "Falsch"
            ],
            "correct": 0,
            "why": "Glatt durchging means read smoothly. Manchmal signals a possibility, just as können does.",
            "skill": "True or false"
          },
          {
            "q": "Wozu fordert die Lektorin abschließend auf?",
            "options": [
              "Auch intuitive Zustimmung zu hinterfragen",
              "Unverständlichkeit zum Maßstab zu erheben",
              "Störende Stellen vorbehaltlos zu glätten"
            ],
            "correct": 0,
            "why": "Wohl aber introduces the real request after rejecting deliberate obscurity. Approval deserves scrutiny too.",
            "skill": "Detail and inference"
          }
        ]
      },
      "writing": {
        "title": "Wem gehört die Übersetzung?",
        "prompt": "Verfassen Sie für das Feuilleton etwa 350 Wörter über den Wert älterer Übersetzungen. Setzen Sie sich mit der Forderung nach sprachlicher Modernisierung auseinander.",
        "points": [
          "Interpret the demand",
          "Examine a specific expression",
          "Justify an editorial choice"
        ],
        "keywords": [
          [
            "modern",
            "zeitgemäß",
            "aktualis"
          ],
          [
            "wort",
            "wendung",
            "beispiel"
          ],
          [
            "ausgabe",
            "entscheidung",
            "verlag"
          ]
        ],
        "model": "Die Forderung nach einer zeitgemäßen Übersetzung enthält eine stillschweigende Datierung des Lesers. Wer heute liest, so unterstellt sie, wolle ausschließlich der Sprache von heute begegnen. Schon an der Anrede „Fräulein“ zeigt sich die Grenze dieser Annahme. Tilgt eine neue Ausgabe das Wort, mag sie eine Zumutung beseitigen und zugleich das soziale Gefälle verwischen, das die Szene trägt. Eine kommentierte Parallelausgabe könnte diesen Widerspruch lesbar halten.",
        "min": 320,
        "max": 380
      },
      "speaking": {
        "title": "Wem gehört die Übersetzung?",
        "prompt": "Diskutieren Sie die Behauptung „Eine gelungene Übersetzung braucht keine Fußnoten.“ Ihr Gegenüber fürchtet, Anmerkungen zerstörten den Lesefluss.",
        "points": [
          "Concede a cost",
          "Give a counterexample",
          "Propose a compromise"
        ],
        "keywords": [
          [
            "fluss",
            "unterbr"
          ],
          [
            "wort",
            "beispiel",
            "anspielung"
          ],
          [
            "endnote",
            "anhang",
            "wahl"
          ]
        ],
        "model": "Dass eine Fußnote den Lesefluss unterbricht, bestreite ich nicht. Nur kann eine unerkannte Anspielung einen ganzen Absatz in sein Gegenteil verkehren. Würden Sie einer Endnote zustimmen, die dem Leser die Wahl lässt, wann er der fremden Spur nachgeht?",
        "min": 180,
        "max": 330
      }
    }
  ]
};
const papers = ['a1_sd1/','a2_mod_2MX5/','b1_mod/index.php','b2_mod_2MX6/index.php','c1mod/','c2_mod/lesen.php'];
const studyNotes = {
 A1:['Listen for the final plan','Um halb acht means 7.30. In „nicht um acht, sondern um neun“, the time after sondern replaces eight.','halb acht అంటే 7.30. nicht … sondern లో రెండో సమాచారం సరైనది.','Use a direct question','Wann beginnt der Kurs? With a question word, the conjugated verb comes immediately after it.'],
 A2:['Check every condition','A shop can be open today but offer repairs only on weekdays. Check both the service and the time.','ఏ సేవ కావాలి, అది ఏ సమయంలో దొరుకుతుంది అనే రెండు విషయాలూ సరిపోలాలి.','Connect a reason','Ich komme später, weil der Bus ausfällt. In a weil clause the conjugated verb moves to the end.'],
 B1:['Separate intention from outcome','Eigentlich wollte ich gehen. Dann blieb ich doch. The person originally wanted to leave but stayed.','eigentlich అనేది మొదటి ఆలోచనను సూచించవచ్చు. చివరికి ఏం జరిగిందో చూడండి.','Vary the sentence opening','Der Zug fiel aus. Deshalb kam ich zu spät. After deshalb, put the finite verb before the subject.'],
 B2:['Track who holds a view','Kritiker befürchten introduces a concern. It does not prove that the feared outcome occurred.','ఎవరి అభిప్రాయమో గమనించండి. భయపడిన విషయం నిజంగా జరిగిందని అనుకోకండి.','Acknowledge a counterpoint','Zwar sinken die Kosten, doch die Wartezeit steigt. Give both sides, then show which matters more.'],
 C1:['Test the strength of the claim','Die Daten legen nahe signals an inference. Beweisen would claim proof. A stronger paraphrase may be wrong.','ఆధారాలు సూచించడం వేరు, నిరూపించడం వేరు. వాక్యంలోని నిశ్చయ స్థాయిని పోల్చండి.','Use reported speech precisely','Sie betont, die Lage sei stabil. Konjunktiv I marks a reported claim without endorsing it.'],
 C2:['Read past the concession','Ein Fortschritt, gewiss can introduce an ironic reservation. Check the next sentence before assigning a position.','మొదట అంగీకరించినట్లు కనిపించినా తర్వాతి వాక్యంలో వ్యంగ్యం లేదా పరిమితి ఉందేమో చూడండి.','Distinguish actual and hypothetical','Hätte man früher gefragt, wäre die Lücke aufgefallen. This imagines an unrealised alternative in the past.']
};
LEVELS.forEach((level,li)=>{
 const sets=bank[level];
 sets.push(...extendedSets[level]);
 OFFICIAL[level]='https://bfu.goethe.de/'+papers[li];
 // A longer review reuses passages. No repeated item in a run.
 const mixed={title:'Mixed practice · '+level,mixed:true,writing:sets[8].writing,speaking:sets[9].speaking};
 for(const m of ['reading','listening']){
   const count=[15,20,30,30,30,30][li];
   const order=m==='reading'?[9,8,0,2,4,6,1,3]:[8,9,7,5,3,1,6,4];
   const parts=[],questions=[];
   for(const i of order){
     if(questions.length===count)break;
     const source=sets[i][m],part=parts.length;
     parts.push({text:source.text,title:source.title,start:questions.length});
     questions.push(...source.questions.slice(0,count-questions.length).map(item=>({...item,part})));
   }
   mixed[m]={title:'Thematische Wiederholung',parts,questions,text:parts.map(p=>p.text).join('\n\n')};
 }
 sets.push(mixed);
});

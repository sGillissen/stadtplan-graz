// Einrichtungen im Bezirk Leibnitz – nach der ersten Erzeugung von Hand zu pflegen.
//
// Geprüft am 04.12.2026 gegen:
//   Schulen:  Schulverzeichnis des Bundes (schulen-online.at), Bezirk Leibnitz – 72 Schulstandorte
//             (ohne dislozierte Klassen des BG/BRG und ohne Pflichtschulcluster Straß, die keine eigenen Schulen sind)
//   Pflege:   Land Steiermark, „Standorte Pflegewohnheime“ (Stand 11.06.2025) – 22 Heime
//             Land Steiermark, „Betreutes Wohnen – Standorte“ (Stand September 2026) – 9 Standorte (grün)
//   Spitäler: Sozialministerium, Krankenanstalten-Verzeichnis (Stand 18.09.2026)
// Koordinaten: Nominatim (Adresse geokodiert), vereinzelt OpenStreetMap-Objekt. „(Lage ungefähr)“ im Popup =
// nur Straße oder Ortsteil gefunden, nicht das Haus.
//
// Bewusst NICHT aufgenommen:
//   - Einrichtungen für Menschen mit Behinderung (Lebenshilfe u. a.) – keine Pflegeheime
//   - Pflegeanstalt Neutillmitsch-Gralla als Spital: steht als Pflegeheim in der Liste (dasselbe Haus)
//   - Musikschul-Zweigstellen (im Verzeichnis stehen nur die 8 Hauptstandorte)
// Liegen zwei Einrichtungen im selben Haus, ist der zweite Pin ~15 m nach Osten gerückt.
// Farben der Schulen wie in Graz; zusätzlich Polytechnische Schule (dunkles Cyan) und Privatschule (grau).
import type { Poi } from "../typen";

export const schulen: Poi[] = [
  { lat: 46.912629, lng: 15.551663, name: "Volksschule Allerheiligen bei Wildon", details: "Allerheiligen 170, 8412 Allerheiligen bei Wildon\n📞 03182/8236\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.674588, lng: 15.393421, name: "Mittelschule Arnfels", details: "Arnfels 190, 8454 Arnfels\n📞 03455/8066\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.778215, lng: 15.541392, name: "Allgemeine Sonderschule Leibnitz", details: "Lastenstraße 12, 8430 Leibnitz\n📞 03452/83923\n🎓 Sonderschule", color: "#8b5cf6" },
  { lat: 46.674174, lng: 15.396774, name: "Landesberufsschule Arnfels", details: "Hardegger Straße 160, 8454 Arnfels\n📞 03455/254\n🎓 BHS/Berufsschule", color: "#059669" },
  { lat: 46.777432, lng: 15.54111, name: "BG/BRG Leibnitz", details: "Wagnastraße 6, 8430 Leibnitz\n📞 05/0248026\n🎓 Gymnasium/AHS", color: "#2563eb" },
  { lat: 46.675756, lng: 15.402608, name: "Volksschule Arnfels", details: "Schulgasse 43, 8454 Arnfels\n📞 03455/226\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.722195, lng: 15.558001, name: "Mittelschule Gamlitz", details: "Erzherzog Johann Weg 160, 8462 Gamlitz\n📞 03453/2282\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.77977, lng: 15.54226, name: "Polytechnische Schule Leibnitz", details: "Karl-Morre-Gasse 16, 8430 Leibnitz\n📞 03452/82871\n🎓 Polytechnische Schule", color: "#0e7490" },
  { lat: 46.726741, lng: 15.581217, name: "Volksschule Ehrenhausen", details: "Georgigasse 205, 8461 Ehrenhausen an der Weinstraße\n📞 03453/2653\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.754161, lng: 15.366215, name: "Mittelschule Gleinstätten", details: "Gleinstätten 149, 8443 Gleinstätten\n📞 03457/4090\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.754161, lng: 15.366415, name: "Polytechnische Schule Gleinstätten", details: "Gleinstätten 149, 8443 Gleinstätten\n📞 03457/4092\n🎓 Polytechnische Schule", color: "#0e7490" },
  { lat: 46.996176, lng: 15.593497, name: "Volksschule Empersdorf", details: "Empersdorf 1, 8081 Heiligenkreuz am Waasen\n📞 03134/2294-22\n🎓 Volksschule\n(Lage ungefähr)", color: "#f59e0b" },
  { lat: 46.72248, lng: 15.436762, name: "Mittelschule Großklein", details: "Großklein 69, 8452 Großklein\n📞 03456/2322\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.783355, lng: 15.523508, name: "Volksschule Frauenberg", details: "Seggauberg 5, 8430 Leibnitz\n📞 03452/82685\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.958965, lng: 15.583132, name: "Mittelschule Heiligenkreuz am Waasen", details: "Schulstraße 30, 8081 Heiligenkreuz am Waasen\n📞 03134/2296\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.775396, lng: 15.584329, name: "Volksschule Gabersdorf", details: "Gabersdorf 101, 8424 Gabersdorf\n📞 03452/82401\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.777672, lng: 15.542878, name: "Mittelschule Leibnitz I (Eduard Staudinger)", details: "Wagnastraße 7, 8430 Leibnitz\n📞 03452/82304\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.720775, lng: 15.552335, name: "Volksschule Gamlitz", details: "Obere Hauptstraße 44, 8462 Gamlitz\n📞 03453/2449\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.779897, lng: 15.542205, name: "Mittelschule Leibnitz II", details: "Karl-Morre-Gasse 14, 8430 Leibnitz\n📞 03452/82593\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.811337, lng: 15.421568, name: "Volksschule Gleinstätten", details: "Gleinstätten 1, 8443 Gleinstätten\n📞 03457/2263\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.666777, lng: 15.464363, name: "Mittelschule Leutschach", details: "Klostergasse 2, 8463 Leutschach an der Weinstraße\n📞 03454/268\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.81443, lng: 15.553547, name: "Volksschule Gralla", details: "Schulstraße 5, 8431 Gralla\n📞 03452/82661-10\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.729132, lng: 15.627774, name: "Mittelschule Straß (Graf Attems)", details: "Attemsallee 2, 8472 Straß in Steiermark\n📞 03453/2164\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.735827, lng: 15.440526, name: "Volksschule Großklein", details: "Großklein 9, 8452 Großklein\n📞 03456/2238\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.882905, lng: 15.519276, name: "Mittelschule Wildon", details: "Unterhaus, Alte Reichsstraße 6, 8410 Wildon\n📞 0664/8410358\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.844224, lng: 15.654997, name: "Mittelschule Wolfsberg im Schwarzautal", details: "Wolfsberg im Schwarzautal 124, 8421 Schwarzautal\n📞 03184/4021\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.958399, lng: 15.582667, name: "Volksschule Heiligenkreuz am Waasen", details: "Schulstraße 28, 8081 Heiligenkreuz am Waasen\n📞 03134/2258\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.854995, lng: 15.529828, name: "Mittelschule Lebring", details: "Bahnhofstraße 24, 8403 Lebring-Sankt Margarethen\n📞 03182/7192\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.753139, lng: 15.488376, name: "Volksschule Heimschuh", details: "Am Schutzengelberg 9, 8451 Heimschuh\n📞 0664/88589539\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.726597, lng: 15.582157, name: "Mittelschule Ehrenhausen", details: "Georgigasse 270, 8461 Ehrenhausen an der Weinstraße\n📞 03453/2669\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.868448, lng: 15.449773, name: "Volksschule Hengsberg", details: "Hengsberg 7, 8411 Hengsberg\n📞 03185/2203220\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.875642, lng: 15.575661, name: "Mittelschule St. Georgen an der Stiefing", details: "St. Georgen a.d. Stiefing 115, 8413 Sankt Georgen an der Stiefing\n📞 03183/7630\n🎓 Mittelschule", color: "#06b6d4" },
  { lat: 46.791893, lng: 15.539896, name: "Volksschule Kaindorf an der Sulm", details: "Sulmhofsiedlung 4, 8430 Leibnitz\n📞 03452/82562\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.783635, lng: 15.453123, name: "Volksschule Kitzeck im Sausal", details: "Steinriegel 67, 8442 Kitzeck im Sausal\n📞 03456/2577\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.837992, lng: 15.502604, name: "Volksschule Lang", details: "Lang 10, 8403 Lang\n📞 03182/7103\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.649816, lng: 15.543371, name: "Volksschule Langegg", details: "Langegg 5, 8463 Leutschach an der Weinstraße\n📞 03454/335\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.823862, lng: 15.596196, name: "Volksschule Laubegg", details: "Laubegg, 8413 Ragnitz\n📞 03183/8416\n🎓 Volksschule\n(Lage ungefähr)", color: "#f59e0b" },
  { lat: 46.859061, lng: 15.53324, name: "Volksschule Lebring", details: "Grazerstraße 25, 8403 Lebring-Sankt Margarethen\n📞 03182/2475\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.778215, lng: 15.541592, name: "Volksschule 1 Leibnitz", details: "Lastenstraße 12, 8430 Leibnitz\n📞 03452/82302\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.785687, lng: 15.551454, name: "Volksschule Leibnitz-Linden", details: "Richard Wagner-Weg 29, 8430 Leibnitz\n📞 03452/82218\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.667422, lng: 15.464489, name: "Volksschule Leutschach", details: "Klostergasse 10, 8463 Leutschach an der Weinstraße\n📞 03454/269\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.685511, lng: 15.331263, name: "Volksschule Oberhaag", details: "Oberhaag 119, 8455 Oberhaag\n📞 03455/296\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.687302, lng: 15.570181, name: "Volksschule Ratsch an der Weinstraße", details: "Ratsch an der Weinstraße 35, 8461 Ehrenhausen an der Weinstraße\n📞 03453/2494\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.738173, lng: 15.568545, name: "Volksschule Retznei", details: "Retznei 36, 8461 Ehrenhausen an der Weinstraße\n📞 03453/2571\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.791864, lng: 15.378065, name: "Volksschule St. Andrä-Höch", details: "Sankt Andrä im Sausal 3, 8444 Sankt Andrä-Höch\n📞 03457/2275\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.875935, lng: 15.574853, name: "Volksschule St. Georgen an der Stiefing", details: "Sankt Georgen/Stiefing 130, 8413 Sankt Georgen an der Stiefing\n📞 03183/283\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.703538, lng: 15.399271, name: "Volksschule St. Johann im Saggautal", details: "St. Johann im Saggautal 68, 8453 Sankt Johann im Saggautal\n📞 03455/324\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.816801, lng: 15.66184, name: "Volksschule St. Nikolai ob Draßling", details: "Sankt Nikolai ob Draßling 128, 8422 Sankt Veit in der Südsteiermark\n📞 03184/2279\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.821763, lng: 15.447864, name: "Volksschule St. Nikolai im Sausal", details: "Sankt Nikolai im Sausal 35, 8505 Sankt Nikolai im Sausal\n📞 03185/2377-15\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.749794, lng: 15.625371, name: "Volksschule St. Veit in der Südsteiermark", details: "Schulstraße 11, 8423 Sankt Veit in der Südsteiermark\n📞 03453/2409\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.710127, lng: 15.626223, name: "Volksschule Spielfeld", details: "Schlossgasse 3, 8472 Spielfeld\n📞 03453/2415\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.729505, lng: 15.628315, name: "Volksschule Straß", details: "Attemsallee 2b, 8472 Straß in Steiermark\n📞 03453/2415\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.81225, lng: 15.518386, name: "Volksschule Tillmitsch", details: "Schulweg 1, 8434 Tillmitsch\n📞 03452/82250\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.883757, lng: 15.517823, name: "Volksschule Wildon", details: "Alte Reichsstraße 3b, 8410 Wildon\n📞 03182/7100\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.843368, lng: 15.655929, name: "Volksschule Wolfsberg im Schwarzautal", details: "Wolfsberg im Schwarzautal 16, 8421 Schwarzautal\n📞 03184/2209\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.779203, lng: 15.534427, name: "BHAK/BHAS Leibnitz", details: "Klostergasse 18, 8430 Leibnitz\n📞 05/0248028-0\n🎓 BHS/Berufsschule", color: "#059669" },
  { lat: 46.76543, lng: 15.554394, name: "Volksschule Wagna", details: "Gemeindehausstraße 7, 8435 Wagna\n📞 03452/84624\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.801213, lng: 15.541187, name: "HTBLA Kaindorf", details: "Kaindorf, Grazer Straße 202, 8430 Leibnitz\n📞 05/0248067\n🎓 BHS/Berufsschule", color: "#059669" },
  { lat: 46.771292, lng: 15.548576, name: "de La Tour Schule Sonnenhaus Leibnitz", details: "Wagnastraße 43a, 8430 Leibnitz\n📞 0699/1330-7351\n🎓 Privatschule (Statutschule)", color: "#6b7280" },
  { lat: 46.754497, lng: 15.722232, name: "Volksschule Weinburg am Saßbach", details: "Weinburg am Saßbach 55, 8481 Sankt Veit in der Südsteiermark\n📞 0699/15821320\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.713181, lng: 15.695361, name: "Volksschule Lichendorf", details: "Schulweg 9, 8473 Lichendorf\n📞 03453/2415\n🎓 Volksschule", color: "#f59e0b" },
  { lat: 46.854995, lng: 15.530028, name: "Musikschule Lebring-St. Margarethen", details: "Bahnhofstraße 24, 8403 Lebring-Sankt Margarethen\n📞 0650/3039076\n🎓 Musikschule", color: "#ec4899" },
  { lat: 46.777628, lng: 15.542633, name: "Franz-Koringer-Musikschule Leibnitz", details: "Wagnastraße 9, 8430 Leibnitz\n📞 03452/82601\n🎓 Musikschule", color: "#ec4899" },
  { lat: 46.777672, lng: 15.543078, name: "Caritas-Schule für Sozialbetreuungsberufe Leibnitz", details: "Wagnastraße 7, 8430 Leibnitz\n📞 0316/8015-660\n🎓 BHS/Berufsschule", color: "#059669" },
  { lat: 46.884091, lng: 15.518424, name: "Musikschule Wildon", details: "Alte Reichsstraße 3, 8410 Wildon\n📞 03182/2772\n🎓 Musikschule", color: "#ec4899" },
  { lat: 46.95483, lng: 15.587443, name: "Musikschule Heiligenkreuz am Waasen", details: "Marktplatz 2, 8081 Heiligenkreuz am Waasen\n📞 0664/3332622\n🎓 Musikschule", color: "#ec4899" },
  { lat: 46.843368, lng: 15.656129, name: "Musikschule Wolfsberg", details: "Wolfsberg 16, 8421 Schwarzautal\n📞 0664/5866330\n🎓 Musikschule", color: "#ec4899" },
  { lat: 46.875642, lng: 15.575861, name: "Musikschule St. Georgen an der Stiefing", details: "Stiefing 115, 8413 Sankt Georgen an der Stiefing\n📞 0650/3039076\n🎓 Musikschule", color: "#ec4899" },
  { lat: 46.871471, lng: 15.45271, name: "Musikschule Hengsberg", details: "Hengsberg 37, 8411 Hengsberg\n📞 0664/1350776\n🎓 Musikschule", color: "#ec4899" },
  { lat: 46.72506, lng: 15.584161, name: "Musikschule Südsteiermark", details: "Marktplatz 26a, 8461 Ehrenhausen an der Weinstraße\n📞 0664/3332622\n🎓 Musikschule", color: "#ec4899" },
  { lat: 46.779156, lng: 15.513048, name: "Land- und forstwirtschaftliche Fachschule Silberberg", details: "Silberberg 1, 8430 Leibnitz\n📞 03452/82339-11\n🎓 BHS/Berufsschule", color: "#059669" },
  { lat: 46.893898, lng: 15.558968, name: "Fachschule für Land- und Ernährungswirtschaft Neudorf", details: "Neudorf 17, 8410 Wildon\n📞 03182/2391\n🎓 BHS/Berufsschule", color: "#059669" },
];

export const seniorenheime: Poi[] = [
  { lat: 46.67492, lng: 15.39958, name: "adcura Schloss Arnfels Seniorenwohnen", details: "Hardegger Straße 1, 8454 Arnfels\n📞 03455/8151\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.716101, lng: 15.393995, name: "Pflegeheim Schupanez", details: "Harla 10, 8453 St. Johann im Saggautal\n📞 0043 (3456) 37 55\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.816204, lng: 15.5483, name: "Betreuungsheim Neutillmitsch-Gralla", details: "Grazerstraße 74, 8434 Tillmitsch\n📞 03452/83325\n🏥 Pflegeheim, zugleich Pflegeanstalt für chronisch psychisch Kranke", color: "#2563eb" },
  { lat: 46.666521, lng: 15.475514, name: "Seniorenpflegeheim am Rosenberg", details: "Fötschach 160, 8463 Leutschach\n📞 03454/59988\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.911855, lng: 15.55511, name: "Gepflegt Wohnen Allerheiligen bei Wildon", details: "Allerheiligen bei Wildon 182, 8412 Allerheiligen bei Wildon\n📞 03182/626180\n🏠 Pflegeheim\n(Lage ungefähr)", color: "#2563eb" },
  { lat: 46.717793, lng: 15.549492, name: "Gepflegt Wohnen Gamlitz", details: "Schattengasse 489, 8462 Gamlitz\n📞 03453/941580\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.791457, lng: 15.532428, name: "Haus der Senioren - Vicujnik", details: "Arnfelser Straße 39, 8430 Leibnitz\n📞 03452/76267\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.731912, lng: 15.449898, name: "KM Pflegebetrieb Großklein", details: "Großklein 117, 8452 Großklein\n📞 03456/22424\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.884436, lng: 15.504712, name: "Seniorenhaus Kornhuber", details: "Oberer Markt 135, 8410 Wildon\n📞 03182/49303\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.826884, lng: 15.415479, name: "Pflege- und Betreuungszentrum Krottmaier", details: "Lamperstätten 8, 8505 St. Nikolai im Sausal\n📞 03185/2336\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.789916, lng: 15.540591, name: "Seniorenhaus Leitner", details: "Baderstraße 6, 8430 Leibnitz\n📞 03452/71913\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.817252, lng: 15.555974, name: "Mavida Residence Gralla", details: "Schulstraße 27, 8431 Gralla\n📞 +43 3452 82 400\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.779992, lng: 15.544479, name: "Mavida Residence Leibnitz", details: "Türkengasse 5, 8430 Leibnitz\n📞 03452/76565\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.959247, lng: 15.584298, name: "Mavida Residence Heiligenkreuz", details: "Grazer Straße 21, 8081 Heiligenkreuz am Waasen\n📞 03134/6101\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.813027, lng: 15.401523, name: "Akazienhof", details: "Neudorf im Sausal 79, 8521 Wettmannstätten\n📞 03185/8728\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.68188, lng: 15.313072, name: "Pflegeheim Schmithausen", details: "Kleinwuggitz 99, 8455 Oberhaag\n📞 03455/6058\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.762723, lng: 15.485653, name: "Schutzengel Pflegezentrum", details: "Wehrstegweg 30, 8451 Heimschuh\n📞 03452/74028\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.751494, lng: 15.626651, name: "SeneCura Sozialzentrum St. Veit in der Südsteiermark", details: "Otto Habsburg Weg 2, 8423 St. Veit am Vogau\n📞 03453/20170\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.887482, lng: 15.528303, name: "SeneCura Sozialzentrum Wildon", details: "Herrandstraße 2a, 8410 Wildon\n📞 03182/2002\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.880063, lng: 15.656439, name: "SeneCura Pflegezentrum Schwarzau", details: "Schwarzau 51a, 8421 Wolfsberg im Schwarzautal\n📞 +43 3184 303 02\n🏠 Pflegeheim\n(Lage ungefähr)", color: "#2563eb" },
  { lat: 46.818022, lng: 15.515105, name: "Senioren-Zentrum Tillmitsch", details: "Laßnitzweg 3, 8434 Tillmitsch\n📞 03452 73858\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.768913, lng: 15.557627, name: "Seniorenzentrum Wagna", details: "Metlika Straße 9, 8435 Wagna\n📞 +43 (3452) 71170\n🏠 Pflegeheim", color: "#2563eb" },
  { lat: 46.784252, lng: 15.539281, name: "Betreutes Wohnen Leibnitz, Grazergasse 24", details: "Grazergasse 24, 8430 Leibnitz\n📞 03452/82423 (Gemeindeamt)\n🏠 Betreutes Wohnen für Senioren, kein Pflegeheim", color: "#16a34a" },
  { lat: 46.776721, lng: 15.543316, name: "Betreutes Wohnen Leibnitz, Wagnastraße 13", details: "Wagnastraße 13, 8430 Leibnitz\n📞 03452/82423 (Gemeindeamt)\n🏠 Betreutes Wohnen für Senioren, kein Pflegeheim", color: "#16a34a" },
  { lat: 46.778179, lng: 15.54498, name: "Betreutes Wohnen Leibnitz, Emmerich Assmann Gasse 6", details: "Emmerich Assmann Gasse 6, 8430 Leibnitz\n📞 03452/82423 (Gemeindeamt)\n🏠 Betreutes Wohnen für Senioren, kein Pflegeheim", color: "#16a34a" },
  { lat: 46.793177, lng: 15.53718, name: "Betreutes Wohnen Kaindorf an der Sulm, Schöglerstraße 2", details: "Schöglerstraße 2, 8430 Kaindorf an der Sulm\n📞 03452/82423 (Gemeindeamt)\n🏠 Betreutes Wohnen für Senioren, kein Pflegeheim", color: "#16a34a" },
  { lat: 46.791728, lng: 15.54117, name: "Betreutes Wohnen Kaindorf an der Sulm, Anton-Konrad-Straße 1", details: "Anton-Konrad-Straße 1, 8430 Kaindorf an der Sulm\n📞 03452/82423 (Gemeindeamt)\n🏠 Betreutes Wohnen für Senioren, kein Pflegeheim", color: "#16a34a" },
  { lat: 46.726269, lng: 15.626221, name: "Betreutes Wohnen Straß, Skudierallee 1", details: "Skudierallee 1, 8472 Straß in Steiermark\n📞 03453/2509 (Gemeindeamt)\n🏠 Betreutes Wohnen für Senioren, kein Pflegeheim", color: "#16a34a" },
  { lat: 46.815705, lng: 15.557538, name: "Betreutes Wohnen Gralla, Schulstraße 21", details: "Schulstraße 21, 8431 Gralla\n📞 03452/82628 (Gemeindeamt)\n🏠 Betreutes Wohnen für Senioren, kein Pflegeheim\n(Lage ungefähr)", color: "#16a34a" },
  { lat: 46.664476, lng: 15.470722, name: "Betreutes Wohnen Leutschach, Schillerplatz 1", details: "Schillerplatz 1, 8463 Leutschach an der Weinstraße\n📞 03454/70600 (Gemeindeamt)\n🏠 Betreutes Wohnen für Senioren, kein Pflegeheim", color: "#16a34a" },
  { lat: 46.725313, lng: 15.585491, name: "Betreutes Wohnen Ehrenhausen, Hauptstraße 30a", details: "Hauptstraße 30a, 8461 Ehrenhausen an der Weinstraße\n📞 03453/2507 (Gemeindeamt)\n🏠 Betreutes Wohnen für Senioren, kein Pflegeheim\n(Lage ungefähr)", color: "#16a34a" },
];

export const spitaeler: Poi[] = [
  { lat: 46.769828, lng: 15.558412, name: "LKH Südweststeiermark, Standort Wagna", details: "Pelzmannstraße 18, 8435 Wagna\n📞 03452/701-0\n🏥 Öffentlich (KAGes)", color: "#dc2626" },
];

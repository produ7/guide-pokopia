// ============ GUIDE POKÉMON POKOPIA — panneau JS de CodePen ============
// Données : Habitadex (209 habitats) compilé depuis les guides fans FR (ActuGaming, Poképédia).
// Un * après un nom = Pokémon exclusif à Ville-Nouvelle.

const HAB_RAW = `
001|Hautes herbes vertes|4 Herbe verte|Bulbizarre,Carapuce,Racaillou*,Salamèche,Mystherbe
002|Hautes herbes sous un arbre|1 Grand arbre + 4 Herbe verte|Insécateur,Cizayox*,Scarabrute,Chétiflor,Rongourmand*,Scarhino
003|Hautes herbes près d'un rocher|4 Herbe verte + 1 Grosse pierre|Charpenti,Machoc,Ouvrifier
004|Hautes herbes riveraines|4 Herbe verte + 2 Étendue d'eau|Carapuce,Colimucus,Tortank,Nigosier,Carabaffe
005|Hautes herbes en bord de mer|4 Herbe verte + 2 Eau de mer|Ramoloss,Flagadoss,Roigada
006|Hautes herbes en altitude|4 Herbe verte + 1 Lieu en altitude|Roucool,Roucoups,Hoothoot,Noarfang
007|Hautes herbes éclairées|4 Herbe au choix + 1 Éclairage au choix|Mimitoss,Aéromite
008|Joli parterre de fleurs|4 Carré de fleurs sauvages|Roucool,Apitrini,Évoli,Hoothoot,Magby*,Roucoups
009|Parterre de fleurs sous un arbre|1 Arbre à Baies + 4 Carré de fleurs sauvages|Mucuscule,Cacturne,Lucanon*
010|Parterre de fleurs riveraines|4 Carré de fleurs sauvages + 2 Étendue d'eau|Muciole,Lumivole
011|Champ de fleurs|8 Carré de fleurs sauvages|Apireine,Herbizarre,Florizarre
012|Parterre de fleurs en altitude|4 Carré de fleurs sauvages + 1 Lieu en altitude|Paras,Parasect
013|Pierre tombale bordée de fleurs|1 Tombe + 4 Carré de fleurs sauvages|Osselait,Ossatueur
014|Jardin fleuri|4 Buisson au choix + 4 Carré de fleurs sauvages|Paras,Parasect
015|Potager de légumes frais|8 Culture au choix|Rototaupe,Brindibou*,Minotaupe
016|Zone de courants d'air chaud|3 Feu de camp|Baudrive
017|Aire de camping|1 Feu de camp + 1 Table sur paille + 1 Siège en paille|Reptincel
018|Cascade propice à l'entraînement|1 Siège + 2 Étendue d'eau + 1 Cascade|Debugant
019|Coin collation|1 Siège + 1 Table + 1 Plat|Gloupti
020|Coin pique-nique|2 Siège + 1 Table + 1 Panier de pique-nique|Pichu,Pikachu
021|Table fleurie|1 Siège + 1 Table + 1 Vase uniflore|Boustiflor,Empiflor
022|Banc près de buissons|1 Banc ou canapé + 2 Buisson|Bulbizarre,Herbizarre
023|Banc éclairé|1 Banc ou canapé + 1 Lampadaire éclairé|Mimitoss,Aéromite
024|Coin post-entraînement|1 Siège + 1 Sac de frappe|Tygnon
025|Infirmerie|1 Siège + 1 Table + 1 Trousse de premiers soins|Kicklee
026|Infirmerie de salle de sport|1 Table + 1 Sac de frappe + 1 Trousse de premiers soins|Kapoera
027|Panneau directionnel|1 Panneau fléché + 3 Chemin en bois|Sancoki
028|Porte-bagages imposant|1 Charrette + 2 Caisse en bois|Forgerette,Ouvrifier,Forgella*
029|Scierie|1 Tabouret en rondin + 1 Table en rondins + 1 Charrette + 1 Souche|Coupenotte,Incisache,Tranchodon
030|Lit avec peluche|1 Lit + 1 Peluche|Baudrive,Flagadoss,Goinfrex,Roigada
031|Lit éclairé d'une lumière douce|1 Lit + 1 Table + 1 Bougie fine|Hoothoot,Noarfang
032|Pierre tombale avec offrande|1 Tombe + 1 Plat + 2 Bougie fine|Funécire,Mélancolux
033|Pierre tombale sinistre avec offrande|1 Tombe + 1 Plat + 2 Bougie inquiétante|Funécire,Mélancolux,Lugularbre
034|Coin détente Leveinard|6 Buisson au choix + 1 Arbuste Leveinard + 1 Banc ou canapé|Rafflesia,Joliflor
035|Espace parfum et lumière|1 Vase carnivore + 1 Lampe champignon + 1 Plat|Boustiflor,Empiflor
036|Espace jeux aquatiques à l'ombre|1 Lit gonflable + 2 Étendue d'eau + 1 Parasol de plage|Tortank
037|Hautes herbes sèches|1 Pierre sèche + 4 Herbe verte desséchée|Onix
038|Réserve industrielle|1 Lampadaire éclairé + 1 Baril + 1 Panneau de contrôle + 1 Câbles emmêlés|Magnéti
039|Coin festin pour pioupiou|1 Nichoir en bois + 1 Paniers à Baies|Roucarnage
040|Camp rempli de délicieuses baies|2 Morphe-météo (Soleil) + 1 Paniers à Baies + 1 Grand feu de camp + 1 Lieu en altitude|Dracaufeu
041|Lieu de rituel Danse Pluie|2 Morphe-météo (Pluie) + 1 Plat|Mucuscule
042|Lieu de rituel Zénith|2 Morphe-météo (Soleil) + 1 Plat|Cacnea
043|Coin trésors du Professeur|1 Trésors du Professeur + 1 Lit + 4 Grand objet perdu|Bouldeneu
044|Coin chaleureux en rondins|1 Tabouret en rondin + 1 Table en rondins + 1 Lit en rondins|Coupenotte,Incisache,Tranchodon
045|Assortiment de meubles Baie|1 Chaise Baie + 1 Table Baie + 1 Lit Baie + 1 Lampe de chevet Baie alimentée|Muplodocus
046|Terrasse fleurie|4 Carré de fleurs sauvages + 4 Lampe de jardin alimentée + 1 Chaise de jardin + 1 Table de jardin|Florizarre
047|Ronflex endormi sous un arbre|1 Grand arbre + 1 Lit Ronflex|Goinfrex,Ronflex*
048|Salon antique|1 Armoire + 1 Coiffeuse + 1 Lit + 1 Chaise (antiques)|Smogogo*,Ronflex*
049|Amas de Poké Balls|1 Canapé + 1 Table + 1 Lit Poké Ball + 1 Lampe néon éclairée|Saquedeneu*
050|Hautes herbes jaunes|4 Herbe jaune|Mimigal,Larvibule,Migalos
051|Hautes herbes jaunes sous un arbre|1 Grand arbre + 4 Herbe jaune|Nosferapti,Nosferalto,Makuhita,Hariyama
052|Hautes herbes jaunes en altitude|4 Herbe jaune + 1 Lieu en altitude|Goélise,Bekipan,Nostenfer
053|Hautes herbes jaunes riveraines|4 Herbe jaune + 2 Étendue d'eau|Azurill,Marill,Tiplouf,Prinplouf
054|Hautes herbes des marais|4 Herbe jaune + 2 Eau boueuse|Axoloto,Terraiste
055|Distributeur dans les hautes herbes|1 Distributeur de boissons alimenté + 4 Herbe jaune|Wattouat
056|Parterre de fleurs rafraîchissantes|4 Carré de fleurs maritimes|Pohm,Zorua,Zoroark
057|Espace tropical|1 Grand palmier + 4 Carré de fleurs maritimes|Ortide,Noeunoeuf,Noadkoko
058|Parterre de fleurs venteux|1 Aérogénérateur + 4 Carré de fleurs maritimes|Goélise,Bekipan
059|Chaise de plage sous un arbre|1 Grand palmier + 1 Chaise de plage|Noeunoeuf,Noadkoko
060|Littoral tropical|1 Grand palmier + 4 Buisson au choix + 2 Eau de mer|Lokhlass
061|Coin sieste|1 Boîte en carton + 1 Lit en paille|Miaouss
062|Zone en pagaille|1 Boîte en carton + 2 Divertissement au choix|Caninos,Azurill
063|Décharge|1 Poubelle + 1 Sac-poubelle + 1 Panneau|Miamiasme,Smogogo*,Smogo,Miasmax
064|Coin poubelles|4 Poubelle au choix|Magnéton,Élektek
065|Dépotoir|1 Poteau électrique + 1 Sac-poubelle|Nostenfer
066|Banc de parc|1 Poubelle + 1 Banc ou canapé|Nosferapti,Voltorbe,Électrode
067|Coin grosse faim|1 Siège + 1 Table + 1 Chevalet en ardoise + 1 Plat|Pohmotte,Pohm
068|Chariot de service|2 Fauteuil chic + 1 Vase uniflore + 1 Plat + 1 Table chic + 1 Chariot|Pingoléon
069|Coin collation pour pioupiou|1 Nichoir en bois + 1 Plat + 1 Table|Poussifeu,Braségali
070|Minicafé|2 Siège + 2 Comptoir + 1 Chevalet en ardoise + 1 Plante en pot + 1 Tasse|Pohmotte,Pohmarmotte
071|Coin plage|1 Chaise de plage + 1 Guéridon + 1 Parasol de plage|Nigirigon
072|Scène sous les projecteurs|1 Scène portative + 2 Projecteur|Élektek,Élekable
073|Zone piégée|2 Ballon de baudruche + 1 Boîte à surprise|Spectrum,Zoroark,Ectoplasma
074|Espace de festivités nocturnes|2 Ballon de baudruche + 1 Panneau Raichu|Lainergie
075|Espace d'essayage|1 Armoire + 1 Grand miroir|Chinchidou
076|Coiffeuse à l'abri des regards|2 Séparation + 1 Coiffeuse + 1 Armoire|Chinchidou,Pashmilla
077|Espace pour le tricot|1 Siège + 1 Nécessaire à tricot + 1 Table|Wattouat,Lainergie
078|Douche de bains thermaux|1 Douche + 1 Siège + 2 Eau de source|Psykokwak,Akwakwak
079|Coin repas balnéaire|1 Grand palmier + 1 Plat + 1 Siège + 1 Feu de camp|Caninos,Poussifeu,Galifeu
080|Chariot chargé d'affaires|1 Charrette + 2 Boîte en carton|Canarticho,Makuhita,Hariyama
081|Coin sommeil réparateur|1 Lit + 1 Trousse de premiers soins + 1 Commode style naturel|Leveinard,Pikachu
082|Lit avec réveil|1 Lit + 1 Réveil + 1 Table|Ptiravi
083|Distributeur avec banc|1 Distributeur de boissons alimenté + 1 Banc ou canapé|Larvibule,Chrysapile
084|Distributeur avec poubelle|1 Distributeur de boissons alimenté + 1 Poubelle|Élekid,Élekable
085|Petite salle d'arcade|1 Borne d'arcade alimentée + 1 Siège + 1 Machine à coup de poing|Magnéton,Magnézone
086|Coin hydrogénérateur|1 Hydrogénérateur + 2 Étendue d'eau + 1 Cascade|Prinplouf,Pingoléon
087|Coin pyrogénérateur|1 Baril + 1 Pyrogénérateur|Galifeu,Braségali
088|Jetée|1 Lampadaire alimenté + 2 Eau de mer + 4 Ponton|Marill,Azumarill
089|Bibliothèque inquiétante|1 Bibliothèque + 1 Table style naturel + 1 Canapé chic + 1 Bougie fine|Fantominus,Spectrum
090|Pont de navire|2 Tonneau + 1 Barre de bateau + 2 Canon|Voltorbe,Électrode
091|Caisse enregistreuse|2 Table + 1 Caisse alimentée|Miaouss,Nanméouïe,Ptiravi,Mysdibule
092|Petit atelier|1 Siège + 1 Toile|Queulorior
093|Autel d'offrande gourmande|1 Plateau à offrandes|Ronflex moussu
094|Espace Pikachu|1 Canapé Pikachu + 1 Peluche Pikachu|Mimiqui
095|Espace ravissant|Canapé + Lampe alimentée + Coiffeuse + Table + Lit (gamme mimi)|Leuphorie
096|Station balnéaire|Canapé + Hamac + Table + Lampe alimentée (gamme balnéaire)|Absol
097|Salon style naturel|Lampe + Table + Canapé + Lit (style naturel)|Pharamp
098|Hautes herbes rouges|4 Herbe rouge|Flambino,Riolu,Noeunoeuf,Crikzik,Mélokrik
099|Hautes herbes rouges sous un arbre|1 Grand arbre + 4 Herbe rouge|Taupiqueur,Triopikeur,Manzaï,Simularbre
100|Hautes herbes avec rocher et sapin|1 Arbre pointu + 4 Herbe rouge + 1 Grosse pierre|Efflèche,Archéduc
101|Hautes herbes rouges riveraines|4 Herbe rouge + 2 Étendue d'eau|Nénupiot,Lombre
102|Hautes herbes rouges en altitude|4 Herbe rouge + 1 Lieu en altitude|Cornèbre,Pijako,Corboss
103|Coin d'entraînement en hautes herbes|4 Herbe rouge + 2 Sac de sable|Machopeur,Mackogneur
104|Parterre de fleurs splendides|4 Carré de fleurs des collines|Mélo,Pâtachiot,Mélodelfe,Mélofée,Briochien
105|Fleurs splendides sous un arbre|1 Arbre pointu + 4 Carré de fleurs des collines|Cornèbre,Pyronille,Pyrax
106|Fleurs splendides riveraines|4 Carré de fleurs des collines + 2 Étendue d'eau|Abo,Arbok,Trapaud
107|Scène souche bordée de fleurs|4 Carré de fleurs des collines + 2 Lampe champignon + 1 Souche|Toudoudou,Rondoudou,Tarpaud
108|Espace de travail agricole|1 Brouette + 4 Culture au choix|Tyranocif
109|Étang avec plantes flottantes|4 Carré de lentilles d'eau + 2 Étendue d'eau|Nénupiot,Ludicolo
110|Coin moussu|4 Mousse|Embrylex,Tyranocif
111|Rocher couvert de mousse|4 Mousse + 1 Rocher moussu|Gravalanch,Grolem
112|Source chaude moussue|4 Mousse + 2 Eau de source|Chartor
113|Bain thermal naturel|1 Déversoir pour bassin + 2 Eau de source|Lapyro
114|Bain thermal vivifiant|1 Déversoir pour bassin + 1 Bassine + 2 Eau de source|Tarpaud
115|Lave brûlante|1 Rocher ardent + 2 Lave|Charbambin,Pyrax
116|Site d'extraction et de fusion|1 Fourneau + 1 Brouette + 1 Outils pour creuser|Magmar
117|Charpente métallique en travaux|1 Poutre en fer + 1 Sacs de sable + 1 Brouette + 1 Outils pour creuser|Steelix,Mackogneur
118|Rochers blancs inquiétants|1 Stalagmites + 4 Mousse + 1 Lanterne alimentée + 1 Caisse en bois|Germéclat,Floréclat
119|Coin casse-croûte dans la remise|1 Tonneau + 1 Caisse en bois + 1 Plat + 1 Lanterne alimentée|Taupiqueur,Germéclat,Floréclat
120|Table surprise culinaire|2 Banc ou canapé + 1 Grande table + 4 Assiette de fête|Avaltout
121|Four à pain parfaitement pétri|1 Four à pain + 2 Comptoir + 1 Plat|Pâtachiot,Briochien
122|Cuisinette|1 Comptoir + 1 Poêle + 1 Cuisinière + 1 Évier|Maganon
123|Table festive|1 Gobelets de fête + 1 Table de buffet + 1 Plat|Triopikeur,Simularbre
124|Coin défilement de photos|1 Gobelets de fête + 1 Tablette|Toxizap
125|Micro de récital de gazouillis|1 Micro sur pied + 1 Perchoir|Pijako,Corboss
126|Scène de récital|1 Enceinte + 1 Micro sur pied + 1 Scène portative alimentée|Rondoudou,Grodoudou
127|Espace d'entraînement en rythme|1 Sac de frappe + 1 Lecteur CD + 1 Table|Machopeur,Riolu,Lucario
128|Coin musique et lecture|1 Lecteur CD + 1 Porte-revue + 1 Étagère à CD|Crikzik,Mélokrik,Motisma
129|Minimusée|1 Grand objet perdu + 1 Piédestal + 3 Barrière|Mordudor,Arcanin
130|Vestiaire agréable|2 Casier de bureau + 1 Banc ou canapé + 1 Plante en pot + 1 Machine à coup de poing|Lapyro,Pyrobut
131|Monument en bronze|1 Buisson + 1 Panneau + 1 Statue de danse lunaire|Mélofée,Mélodelfe
132|Passage à niveau|1 Section de rails + 1 Barrière de passage à niveau|Wagomine,Charbi,Monthracite
133|Cuisine professionnelle|1 Cuisinière + 1 Table style naturel + 1 Planche à découper + 1 Évier + 1 Marmite élégante + 1 Plat|Rongrigou
134|Assortiment de meubles luxueux|Table + Canapé + Lit + Lampe (luxueux)|Gromago
135|Chambre en fer|1 Table en fer + 1 Tabouret en fer + 1 Lit en fer + 1 Lanterne|Monthracite
136|Zone de vie moderne|Lit + Tabouret + Bureau (industriels)|Archéduc
137|Hautes herbes roses|4 Herbe rose|Kraknoix,Skelénox,Libégon,Tylton,Vibraninf
138|Hautes herbes roses sous un arbre|1 Grand arbre + 4 Herbe rose|Poussacha,Fantyrm,Ymphect,Dispareptil
139|Hautes herbes roses riveraines|4 Herbe rose + 2 Étendue d'eau|Grenousse,Croâporal,Amphinobi
140|Hautes herbes roses en altitude|1 Lieu en altitude + 4 Herbe rose|Bleuseille,Fulgulairo,Zapétrel,Corvaillus
141|Cachette secrète avec tuyau|3 Tuyau + 4 Herbe au choix|Héricendre,Feurisson
142|Parterre de fleurs duveteuses|4 Carré de fleurs de Flotîles|Goupix,Minisange,Magirêve,Feuforêve,Feunard
143|Fleurs duveteuses sous un arbre|1 Grand arbre + 4 Carré de fleurs de Flotîles|Girafarig,Lianaja,Majaspic
144|Fleurs duveteuses riveraines|4 Carré de fleurs de Flotîles + 2 Étendue d'eau|Minidraco,Têtarte,Draco
145|Barque sur l'eau|1 Barque + 2 Étendue d'eau + 2 Carré de lentilles d'eau + 1 Lieu en altitude|Dracolosse
146|Cascade éclairée|2 Torche + 3 Étendue d'eau + 3 Pas japonais + 1 Cascade|Léviator
147|Jardin aux gazouillements|1 Nichoir en bois + 1 Buisson chic|Altaria
148|Salle de bain ordinaire|1 Douche + 1 Baignoire|Minidraco,Draco
149|Aire de repos pour les cyclistes|1 Distributeur de boissons + 1 Bicyclette|Terhal
150|Coin détente avec cheminée|1 Cheminée en pierre + 1 Banc ou canapé|Feurisson,Typhlosion
151|Coin débordant de pouvoirs psychiques|1 Coussin + 1 Boule de cristal|Abra,Alakazam
152|Table de divination|2 Siège + 1 Boule de cristal + 1 Table|Abra,Kadabra
153|Télévision au milieu des ordures|2 Sac-poubelle + 1 Télévision alimentée|Téraclope,Noctunoir
154|Dépôt d'ordures encombrantes|1 Poubelle + 1 Four à micro-ondes + 1 Pneus + 3 Poutre ou poteau en fer|Forgerette,Cheffelina
155|Salle d'interrogatoire en duo|1 Peluche Arcanin + 1 Bureau industriel + 1 Chaise pliable + 1 Lampe de bureau|Poussacha,Matourgeon
156|Plaque d'égout en travaux|1 Cône de chantier + 1 Plaque d'égout + 1 Outils pour creuser + 1 Tuyau en fer|Tartard,Corvaillus
157|Salle de bain étincelante|1 Porte-serviette + 1 Lavabo + 1 Miroir mural|M. Mime,Mime Jr.
158|Home cinéma|2 Enceinte + 1 Meuble bas + 1 Télévision alimentée|Magirêve
159|Espace d'étude|1 Bibliothèque + 1 Table + 1 Siège + 1 Pot à crayons|Tarsal,Kirlia
160|Salon rythmique|2 Enceinte + 1 Télévision alimentée + 4 Tapis musical|Sonistrelle,Bruyverne
161|Coin propreté|1 Baignoire + 1 Produits de nettoyage|Ptitard
162|Coiffeuse avec humidificateur|1 Coiffeuse + 1 Humidificateur d'air + 1 Siège|Kirlia,Gardevoir
163|Petite bibliothèque|1 Escabeau + 2 Bibliothèque + 1 Lumière + 1 Table|Gardevoir
164|Espace arcade|1 Borne d'arcade alimentée + 2 Siège|Porygon-Z
165|Aire de jeu|1 Toboggan + 1 Divertissement au choix|Vipélierre
166|Bureau de travail|1 Bureau d'entreprise + 1 Tasse + 1 Ordinateur portable + 1 Chaise de bureau|Porygon2
167|Réserve de bureau|1 Armoire de bureau + 1 Boîte en carton + 1 Escabeau|Feuforêve,Magirêve,Dispareptil,Lanssorien
168|Laboratoire improvisé|1 Équipement de laboratoire + 1 Microscope + 1 Documents|Alakazam
169|Bureau de recherches professoral|1 Tableau blanc + 1 Câbles emmêlés + 1 Table + 1 Ordinateur portable|Métang
170|Bureau de scientifique|2 Table + 1 Ordinateur alimenté + 1 Équipement de laboratoire|Porygon
171|Coin de lecture en libre-service|1 Journal + 1 Étagère à CD|Mime Jr.,Majaspic
172|Boîte à surprise intense|2 Projecteur alimenté + 1 Boîte à surprise + 1 Gros tambour|Miascarade
173|Interrupteur facétieux|1 Boîte à surprise + 1 Interrupteur au sol|Croâporal,Amphinobi
174|Passe-tête avec beau paysage|1 Passe-tête + 1 Lieu en altitude + 2 Projecteur alimenté|Posipi,Négapi
175|Parc à pneus|1 Toboggan + 1 Pneus + 2 Pneu récréatif|Dedenne
176|Marché en pleine nature|1 Grand arbre + 2 Table + 1 Grosse pierre + 1 Caisse alimentée|Raichu
177|Générateur de chantier|1 Pyrogénérateur + 1 Tuyaux en fer + 2 Échafaudage en fer|Bétochef
178|Salle d'entraînement de dojo|2 Rocher Force + 2 Rouleau mural|Tartard,Gallame
179|QG d'organisation malfaisante|2 Plante en pot + 1 Canapé luxueux + 1 Tableau Team Rocket|Persian
180|Neuf flammes|9 Feu de camp|Feunard
181|Collection de peluches|Peluches Arcanin + Dracolosse + Pikachu + Évoli|Baudrive,Grodrive
182|Assortiment de meubles gaming|Lit + Ordinateur + Chaise + Table + Frigo gaming (alimentés sauf la table)|Métalosse
183|Salon pop art|Table + Canapé + Lit (pop art)|Typhlosion
184|Coin de pêche|1 Canne à pêche + 1 Étendue d'eau + 1 Siège|Flagadoss,Roigada
185|Coin de pêche marin|1 Canne à pêche + 1 Eau de mer + 1 Siège|Magicarpe,Tritosor
186|Coin de pêche marécageux|1 Canne à pêche + 1 Eau boueuse + 1 Siège|Tadmorv,Grotadmorv,Terraiste
187|Coin de pêche en eaux thermales|1 Canne à pêche + 1 Eau de source + 1 Siège|Nénupiot,Lombre
188|Coin de pêche magmatique|1 Canne à pêche + 1 Siège + 1 Lave|Arcanin
189|Scène rock aiguë|1 Enceinte + 1 Guitare électrique + 1 Scène portative alimentée + 1 Micro sur pied|Salarsen
190|Scène rock grave|2 Enceinte + 1 Basse électrique + 1 Scène portative alimentée + 1 Micro sur pied|Salarsen
191|Autel de la rancœur guerrière|1 Piédestal + 2 Chemin de pierre + 1 Armure de la Rancune + 2 Braséro|Malvalame
192|Autel de la loyauté guerrière|1 Piédestal + 2 Chemin de pierre + 1 Armure de la Fortune + 2 Braséro|Carmadura
193|Spécimen de Fossile Aile|1 Piédestal + 5 pièces de Fossile Aile|Ptéra
194|Spécimen de Fossile Crâne|1 Piédestal + 1 Fossile Crâne|Kranidos
195|Spécimen de Fossile Coud'Boule|1 Piédestal + 3 pièces de Fossile Coud'Boule|Charkos
196|Spécimen de Fossile Armure|1 Piédestal + 1 Fossile Armure|Dinoclier
197|Spécimen de Fossile Bouclier|2 Piédestal + 3 pièces de Fossile Bouclier|Bastiodon
198|Spécimen de Fossile Mâchoire|1 Piédestal + 1 Fossile Mâchoire|Ptyranidur
199|Spécimen de Fossile Tyran|2 Piédestal + 4 pièces de Fossile Tyran|Rexillius
200|Spécimen de Fossile Nageoire|1 Piédestal + 1 Fossile Nageoire|Amagara
201|Spécimen de Fossile Toundra|1 Piédestal + 3 pièces de Fossile Toundra|Dragmara
202|Coin boisson glacée océan|1 Siège + 1 Table + 1 Soda à la glace|Aquali*
203|Coin frites électrisantes|1 Siège + 1 Pommes frites + 1 Table|Voltali*
204|Coin pizza épicée|1 Siège + 1 Pizza + 1 Table|Pyroli*
205|Coin mignardises|1 Siège + 1 Assortiment de mignardises + 1 Table|Mentali*
206|Coin biscuits au chocolat noir|1 Siège + 1 Biscuits au chocolat + 1 Table|Noctali*
207|Coin sandwichs végétariens|1 Siège + 1 Sandwichs + 1 Table|Phyllali*
208|Coin glace pilée|1 Siège + 1 Glace pilée + 1 Table|Givrali*
209|Coin gâteau adorable|1 Siège + 1 Gâteau ruban + 1 Table|Nymphali*
`;

// ---------- Catégories (couleur + icône des marqueurs) ----------
const CATS = [
  { id:"fossile", label:"🦴 Fossiles & autels", emoji:"🦴", color:"#a07c52", re:/fossile|autel de la|minimusée|monument/i },
  { id:"spectre", label:"👻 Spectral", emoji:"👻", color:"#8a6fc7", re:/tombe|inquiét|sinistre|piégée/i },
  { id:"feu", label:"🔥 Feu & lave", emoji:"🔥", color:"#e8743b", re:/feu|lave|flamme|pyro|fourneau|chaud|camping|cheminée/i },
  { id:"eau", label:"💧 Eau, plage & pêche", emoji:"💧", color:"#3b9ad9", re:/pêche|cascade|jetée|littoral|riverain|bord de mer|marais|étang|barque|thermal|source|plage|balnéaire|aquatique|navire|tropical|hydro/i },
  { id:"nature", label:"🌿 Herbes & fleurs", emoji:"🌿", color:"#5fae5b", re:/herbe|fleur|parterre|jardin|potager|mouss|agricole|arbre|venteux/i },
  { id:"food", label:"🍰 Gourmand", emoji:"🍰", color:"#e66f9a", re:/collation|pique-nique|festin|baies|grosse faim|café|repas|pizza|frites|gâteau|glace|biscuit|sandwich|mignardise|cuisin|four à pain|festive|culinaire|boisson|offrande gourmande/i },
  { id:"ville", label:"🏙️ Ville & industrie", emoji:"⚙️", color:"#7a8796", re:/poubelle|décharge|dépotoir|distributeur|industri|chantier|travaux|niveau|arcade|bureau|générateur|ordures|égout|laboratoire|caisse|scierie|porte-bagages|chariot|cyclistes|parc|panneau/i },
  { id:"maison", label:"🛋️ Maison & loisirs", emoji:"🛋️", color:"#d4a017", re:/./ }
];
const catOf = name => CATS.find(c => c.re.test(name));

// ---------- Parsing de l'Habitadex ----------
const HABS = HAB_RAW.trim().split("\n").map(l => {
  const [num, name, compo, pk] = l.split("|");
  const pokes = pk.split(",").map(p => ({ name: p.replace("*","").trim(), vn: p.includes("*") }));
  return { num, name, compo, pokes, cat: catOf(name) };
});
const HAB_BY_NUM = Object.fromEntries(HABS.map(h => [h.num, h]));
const habLabel = h => `${h.num} ${h.name}`;

// Index Pokémon -> habitats
const POKE_INDEX = {};
HABS.forEach(h => h.pokes.forEach(p => {
  (POKE_INDEX[p.name] ||= { name: p.name, vn: false, habs: [] });
  POKE_INDEX[p.name].habs.push(h.num);
  if (p.vn) POKE_INDEX[p.name].vn = true;
}));
const ALL_POKES = Object.keys(POKE_INDEX).sort((a,b) => a.localeCompare(b, "fr"));

// ---------- Zones ----------
const ZONES = [
  { id:"terrassec", name:"Terrassec", en:"Withered Wastelands", based:"Parmanie", chap:"Chapitre 1 — zone de départ",
    pal:["#e9d49a","#d8b46a","#c49a52","#9fd3e8"], head:"#c9963d",
    desc:"Plaines arides, grottes et côte. Il n'a pas plu depuis longtemps : ton objectif est de ramener l'humidité et la pluie.",
    meca:"Humidité : crée des sources et fais pleuvoir pour reverdir la zone.",
    moves:["Pistolet à O","Feuillage","Coupe","Éclate-Roc"], legend:["Kyogre","Mew"], crop:"Haricots",
    build:"Ta première maison et le Centre Pokémon à reconstruire.", tips:"Tu y rencontres les starters de Kanto. Le Kit de reconstruction du Centre Pokémon s'achète une fois la qualité d'environnement au niveau 3." },
  { id:"grisemer", name:"Grisemer", en:"Bleak Beach", based:"Carmin sur Mer", chap:"Chapitre 2",
    pal:["#b9bfc4","#8e979e","#6d757c","#4f6a7d"], head:"#5d6b78",
    desc:"Une plage plongée dans l'obscurité quelle que soit l'heure, avec les ruines de l'Océane (S.S. Anne).",
    meca:"Rétablir l'électricité avec l'aide de Pokémon de type Électrik pour ramener la lumière.",
    moves:["Surf","Camouflage","Relâche"], legend:["Raikou"], crop:"Tomates",
    build:"L'Océane (S.S. Anne), quête de Miaouss.", tips:"Débloquée en montant ton rang de Dresseur après la première quête principale." },
  { id:"collinangle", name:"Collinangle", en:"Rocky Ridges", based:"Argenta et le Mont Sélénite", chap:"Chapitre 3",
    pal:["#c98a62","#a5603f","#7d3f2a","#e06a3a"], head:"#9b4a2c",
    desc:"Montagne volcanique avec une mine qui s'enfonce profondément. On y trouve l'ancien Musée d'Argenta et ses fossiles.",
    meca:"Système d'humeur et de fêtes ; zone riche en minerais.",
    moves:["Force","Roulade"], legend:["Volcanion"], crop:"Blé",
    build:"Musée d'Argenta, mine.", tips:"Plein d'habitats exclusifs (fossiles !). Garde tes pièces de fossiles pour les Spécimens de l'Habitadex." },
  { id:"flotiles", name:"Flotîles-Millefeux", en:"Sparkling Skylands", based:"Céladopole et Safrania", chap:"Chapitre 4 — dernière zone de l'histoire",
    pal:["#f3e7ff","#d7c3f7","#b49ee6","#c9ecff"], head:"#8f74d6",
    desc:"La catastrophe a projeté le sol dans le ciel : une ville abandonnée éclatée en îles flottantes.",
    meca:"Vol plané entre les îles ; l'avancée se mesure en progression de construction.",
    moves:["Vol Plané","Cascade","Vol Magnétik"], legend:["Mewtwo"], crop:"Aucune",
    build:"Reconstruire le grand magasin de Céladopole.", tips:"Débloquée au rang Ultra, après les quêtes principales des trois autres zones." },
  { id:"villenouvelle", name:"Ville-Nouvelle", en:"Palette Town", based:"Bourg Palette", chap:"Zone libre / multijoueur",
    pal:["#cfeab5","#a6d98a","#7cc576","#9fd3e8"], head:"#4f9e57",
    desc:"Grand espace vierge où tu construis ce que tu veux, sans contrainte d'histoire. Sert aussi de carte pour les Îles-Nuages (jusqu'à 4 joueurs).",
    meca:"Bac à sable : construction libre et terraformage.",
    moves:[], legend:["Artikodin","Électhor","Sulfura","Lugia (dans le ciel)","Ho-Oh (dans le ciel)"], crop:"—",
    build:"Kits spéciaux des oiseaux légendaires (Chambre glaciale, Centrale abandonnée, Autel de la flamme).", tips:"Les habitats gourmands (202 à 209) y font venir Évoli et ses évolutions. Plusieurs Pokémon y sont exclusifs (★)." },
  { id:"fondsbulleux", name:"Fonds-Bulleux", en:"Bubbly Basin", based:"Azuria engloutie", chap:"Extension — pack 1 du Pass",
    pal:["#7fd0e6","#4fb2d3","#2b8db5","#1e5f86"], head:"#2b8db5",
    desc:"Nouvelle zone du premier pack du Pass d'extension, en grande partie sous l'eau. On y retrouve le Pont Pépite, la Caverne Azurée, l'Arène d'Azuria et la maison de Léo.",
    meca:"Exploration sous-marine.", moves:[], legend:[], crop:"—",
    build:"Pont Pépite, Caverne Azurée, Arène, maison de Léo.", tips:"Nécessite le Pass d'extension." }
];
const ZONE_BY_ID = Object.fromEntries(ZONES.map(z => [z.id, z]));

// ---------- Bases du jeu ----------
const BASICS = [
  { t:"🧬 Le principe", l:["Tu joues un Métamorph qui apprend les capacités des Pokémon qu'il rencontre.","Le but : reconstruire Kanto zone par zone.","Les Pokémon ne s'attrapent pas : ils viennent vivre dans tes habitats."] },
  { t:"🌿 Les habitats", l:["Un habitat = une combinaison d'objets précise (ex : 4 Herbe verte).","Après un moment, un Pokémon sauvage peut apparaître.","L'apparition dépend de la zone, de l'heure et de la météo.","Plus de 200 habitats : regarde l'onglet Habitadex !"] },
  { t:"📈 Niveau d'environnement", l:["Chaque Pokémon a un niveau de confort selon son habitat.","Le confort fait monter le niveau d'environnement de la zone.","Parle à un Pokémon : il te dit ce qui lui manque.","Plus le niveau monte, plus la boutique du PC propose de schémas et d'objets."] },
  { t:"🛠️ Les spécialités", l:["Chaque Pokémon a une ou deux spécialités (construction, culture, arrosage, électricité…).","Emmène-le avec toi pour qu'il t'aide sur le terrain.","Combo malin : Pokémon « désordre » + Pokémon « rangement » + une boîte commune = ressources récoltées automatiquement."] },
  { t:"✨ Astuces", l:["Inspecte les étincelles près des objets : elles donnent souvent un indice d'habitat.","Finis un habitat avant d'en commencer un autre pour ne pas gaspiller tes ressources.","Les Lunettes mystérieuses (boutique) permettent de visiter une Île-Nuage par son adresse."] },
  { t:"🏆 Progression", l:["Ton rang de Dresseur débloque les nouvelles zones.","Terrassec → Grisemer et Collinangle → Flotîles-Millefeux.","Ville-Nouvelle est ton terrain de jeu libre.","Utilise l'onglet Ma carte pour noter tes habitats et leurs habitants !"] }
];

// ---------- Sauvegarde ----------
const KEY = "pokopia-guide-v1";
let state = { zone:"terrassec", markers:[] };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) state = { ...state, ...s }; } catch(e) {}
function save(){
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
  catch(e){ toast("⚠️ Impossible d'enregistrer"); return false; }
}

// ---------- Utilitaires ----------
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,6);
function toast(msg){ const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 2400); }
function ownedPokes(){ const s = new Set(); state.markers.filter(m => m.kind !== "repere").forEach(m => m.pokes.forEach(p => s.add(norm(p)))); return s; }
function placedHabNums(){ const s = new Set(); state.markers.forEach(m => m.hab && s.add(m.hab)); return s; }
function findHab(text){
  if (!text) return null;
  const n = text.trim().match(/^(\d{1,3})/);
  if (n) return HAB_BY_NUM[n[1].padStart(3,"0")] || null;
  return HABS.find(h => norm(h.name) === norm(text)) || null;
}

// ---------- Onglets ----------
document.querySelectorAll("#tabs button").forEach(b => b.onclick = () => showTab(b.dataset.tab));
function showTab(id){
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("active", b.dataset.tab === id));
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.id === "tab-" + id));
  if (id === "carte") renderMap();
  if (id === "habitats") renderHabs();
  if (id === "pokedex") renderDex();
}

// ---------- Stats ----------
function renderStats(){
  const own = ownedPokes();
  const found = ALL_POKES.filter(p => own.has(norm(p))).length;
  $("#stats").innerHTML = `
    <div class="stat"><b>${state.markers.filter(m => m.kind !== "repere").length}</b><small>habitats placés</small></div>
    <div class="stat"><b>${placedHabNums().size}/${HABS.length}</b><small>types d'habitats</small></div>
    <div class="stat"><b>${found}/${ALL_POKES.length}</b><small>Pokémon chez moi</small></div>`;
}

// ---------- Bases & zones ----------
$("#basics").innerHTML = BASICS.map(b => `<div class="card"><h3>${b.t}</h3><ul>${b.l.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("");

function renderZones(){
  $("#zonesList").innerHTML = ZONES.map(z => {
    const n = state.markers.filter(m => m.zone === z.id && m.kind !== "repere").length;
    return `<div class="card zone-card">
      <div class="zone-head" style="background:${z.head}">
        <h3>${z.name}</h3><small>${z.en} · inspirée de ${z.based}</small>
      </div>
      <div class="zone-body">
        <p><span class="tag gold">${z.chap}</span> <span class="tag blue">📋 ${n} habitat(s) noté(s)</span></p>
        <p>${z.desc}</p>
        <dl>
          <dt>Objectif</dt><dd>${z.meca}</dd>
          <dt>À voir</dt><dd>${z.build}</dd>
          ${z.moves.length ? `<dt>Capacités</dt><dd>${z.moves.map(m => `<span class="tag">${m}</span>`).join("")}</dd>` : ""}
          ${z.legend.length ? `<dt>Légendaires</dt><dd>${z.legend.map(m => `<span class="tag gold">⭐ ${m}</span>`).join("")}</dd>` : ""}
          ${z.crop !== "—" ? `<dt>Culture</dt><dd>${z.crop}</dd>` : ""}
          <dt>Astuce</dt><dd>${z.tips}</dd>
        </dl>
        <p><button class="btn primary" onclick="openZoneMap('${z.id}')">📋 Voir mes habitats de ${z.name}</button></p>
      </div></div>`;
  }).join("");
}
function openZoneMap(id){ state.zone = id; save(); showTab("carte"); }

// ---------- Habitadex ----------
$("#habCat").innerHTML += CATS.map(c => `<option value="${c.id}">${c.label}</option>`).join("");
$("#habCount").textContent = `(${HABS.length} habitats)`;
["#habSearch","#habCat","#habMine"].forEach(s => $(s).addEventListener("input", renderHabs));

function pokeChip(p, own){
  return `<span class="pkchip ${own.has(norm(p.name)) ? "have" : ""} ${p.vn ? "vn" : ""}" title="${p.vn ? "Exclusif à Ville-Nouvelle" : ""}" onclick="showPoke('${esc(p.name).replace(/'/g,"\\'")}')">${esc(p.name)}</span>`;
}
function renderHabs(){
  const q = norm($("#habSearch").value), cat = $("#habCat").value, mine = $("#habMine").checked;
  const own = ownedPokes(), placed = placedHabNums();
  const list = HABS.filter(h =>
    (!cat || h.cat.id === cat) && (!mine || placed.has(h.num)) &&
    (!q || norm(h.num + " " + h.name + " " + h.compo + " " + h.pokes.map(p => p.name).join(" ")).includes(q)));
  $("#habList").innerHTML = list.map(h => {
    const count = state.markers.filter(m => m.hab === h.num && m.kind !== "repere").length;
    return `<div class="hab" style="--c:${h.cat.color}">
      <span class="num">${h.cat.emoji} N°${h.num}</span>
      <h4>${esc(h.name)}</h4>
      <div class="compo">🧱 ${esc(h.compo)}</div>
      <div class="pk">${h.pokes.map(p => pokeChip(p, own)).join("")}</div>
      ${count ? `<span class="placed">📋 Noté ${count} fois dans tes zones</span>` : ""}
      <button class="btn small" onclick="startAddWithHab('${h.num}')">➕ Ajouter à mes zones</button>
    </div>`;
  }).join("") || `<p class="hint">Aucun habitat ne correspond.</p>`;
}

// ---------- Pokédex ----------
["#dexSearch","#dexFilter"].forEach(s => $(s).addEventListener("input", renderDex));
function renderDex(){
  const q = norm($("#dexSearch").value), f = $("#dexFilter").value, own = ownedPokes();
  const list = ALL_POKES.filter(n => {
    const has = own.has(norm(n));
    return (!q || norm(n).includes(q)) && (f === "all" || (f === "found" ? has : !has));
  });
  const found = ALL_POKES.filter(n => own.has(norm(n))).length;
  $("#dexCount").textContent = `(${found} / ${ALL_POKES.length} chez toi)`;
  $("#dexList").innerHTML = list.map(n => {
    const p = POKE_INDEX[n], has = own.has(norm(n));
    return `<div class="mon ${has ? "have" : ""}" onclick="showPoke('${esc(n).replace(/'/g,"\\'")}')">
      <div class="ball">${has ? "✅" : "◓"}</div>
      <div><b>${esc(n)}${p.vn ? " ★" : ""}</b><small>${p.habs.length} habitat(s) : ${p.habs.slice(0,3).join(", ")}${p.habs.length > 3 ? "…" : ""}</small></div>
    </div>`;
  }).join("") || `<p class="hint">Aucun Pokémon trouvé.</p>`;
}

function showPoke(name){
  const p = POKE_INDEX[name];
  const where = state.markers.filter(m => m.kind !== "repere" && m.pokes.some(x => norm(x) === norm(name)));
  $("#infoBody").innerHTML = `
    <h3>${esc(name)} ${p?.vn ? `<span class="tag gold">★ Exclusif Ville-Nouvelle</span>` : ""}</h3>
    ${p ? `<p><b>Habitats où il peut apparaître :</b></p>
      <div class="cards" style="grid-template-columns:1fr">${p.habs.map(n => { const h = HAB_BY_NUM[n]; return `
        <div class="hab" style="--c:${h.cat.color}"><span class="num">${h.cat.emoji} N°${h.num}</span><h4>${esc(h.name)}</h4>
        <div class="compo">🧱 ${esc(h.compo)}</div>
        <button class="btn small" onclick="document.getElementById('infoDlg').close();startAddWithHab('${h.num}')">➕ Ajouter cet habitat</button></div>`; }).join("")}</div>`
      : `<p class="hint">Ce Pokémon n'est pas dans l'Habitadex de ce guide (légendaire, évènement ou nom perso).</p>`}
    <p><b>Dans tes zones :</b> ${where.length ? where.map(m => `<a href="#" onclick="event.preventDefault();document.getElementById('infoDlg').close();focusMarker('${m.id}')">${esc(markerTitle(m))} (${ZONE_BY_ID[m.zone]?.name})</a>`).join(", ") : "pas encore 😢"}</p>`;
  $("#infoDlg").showModal();
}

// ================== MES HABITATS PAR ZONE ==================
let pendingHab = null, editingId = null, draftPokes = [];
const isRep = m => m.kind === "repere";
const myHabs = () => state.markers.filter(m => !isRep(m));
function markerTitle(m){ return m.name || (m.hab ? HAB_BY_NUM[m.hab]?.name : "Habitat sans nom"); }

function renderZoneTabs(){
  $("#zoneTabs").innerHTML = ZONES.map(z => {
    const n = myHabs().filter(m => m.zone === z.id).length;
    return `<button class="ztab ${z.id === state.zone ? "active" : ""}" data-z="${z.id}" style="--zc:${z.head}">${z.name} <span>${n}</span></button>`;
  }).join("");
}
$("#zoneTabs").addEventListener("click", e => {
  const b = e.target.closest("[data-z]"); if (!b) return;
  state.zone = b.dataset.z; save(); renderMap();
});
function renderMap(){ renderZoneTabs(); renderMine(); renderStats(); }

function renderMine(){
  const z = ZONE_BY_ID[state.zone], q = norm($("#sideSearch").value), own = ownedPokes();
  $("#addZoneName").textContent = z.name;
  const all = myHabs().filter(m => m.zone === z.id);
  const list = all.filter(m => !q || norm(markerTitle(m) + " " + (m.hab || "") + " " + m.pokes.join(" ")).includes(q))
    .sort((a, b) => (a.hab || "999").localeCompare(b.hab || "999"));
  const nbPokes = new Set(all.flatMap(m => m.pokes.map(norm))).size;
  $("#zoneSummary").innerHTML = `<b>${z.name}</b> : ${all.length} habitat(s) · ${nbPokes} Pokémon différent(s)`;
  $("#mineList").innerHTML = list.map(m => {
    const h = m.hab && HAB_BY_NUM[m.hab], c = h ? h.cat : CATS.at(-1);
    return `<div class="hab mine" data-id="${m.id}" style="--c:${c.color}">
      <span class="num">${c.emoji} ${h ? "N°" + h.num : "Habitat perso"}</span>
      <h4>${esc(markerTitle(m))}</h4>
      ${m.name && h ? `<small class="hint">${esc(h.name)}</small>` : ""}
      ${h ? `<div class="compo">🧱 ${esc(h.compo)}</div>` : ""}
      <div class="pk">${m.pokes.length ? m.pokes.map(p => `<span class="pkchip have" onclick="showPoke('${esc(p).replace(/'/g, "\\'")}')">${esc(p)}</span>`).join("") : `<small class="hint">Aucun Pokémon noté</small>`}</div>
      ${m.note ? `<div class="note">📝 ${esc(m.note)}</div>` : ""}
      <button class="btn small" data-edit="${m.id}">✏️ Modifier</button>
    </div>`;
  }).join("") || `<p class="hint">Aucun habitat noté dans ${z.name}. Clique sur « ➕ Ajouter un habitat » !</p>`;
}
$("#sideSearch").addEventListener("input", renderMine);
$("#mineList").addEventListener("click", e => { const b = e.target.closest("[data-edit]"); if (b) openMarker(b.dataset.edit); });
$("#addBtn").onclick = () => openMarker(null);

function startAddWithHab(num){ showTab("carte"); pendingHab = num; openMarker(null); }
function focusMarker(id){
  const m = state.markers.find(x => x.id === id); if (!m) return;
  state.zone = m.zone; save(); renderMap(); showTab("carte");
  requestAnimationFrame(() => {
    const el = document.querySelector(`.mine[data-id="${id}"]`);
    if (el){ el.scrollIntoView({ behavior:"smooth", block:"center" }); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  });
}

// ----- Fenêtre d'ajout / modification -----
$("#fZone").innerHTML = ZONES.map(z => `<option value="${z.id}">${z.name}</option>`).join("");
$("#habDatalist").innerHTML = HABS.map(h => `<option value="${esc(habLabel(h))}">`).join("");
$("#pokeDatalist").innerHTML = ALL_POKES.map(p => `<option value="${esc(p)}">`).join("");

function openMarker(id){
  editingId = id;
  const m = id ? state.markers.find(x => x.id === id) : null;
  $("#dlgTitle").textContent = m ? "Modifier l'habitat" : "Nouvel habitat";
  $("#fZone").value = m ? m.zone : state.zone;
  const hab = m ? m.hab : pendingHab;
  $("#fHab").value = hab ? habLabel(HAB_BY_NUM[hab]) : "";
  $("#fName").value = m?.name || "";
  $("#fNote").value = m?.note || "";
  $("#fPoke").value = "";
  draftPokes = m ? [...m.pokes] : [];
  $("#dlgDelete").style.display = m ? "" : "none";
  updateHabInfo(); renderChips();
  $("#markerDlg").showModal();
}
function updateHabInfo(){
  const h = findHab($("#fHab").value);
  $("#fHabInfo").innerHTML = h ? `${h.cat.emoji} <b>N°${h.num}</b> · 🧱 ${esc(h.compo)}` : "";
  const sugg = h ? h.pokes.filter(p => !draftPokes.some(d => norm(d) === norm(p.name))) : [];
  $("#fSuggest").innerHTML = sugg.length ? `<small style="width:100%;color:var(--muted)">Pokémon possibles ici (clique pour ajouter) :</small>` +
    sugg.map(p => `<span class="pkchip ${p.vn ? "vn" : ""}" data-p="${esc(p.name)}">${esc(p.name)}</span>`).join("") : "";
}
function renderChips(){
  $("#fPokes").innerHTML = draftPokes.map((p, i) => `<span class="chip">${esc(p)}<button type="button" data-i="${i}" title="Retirer">✕</button></span>`).join("");
}
function addDraftPoke(name){
  name = name.trim(); if (!name) return;
  const known = ALL_POKES.find(p => norm(p) === norm(name));
  name = known || name.charAt(0).toUpperCase() + name.slice(1);
  if (!draftPokes.some(d => norm(d) === norm(name))) draftPokes.push(name);
  $("#fPoke").value = ""; renderChips(); updateHabInfo();
}
$("#fHab").addEventListener("input", updateHabInfo);
$("#fPokeAdd").onclick = () => addDraftPoke($("#fPoke").value);
$("#fPoke").addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); addDraftPoke($("#fPoke").value); } });
$("#fSuggest").addEventListener("click", e => { const c = e.target.closest("[data-p]"); if (c) addDraftPoke(c.dataset.p); });
$("#fPokes").addEventListener("click", e => { const b = e.target.closest("button[data-i]"); if (b){ draftPokes.splice(+b.dataset.i, 1); renderChips(); updateHabInfo(); } });
$("#dlgCancel").onclick = () => { pendingHab = null; $("#markerDlg").close(); };

$("#markerForm").addEventListener("submit", e => {
  e.preventDefault();
  if ($("#fPoke").value.trim()) addDraftPoke($("#fPoke").value);
  const h = findHab($("#fHab").value);
  if ($("#fHab").value.trim() && !h && !$("#fName").value.trim()) $("#fName").value = $("#fHab").value.trim();
  if (!h && !$("#fName").value.trim()){ toast("Choisis un habitat ou donne-lui un nom"); return; }
  const data = { zone: $("#fZone").value, hab: h ? h.num : null, name: $("#fName").value.trim(), pokes: draftPokes, note: $("#fNote").value.trim() };
  if (editingId){ Object.assign(state.markers.find(m => m.id === editingId), data); toast("✅ Habitat mis à jour"); }
  else { state.markers.push({ id: uid(), ...data, date: Date.now() }); toast("🌱 Habitat ajouté !"); }
  state.zone = data.zone; pendingHab = null;
  save(); $("#markerDlg").close(); renderAll();
});
$("#dlgDelete").onclick = () => {
  if (!confirm("Supprimer cet habitat ?")) return;
  state.markers = state.markers.filter(m => m.id !== editingId);
  save(); $("#markerDlg").close(); renderAll(); toast("🗑️ Habitat supprimé");
};

// ----- Export / import -----
$("#exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify({ zone: state.zone, markers: state.markers }, null, 2)], { type:"application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "pokopia-mes-habitats.json";
  document.body.appendChild(a); a.click(); a.remove();
  toast("💾 Sauvegarde téléchargée");
};
$("#importInput").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const data = JSON.parse(r.result);
      if (!Array.isArray(data.markers)) throw 0;
      if (!confirm(`Importer ${data.markers.length} habitat(s) ? Tes habitats actuels seront remplacés.`)) return;
      state = { zone: data.zone || "terrassec", markers: data.markers };
      save(); renderAll(); toast("📂 Sauvegarde importée");
    } catch { toast("❌ Fichier invalide"); }
  };
  r.readAsText(f); e.target.value = "";
});

// ---------- Lancement ----------
function renderAll(){ renderMap(); renderZones(); renderHabs(); renderDex(); }
renderAll();// ===================== AJOUT : QUÊTES + OÙ CONSTRUIRE CHAQUE HABITAT =====================

// ---- Où se construit chaque habitat (T = Terrassec, G = Grisemer, C = Collinangle, F = Flotîles-Millefeux, * = toutes les zones)
function habLoc(num){
  if (!window._habLoc){
    const map = {}, set = (a, b, z) => { for (let i = a; i <= b; i++) map[String(i).padStart(3, "0")] = z; };
    const R = [[1,19,"T"],[20,20,"G"],[21,21,"*"],[22,22,"T"],[23,23,"*"],[24,24,"T"],[25,29,"*"],[30,31,"T"],[32,37,"*"],
      [38,38,"F"],[39,40,"*"],[41,42,"T"],[43,43,"*"],[44,44,"T"],[45,46,"*"],[47,47,"T"],[48,49,"*"],[50,67,"G"],[68,68,"*"],
      [69,69,"G"],[70,70,"*"],[71,71,"G"],[72,73,"*"],[74,74,"G"],[75,76,"*"],[77,77,"G"],[78,78,"*"],[79,80,"G"],[81,81,"T"],
      [82,82,"G"],[83,83,"*"],[84,84,"G"],[85,85,"*"],[86,88,"G"],[89,90,"*"],[91,94,"G"],[95,97,"*"],[98,118,"C"],[119,119,"*"],
      [120,122,"C"],[123,126,"*"],[127,127,"C"],[128,136,"*"],[137,146,"F"],[147,156,"*"],[157,157,"F"],[158,158,"*"],[159,160,"F"],
      [161,166,"*"],[167,167,"F"],[168,168,"*"],[169,170,"F"],[171,175,"*"],[176,176,"G"],[177,180,"*"],[181,181,"F"],[182,183,"*"],
      [184,185,"T"],[186,186,"G"],[187,187,"C"],[188,189,"*"],[190,190,"C"],[191,192,"*"],[193,193,"C"],[194,195,"F"],[196,199,"C"],
      [200,201,"G"],[202,209,"*"]];
    const Z = { T:"terrassec", G:"grisemer", C:"collinangle", F:"flotiles", "*":"all" };
    R.forEach(([a, b, z]) => set(a, b, Z[z]));
    window._habLoc = map;
  }
  return window._habLoc[num] || "all";
}
function habLocLabel(num){
  const l = habLoc(num);
  return l === "all" ? `<span class="loc all">🌍 Toutes les zones</span>`
    : `<span class="loc" style="--zc:${ZONE_BY_ID[l].head}">📍 ${ZONE_BY_ID[l].name} uniquement</span>`;
}

// ---- Habitadex avec filtre par zone
function renderHabs(){
  const zf = document.getElementById("habZone") ? document.getElementById("habZone").value : "";
  const q = norm($("#habSearch").value), cat = $("#habCat").value, mine = $("#habMine").checked;
  const own = ownedPokes(), placed = placedHabNums();
  const list = HABS.filter(h => {
    const l = habLoc(h.num);
    return (!cat || h.cat.id === cat) && (!mine || placed.has(h.num)) &&
      (!zf || (zf === "all" ? l === "all" : zf.startsWith("only-") ? l === zf.slice(5) : (l === zf || l === "all"))) &&
      (!q || norm(h.num + " " + h.name + " " + h.compo + " " + h.pokes.map(p => p.name).join(" ")).includes(q));
  });
  $("#habCount").textContent = `(${list.length} / ${HABS.length} habitats)`;
  $("#habList").innerHTML = list.map(h => {
    const count = state.markers.filter(m => m.hab === h.num && m.kind !== "repere").length;
    return `<div class="hab" style="--c:${h.cat.color}">
      <span class="num">${h.cat.emoji} N°${h.num}</span>
      <h4>${esc(h.name)}</h4>
      ${habLocLabel(h.num)}
      <div class="compo">🧱 ${esc(h.compo)}</div>
      <div class="pk">${h.pokes.map(p => pokeChip(p, own)).join("")}</div>
      ${count ? `<span class="placed">📋 Noté ${count} fois dans tes zones</span>` : ""}
      <button class="btn small" onclick="startAddWithHab('${h.num}')">➕ Ajouter à mes zones</button>
    </div>`;
  }).join("") || `<p class="hint">Aucun habitat ne correspond.</p>`;
}

// ---- Fenêtre d'ajout : affiche où se construit l'habitat
function updateHabInfo(){
  const h = findHab($("#fHab").value);
  let info = "";
  if (h){
    const l = habLoc(h.num), z = $("#fZone").value;
    info = `${h.cat.emoji} <b>N°${h.num}</b> · 🧱 ${esc(h.compo)}<br>${habLocLabel(h.num)}`;
    if (l !== "all" && l !== z) info += `<br><b class="warn">⚠️ Cet habitat se construit à ${ZONE_BY_ID[l].name}, pas à ${ZONE_BY_ID[z].name}.</b>`;
  }
  $("#fHabInfo").innerHTML = info;
  const sugg = h ? h.pokes.filter(p => !draftPokes.some(d => norm(d) === norm(p.name))) : [];
  $("#fSuggest").innerHTML = sugg.length ? `<small style="width:100%;color:var(--muted)">Pokémon possibles ici (clique pour ajouter) :</small>` +
    sugg.map(p => `<span class="pkchip ${p.vn ? "vn" : ""}" data-p="${esc(p.name)}">${esc(p.name)}</span>`).join("") : "";
}

// ---- Données des quêtes
function questData(){
  return [
    { zone:"terrassec", list:[
      ["t-i1", true, "Reconstruire le Centre Pokémon (1)", "Prof. Bouldeneu", "Monte la qualité d'environnement au niveau 3, achète le kit de reconstruction au PC (1 000 pièces) et construis-le."],
      ["t-i2", true, "Un bâillement pour la pluie", "Prof. Bouldeneu", "Aide Ramoloss, Bulbizarre et Carapuce pour faire monter l'humidité jusqu'à ce que Ramoloss fasse pleuvoir, puis sauve Onix et parle à Kyogre."],
      ["t-i3", true, "Améliorer l'environnement (1)", "Prof. Bouldeneu", "Augmente le confort des Pokémon jusqu'à la qualité d'environnement 5."],
      ["t-1", false, "Planter le drapeau Métamorph", "", "Place ton drapeau pour marquer ta base."],
      ["t-2", false, "Construire un abri de feuilles", "", "Achète le kit d'abri feuille au PC et construis-le."],
      ["t-3", false, "Allumer le feu de camp", "", "Fais allumer un feu de camp."],
      ["t-4", false, "Trouver un Pokémon qui maîtrise le feu", "", "Trouve un Pokémon capable d'utiliser le feu."],
      ["t-5", false, "Arroser l'herbe sèche", "", "Utilise Pistolet à O sur l'herbe desséchée."],
      ["t-6", false, "Des Baies Mepo, s'il te plaît", "Carapuce, Bulbizarre", "Apporte des Baies Mepo."],
      ["t-7", false, "Suivre Bulbizarre", "Bulbizarre", "Suis Bulbizarre là où il t'emmène."],
      ["t-8", false, "Augmenter le niveau de confort", "Bulbizarre", "Améliore l'habitat de Bulbizarre."],
      ["t-9", false, "Un lit pour un ami", "Bulbizarre", "Fabrique et place un lit."],
      ["t-10", false, "Aide-moi à faire une maison", "", "Construis un habitat pour un Pokémon."],
      ["t-11", false, "Aide pour une maison (Magnéti)", "Magnéti", "Crée l'habitat qui convient à Magnéti."],
      ["t-12", false, "Aide pour une maison (Prof. Bouldeneu)", "Prof. Bouldeneu", "Crée un habitat pour le professeur."],
      ["t-13", false, "Aide pour une maison (Magicarpe)", "Magicarpe", "Crée l'habitat qui convient à Magicarpe."],
      ["t-14", false, "À la recherche d'un logement", "Salamèche", "Trouve un habitat pour Salamèche."],
      ["t-15", false, "Retrouver Ramoloss", "Prof. Bouldeneu", "Pars à la recherche de Ramoloss."],
      ["t-16", false, "De l'autre côté du mur", "Prof. Bouldeneu", "Trouve un moyen de passer le mur."],
      ["t-17", false, "Mouiller la terre", "Rototaupe", "Arrose la terre sèche."],
      ["t-18", false, "Regarder ce qu'il y a là-haut", "Tygnon", "Grimpe voir ce qu'il y a en hauteur."],
      ["t-19", false, "Explorer la grotte", "", "Va enquêter dans la grotte."],
      ["t-20", false, "Du miel, s'il te plaît", "Apireine", "Apporte du miel."],
      ["t-21", false, "Faire pousser des haricots", "Tygnon", "Cultive des haricots."],
      ["t-22", false, "Des carottes fraîches, s'il te plaît", "Gloupti", "Apporte des carottes."],
      ["t-23", false, "Trouver une poupée", "Baudrive", "Retrouve une poupée."]
    ]},
    { zone:"grisemer", list:[
      ["g-i1", true, "Reconstruire le Centre Pokémon (2)", "Prof. Bouldeneu", "Arrête l'écoulement d'eau, monte la qualité d'environnement au niveau 3 et construis le kit."],
      ["g-i2", true, "Éclairer la baie", "Miamiasme", "Monte la luminosité de la baie à 100 pour réveiller Ronflex moussu."],
      ["g-i3", true, "Améliorer l'environnement (2)", "Prof. Bouldeneu", "Qualité d'environnement 5."],
      ["g-1", false, "Plus c'est lumineux, mieux c'est", "Miaouss", "Ajoute de la lumière."],
      ["g-2", false, "Nettoyer la boue", "Miaouss", "Débarrasse la zone de la boue."],
      ["g-3", false, "D'où viennent ces bruits mystérieux ?", "Miamiasme", "Enquête sur les bruits."],
      ["g-4", false, "Faire une cascade", "", "Crée une cascade."],
      ["g-5", false, "Écraser une Baie Mepo", "Maître Queulorior", "Prépare une Baie Mepo écrasée."],
      ["g-6", false, "Chasse au trésor brillant", "", "Trouve un objet brillant."],
      ["g-7", false, "Des algues, s'il te plaît", "Manaphy", "Apporte des algues."],
      ["g-8", false, "Trouver la porte", "Otaquin", "Cherche la porte."],
      ["g-9", false, "Construire une cabane orange", "", "Construis une cabane orange."],
      ["g-10", false, "Des fleurs dans la jardinière", "", "Plante des fleurs dans une jardinière."],
      ["g-11", false, "C'est l'heure de nager", "Lokhlass, Tiplouf", "Va nager avec eux."],
      ["g-12", false, "Montrer des blocs de jeu", "Zorua", "Montre-lui des blocs de jeu."]
    ]},
    { zone:"collinangle", list:[
      ["c-i1", true, "Reconstruire le Centre Pokémon (3)", "Prof. Bouldeneu", "Débloque Machopeur et apprends Force, alimente le PC, monte au niveau 3 et construis le kit."],
      ["c-i2", true, "C'est la fête !", "Flambino", "Fais monter l'ambiance à 100 pour organiser une grande fête."],
      ["c-i3", true, "Améliorer l'environnement (3)", "Prof. Bouldeneu", "Qualité d'environnement 5."],
      ["c-1", false, "Enquêter sur l'origine de la musique", "", "Trouve d'où vient la musique."],
      ["c-2", false, "Pousse-toi, rocher !", "", "Déplace le gros rocher."],
      ["c-3", false, "Couper cette clôture", "", "Coupe la clôture qui bloque le passage."],
      ["c-4", false, "Parler à Gravalanch", "Gravalanch", "Va voir Gravalanch."],
      ["c-5", false, "Faire une salade", "", "Cuisine une salade."],
      ["c-6", false, "Faire une salade émincée", "Efflèche", "Cuisine une salade émincée."],
      ["c-7", false, "Faire du pain", "", "Cuisine du pain."],
      ["c-8", false, "Faire un steak haché", "", "Cuisine un steak haché."],
      ["c-9", false, "Recherche perchoir", "Efflèche", "Trouve ou fabrique un perchoir."],
      ["c-10", false, "Montrer une plume arc-en-ciel", "Mordudor", "Montre-lui une plume arc-en-ciel."]
    ]},
    { zone:"flotiles", list:[
      ["f-i1", true, "Reconstruire le Centre Pokémon (4)", "Prof. Bouldeneu", "Monte la qualité d'environnement au niveau 3 et construis le kit."],
      ["f-i2", true, "Reconstruire le grand bâtiment", "Prof. Bouldeneu", "Reconstruis les trois étages, avec l'aide de Dracolosse et Forgella."],
      ["f-i3", true, "Améliorer l'environnement (4)", "Prof. Bouldeneu", "Qualité d'environnement 5."],
      ["f-1", false, "Suivre Dracolosse", "Dracolosse", "Suis Dracolosse."],
      ["f-2", false, "Rapporter des réveils", "Dracolosse", "Ramène des réveils."],
      ["f-3", false, "Un pain-bol, s'il te plaît", "Léviator", "Cuisine un pain-bol."],
      ["f-4", false, "Fabriquer une mini-bibliothèque", "", "Fabrique une petite bibliothèque."],
      ["f-5", false, "Fabriquer du béton", "Forgella", "Produis du béton."],
      ["f-6", false, "L'heure de la spéléo", "Gardevoir", "Explore les souterrains."],
      ["f-7", false, "Vers le grand bâtiment", "Forgella", "Rejoins le grand bâtiment."],
      ["f-8", false, "Qu'y a-t-il en haut de l'échelle ?", "", "Monte voir en haut de l'échelle."]
    ]},
    { zone:"villenouvelle", list:[
      ["v-1", false, "Construire une maison", "", "Construis une maison (requête possible dans toutes les zones)."]
    ]},
    { zone:"fondsbulleux", list:[
      ["b-i1", true, "Construire le bel édifice", "Otaquin", "Quête principale de l'extension Fonds-Bulleux."],
      ["b-1", false, "Montrer un kit de construction", "Écrapince", "Montre-lui un kit de construction."]
    ]}
  ];
}
function initiationSteps(){
  return [
    ["d-1", "Étape 1", "5 Baies Mepo", "À ramasser dans les arbres."],
    ["d-2", "Étape 2", "10 haricots, 10 tomates, 10 épis de blé", "Haricots à Terrassec, tomates et blé à Grisemer et Collinangle."],
    ["d-3", "Étape 3", "20 bois, 5 boules de coton, 10 piles de papier", "Coton : Pokémon Désordre (Wattouat, Tylton). Papier : débris donnés à un Pokémon Recyclage (Flotîles-Millefeux)."],
    ["d-4", "Étape 4", "40 briques, 20 lingots d'or, 50 blocs de béton", "Briques : argile + Pokémon Combustion. Or : minerai du volcan de Collinangle. Béton : calcaire + bétonnière (Flotîles-Millefeux)."],
    ["d-5", "Étape 5", "50 unités d'électricité, 10 fragments de cristal, 5 Forgeliroues", "Cristaux au volcan de Collinangle, Forgeliroues avec des lingots de fer donnés à Cheffelina, électricité via les générateurs au nord de Terrassec."],
    ["d-6", "Étape 6", "4 lits industriels, 4 lampes balnéaires, 4 bureaux d'entreprise", "Dans les ruines ou à fabriquer : lampes à Grisemer, le reste à Flotîles-Millefeux."],
    ["d-7", "Étape 7", "1 réfrigérateur, 1 lave-linge, 1 console Game Boy", "Monte Grisemer, Collinangle et Flotîles-Millefeux au niveau 5, puis parle au Prof. Bouldeneu."],
    ["d-8", "Étape 8", "1 photo", "N'importe laquelle, mais choisis-en une qui te plaît : elle compte pour la suite."],
    ["d-9", "Bonus final", "2 canons à confettis", "Monte Terrassec au niveau 5 de qualité d'environnement."]
  ];
}
function allQuestIds(){
  return [...questData().flatMap(z => z.list.map(q => q[0])), ...initiationSteps().map(s => s[0])];
}

// ---- Stats avec les quêtes
function renderStats(){
  const own = ownedPokes(), found = ALL_POKES.filter(p => own.has(norm(p))).length;
  const done = (state.quests ? allQuestIds().filter(id => state.quests[id]).length : 0) + (state.myQuests || []).filter(q => q.done).length;
  const total = allQuestIds().length + (state.myQuests || []).length;
  $("#stats").innerHTML = `
    <div class="stat"><b>${state.markers.filter(m => m.kind !== "repere").length}</b><small>habitats notés</small></div>
    <div class="stat"><b>${found}/${ALL_POKES.length}</b><small>Pokémon chez moi</small></div>
    <div class="stat"><b>${done}/${total}</b><small>quêtes faites</small></div>`;
}

// ---- Onglet Quêtes
function renderQuests(){
  const box = document.getElementById("questList"); if (!box) return;
  state.quests ||= {}; state.myQuests ||= [];
  const zf = $("#qZone").value, hide = $("#qHide").checked, q = norm($("#qSearch").value);
  const show = (title, who, txt, done) => (!hide || !done) && (!q || norm(title + " " + who + " " + txt).includes(q));
  const row = (id, imp, title, who, txt) => `<label class="quest ${imp ? "imp" : ""} ${state.quests[id] ? "done" : ""}">
      <input type="checkbox" data-q="${id}" ${state.quests[id] ? "checked" : ""}>
      <div><b>${imp ? "⭐ " : ""}${esc(title)}</b>${who ? ` <span class="who">${esc(who)}</span>` : ""}<small>${esc(txt)}</small></div>
    </label>`;
  let html = "";
  const ids = allQuestIds(), nDone = ids.filter(id => state.quests[id]).length;
  html += `<div class="qprog"><div style="width:${Math.round(nDone / ids.length * 100)}%"></div><span>${nDone} / ${ids.length} quêtes du guide terminées</span></div>`;

  questData().filter(g => !zf || g.zone === zf).forEach(g => {
    const z = ZONE_BY_ID[g.zone];
    const rows = g.list.filter(x => show(x[2], x[3], x[4], state.quests[x[0]]));
    const mine = state.myQuests.filter(m => m.zone === g.zone && show(m.txt, "", "", m.done));
    if (!rows.length && !mine.length) return;
    const d = g.list.filter(x => state.quests[x[0]]).length;
    html += `<div class="card qzone"><h3 style="color:${z.head}">${z.name} <small>${d}/${g.list.length}</small></h3>
      ${rows.map(x => row(...x)).join("")}
      ${mine.map(m => `<label class="quest mine-q ${m.done ? "done" : ""}"><input type="checkbox" data-mq="${m.id}" ${m.done ? "checked" : ""}>
        <div><b>✏️ ${esc(m.txt)}</b><small>Quête ajoutée par toi</small></div><button type="button" class="btn small danger" data-del="${m.id}">✕</button></label>`).join("")}
    </div>`;
  });

  if (!zf || zf === "terrassec"){
    const steps = initiationSteps().filter(s => show(s[1], s[2], s[3], state.quests[s[0]]));
    if (steps.length){
      const d = initiationSteps().filter(s => state.quests[s[0]]).length;
      html += `<div class="card qzone defi"><h3>🏅 Défi d'initiation <small>${d}/${initiationSteps().length}</small></h3>
        <p class="hint">Dernière quête importante (tour mystérieuse au sud de Terrassec). Chaque étape donne un badge inspiré de Kanto, et la fin lance le générique.</p>
        ${steps.map(s => row(s[0], false, s[1] + " — " + s[2], "", s[3])).join("")}</div>`;
    }
  }
  box.innerHTML = html || `<p class="hint">Aucune quête ne correspond.</p>`;
}

function setupQuests(){
  if (document.getElementById("tab-quetes")) return;
  state.quests ||= {}; state.myQuests ||= [];
  const btn = document.createElement("button");
  btn.dataset.tab = "quetes"; btn.textContent = "📜 Quêtes";
  btn.onclick = () => { showTab("quetes"); renderQuests(); };
  $("#tabs").insertBefore(btn, document.querySelector('#tabs [data-tab="carte"]'));

  const zoneOpts = ZONES.map(z => `<option value="${z.id}">${z.name}</option>`).join("");
  document.querySelector("main").insertAdjacentHTML("beforeend", `
  <section id="tab-quetes" class="tab">
    <h2 class="title">Toutes les quêtes</h2>
    <p class="hint">⭐ = requête importante (histoire principale). Coche les quêtes terminées, ta progression est enregistrée.
      Les quêtes secondaires listées ici sont celles recensées par les guides. Il en existe d'autres : ajoute-les toi-même en bas !</p>
    <div class="filters">
      <select id="qZone"><option value="">Toutes les zones</option>${zoneOpts}</select>
      <input id="qSearch" type="search" placeholder="🔎 Quête ou Pokémon">
      <label class="check"><input type="checkbox" id="qHide"> Cacher les quêtes terminées</label>
    </div>
    <div id="questList" class="qlist"></div>
    <div class="card addq">
      <h3>✏️ Ajouter une quête</h3>
      <div class="filters">
        <input id="mqText" placeholder="Ex : Apporter 3 Baies à Pikachu">
        <select id="mqZone">${zoneOpts}</select>
        <button id="mqAdd" class="btn primary">Ajouter</button>
      </div>
    </div>
  </section>`);

  ["#qZone", "#qSearch", "#qHide"].forEach(s => $(s).addEventListener("input", renderQuests));
  $("#questList").addEventListener("change", e => {
    const c = e.target;
    if (c.dataset.q){ state.quests[c.dataset.q] = c.checked; if (!c.checked) delete state.quests[c.dataset.q]; }
    if (c.dataset.mq){ const m = state.myQuests.find(x => x.id === c.dataset.mq); if (m) m.done = c.checked; }
    save(); renderQuests(); renderStats();
    if (c.checked) toast("✅ Quête terminée !");
  });
  $("#questList").addEventListener("click", e => {
    const b = e.target.closest("[data-del]"); if (!b) return;
    e.preventDefault();
    if (!confirm("Supprimer cette quête ?")) return;
    state.myQuests = state.myQuests.filter(x => x.id !== b.dataset.del); save(); renderQuests(); renderStats();
  });
  const addMQ = () => {
    const txt = $("#mqText").value.trim(); if (!txt) return;
    state.myQuests.push({ id: uid(), txt, zone: $("#mqZone").value, done: false });
    $("#mqText").value = ""; save(); renderQuests(); renderStats(); toast("📜 Quête ajoutée");
  };
  $("#mqAdd").onclick = addMQ;
  $("#mqText").addEventListener("keydown", e => { if (e.key === "Enter") addMQ(); });

  // Filtre par zone dans l'Habitadex
  $("#habCat").insertAdjacentHTML("afterend", `<select id="habZone">
    <option value="">📍 Toutes les zones</option>
    ${ZONES.filter(z => ["terrassec","grisemer","collinangle","flotiles"].includes(z.id)).map(z => `<option value="${z.id}">Constructibles à ${z.name}</option>`).join("")}
    ${ZONES.filter(z => ["terrassec","grisemer","collinangle","flotiles"].includes(z.id)).map(z => `<option value="only-${z.id}">Uniquement à ${z.name}</option>`).join("")}
    <option value="all">🌍 Constructibles partout</option></select>`);
  $("#habZone").addEventListener("input", renderHabs);

  // Bouton « habitats de cette zone » dans Mes zones
  $("#addBtn").insertAdjacentHTML("afterend", `<button id="seeZoneHabs" class="btn">🌿 Habitats constructibles ici</button>`);
  $("#seeZoneHabs").onclick = () => {
    const opt = document.querySelector(`#habZone option[value="${state.zone}"]`);
    $("#habZone").value = opt ? state.zone : "all";
    showTab("habitats");
  };
  $("#fZone").addEventListener("input", updateHabInfo);

  // Export / import avec les quêtes
  $("#exportBtn").onclick = () => {
    const blob = new Blob([JSON.stringify({ zone: state.zone, markers: state.markers, quests: state.quests, myQuests: state.myQuests }, null, 2)], { type:"application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "pokopia-sauvegarde.json";
    document.body.appendChild(a); a.click(); a.remove();
    toast("💾 Sauvegarde téléchargée");
  };
  const oldIn = $("#importInput"), newIn = oldIn.cloneNode(true);
  oldIn.replaceWith(newIn);
  newIn.addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        if (!Array.isArray(data.markers)) throw 0;
        if (!confirm(`Importer ${data.markers.length} habitat(s) et tes quêtes ? Tes données actuelles seront remplacées.`)) return;
        state = { zone: data.zone || "terrassec", markers: data.markers, quests: data.quests || {}, myQuests: data.myQuests || [] };
        save(); renderAll(); renderQuests(); toast("📂 Sauvegarde importée");
      } catch { toast("❌ Fichier invalide"); }
    };
    r.readAsText(f); e.target.value = "";
  });
}

setupQuests();
renderAll();
renderQuests();// ===================== AJOUT : GUIDES POUR RÉALISER LES QUÊTES =====================
function questGuides(){
  return {
    "t-i1": [
      "Suis le Prof. Bouldeneu jusqu'au PC du Centre Pokémon de Terrassec.",
      "Explore la zone : les endroits brillants te font rencontrer Insécateur (capacité Coupe) et Tygnon (capacité Éclate-Roc).",
      "Valide des défis au PC pour gagner des pièces Poké Vie.",
      "Fais venir Charpenti, le Pokémon constructeur, avec l'habitat N°003 Hautes herbes près d'un rocher (4 Herbe verte + 1 Grosse pierre).",
      "Monte la qualité d'environnement au niveau 2, puis construis ton abri : achète le kit au PC, place le chantier, réunis les ressources et fais construire Charpenti avec un autre Pokémon (environ 10 minutes).",
      "Pour valider l'abri : 3 meubles à l'intérieur et le drapeau Métamorph sur le toit (le fil s'achète au PC).",
      "Achète le kit de réparation du Centre (1 000 pièces) dès que possible et lance le chantier."
    ],
    "t-i2": [
      "Construis l'habitat N°005 Hautes herbes en bord de mer (4 Herbe verte + 2 Eau de mer) sur une plage du sud : Ramoloss arrive.",
      "Prépare son chemin jusqu'au Centre : pas de terre sèche (arrose avec Pistolet à O), ajoute des escaliers, balise-le puis envoie Ramoloss.",
      "Il faut 100 d'humidité pour que Ramoloss bâille : termine les requêtes de Ramoloss, Bulbizarre et Carapuce, dans cet ordre.",
      "Pour monter l'humidité : Éclate-Roc sur les blocs à gouttes d'eau (ça crée des cours d'eau), plante des champs de fleurs, achète une Fontaine Hypotrempe à la boutique.",
      "Si l'humidité bloque vers 71, continue d'arroser avec Pistolet à O et de décorer.",
      "Le plus efficace : l'habitat N°041 Lieu de rituel Danse Pluie (2 Morphe-météo réglés sur Pluie + un plat avec une baie dessus). Appuie sur A au sol devant un Morphe-météo pour changer sa forme. Amène ensuite Carapuce au rituel.",
      "Quand il pleut, répare le ponton sur la plage de Ramoloss pour aller voir Kyogre.",
      "Retourne dans la grotte libérer Onix, puis valide la requête auprès du professeur."
    ],
    "g-i1": [
      "Bloque l'eau qui coule de la fontaine derrière le Centre Pokémon.",
      "Monte la qualité d'environnement de Grisemer au niveau 3.",
      "Achète et construis le kit de reconstruction du Centre."
    ],
    "g-i2": [
      "Éclaire le coin de Miaouss en fabriquant des lampes.",
      "Fais venir Tiplouf, Poussifeu, Pohm et Caninos (regarde leurs habitats dans le Pokédex du guide).",
      "Rétablis le courant : allume les 2 générateurs à bois (un au bord de la mer, un dans l'épave en mer) et relie-les à la place centrale.",
      "Sauve Ronflex moussu avec l'aide de Lokhlass et de Pikapâle.",
      "Continue d'ajouter de la lumière jusqu'à 100 de luminosité : Ronflex moussu se réveille."
    ],
    "c-i1": [
      "Construis l'habitat d'entraînement de Machopeur : N°103 Coin d'entraînement en hautes herbes (4 Herbe rouge + 2 Sac de sable).",
      "Copie sa Force pour déplacer le PC.",
      "Alimente le PC, monte la qualité d'environnement au niveau 3 et construis le kit du Centre."
    ],
    "c-i2": [
      "Pose la marmite de fête sur la place.",
      "Fais plaisir à Motisma en lui apportant un CD.",
      "Fais venir Ludicolo avec un habitat d'étang (N°109 Étang avec plantes flottantes) et la capacité Floraison.",
      "Fabrique 5 assiettes de fête à base de fer.",
      "Récupère des objets de fête dans le manoir de Mordudor.",
      "Continue jusqu'à 100 d'ambiance : la fête commence !"
    ],
    "f-i1": [
      "Ici, le PC fonctionne déjà.",
      "Monte la qualité d'environnement de Flotîles-Millefeux au niveau 3 et construis le kit du Centre."
    ],
    "f-i2": [
      "Relie les îles entre elles avec des téléphériques.",
      "Construis les étages : il faut 6 Pokémon pour le 1er étage, 10 pour le 2e et 15 pour la dernière étape.",
      "Chaque étape prend 24 h de jeu (tu peux avancer l'heure pour aller plus vite).",
      "Dracolosse t'apprend Vol Plané pour te déplacer entre les îles."
    ],
    "t-i3": "env", "g-i3": "env", "c-i3": "env", "f-i3": "env",
    "t-1": ["Le drapeau se plante sur le toit de ton abri.", "Le fil nécessaire s'achète à la boutique du PC."],
    "t-2": ["Achète le lot de kits d'abri feuille à la boutique du PC (disponible au niveau 2 de Terrassec).", "Place le chantier, réunis les ressources et fais construire par Charpenti."],
    "t-3": ["Pose le tabouret du professeur, puis un feu de camp à côté.", "Fais venir Salamèche et amène-le au feu de camp pour qu'il l'allume."],
    "t-4": ["Salamèche est le premier Pokémon Feu : il vient dans les Hautes herbes vertes (N°001) ou avec un parterre de fleurs."],
    "t-5": ["Utilise Pistolet à O (appris grâce à Carapuce) sur l'herbe desséchée."],
    "t-6": ["Les Baies Mepo se récoltent dans les arbres à baies."],
    "t-8": ["Parle à Bulbizarre pour voir ce qui manque à son habitat.", "Un lit en paille pour lui fait passer Terrassec au niveau 2."],
    "t-9": ["Fabrique un lit en paille et place-le dans l'habitat de Bulbizarre."],
    "t-11": ["Magnéti vit dans l'habitat N°038 Réserve industrielle (Lampadaire éclairé + Baril + Panneau de contrôle + Câbles emmêlés)."],
    "t-13": ["Magicarpe vient dans l'habitat N°185 Coin de pêche marin (Canne à pêche + Eau de mer + Siège)."],
    "t-14": ["Salamèche aime les Hautes herbes vertes (N°001) : construis-lui son habitat."],
    "t-17": ["Utilise Pistolet à O sur la terre sèche autour de Rototaupe."],
    "t-21": ["Les haricots sont la culture de Terrassec : plante des graines et arrose-les."],
    "t-23": ["Baudrive aime les peluches : il te donne accès aux Îles-Rêves en échange."],
    "g-4": ["Il te faut l'objet Cascade, à placer avec de l'eau (comme dans les habitats N°018 ou N°086)."],
    "g-11": ["Lokhlass vient dans le Littoral tropical (N°060), Tiplouf dans les Hautes herbes jaunes riveraines (N°053)."],
    "c-7": ["Le blé est la culture de Collinangle.", "Un four à pain sert à cuire le pain (voir l'habitat N°121)."],
    "c-9": ["L'objet Perchoir se fabrique ou s'achète, comme celui de l'habitat N°125."],
    "f-1": ["Dracolosse t'apprend Vol Plané : suis-le d'île en île."],
    "f-5": ["Le béton se fait avec du calcaire et une bétonnière (débloquée à Flotîles-Millefeux)."]
  };
}
function envGuide(){
  return [
    "Parle à tes Pokémon : chacun te dit son niveau de confort et ce qui lui manque.",
    "Complète leurs habitats avec les objets qu'ils aiment (meubles, déco, lumière…).",
    "Fais venir de nouveaux Pokémon avec de nouveaux habitats : plus ils sont nombreux et contents, plus le niveau monte.",
    "Arrose, nettoie et embellis la zone.",
    "Au niveau 5 de toutes les zones de l'histoire, tu peux finir le Défi d'initiation."
  ];
}
function questGuideHTML(id, who){
  const g = questGuides()[id];
  const steps = g === "env" ? envGuide() : (g || []);
  // Où trouver les Pokémon cités dans la quête
  const names = (who || "").split(",").map(s => s.trim()).filter(n => POKE_INDEX[n]);
  const where = names.map(n => `<li>🏠 <b>${esc(n)}</b> : ${POKE_INDEX[n].habs.slice(0, 3).map(num => `N°${num} ${esc(HAB_BY_NUM[num].name)}`).join(" · ")}</li>`).join("");
  if (!steps.length && !where) return `<details class="qguide"><summary>📖 Comment faire ?</summary>
    <p>Parle au Pokémon qui donne la requête : sa bulle précise ce qu'il veut. Les objets à fabriquer se débloquent souvent au PC ou dans la boutique quand le niveau d'environnement monte.</p></details>`;
  return `<details class="qguide"><summary>📖 Comment faire ?</summary>
    ${steps.length ? `<ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol>` : ""}
    ${where ? `<p class="qwhere">Où faire venir les Pokémon de la quête :</p><ul>${where}</ul>` : ""}
  </details>`;
}

// Ajoute les guides sous chaque quête après chaque affichage
function addQuestGuides(){
  const box = document.getElementById("questList"); if (!box) return;
  const all = {};
  questData().forEach(g => g.list.forEach(q => all[q[0]] = q));
  box.querySelectorAll("label.quest input[data-q]").forEach(inp => {
    const lab = inp.closest("label"), q = all[inp.dataset.q];
    if (!q || (lab.nextElementSibling && lab.nextElementSibling.classList.contains("qguide"))) return;
    lab.insertAdjacentHTML("afterend", questGuideHTML(q[0], q[3]));
  });
}
function setupQuestGuides(){
  const box = document.getElementById("questList");
  if (!box || box._guides) return;
  box._guides = true;
  new MutationObserver(() => { if (!box.querySelector("label.quest + .qguide") || box.querySelectorAll("label.quest input[data-q]").length !== box.querySelectorAll(".qguide").length) addQuestGuides(); })
    .observe(box, { childList: true });
  box.insertAdjacentHTML("beforebegin", `<div class="card qhelp">
    <h3>💡 Comment marchent les requêtes ?</h3>
    <ul>
      <li>Un Pokémon qui a une requête affiche une <b>bulle</b> au-dessus de sa tête. Parle-lui et accepte la tâche.</li>
      <li>Les requêtes <b>importantes</b> (⭐, bulle jaune) font avancer l'histoire. La plupart viennent du Prof. Bouldeneu.</li>
      <li>Chaque zone suit le même schéma : <b>reconstruire le Centre Pokémon</b> → <b>la grande quête de la zone</b> → <b>niveau d'environnement 5</b>.</li>
      <li>Les récompenses : nouvelles capacités pour Métamorph, recettes, objets, confort en hausse et nouvelles zones.</li>
    </ul></div>`);
  addQuestGuides();
}
setupQuestGuides();// ===================== AJOUT : TABLEAU DE BORD, COURSES, INFOS, FAVORIS, MODE SOMBRE =====================

// ---------- Données ----------
function specialtiesData(){
  return [
    ["💧","Arrosage","Nettoie la crasse et arrose les plantes.","Carapuce,Marill,Grenousse"],
    ["🌱","Fertilisation","Accélère la croissance des plantes.","Bulbizarre,Chétiflor,Efflèche"],
    ["🔥","Combustion","Allume les feux et sert à faire des briques.","Salamèche,Flambino,Goupix"],
    ["🔨","Construction","Permet de mener un chantier.","Charpenti,Machopeur,Riolu"],
    ["🪓","Coupe de bois","Transforme les rondins en bois.","Insécateur,Cizayox,Canarticho"],
    ["⚡","Électrification","Alimente les appareils en électricité.","Pikachu,Lainergie,Pohm"],
    ["🚜","Aplanissement","Dirige les déplacements et démolitions de constructions.","Onix,Manzaï,Embrylex"],
    ["⚙️","Broyage","Utile pour les chantiers et le béton.","Bétochef,Ymphect,Rexillius"],
    ["📦","Rangement","Range les objets dans la boîte commune.","Machoc,Wagomine,Fantyrm"],
    ["🧶","Désordre","Produit une ressource et la laisse par terre.","Mimigal,Wattouat,Axoloto"],
    ["💱","Troc","Échange des objets à une caisse.","Kicklee,Miaouss,Alakazam"],
    ["🌀","Téléportation","Téléporte vers le Pokémon recherché.","Gardevoir,Abra,Noeunoeuf"],
    ["🕊️","Vol","T'envoie vers le Pokémon recherché.","Roucool,Hoothoot,Dracolosse"],
    ["🎉","Animation","Améliore l'ambiance de la zone.","Mélo,Taupiqueur,Nymphali"],
    ["🔎","Recherche","Cherche des objets enfouis.","Roucool,Rototaupe,Abo"],
    ["🥱","Bâillement","Fait pleuvoir (quête principale) et mesure l'humidité.","Ramoloss"],
    ["🔬","Identification","Analyse les artéfacts.","Bouldeneu"],
    ["🪶","Collection","Échange les plumes de Pokémon légendaires.","Mordudor"],
    ["🎧","DJ","Joue la musique de tes CD.","Motisma"],
    ["🍲","Fête","Prépare une marmite de fête.","Rongragoût"],
    ["😋","Gloutonnerie","Effets bonus avec les fruits.","Ronflex"],
    ["🎨","Peinture","Permet de colorier les objets.","Queulorior"],
    ["♻️","Recyclage","Transforme certaines ressources (ex : papier).","Miamiasme"],
    ["🎒","Stockage","Sert de coffre sur pattes.","Gloupti"],
    ["🍯","Récolte de miel","Échange le miel contre des objets.","Apireine"],
    ["🏗️","Travaux","Accélère les chantiers de construction.","Forgelina"]
  ];
}
function movesData(){
  return [
    ["Pistolet à O","Active","Parle à Carapuce la première fois.","Arrose une zone en croix.","Soupe : zone arrosée plus grande (ZR maintenu)."],
    ["Feuillage","Active","Requête « Herbe assoiffée » de Bulbizarre.","Fait pousser de l'herbe verte.","Salade : pousse sur les surfaces dures, 5 herbes en croix."],
    ["Coupe","Active","Requête « Branches robustes, tranchant retrouvé » d'Insécateur.","Détruit les végétaux et le bois.","Pain : coupe le métal, lame de vent en ligne."],
    ["Éclate-Roc","Active","Requête « Des pierres pour l'entraînement » de Tygnon.","Casse les rochers friables et certains blocs.","Steak haché : blocs plus durs, moins de coups."],
    ["Labourage","Active","Requête « Arrosage requis ! » de Rototaupe.","Laboure la terre et ramasse les parterres de fleurs.",""],
    ["Roulade","Active","Requête « La version de Gravalanch » de Machopeur.","Déplacement rapide, casse les obstacles (ZR maintenu).",""],
    ["Copie","Active","Requête « Un joli jeu de construction » de Zorua (Grisemer).","Prend l'apparence d'un objet.",""],
    ["Vol Magnétik","Active","Requête « Un lieu plein de magnétisme » de Magnéti (après l'histoire).","Lévitation, monter/descendre avec L et R.",""],
    ["Trempette","Passive","Requête « Jamais mieux que chez soi ! » de Magicarpe.","Petit bond avec R.",""],
    ["Force","Passive","Requête « Le grand nettoyage » de Machopeur.","Déplace les objets lourds (A maintenu).",""],
    ["Surf","Passive","Requête de Lokhlass.","Se déplacer sur l'eau avec B.",""],
    ["Absorbe-Eau","Passive","Requête « Livraison de tomates » d'Axoloto.","Transporte un liquide et crée une source permanente.",""],
    ["Vol Plané","Passive","Parle à Dracolosse (Flotîles-Millefeux).","Planer dans les airs.",""],
    ["Cascade","Passive","Requête « Un bol de pain pimenté avec soupe » de Léviator.","Remonter une cascade (avec Surf, A près d'une cascade).",""]
  ];
}
function legendsData(){
  return [
    ["kyogre","Kyogre","Rencontre aléatoire : il vient à Terrassec ou Grisemer, une bulle signale sa présence.",""],
    ["volcanion","Volcanion","Rencontre aléatoire : il vient à Collinangle.",""],
    ["raikou","Raikou","Grottes d'une Île Rêve avec la peluche Pikachu (pas garanti).","Quête principale de Terrassec finie."],
    ["entei","Entei","Grottes d'une Île Rêve avec la peluche Arcanin (pas garanti).","Quête principale de Terrassec finie."],
    ["suicune","Suicune","Grottes d'une Île Rêve avec la peluche Évoli (pas garanti).","Quête principale de Terrassec finie."],
    ["mewtwo","Mewtwo","Grottes d'une Île Rêve avec la peluche Dracolosse (pas garanti).","Quête principale de Terrassec finie."],
    ["artikodin","Artikodin","Construis les Glacières jumelles (chantier acheté au PC, 24 h).","Histoire finie, une quinzaine de Pokémon."],
    ["electhor","Électhor","Construis la Centrale électrique abandonnée (PC, 24 h).","Histoire finie, une quinzaine de Pokémon."],
    ["sulfura","Sulfura","Construis l'Autel des Braises (PC, 24 h).","Histoire finie, une quinzaine de Pokémon."],
    ["hooh","Ho-Oh","Fabrique la Cloche claire, pose-la dans une région où il passe et fais-la sonner.","Avoir rencontré Raikou, Entei et Suicune + 5 plumes arc-en-ciel."],
    ["lugia","Lugia","Fabrique la Cloche des marées, pose-la où il passe et fais-la sonner.","Avoir rencontré Artikodin, Électhor et Sulfura + 5 plumes d'argent."],
    ["mew","Mew","Rassemble toutes les tablettes mystérieuses dans la grotte cachée de Terrassec.",""]
  ];
}
function plushData(){
  return [
    ["evoli","Évoli","Plaine","Lierre, champignons lumineux, baies","Suicune","Ruines de Terrassec ou blocs brillants"],
    ["pikachu","Pikachu","Océan","Fil de tissu, coquillages, verre de mer","Raikou","Maison en ruines au sud-ouest de Terrassec ou ruines de Grisemer"],
    ["arcanin","Arcanin","Volcan","Fer, or, Pierre Luisante","Entei","Blocs brillants de Terrassec ou Collinangle (aléatoire)"],
    ["melofee","Mélofée","Collines","Cuivre, champignons, calcaire","Volcanion","Blocs brillants de Terrassec (aléatoire)"],
    ["dracolosse","Dracolosse","Ciel","Pokémétal, fragments de cristal","Mewtwo","Flotîles-Millefeux, dans les débris de l'escalier de service derrière la tour"],
    ["metamorph","Métamorph","Aléatoire","Variable","—","Blocs brillants (aléatoire)"]
  ];
}
function cookingData(){
  return [
    ["🥗","Salade","Planche à découper","Feuille","Feuillage","Salade simple (Feuille + 1 ingrédient) · Salade de Baies Mepo · Salade d'algues · Salade de croûtons (+ Pain)"],
    ["🍲","Soupe","Marmite (sur une cuisinière)","Eau Fraîche","Pistolet à O","Soupe simple (Eau Fraîche + 2 ingrédients) · Soupe d'algues · Soupe aux champignons · Soupe tonique (+ Feuille + Haricot)"],
    ["🍞","Pain","Four à pain","Blé","Coupe","Pain simple (Blé + 2 ingrédients) · Pain aux Baies Mepo · Pain aux carottes · Pain moelleux (+ Baie Pêcha, spécialité Arrosage)"],
    ["🍔","Steak haché","Poêle (sur une cuisinière)","Haricot","Éclate-Roc","Steak simple (Haricot + 3 ingrédients) · aux champignons · aux tomates · aux pommes de terre"]
  ];
}

// ---------- Utilitaires ----------
function parseCompo(compo){
  return compo.split("+").map(s => s.trim()).filter(Boolean).map(s => {
    const m = s.match(/^(\d+)\s+(.+)$/);
    return m ? [m[2].trim(), +m[1]] : [s, 1];
  });
}
function habCost(h){ return parseCompo(h.compo).reduce((a, [, n]) => a + n, 0); }
function initExtra(){
  state.cart ||= {}; state.cartHave ||= {}; state.levels ||= {}; state.favs ||= [];
  state.legends ||= {}; state.plush ||= {}; state.quests ||= {};
}
function goTab(id){ showTab(id); window.scrollTo({ top: 0, behavior: "smooth" }); }

// ---------- 1. Tableau de bord (accueil) ----------
function renderDash(){
  initExtra();
  const box = document.getElementById("dash"); if (!box) return;
  const own = ownedPokes();

  // Prochaine quête importante
  let next = null;
  for (const g of questData()){
    const q = g.list.find(x => x[1] && !state.quests[x[0]]);
    if (q){ next = { ...g, q }; break; }
  }
  const nextDefi = initiationSteps().find(s => !state.quests[s[0]]);
  const nextHTML = next
    ? `<p><b>⭐ ${esc(next.q[2])}</b> <span class="tag">${ZONE_BY_ID[next.zone].name}</span></p><p class="hint">${esc(next.q[4])}</p>
       <button class="btn small" onclick="openQuestZone('${next.zone}')">📖 Voir le guide</button>`
    : nextDefi ? `<p><b>🏅 Défi d'initiation — ${esc(nextDefi[1])}</b></p><p class="hint">${esc(nextDefi[2])}</p>
       <button class="btn small" onclick="openQuestZone('terrassec')">📖 Voir le défi</button>`
    : `<p>🎉 Toutes les quêtes principales sont cochées. Bravo !</p>`;

  // Habitats faciles pour des Pokémon manquants
  const easy = HABS.map(h => ({ h, miss: h.pokes.filter(p => !own.has(norm(p.name))) }))
    .filter(x => x.miss.length).sort((a, b) => habCost(a.h) - habCost(b.h) || b.miss.length - a.miss.length).slice(0, 3);

  const levels = ["terrassec","grisemer","collinangle","flotiles","villenouvelle"].map(id => {
    const z = ZONE_BY_ID[id], lv = state.levels[id] || 0;
    return `<div class="lvl"><span style="color:${z.head}"><b>${z.name}</b></span>
      <span class="stars" data-zone="${id}">${[1,2,3,4,5].map(n => `<button class="${n <= lv ? "on" : ""}" data-lv="${n}" title="Niveau ${n}">★</button>`).join("")}</span></div>`;
  }).join("");

  box.innerHTML = `
    <div class="card dcard"><h3>🎯 Prochain objectif</h3>${nextHTML}</div>
    <div class="card dcard"><h3>🌱 Habitats faciles à faire</h3>
      <p class="hint">Les moins chers en objets, pour des Pokémon que tu n'as pas encore.</p>
      ${easy.map(x => `<div class="easy"><b>N°${x.h.num} ${esc(x.h.name)}</b> ${habLocLabel(x.h.num)}
        <small>🧱 ${esc(x.h.compo)}</small><small>➜ ${x.miss.map(p => esc(p.name)).join(", ")}</small></div>`).join("")}
    </div>
    <div class="card dcard"><h3>📈 Mes niveaux d'environnement</h3>
      <p class="hint">Clique sur les étoiles pour noter ton niveau dans chaque zone.</p>
      ${levels}
      <details class="qguide"><summary>Ce que débloquent les niveaux</summary><ul>
        <li><b>Niveau 2</b> : premiers kits de construction (abri feuille…) et nouveaux objets en boutique.</li>
        <li><b>Niveau 3</b> : kit de reconstruction du Centre Pokémon, Lunettes mystérieuses (Îles-Nuages).</li>
        <li><b>Niveau 4-5</b> : nouveaux schémas en boutique. Le niveau 5 dans les 4 zones de l'histoire est nécessaire pour le Défi d'initiation.</li>
      </ul></details>
    </div>`;
}
function openQuestZone(zone){
  showTab("quetes"); renderQuests();
  const s = document.getElementById("qZone"); if (s){ s.value = zone; renderQuests(); }
}

// ---------- 2. Liste de courses ----------
function renderCart(){
  initExtra();
  const box = document.getElementById("cartBox"); if (!box) return;
  const nums = Object.keys(state.cart).filter(n => HAB_BY_NUM[n]);
  if (!nums.length){
    box.innerHTML = `<div class="card"><p>Ta liste est vide.</p><p class="hint">Dans l'Habitadex, clique sur <b>🛒</b> sur les habitats que tu veux construire : le site additionne tous les objets à réunir.</p>
      <button class="btn primary" onclick="goTab('habitats')">🌿 Aller à l'Habitadex</button></div>`;
    return;
  }
  const totals = {};
  nums.forEach(n => parseCompo(HAB_BY_NUM[n].compo).forEach(([item, q]) => totals[item] = (totals[item] || 0) + q * state.cart[n]));
  const items = Object.entries(totals).sort((a, b) => a[0].localeCompare(b[0], "fr"));
  const done = items.filter(([i]) => state.cartHave[i]).length;
  box.innerHTML = `
    <div class="cart-grid">
      <div class="card"><h3>🏠 Habitats prévus (${nums.length})</h3>
        ${nums.map(n => { const h = HAB_BY_NUM[n]; return `<div class="cart-hab">
          <div><b>N°${n} ${esc(h.name)}</b>${habLocLabel(n)}</div>
          <div class="qty"><button class="btn small" data-cq="${n}" data-d="-1">−</button><b>${state.cart[n]}</b><button class="btn small" data-cq="${n}" data-d="1">+</button></div>
        </div>`; }).join("")}
        <button class="btn danger small" id="cartClear">🗑️ Vider la liste</button>
      </div>
      <div class="card"><h3>🧱 Objets à réunir <small>${done}/${items.length} prêts</small></h3>
        ${items.map(([i, q]) => `<label class="quest ${state.cartHave[i] ? "done" : ""}"><input type="checkbox" data-have="${esc(i)}" ${state.cartHave[i] ? "checked" : ""}>
          <div><b>${q} × ${esc(i)}</b></div></label>`).join("")}
      </div>
    </div>`;
}
function toggleCart(num){
  initExtra();
  if (state.cart[num]) delete state.cart[num]; else state.cart[num] = 1;
  save(); renderHabs(); renderCart(); updateCartTab();
  toast(state.cart[num] ? "🛒 Ajouté à ta liste de courses" : "Retiré de la liste");
}
function updateCartTab(){
  const b = document.querySelector('#tabs [data-tab="courses"]');
  if (b) b.textContent = `🛒 Courses${Object.keys(state.cart || {}).length ? " (" + Object.keys(state.cart).length + ")" : ""}`;
}

// ---------- Habitadex avec bouton 🛒 ----------
function renderHabs(){
  initExtra();
  const zf = document.getElementById("habZone") ? document.getElementById("habZone").value : "";
  const q = norm($("#habSearch").value), cat = $("#habCat").value, mine = $("#habMine").checked;
  const own = ownedPokes(), placed = placedHabNums();
  const list = HABS.filter(h => {
    const l = habLoc(h.num);
    return (!cat || h.cat.id === cat) && (!mine || placed.has(h.num)) &&
      (!zf || (zf === "all" ? l === "all" : zf.startsWith("only-") ? l === zf.slice(5) : (l === zf || l === "all"))) &&
      (!q || norm(h.num + " " + h.name + " " + h.compo + " " + h.pokes.map(p => p.name).join(" ")).includes(q));
  });
  $("#habCount").textContent = `(${list.length} / ${HABS.length} habitats)`;
  $("#habList").innerHTML = list.map(h => {
    const count = state.markers.filter(m => m.hab === h.num && m.kind !== "repere").length;
    return `<div class="hab" style="--c:${h.cat.color}">
      <button class="cart-btn ${state.cart[h.num] ? "on" : ""}" onclick="toggleCart('${h.num}')" title="Liste de courses">🛒</button>
      <span class="num">${h.cat.emoji} N°${h.num}</span>
      <h4>${esc(h.name)}</h4>
      ${habLocLabel(h.num)}
      <div class="compo">🧱 ${esc(h.compo)}</div>
      <div class="pk">${h.pokes.map(p => pokeChip(p, own)).join("")}</div>
      ${count ? `<span class="placed">📋 Noté ${count} fois dans tes zones</span>` : ""}
      <button class="btn small" onclick="startAddWithHab('${h.num}')">➕ Ajouter à mes zones</button>
    </div>`;
  }).join("") || `<p class="hint">Aucun habitat ne correspond.</p>`;
}

// ---------- 6. Pokédex avec favoris ----------
function toggleFav(name, ev){
  if (ev) ev.stopPropagation();
  initExtra();
  const i = state.favs.indexOf(name);
  if (i >= 0) state.favs.splice(i, 1); else state.favs.push(name);
  save(); renderDex();
}
function renderDex(){
  initExtra();
  const q = norm($("#dexSearch").value), f = $("#dexFilter").value, own = ownedPokes();
  const list = ALL_POKES.filter(n => {
    const has = own.has(norm(n)), fav = state.favs.includes(n);
    return (!q || norm(n).includes(q)) && (f === "all" || (f === "fav" ? fav : f === "found" ? has : !has));
  });
  const found = ALL_POKES.filter(n => own.has(norm(n))).length;
  $("#dexCount").textContent = `(${found} / ${ALL_POKES.length} chez toi · ❤️ ${state.favs.length})`;
  $("#dexList").innerHTML = list.map(n => {
    const p = POKE_INDEX[n], has = own.has(norm(n)), fav = state.favs.includes(n), sn = esc(n).replace(/'/g, "\\'");
    return `<div class="mon ${has ? "have" : ""}" onclick="showPoke('${sn}')">
      <div class="ball">${has ? "✅" : "◓"}</div>
      <div style="flex:1"><b>${esc(n)}${p.vn ? " ★" : ""}</b><small>${p.habs.length} habitat(s) : ${p.habs.slice(0,3).join(", ")}${p.habs.length > 3 ? "…" : ""}</small></div>
      <button class="fav ${fav ? "on" : ""}" onclick="toggleFav('${sn}', event)" title="Favori">${fav ? "❤️" : "🤍"}</button>
    </div>`;
  }).join("") || `<p class="hint">Aucun Pokémon trouvé.</p>`;
}

// ---------- 4, 5, 7, 8, 9. Onglet Infos ----------
function pokeLinks(list){
  return list.split(",").map(n => n.trim()).map(n => POKE_INDEX[n]
    ? `<span class="pkchip" onclick="showPoke('${esc(n).replace(/'/g, "\\'")}')">${esc(n)}</span>` : `<span class="pkchip">${esc(n)}</span>`).join("");
}
function renderInfos(){
  initExtra();
  const box = document.getElementById("infoBox"); if (!box) return;
  const sec = state.infoSec || "spec", q = norm(($("#infoSearch") || {}).value || "");
  const match = (...t) => !q || norm(t.join(" ")).includes(q);
  document.querySelectorAll("#infoNav button").forEach(b => b.classList.toggle("active", b.dataset.sec === sec));
  let html = "";
  if (sec === "spec"){
    html = `<p class="hint">Chaque Pokémon a une ou deux spécialités. Emmène-le avec toi pour qu'il t'aide, ou laisse-le travailler près de chez toi.
      Combo malin : <b>Désordre</b> + <b>Rangement</b> + une boîte commune = ressources récoltées toutes seules.</p>
      <div class="grid">${specialtiesData().filter(s => match(...s)).map(([ic, n, e, ex]) => `<div class="card info-card">
        <h3>${ic} ${n}</h3><p>${e}</p><div class="pk"><small class="hint">Exemples :</small> ${pokeLinks(ex)}</div></div>`).join("")}</div>`;
  }
  if (sec === "moves"){
    html = `<p class="hint">Métamorph copie les capacités des Pokémon qu'il aide. Elles utilisent des PP : mange des Baies Mepo ou un plat pour les recharger. Les capacités actives s'utilisent avec ZR.</p>
      <div class="grid">${movesData().filter(m => match(...m)).map(([n, t, how, eff, up]) => `<div class="card info-card">
        <h3>${n} <span class="tag ${t === "Active" ? "" : "blue"}">${t}</span></h3>
        <p><b>Comment l'avoir :</b> ${how}</p><p><b>Effet :</b> ${eff}</p>${up ? `<p class="up">🍽️ ${up}</p>` : ""}</div>`).join("")}</div>`;
  }
  if (sec === "legend"){
    const d = legendsData(), got = d.filter(l => state.legends[l[0]]).length;
    html = `<p class="hint">Les légendaires ne se capturent pas : tu te lies d'amitié avec eux. Coche ceux que tu as rencontrés (${got}/${d.length}).</p>
      <div class="grid">${d.filter(l => match(...l)).map(([id, n, how, pre]) => `<label class="card info-card legend ${state.legends[id] ? "got" : ""}">
        <h3><input type="checkbox" data-leg="${id}" ${state.legends[id] ? "checked" : ""}> ⭐ ${n}</h3>
        <p>${how}</p>${pre ? `<p class="hint">🔒 ${pre}</p>` : ""}</label>`).join("")}</div>`;
  }
  if (sec === "cook"){
    html = `<div class="card info-card"><h3>🌾 Les cultures</h3>
        <p><span class="tag">Terrassec : haricots</span> <span class="tag">Grisemer : tomates</span> <span class="tag">Collinangle : blé</span></p>
        <p class="hint">Plante, arrose (Pistolet à O) et fais pousser plus vite avec un Pokémon Fertilisation.</p></div>
      <div class="card info-card"><h3>👩‍🍳 Comment cuisiner</h3><ul>
        <li>Il faut un <b>ustensile</b> et des <b>ingrédients</b>. Trois ustensiles se fabriquent grâce aux requêtes de Collinangle ; la marmite se trouve dans le volcan de Collinangle.</li>
        <li>La poêle et la marmite se posent sur une cuisinière.</li>
        <li>Chaque famille de plat a un ingrédient obligatoire. Les autres ingrédients peuvent être n'importe quel aliment qui rend des PP.</li>
        <li>Un plat recharge tous tes PP et <b>améliore une capacité</b> pendant un moment (sa barre de PP devient jaune).</li>
        <li>Un Pokémon qui t'accompagne peut aider : avec la bonne spécialité, il débloque de nouveaux plats.</li>
        <li>Donner un plat à Ronflex moussu renforce ses bienfaits.</li></ul></div>
      <div class="grid">${cookingData().filter(c => match(...c)).map(([ic, n, ust, base, cap, ex]) => `<div class="card info-card">
        <h3>${ic} ${n}</h3><p><b>Ustensile :</b> ${ust}</p><p><b>Ingrédient obligatoire :</b> ${base}</p>
        <p class="up">⬆️ Améliore <b>${cap}</b></p><p class="hint">${ex}</p></div>`).join("")}</div>`;
  }
  if (sec === "dream"){
    const d = plushData(), got = d.filter(p => state.plush[p[0]]).length;
    html = `<div class="card info-card"><h3>🌙 Débloquer les Îles Rêves</h3><ol>
        <li>Trouve Baudrive sur la côte ouest de Terrassec.</li>
        <li>Apprends Éclate-Roc (Tygnon) et casse les rochers fragiles près du Centre Pokémon.</li>
        <li>Construis l'habitat N°016 Zone de courants d'air chaud : 3 feux de camp côte à côte.</li>
        <li>Fais-les allumer par un Pokémon Combustion (ex : Salamèche).</li>
        <li>Montre une peluche à Baudrive : il t'envoie sur l'Île Rêve correspondante, <b>une fois par jour</b>.</li></ol>
        <p class="hint">Sur place : plein de ressources rares, et en creusant tu peux trouver de nouvelles peluches. Coche celles que tu as (${got}/${d.length}).</p></div>
      <div class="grid">${d.filter(p => match(...p)).map(([id, n, isl, res, leg, where]) => `<label class="card info-card legend ${state.plush[id] ? "got" : ""}">
        <h3><input type="checkbox" data-plush="${id}" ${state.plush[id] ? "checked" : ""}> 🧸 Peluche ${n}</h3>
        <p><b>Île :</b> ${isl}</p><p><b>Ressources :</b> ${res}</p>${leg !== "—" ? `<p class="up">⭐ Légendaire possible : ${leg}</p>` : ""}
        <p class="hint">📍 ${where}</p></label>`).join("")}</div>`;
  }
  box.innerHTML = html || `<p class="hint">Rien ne correspond.</p>`;
}

// ---------- 10. Mode sombre ----------
function applyTheme(){ document.body.classList.toggle("dark", !!state.dark); const b = document.getElementById("themeBtn"); if (b) b.textContent = state.dark ? "☀️" : "🌙"; }

// ---------- Mise en place ----------
function setupExtras(){
  if (document.getElementById("tab-infos")) return;
  initExtra();

  // Bouton mode sombre
  document.querySelector(".top").insertAdjacentHTML("beforeend", `<button id="themeBtn" class="theme-btn" title="Mode sombre">🌙</button>`);
  $("#themeBtn").onclick = () => { state.dark = !state.dark; save(); applyTheme(); };
  applyTheme();

  // Nouveaux onglets
  const tabs = $("#tabs"), before = document.querySelector('#tabs [data-tab="carte"]');
  [["courses", "🛒 Courses", () => renderCart()], ["infos", "📚 Infos", () => renderInfos()]].forEach(([id, label, fn]) => {
    const b = document.createElement("button"); b.dataset.tab = id; b.textContent = label;
    b.onclick = () => { showTab(id); fn(); };
    tabs.insertBefore(b, before);
  });
  updateCartTab();

  document.querySelector("main").insertAdjacentHTML("beforeend", `
    <section id="tab-courses" class="tab">
      <h2 class="title">🛒 Liste de courses d'habitats</h2>
      <div id="cartBox"></div>
    </section>
    <section id="tab-infos" class="tab">
      <h2 class="title">📚 Infos du jeu</h2>
      <div class="zone-tabs" id="infoNav">
        <button class="ztab" data-sec="spec" style="--zc:#5fae5b">✨ Spécialités</button>
        <button class="ztab" data-sec="moves" style="--zc:#3b9ad9">🌀 Capacités</button>
        <button class="ztab" data-sec="legend" style="--zc:#d4a017">⭐ Légendaires</button>
        <button class="ztab" data-sec="cook" style="--zc:#e66f9a">🍳 Cultures & cuisine</button>
        <button class="ztab" data-sec="dream" style="--zc:#8a6fc7">🌙 Îles Rêves</button>
      </div>
      <div class="filters"><input id="infoSearch" type="search" placeholder="🔎 Chercher (ex : Arrosage, Surf, Mewtwo…)"></div>
      <div id="infoBox"></div>
    </section>`);

  $("#infoNav").addEventListener("click", e => { const b = e.target.closest("[data-sec]"); if (!b) return; state.infoSec = b.dataset.sec; save(); renderInfos(); });
  $("#infoSearch").addEventListener("input", renderInfos);
  $("#infoBox").addEventListener("change", e => {
    const c = e.target;
    if (c.dataset.leg){ state.legends[c.dataset.leg] = c.checked; if (c.checked) toast("⭐ Légendaire rencontré !"); }
    if (c.dataset.plush){ state.plush[c.dataset.plush] = c.checked; }
    save(); renderInfos();
  });

  $("#cartBox").addEventListener("click", e => {
    const b = e.target.closest("[data-cq]");
    if (b){ const n = b.dataset.cq; state.cart[n] = (state.cart[n] || 0) + +b.dataset.d; if (state.cart[n] <= 0) delete state.cart[n]; save(); renderCart(); renderHabs(); updateCartTab(); }
    if (e.target.id === "cartClear" && confirm("Vider la liste de courses ?")){ state.cart = {}; state.cartHave = {}; save(); renderCart(); renderHabs(); updateCartTab(); }
  });
  $("#cartBox").addEventListener("change", e => {
    const c = e.target; if (!c.dataset.have) return;
    if (c.checked) state.cartHave[c.dataset.have] = true; else delete state.cartHave[c.dataset.have];
    save(); renderCart();
  });

  // Tableau de bord sur l'accueil
  $("#tab-accueil .hero").insertAdjacentHTML("afterend", `<h2 class="title">🏠 Mon tableau de bord</h2><div class="cards dash" id="dash"></div><h2 class="title" style="margin-top:22px">📘 Les bases</h2>`);
  $("#dash").addEventListener("click", e => {
    const b = e.target.closest("[data-lv]"); if (!b) return;
    const z = b.parentElement.dataset.zone, n = +b.dataset.lv;
    state.levels[z] = state.levels[z] === n ? n - 1 : n; save(); renderDash();
  });
  document.querySelector('#tabs [data-tab="accueil"]').addEventListener("click", renderDash);

  // Filtre favoris dans le Pokédex
  $("#dexFilter").insertAdjacentHTML("beforeend", `<option value="fav">❤️ Mes favoris</option>`);

  // Sauvegarde complète à l'export
  $("#exportBtn").onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type:"application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "pokopia-sauvegarde.json";
    document.body.appendChild(a); a.click(); a.remove();
    toast("💾 Sauvegarde téléchargée");
  };
  const oldIn = $("#importInput"), newIn = oldIn.cloneNode(true);
  oldIn.replaceWith(newIn);
  newIn.addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        if (!Array.isArray(data.markers)) throw 0;
        if (!confirm("Importer cette sauvegarde ? Tes données actuelles seront remplacées.")) return;
        state = { ...data, zone: data.zone || "terrassec" };
        save(); applyTheme(); renderAll(); renderQuests(); renderDash(); renderCart(); renderInfos(); updateCartTab();
        toast("📂 Sauvegarde importée");
      } catch { toast("❌ Fichier invalide"); }
    };
    r.readAsText(f); e.target.value = "";
  });
}

setupExtras();
renderAll();
renderDash();// ===================== AJOUT : IMAGES, INVENTAIRE, JOURNAL, CHANTIERS, STATISTIQUES =====================

// ---------- 5. Images des Pokémon (PokéAPI) ----------
function spriteId(name){
  const m = window._spr; if (!m || !name) return null;
  const n = norm(name).replace(/\s+(moussu|de grisemer)$/, "").replace(/\s*\(.*\)$/, "").trim();
  return m[n] || null;
}
function spriteUrl(id){ return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`; }
async function loadSprites(){
  try {
    const cached = JSON.parse(localStorage.getItem("pokopia-sprites-v1") || "null");
    if (cached && Object.keys(cached).length > 500){ window._spr = cached; return afterSprites(); }
  } catch(e) {}
  const map = {};
  const add = (name, id) => { if (name && id) map[norm(name)] = id; };
  // 1) Une seule requête GraphQL (rapide)
  try {
    const r = await fetch("https://beta.pokeapi.co/graphql/v1beta", { method:"POST", headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ query:"query{pokemon_v2_pokemonspeciesname(where:{language_id:{_eq:5}}){name pokemon_species_id}}" }) });
    const j = await r.json();
    (j.data?.pokemon_v2_pokemonspeciesname || []).forEach(x => add(x.name, x.pokemon_species_id));
  } catch(e) {}
  // 2) Sinon : fiche par fiche (plus lent, une seule fois)
  if (Object.keys(map).length < 500){
    for (let start = 1; start <= 1025; start += 40){
      await Promise.all(Array.from({ length: Math.min(40, 1026 - start) }, (_, i) => start + i).map(id =>
        fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}/`).then(r => r.json())
          .then(s => add((s.names.find(n => n.language.name === "fr") || {}).name, id)).catch(() => {})));
      window._spr = map; decorateSprites();
    }
  }
  if (Object.keys(map).length){
    window._spr = map;
    try { localStorage.setItem("pokopia-sprites-v1", JSON.stringify(map)); } catch(e) {}
  }
  afterSprites();
}
function afterSprites(){ decorateSprites(); renderDex(); }
function decorateSprites(){
  if (!window._spr) return;
  document.querySelectorAll(".pkchip:not([data-spr]), .chip:not([data-spr])").forEach(el => {
    const t = [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
    const id = t && spriteId(t.textContent.trim());
    if (id){ el.dataset.spr = 1; el.insertAdjacentHTML("afterbegin", `<img class="spr" src="${spriteUrl(id)}" alt="" loading="lazy">`); }
  });
}
function renderDex(){
  initExtra();
  const q = norm($("#dexSearch").value), f = $("#dexFilter").value, own = ownedPokes();
  const list = ALL_POKES.filter(n => {
    const has = own.has(norm(n)), fav = state.favs.includes(n);
    return (!q || norm(n).includes(q)) && (f === "all" || (f === "fav" ? fav : f === "found" ? has : !has));
  });
  const found = ALL_POKES.filter(n => own.has(norm(n))).length;
  $("#dexCount").textContent = `(${found} / ${ALL_POKES.length} chez toi · ❤️ ${state.favs.length})`;
  $("#dexList").innerHTML = list.map(n => {
    const p = POKE_INDEX[n], has = own.has(norm(n)), fav = state.favs.includes(n), sn = esc(n).replace(/'/g, "\\'"), id = spriteId(n);
    return `<div class="mon ${has ? "have" : ""}" onclick="showPoke('${sn}')">
      <div class="ball">${id ? `<img src="${spriteUrl(id)}" alt="" loading="lazy">` : ""}${has ? `<span class="ok">✅</span>` : (id ? "" : "◓")}</div>
      <div style="flex:1"><b>${esc(n)}${p.vn ? " ★" : ""}</b><small>${p.habs.length} habitat(s) : ${p.habs.slice(0,3).join(", ")}${p.habs.length > 3 ? "…" : ""}</small></div>
      <button class="fav ${fav ? "on" : ""}" onclick="toggleFav('${sn}', event)" title="Favori">${fav ? "❤️" : "🤍"}</button>
    </div>`;
  }).join("") || `<p class="hint">Aucun Pokémon trouvé.</p>`;
}

// ---------- 7. Inventaire ----------
function allItems(){
  if (!window._items){
    const s = new Set(); HABS.forEach(h => parseCompo(h.compo).forEach(([i]) => s.add(i)));
    window._items = [...s].sort((a, b) => a.localeCompare(b, "fr"));
  }
  return window._items;
}
function initSuivi(){ initExtra(); state.inv ||= {}; state.journal ||= []; state.timers ||= []; }
function setInv(item, qty){
  initSuivi();
  qty = Math.max(0, Math.round(+qty || 0));
  if (qty) state.inv[item] = qty; else delete state.inv[item];
  save();
}
function renderInv(){
  initSuivi();
  const box = document.getElementById("invList"); if (!box) return;
  const q = norm($("#invSearch").value);
  const items = Object.entries(state.inv).filter(([i]) => !q || norm(i).includes(q)).sort((a, b) => a[0].localeCompare(b[0], "fr"));
  const total = Object.values(state.inv).reduce((a, b) => a + b, 0);
  $("#invCount").textContent = `(${Object.keys(state.inv).length} objets · ${total} au total)`;
  box.innerHTML = items.map(([i, n]) => `<div class="inv-item">
      <b>${esc(i)}</b>
      <div class="qty"><button class="btn small" data-inv="${esc(i)}" data-d="-1">−</button>
      <input type="number" min="0" value="${n}" data-invset="${esc(i)}">
      <button class="btn small" data-inv="${esc(i)}" data-d="1">+</button>
      <button class="btn small" data-inv="${esc(i)}" data-d="10">+10</button></div>
    </div>`).join("") || `<p class="hint">Ton coffre est vide. Ajoute un objet avec le champ au-dessus.</p>`;
}

// ---------- Liste de courses reliée à l'inventaire ----------
function renderCart(){
  initSuivi();
  const box = document.getElementById("cartBox"); if (!box) return;
  const nums = Object.keys(state.cart).filter(n => HAB_BY_NUM[n]);
  if (!nums.length){
    box.innerHTML = `<div class="card"><p>Ta liste est vide.</p><p class="hint">Dans l'Habitadex, clique sur <b>🛒</b> sur les habitats que tu veux construire : le site additionne tous les objets et les compare à ton inventaire.</p>
      <button class="btn primary" onclick="goTab('habitats')">🌿 Aller à l'Habitadex</button></div>`;
    return;
  }
  const totals = {};
  nums.forEach(n => parseCompo(HAB_BY_NUM[n].compo).forEach(([item, q]) => totals[item] = (totals[item] || 0) + q * state.cart[n]));
  const items = Object.entries(totals).sort((a, b) => a[0].localeCompare(b[0], "fr"));
  const ready = items.filter(([i, q]) => (state.inv[i] || 0) >= q || state.cartHave[i]).length;
  box.innerHTML = `
    <div class="cart-grid">
      <div class="card"><h3>🏠 Habitats prévus (${nums.length})</h3>
        ${nums.map(n => { const h = HAB_BY_NUM[n]; return `<div class="cart-hab">
          <div><b>N°${n} ${esc(h.name)}</b>${habLocLabel(n)}</div>
          <div class="qty"><button class="btn small" data-cq="${n}" data-d="-1">−</button><b>${state.cart[n]}</b><button class="btn small" data-cq="${n}" data-d="1">+</button>
          <button class="btn small" data-built="${n}" title="Retire les objets de ton inventaire">🏗️ Construit</button></div>
        </div>`; }).join("")}
        <button class="btn danger small" id="cartClear">🗑️ Vider la liste</button>
      </div>
      <div class="card"><h3>🧱 Objets à réunir <small>${ready}/${items.length} prêts</small></h3>
        <p class="hint">Comparé à ton 🎒 inventaire. Coche à la main si tu n'utilises pas l'inventaire.</p>
        ${items.map(([i, q]) => { const have = state.inv[i] || 0, ok = have >= q || state.cartHave[i];
          return `<label class="quest ${ok ? "done" : ""}"><input type="checkbox" data-have="${esc(i)}" ${ok ? "checked" : ""}>
          <div><b>${q} × ${esc(i)}</b><small>${have >= q ? `✅ Tu en as ${have}` : have ? `Tu en as ${have} · <b class="warn">il en manque ${q - have}</b>` : `<b class="warn">Il en manque ${q}</b>`}</small></div>
          <button type="button" class="btn small" data-addinv="${esc(i)}" title="+1 dans l'inventaire">+1</button></label>`; }).join("")}
      </div>
    </div>`;
}

// ---------- Journal ----------
function today(){ const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
function frDate(s){ try { return new Date(s + "T12:00").toLocaleDateString("fr-FR", { weekday:"long", day:"numeric", month:"long", year:"numeric" }); } catch(e) { return s; } }
function renderJournal(){
  initSuivi();
  const box = document.getElementById("jList"); if (!box) return;
  const q = norm($("#jSearch").value);
  const list = state.journal.filter(e => !q || norm(e.title + " " + e.text + " " + (ZONE_BY_ID[e.zone]?.name || "")).includes(q))
    .sort((a, b) => b.date.localeCompare(a.date) || b.created - a.created);
  let last = "";
  box.innerHTML = list.map(e => {
    const head = e.date !== last ? `<h3 class="jdate">📅 ${frDate(e.date)}</h3>` : ""; last = e.date;
    const z = ZONE_BY_ID[e.zone];
    return `${head}<div class="card jentry">
      <div class="jtop"><b>${e.mood || "📝"} ${esc(e.title || "Session")}</b>${z ? `<span class="loc" style="--zc:${z.head}">${z.name}</span>` : ""}</div>
      ${e.text ? `<p>${esc(e.text).replace(/\n/g, "<br>")}</p>` : ""}
      <div class="jact"><button class="btn small" data-jedit="${e.id}">✏️ Modifier</button><button class="btn small danger" data-jdel="${e.id}">🗑️</button></div>
    </div>`;
  }).join("") || `<p class="hint">Ton journal est vide. Raconte ta première session !</p>`;
  $("#jCount").textContent = `(${state.journal.length} entrée${state.journal.length > 1 ? "s" : ""})`;
}
let _jEdit = null;
function jReset(){ _jEdit = null; $("#jDate").value = today(); $("#jTitle").value = ""; $("#jText").value = ""; $("#jZone").value = ""; $("#jMood").value = "😊"; $("#jSave").textContent = "📓 Ajouter au journal"; }

// ---------- Minuteurs de chantier ----------
function timerPresets(){
  return [["🍃 Abri feuille", 10], ["🏠 Abri / petite maison", 10], ["🏢 Étage du grand bâtiment", 1440], ["❄️ Bâtiment légendaire", 1440], ["🌾 Pousse des cultures", 60]];
}
function fmtLeft(ms){
  if (ms <= 0) return "Terminé !";
  const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
  return (h ? h + " h " : "") + String(m).padStart(h ? 2 : 1, "0") + " min " + String(sec).padStart(2, "0") + " s";
}
function addTimer(label, minutes, zone){
  initSuivi();
  if (!minutes || minutes <= 0) return toast("Indique une durée");
  state.timers.push({ id: uid(), label, zone, start: Date.now(), end: Date.now() + minutes * 60000, done: false });
  save(); renderTimers(); toast("⏱️ Minuteur lancé");
  if ("Notification" in window && Notification.permission === "default") { try { Notification.requestPermission(); } catch(e) {} }
}
function renderTimers(){
  initSuivi();
  const box = document.getElementById("tList"); if (!box) return;
  const now = Date.now();
  const list = [...state.timers].sort((a, b) => a.end - b.end);
  box.innerHTML = list.map(t => {
    const left = t.end - now, pct = Math.min(100, Math.max(0, (now - t.start) / (t.end - t.start) * 100)), z = ZONE_BY_ID[t.zone];
    return `<div class="card timer ${left <= 0 ? "finished" : ""}" data-tid="${t.id}">
      <div class="jtop"><b>${esc(t.label)}</b>${z ? `<span class="loc" style="--zc:${z.head}">${z.name}</span>` : ""}</div>
      <div class="tleft">${left <= 0 ? "✅ Terminé !" : "⏳ " + fmtLeft(left)}</div>
      <div class="qprog small"><div style="width:${pct}%"></div></div>
      <small class="hint">Fin : ${new Date(t.end).toLocaleString("fr-FR", { weekday:"short", hour:"2-digit", minute:"2-digit" })}</small>
      <div class="jact"><button class="btn small danger" data-tdel="${t.id}">${left <= 0 ? "✔️ OK, retirer" : "✖ Annuler"}</button></div>
    </div>`;
  }).join("") || `<p class="hint">Aucun chantier en cours.</p>`;
  updateTimerTab();
}
function updateTimerTab(){
  const b = document.querySelector('#tabs [data-tab="chantiers"]'); if (!b) return;
  const now = Date.now(), run = (state.timers || []).filter(t => t.end > now).length, fin = (state.timers || []).filter(t => t.end <= now).length;
  b.textContent = "⏱️ Chantiers" + (fin ? ` ✅${fin}` : run ? ` (${run})` : "");
}
function beep(){
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, .25, .5].forEach(d => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(.2, ctx.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + d + .2); o.start(ctx.currentTime + d); o.stop(ctx.currentTime + d + .22); });
  } catch(e) {}
}
function tickTimers(){
  initSuivi();
  let changed = false;
  state.timers.forEach(t => {
    if (!t.done && t.end <= Date.now()){
      t.done = true; changed = true;
      toast(`🏗️ Chantier terminé : ${t.label}`); beep();
      try { if ("Notification" in window && Notification.permission === "granted") new Notification("Pokopia — chantier terminé !", { body: t.label }); } catch(e) {}
    }
  });
  if (changed) save();
  if (document.getElementById("tab-chantiers")?.classList.contains("active")){
    const now = Date.now();
    state.timers.forEach(t => {
      const el = document.querySelector(`[data-tid="${t.id}"]`); if (!el) return;
      const left = t.end - now;
      el.querySelector(".tleft").textContent = left <= 0 ? "✅ Terminé !" : "⏳ " + fmtLeft(left);
      el.querySelector(".qprog div").style.width = Math.min(100, (now - t.start) / (t.end - t.start) * 100) + "%";
      el.classList.toggle("finished", left <= 0);
    });
  }
  updateTimerTab();
}

// ---------- 6. Statistiques ----------
function bar(label, val, max, color, extra){
  const pct = max ? Math.round(val / max * 100) : 0;
  return `<div class="sbar"><div class="slabel"><span>${label}</span><b>${extra ?? `${val}/${max}`} · ${pct}%</b></div>
    <div class="strack"><div style="width:${pct}%;background:${color}"></div></div></div>`;
}
function renderStatsTab(){
  initSuivi();
  const box = document.getElementById("statsBox"); if (!box) return;
  const own = ownedPokes(), habs = state.markers.filter(m => m.kind !== "repere");
  const found = ALL_POKES.filter(p => own.has(norm(p))).length;

  // Pokédex par zone (Pokémon des habitats propres à chaque zone + habitats « partout »)
  const zoneDex = ["terrassec","grisemer","collinangle","flotiles","all"].map(z => {
    const set = new Set(); HABS.filter(h => habLoc(h.num) === z).forEach(h => h.pokes.forEach(p => set.add(p.name)));
    const got = [...set].filter(p => own.has(norm(p))).length;
    return z === "all" ? bar("🌍 Habitats de toutes les zones", got, set.size, "#3b9ad9") : bar(ZONE_BY_ID[z].name, got, set.size, ZONE_BY_ID[z].head);
  }).join("");

  // Habitats par catégorie
  const byCat = CATS.map(c => [c, habs.filter(m => (m.hab ? HAB_BY_NUM[m.hab]?.cat.id : "maison") === c.id).length]).filter(([, n]) => n);
  const maxCat = Math.max(1, ...byCat.map(([, n]) => n));
  // Habitats par zone
  const byZone = ZONES.map(z => [z, habs.filter(m => m.zone === z.id).length]);
  const maxZone = Math.max(1, ...byZone.map(([, n]) => n));

  // Quêtes par zone
  const qz = questData().map(g => bar(ZONE_BY_ID[g.zone].name, g.list.filter(q => state.quests[q[0]]).length, g.list.length, ZONE_BY_ID[g.zone].head)).join("")
    + bar("🏅 Défi d'initiation", initiationSteps().filter(s => state.quests[s[0]]).length, initiationSteps().length, "#f2b705");

  const leg = legendsData(), plush = plushData();
  const typesDone = placedHabNums().size;
  box.innerHTML = `
    <div class="kpis">
      <div class="card kpi"><b>${Math.round(found / ALL_POKES.length * 100)}%</b><small>Pokédex des habitats</small></div>
      <div class="card kpi"><b>${habs.length}</b><small>habitats notés</small></div>
      <div class="card kpi"><b>${typesDone}/${HABS.length}</b><small>types d'habitats</small></div>
      <div class="card kpi"><b>${leg.filter(l => state.legends[l[0]]).length}/${leg.length}</b><small>légendaires</small></div>
      <div class="card kpi"><b>${plush.filter(p => state.plush[p[0]]).length}/${plush.length}</b><small>peluches</small></div>
      <div class="card kpi"><b>${state.journal.length}</b><small>sessions au journal</small></div>
    </div>
    <div class="cards">
      <div class="card"><h3>📖 Pokédex par zone</h3>${zoneDex}${bar("⭐ Total", found, ALL_POKES.length, "#5fae5b")}</div>
      <div class="card"><h3>📜 Quêtes par zone</h3>${qz}</div>
      <div class="card"><h3>🌿 Mes habitats par catégorie</h3>${byCat.length ? byCat.map(([c, n]) => bar(c.label, n, maxCat, c.color, n)).join("") : `<p class="hint">Aucun habitat noté pour l'instant.</p>`}</div>
      <div class="card"><h3>🗺️ Mes habitats par zone</h3>${byZone.map(([z, n]) => bar(z.name, n, maxZone, z.head, n)).join("")}</div>
    </div>
    <p class="hint">Les barres « catégorie » et « zone » se comparent à ta zone ou catégorie la plus remplie.</p>`;
}

// ---------- Mise en place ----------
function setupSuivi(){
  if (document.getElementById("tab-inventaire")) return;
  initSuivi();
  const tabs = $("#tabs"), before = document.querySelector('#tabs [data-tab="carte"]');
  [["inventaire","🎒 Inventaire", renderInv], ["journal","📓 Journal", renderJournal], ["chantiers","⏱️ Chantiers", renderTimers], ["stats","📊 Stats", renderStatsTab]].forEach(([id, label, fn]) => {
    const b = document.createElement("button"); b.dataset.tab = id; b.textContent = label;
    b.onclick = () => { showTab(id); fn(); };
    tabs.insertBefore(b, before);
  });
  const zoneOpts = ZONES.map(z => `<option value="${z.id}">${z.name}</option>`).join("");

  document.querySelector("main").insertAdjacentHTML("beforeend", `
    <section id="tab-inventaire" class="tab">
      <h2 class="title">🎒 Mon inventaire <small id="invCount"></small></h2>
      <div class="filters">
        <input id="invItem" list="invDatalist" placeholder="Objet (ex : Herbe verte, Bois, Fer…)" autocomplete="off">
        <input id="invQty" type="number" min="1" value="1" style="width:90px">
        <button id="invAdd" class="btn primary">➕ Ajouter</button>
      </div>
      <datalist id="invDatalist">${allItems().map(i => `<option value="${esc(i)}">`).join("")}</datalist>
      <div class="filters"><input id="invSearch" type="search" placeholder="🔎 Chercher dans mon coffre"></div>
      <div id="invList" class="inv-grid"></div>
      <p class="hint">Ton inventaire est relié à la 🛒 liste de courses : elle t'affiche ce qu'il te manque.</p>
    </section>

    <section id="tab-journal" class="tab">
      <h2 class="title">📓 Journal de partie <small id="jCount"></small></h2>
      <div class="card jform">
        <div class="filters">
          <input id="jDate" type="date">
          <select id="jMood"><option>😊</option><option>🤩</option><option>😌</option><option>😤</option><option>😴</option><option>🎉</option></select>
          <select id="jZone"><option value="">Toutes les zones</option>${zoneOpts}</select>
          <input id="jTitle" placeholder="Titre (ex : Enfin la pluie à Terrassec !)">
        </div>
        <textarea id="jText" rows="3" placeholder="Qu'as-tu fait pendant cette session ?"></textarea>
        <div class="dlg-actions"><button id="jQuick" class="btn small">⚡ Résumé auto du jour</button><span class="spacer"></span>
          <button id="jCancel" class="btn">Annuler</button><button id="jSave" class="btn primary">📓 Ajouter au journal</button></div>
      </div>
      <div class="filters"><input id="jSearch" type="search" placeholder="🔎 Chercher dans le journal"></div>
      <div id="jList"></div>
    </section>

    <section id="tab-chantiers" class="tab">
      <h2 class="title">⏱️ Minuteurs de chantier</h2>
      <p class="hint">Lance un minuteur quand tu démarres une construction : le site te prévient quand c'est fini (son + notification si tu l'autorises). Les minuteurs continuent même si tu fermes la page.</p>
      <div class="card">
        <h3>Raccourcis</h3>
        <div class="presets">${timerPresets().map(([l, m]) => `<button class="btn" data-preset="${m}" data-label="${esc(l)}">${l} <small>${m >= 60 ? m / 60 + " h" : m + " min"}</small></button>`).join("")}</div>
        <h3 style="margin-top:14px">Minuteur perso</h3>
        <div class="filters">
          <input id="tLabel" placeholder="Nom du chantier (ex : Centre Pokémon)">
          <select id="tZone"><option value="">Zone</option>${zoneOpts}</select>
          <input id="tH" type="number" min="0" value="0" style="width:80px"> h
          <input id="tM" type="number" min="0" value="10" style="width:80px"> min
          <button id="tAdd" class="btn primary">▶️ Lancer</button>
        </div>
      </div>
      <div id="tList" class="cards" style="margin-top:14px"></div>
    </section>

    <section id="tab-stats" class="tab">
      <h2 class="title">📊 Mes statistiques</h2>
      <div id="statsBox"></div>
    </section>`);

  // Inventaire
  const invAdd = () => {
    const i = $("#invItem").value.trim(); if (!i) return;
    const known = allItems().find(x => norm(x) === norm(i)) || i;
    setInv(known, (state.inv[known] || 0) + Math.max(1, +$("#invQty").value || 1));
    $("#invItem").value = ""; $("#invQty").value = 1; renderInv(); toast("🎒 Ajouté au coffre");
  };
  $("#invAdd").onclick = invAdd;
  $("#invItem").addEventListener("keydown", e => { if (e.key === "Enter") invAdd(); });
  $("#invSearch").addEventListener("input", renderInv);
  $("#invList").addEventListener("click", e => { const b = e.target.closest("[data-inv]"); if (!b) return; setInv(b.dataset.inv, (state.inv[b.dataset.inv] || 0) + +b.dataset.d); renderInv(); });
  $("#invList").addEventListener("change", e => { const c = e.target.closest("[data-invset]"); if (!c) return; setInv(c.dataset.invset, c.value); renderInv(); });

  // Courses ↔ inventaire
  $("#cartBox").addEventListener("click", e => {
    const a = e.target.closest("[data-addinv]");
    if (a){ e.preventDefault(); setInv(a.dataset.addinv, (state.inv[a.dataset.addinv] || 0) + 1); renderCart(); return; }
    const b = e.target.closest("[data-built]"); if (!b) return;
    const n = b.dataset.built, h = HAB_BY_NUM[n];
    if (!confirm(`Tu as construit « ${h.name} » ? Les objets seront retirés de ton inventaire.`)) return;
    parseCompo(h.compo).forEach(([i, q]) => { if (state.inv[i]) setInv(i, state.inv[i] - q); });
    state.cart[n]--; if (state.cart[n] <= 0) delete state.cart[n];
    save(); renderCart(); renderHabs(); updateCartTab(); toast("🏗️ Bravo ! Pense à le noter dans Mes zones");
  }, true);

  // Journal
  jReset();
  $("#jSave").onclick = () => {
    const e = { date: $("#jDate").value || today(), title: $("#jTitle").value.trim(), text: $("#jText").value.trim(), zone: $("#jZone").value, mood: $("#jMood").value };
    if (!e.title && !e.text) return toast("Écris quelque chose 🙂");
    if (_jEdit) Object.assign(state.journal.find(x => x.id === _jEdit), e);
    else state.journal.push({ id: uid(), created: Date.now(), ...e });
    save(); jReset(); renderJournal(); toast("📓 Journal mis à jour");
  };
  $("#jCancel").onclick = jReset;
  $("#jSearch").addEventListener("input", renderJournal);
  $("#jQuick").onclick = () => {
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const newHabs = state.markers.filter(m => m.kind !== "repere" && (m.date || 0) >= t0.getTime());
    const pokes = [...new Set(newHabs.flatMap(m => m.pokes))];
    const lines = [];
    if (newHabs.length) lines.push(`Habitats ajoutés : ${newHabs.map(m => markerTitle(m)).join(", ")}.`);
    if (pokes.length) lines.push(`Pokémon : ${pokes.join(", ")}.`);
    lines.push(`Progression : ${allQuestIds().filter(id => state.quests[id]).length} quêtes cochées, ${ALL_POKES.filter(p => ownedPokes().has(norm(p))).length} Pokémon chez moi.`);
    $("#jText").value = ($("#jText").value ? $("#jText").value + "\n" : "") + lines.join("\n");
  };
  $("#jList").addEventListener("click", e => {
    const ed = e.target.closest("[data-jedit]"), del = e.target.closest("[data-jdel]");
    if (ed){
      const x = state.journal.find(j => j.id === ed.dataset.jedit); _jEdit = x.id;
      $("#jDate").value = x.date; $("#jTitle").value = x.title; $("#jText").value = x.text; $("#jZone").value = x.zone || ""; $("#jMood").value = x.mood || "😊";
      $("#jSave").textContent = "💾 Enregistrer"; window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (del && confirm("Supprimer cette entrée ?")){ state.journal = state.journal.filter(j => j.id !== del.dataset.jdel); save(); renderJournal(); }
  });

  // Chantiers
  document.querySelector("#tab-chantiers .presets").addEventListener("click", e => {
    const b = e.target.closest("[data-preset]"); if (b) addTimer(b.dataset.label, +b.dataset.preset, "");
  });
  $("#tAdd").onclick = () => addTimer($("#tLabel").value.trim() || "Chantier", (+$("#tH").value || 0) * 60 + (+$("#tM").value || 0), $("#tZone").value);
  $("#tList").addEventListener("click", e => {
    const b = e.target.closest("[data-tdel]"); if (!b) return;
    state.timers = state.timers.filter(t => t.id !== b.dataset.tdel); save(); renderTimers();
  });
  setInterval(tickTimers, 1000);

  // Images sur les étiquettes de Pokémon (ajoutées automatiquement)
  let raf = 0;
  new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(decorateSprites); })
    .observe(document.body, { childList: true, subtree: true });
}

setupSuivi();
renderAll();
updateTimerTab();
loadSprites();// ===================== AJOUT : COFFRES, RAPPELS DU JOUR, THÈMES PAR ZONE =====================

// ---------- Coffres ----------
function initCoffres(){ initSuivi(); state.chests ||= []; }
function chestQty(item){ return (state.chests || []).reduce((a, c) => a + (c.items[item] || 0), 0); }
function totalQty(item){ return (state.inv?.[item] || 0) + chestQty(item); }
function whereIs(item){
  const w = [];
  if (state.inv?.[item]) w.push(`${state.inv[item]} sur toi`);
  (state.chests || []).forEach(c => { if (c.items[item]) w.push(`${c.items[item]} dans ${c.name}`); });
  return w.join(", ");
}
function setChestItem(id, item, qty){
  const c = state.chests.find(x => x.id === id); if (!c) return;
  qty = Math.max(0, Math.round(+qty || 0));
  if (qty) c.items[item] = qty; else delete c.items[item];
  save();
}
function renderChests(){
  initCoffres();
  const box = document.getElementById("chestList"); if (!box) return;
  const q = norm(($("#invSearch") || {}).value || "");
  const zoneOpts = id => `<option value="">Sans zone</option>` + ZONES.map(z => `<option value="${z.id}" ${z.id === id ? "selected" : ""}>${z.name}</option>`).join("");
  box.innerHTML = state.chests.map(c => {
    const z = ZONE_BY_ID[c.zone];
    const items = Object.entries(c.items).filter(([i]) => !q || norm(i + " " + c.name + " " + (c.place || "")).includes(q)).sort((a, b) => a[0].localeCompare(b[0], "fr"));
    if (q && !items.length && !norm(c.name + " " + (c.place || "")).includes(q)) return "";
    const nb = Object.values(c.items).reduce((a, b) => a + b, 0);
    return `<div class="card chest" data-chest="${c.id}" style="--zc:${z ? z.head : "#a07c52"}">
      <div class="chest-head">
        <div><h3>📦 ${esc(c.name)}</h3><small>${z ? `<span class="loc" style="--zc:${z.head}">${z.name}</span> ` : ""}${c.place ? "📍 " + esc(c.place) : ""}</small></div>
        <div class="jact"><button class="btn small" data-cedit="${c.id}">✏️</button><button class="btn small danger" data-cdel="${c.id}">🗑️</button></div>
      </div>
      <div class="chest-edit hidden" data-ceditbox="${c.id}">
        <input data-cf="name" value="${esc(c.name)}" placeholder="Nom du coffre">
        <select data-cf="zone">${zoneOpts(c.zone)}</select>
        <input data-cf="place" value="${esc(c.place || "")}" placeholder="Emplacement (ex : dans ma maison, à côté du PC)">
        <button class="btn small primary" data-csave="${c.id}">💾 Enregistrer</button>
      </div>
      <small class="hint">${Object.keys(c.items).length} objet(s) différent(s) · ${nb} au total</small>
      <div class="chest-items">${items.map(([i, n]) => `<div class="inv-item">
        <b>${esc(i)}</b>
        <div class="qty"><button class="btn small" data-ci="${esc(i)}" data-d="-1">−</button>
        <input type="number" min="0" value="${n}" data-ciset="${esc(i)}">
        <button class="btn small" data-ci="${esc(i)}" data-d="1">+</button></div>
      </div>`).join("") || `<p class="hint">Vide pour l'instant.</p>`}</div>
      <div class="filters chest-add">
        <input data-cnew="item" list="invDatalist" placeholder="Ajouter un objet" autocomplete="off">
        <input data-cnew="qty" type="number" min="1" value="1" style="width:80px">
        <button class="btn small primary" data-cadd="${c.id}">➕</button>
      </div>
    </div>`;
  }).join("") || `<p class="hint">Aucun coffre. Crée ton premier rangement ci-dessus !</p>`;

  // Où est mon objet ? (recherche dans tout)
  const found = document.getElementById("whereBox");
  if (found){
    if (q){
      const names = [...new Set([...Object.keys(state.inv), ...state.chests.flatMap(c => Object.keys(c.items))])].filter(i => norm(i).includes(q));
      found.innerHTML = names.length ? `<div class="card where"><h3>🔎 Où sont mes objets ?</h3>${names.map(i => `<p><b>${esc(i)}</b> : ${totalQty(i)} au total (${whereIs(i)})</p>`).join("")}</div>` : "";
    } else found.innerHTML = "";
  }
}

// ---------- Liste de courses : inventaire + coffres ----------
function renderCart(){
  initCoffres();
  const box = document.getElementById("cartBox"); if (!box) return;
  const nums = Object.keys(state.cart).filter(n => HAB_BY_NUM[n]);
  if (!nums.length){
    box.innerHTML = `<div class="card"><p>Ta liste est vide.</p><p class="hint">Dans l'Habitadex, clique sur <b>🛒</b> sur les habitats que tu veux construire : le site additionne tous les objets et les compare à ton inventaire et à tes coffres.</p>
      <button class="btn primary" onclick="goTab('habitats')">🌿 Aller à l'Habitadex</button></div>`;
    return;
  }
  const totals = {};
  nums.forEach(n => parseCompo(HAB_BY_NUM[n].compo).forEach(([item, q]) => totals[item] = (totals[item] || 0) + q * state.cart[n]));
  const items = Object.entries(totals).sort((a, b) => a[0].localeCompare(b[0], "fr"));
  const ready = items.filter(([i, q]) => totalQty(i) >= q || state.cartHave[i]).length;
  box.innerHTML = `
    <div class="cart-grid">
      <div class="card"><h3>🏠 Habitats prévus (${nums.length})</h3>
        ${nums.map(n => { const h = HAB_BY_NUM[n]; return `<div class="cart-hab">
          <div><b>N°${n} ${esc(h.name)}</b>${habLocLabel(n)}</div>
          <div class="qty"><button class="btn small" data-cq="${n}" data-d="-1">−</button><b>${state.cart[n]}</b><button class="btn small" data-cq="${n}" data-d="1">+</button>
          <button class="btn small" data-built2="${n}" title="Retire les objets de ton inventaire puis de tes coffres">🏗️ Construit</button></div>
        </div>`; }).join("")}
        <button class="btn danger small" id="cartClear">🗑️ Vider la liste</button>
      </div>
      <div class="card"><h3>🧱 Objets à réunir <small>${ready}/${items.length} prêts</small></h3>
        <p class="hint">Comparé à ton 🎒 inventaire et à tes 📦 coffres.</p>
        ${items.map(([i, q]) => { const have = totalQty(i), ok = have >= q || state.cartHave[i], w = whereIs(i);
          return `<label class="quest ${ok ? "done" : ""}"><input type="checkbox" data-have="${esc(i)}" ${ok ? "checked" : ""}>
          <div><b>${q} × ${esc(i)}</b><small>${have >= q ? `✅ Tu en as ${have}` : have ? `Tu en as ${have} · <b class="warn">il en manque ${q - have}</b>` : `<b class="warn">Il en manque ${q}</b>`}${w ? ` <span class="where-s">(${esc(w)})</span>` : ""}</small></div>
          <button type="button" class="btn small" data-addinv="${esc(i)}" title="+1 dans l'inventaire">+1</button></label>`; }).join("")}
      </div>
    </div>`;
}
function missingCount(){
  initCoffres();
  const totals = {};
  Object.keys(state.cart || {}).filter(n => HAB_BY_NUM[n]).forEach(n => parseCompo(HAB_BY_NUM[n].compo).forEach(([i, q]) => totals[i] = (totals[i] || 0) + q * state.cart[n]));
  return Object.entries(totals).filter(([i, q]) => totalQty(i) < q && !state.cartHave[i]).length;
}

// ---------- Rappels du jour ----------
function renderReminders(force){
  initCoffres();
  const box = document.getElementById("remindBox"); if (!box) return;
  const t = today();
  if (state.remindHidden === t && !force){ box.innerHTML = ""; return; }
  const now = Date.now(), r = [];
  const fin = state.timers.filter(x => x.end <= now), run = state.timers.filter(x => x.end > now).sort((a, b) => a.end - b.end);
  if (fin.length) r.push(`🏗️ <b>${fin.length} chantier${fin.length > 1 ? "s" : ""} terminé${fin.length > 1 ? "s" : ""}</b> : ${fin.map(x => esc(x.label)).join(", ")} <button class="btn small" onclick="goTab('chantiers');renderTimers()">Voir</button>`);
  else if (run.length) r.push(`⏳ ${run.length} chantier${run.length > 1 ? "s" : ""} en cours, le prochain finit dans <b>${fmtLeft(run[0].end - now).replace(/ \d+ s$/, "")}</b>.`);
  if (state.dreamDay !== t) r.push(`🌙 Tu n'as pas encore fait ton <b>Île Rêve</b> aujourd'hui. <button class="btn small" data-dream="1">✅ C'est fait</button>`);
  else r.push(`🌙 Île Rêve faite aujourd'hui ✅`);
  if (!state.journal.some(j => j.date === t)) r.push(`📓 Pense à noter ta session dans le journal. <button class="btn small" onclick="goTab('journal');renderJournal()">Écrire</button>`);
  const miss = missingCount();
  if (miss) r.push(`🛒 Il te manque <b>${miss} objet${miss > 1 ? "s" : ""}</b> pour ta liste de courses. <button class="btn small" onclick="goTab('courses');renderCart()">Voir</button>`);
  let next = null;
  for (const g of questData()){ const q = g.list.find(x => x[1] && !state.quests[x[0]]); if (q){ next = { zone: g.zone, q }; break; } }
  if (next) r.push(`⭐ Prochaine quête : <b>${esc(next.q[2])}</b> (${ZONE_BY_ID[next.zone].name}) <button class="btn small" onclick="openQuestZone('${next.zone}')">Guide</button>`);
  const hour = new Date().getHours(), hello = hour < 6 ? "Bonne nuit" : hour < 18 ? "Bonjour" : "Bonsoir";
  box.innerHTML = `<div class="card reminders">
    <div class="chest-head"><h3>🔔 ${hello} ! Tes rappels du jour</h3><button class="btn small" id="remindHide">✖ Masquer pour aujourd'hui</button></div>
    <ul>${r.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
}

// ---------- Thèmes par zone ----------
function themesData(){
  return [
    ["", "🌱 Pokopia", "#5fae5b"], ["terrassec", "🏜️ Terrassec", "#c9963d"], ["grisemer", "🌊 Grisemer", "#5d6b78"],
    ["collinangle", "🌋 Collinangle", "#b4532f"], ["flotiles", "☁️ Flotîles-Millefeux", "#8f74d6"],
    ["villenouvelle", "🏡 Ville-Nouvelle", "#4f9e57"], ["fondsbulleux", "🫧 Fonds-Bulleux", "#2b8db5"]
  ];
}
function applyZoneTheme(){
  document.body.dataset.theme = state.theme || "";
  document.querySelectorAll("#themePop [data-th]").forEach(b => b.classList.toggle("active", b.dataset.th === (state.theme || "")));
}

// ---------- Mise en place ----------
function setupCoffres(){
  if (document.getElementById("chestList")) return;
  initCoffres();

  // Section coffres dans l'onglet Inventaire
  $("#invList").insertAdjacentHTML("afterend", `
    <div id="whereBox"></div>
    <h2 class="title" style="margin-top:24px">📦 Mes coffres et rangements</h2>
    <div class="card">
      <div class="filters" style="margin:0">
        <input id="chName" placeholder="Nom du coffre (ex : Coffre bois, Armoire cuisine…)">
        <select id="chZone"><option value="">Zone</option>${ZONES.map(z => `<option value="${z.id}">${z.name}</option>`).join("")}</select>
        <input id="chPlace" placeholder="Emplacement (ex : dans ma maison, près du PC)">
        <button id="chAdd" class="btn primary">➕ Créer le coffre</button>
      </div>
    </div>
    <div id="chestList" class="cards" style="margin-top:14px"></div>`);
  $("#invSearch").placeholder = "🔎 Chercher dans mon inventaire et mes coffres (où est mon Fer ?)";
  $("#invSearch").addEventListener("input", renderChests);
  document.querySelector('#tabs [data-tab="inventaire"]').addEventListener("click", renderChests);

  $("#chAdd").onclick = () => {
    const name = $("#chName").value.trim(); if (!name) return toast("Donne un nom à ton coffre");
    state.chests.push({ id: uid(), name, zone: $("#chZone").value, place: $("#chPlace").value.trim(), items: {} });
    $("#chName").value = ""; $("#chPlace").value = ""; save(); renderChests(); toast("📦 Coffre créé");
  };
  const list = $("#chestList");
  list.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const card = b.closest("[data-chest]"), id = card?.dataset.chest, c = state.chests.find(x => x.id === id);
    if (!c) return;
    if (b.dataset.ci){ setChestItem(id, b.dataset.ci, (c.items[b.dataset.ci] || 0) + +b.dataset.d); renderChests(); }
    if (b.dataset.cadd){
      const it = card.querySelector('[data-cnew="item"]').value.trim(); if (!it) return;
      const known = allItems().find(x => norm(x) === norm(it)) || it;
      setChestItem(id, known, (c.items[known] || 0) + Math.max(1, +card.querySelector('[data-cnew="qty"]').value || 1));
      renderChests(); toast(`📦 Rangé dans ${c.name}`);
    }
    if (b.dataset.cedit) card.querySelector("[data-ceditbox]").classList.toggle("hidden");
    if (b.dataset.csave){
      c.name = card.querySelector('[data-cf="name"]').value.trim() || c.name;
      c.zone = card.querySelector('[data-cf="zone"]').value;
      c.place = card.querySelector('[data-cf="place"]').value.trim();
      save(); renderChests(); toast("💾 Coffre mis à jour");
    }
    if (b.dataset.cdel && confirm(`Supprimer le coffre « ${c.name} » et tout son contenu noté ?`)){
      state.chests = state.chests.filter(x => x.id !== id); save(); renderChests();
    }
  });
  list.addEventListener("change", e => {
    const i = e.target.closest("[data-ciset]"); if (!i) return;
    setChestItem(i.closest("[data-chest]").dataset.chest, i.dataset.ciset, i.value); renderChests();
  });
  list.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.dataset.cnew) e.target.closest("[data-chest]").querySelector("[data-cadd]").click();
  });

  // « Construit » : retire d'abord de l'inventaire, puis des coffres
  $("#cartBox").addEventListener("click", e => {
    const b = e.target.closest("[data-built2]"); if (!b) return;
    const n = b.dataset.built2, h = HAB_BY_NUM[n];
    if (!confirm(`Tu as construit « ${h.name} » ? Les objets seront retirés de ton inventaire, puis de tes coffres.`)) return;
    parseCompo(h.compo).forEach(([i, q]) => {
      let rest = q;
      const fromInv = Math.min(rest, state.inv[i] || 0); if (fromInv){ setInv(i, state.inv[i] - fromInv); rest -= fromInv; }
      state.chests.forEach(c => { const take = Math.min(rest, c.items[i] || 0); if (take){ setChestItem(c.id, i, c.items[i] - take); rest -= take; } });
    });
    state.cart[n]--; if (state.cart[n] <= 0) delete state.cart[n];
    save(); renderCart(); renderHabs(); updateCartTab(); toast("🏗️ Bravo ! Pense à le noter dans Mes zones");
  });

  // Rappels du jour (en haut de chaque page)
  document.querySelector("main").insertAdjacentHTML("afterbegin", `<div id="remindBox"></div>`);
  $("#remindBox").addEventListener("click", e => {
    if (e.target.id === "remindHide"){ state.remindHidden = today(); save(); renderReminders(); }
    if (e.target.dataset.dream){ state.dreamDay = today(); save(); renderReminders(true); toast("🌙 Île Rêve faite !"); }
  });
  document.querySelector(".top").insertAdjacentHTML("beforeend", `<button id="bellBtn" class="theme-btn" title="Rappels du jour">🔔</button>`);
  $("#bellBtn").onclick = () => { state.remindHidden = ""; save(); renderReminders(true); window.scrollTo({ top: 0, behavior: "smooth" }); };
  setInterval(() => { if (document.querySelector(".reminders")) renderReminders(); }, 30000);

  // Thèmes par zone
  document.querySelector(".top").insertAdjacentHTML("beforeend", `<div class="theme-wrap"><button id="paletteBtn" class="theme-btn" title="Thème">🎨</button>
    <div id="themePop" class="theme-pop hidden">${themesData().map(([id, l, c]) => `<button data-th="${id}"><span style="background:${c}"></span>${l}</button>`).join("")}</div></div>`);
  $("#paletteBtn").onclick = e => { e.stopPropagation(); $("#themePop").classList.toggle("hidden"); };
  $("#themePop").addEventListener("click", e => {
    const b = e.target.closest("[data-th]"); if (!b) return;
    state.theme = b.dataset.th; save(); applyZoneTheme(); $("#themePop").classList.add("hidden");
  });
  document.addEventListener("click", e => { if (!e.target.closest(".theme-wrap")) $("#themePop").classList.add("hidden"); });
  applyZoneTheme();
}

setupCoffres();
renderChests();
renderReminders();// ===================== AJOUT : TRANSFERT D'OBJETS, ALERTES DE STOCK, CHECKLIST DU JOUR, RAPPEL DE SAUVEGARDE =====================
function initOrga(){
  initCoffres();
  state.minStock ||= {}; state.daily ||= []; state.backupEvery ||= 7;
  if (!state.dailyDone || state.dailyDone.date !== today()) state.dailyDone = { date: today(), ids: [] };
}

// ---------- 1. Déplacer des objets ----------
function qtyAt(src, item){ return src === "inv" ? (state.inv[item] || 0) : (state.chests.find(c => c.id === src)?.items[item] || 0); }
function setAt(src, item, q){ if (src === "inv") setInv(item, q); else setChestItem(src, item, q); }
function srcName(src){ return src === "inv" ? "🎒 Mon inventaire" : "📦 " + (state.chests.find(c => c.id === src)?.name || "?"); }
function openMove(src, item){
  initOrga();
  const max = qtyAt(src, item);
  const dests = ["inv", ...state.chests.map(c => c.id)].filter(d => d !== src);
  if (!dests.length) return toast("Crée d'abord un coffre pour pouvoir déplacer des objets");
  $("#mvTitle").textContent = `Déplacer : ${item}`;
  $("#mvFrom").textContent = `${srcName(src)} (${max} disponible${max > 1 ? "s" : ""})`;
  $("#mvTo").innerHTML = dests.map(d => `<option value="${d}">${esc(srcName(d))}</option>`).join("");
  $("#mvQty").max = max; $("#mvQty").value = max;
  const dlg = $("#moveDlg"); dlg.dataset.src = src; dlg.dataset.item = item;
  dlg.showModal();
}
function doMove(){
  const dlg = $("#moveDlg"), src = dlg.dataset.src, item = dlg.dataset.item, dst = $("#mvTo").value;
  const q = Math.min(qtyAt(src, item), Math.max(0, Math.round(+$("#mvQty").value || 0)));
  if (!q) return toast("Quantité invalide");
  setAt(src, item, qtyAt(src, item) - q);
  setAt(dst, item, qtyAt(dst, item) + q);
  dlg.close(); renderInv(); renderChests(); renderStockAlerts();
  toast(`↔️ ${q} × ${item} → ${srcName(dst).replace(/^\S+ /, "")}`);
}
// Ajoute le bouton ↔️ sur chaque objet de l'inventaire et des coffres
function addMoveButtons(){
  document.querySelectorAll("#invList .inv-item, #chestList .inv-item").forEach(el => {
    if (el.querySelector(".mv-btn")) return;
    const item = el.querySelector("b")?.textContent; if (!item) return;
    const src = el.closest("[data-chest]")?.dataset.chest || "inv";
    const b = document.createElement("button");
    b.className = "btn small mv-btn"; b.title = "Déplacer vers un autre rangement"; b.textContent = "↔️";
    b.onclick = () => openMove(src, item);
    el.querySelector(".qty").appendChild(b);
  });
}

// ---------- 2. Alertes de stock ----------
function lowStock(){
  initOrga();
  return Object.entries(state.minStock).map(([i, m]) => [i, m, totalQty(i)]).filter(([, m, h]) => h < m);
}
function renderStockAlerts(){
  initOrga();
  const box = document.getElementById("stockList"); if (!box) return;
  const list = Object.entries(state.minStock).sort((a, b) => a[0].localeCompare(b[0], "fr"));
  box.innerHTML = list.map(([i, m]) => { const h = totalQty(i), ok = h >= m;
    return `<div class="inv-item ${ok ? "" : "low"}">
      <div><b>${esc(i)}</b><small>${ok ? `✅ ${h} / ${m} minimum` : `⚠️ ${h} / ${m} : il en manque ${m - h}`}</small></div>
      <div class="qty"><span class="hint">min</span><input type="number" min="1" value="${m}" data-minset="${esc(i)}"><button class="btn small danger" data-mindel="${esc(i)}">✕</button></div>
    </div>`; }).join("") || `<p class="hint">Aucune alerte. Exemple : « toujours au moins 20 Bois ».</p>`;
}

// ---------- 3. Checklist du jour ----------
function dailySuggestions(){ return ["Arroser les cultures", "Vider la boîte commune", "Ramasser les baies", "Faire les défis du PC", "Parler à mes Pokémon (confort)", "Récolter le miel"]; }
function renderDaily(){
  initOrga();
  const box = document.getElementById("dailyBox"); if (!box) return;
  const done = state.dailyDone.ids, n = state.daily.filter(t => done.includes(t.id)).length;
  const sugg = dailySuggestions().filter(s => !state.daily.some(t => norm(t.txt) === norm(s)));
  box.innerHTML = `<div class="card daily">
    <div class="chest-head"><h3>✅ Ma checklist du jour</h3><small class="hint">${n}/${state.daily.length} · se remet à zéro chaque matin</small></div>
    ${state.daily.length ? `<div class="qprog small"><div style="width:${state.daily.length ? n / state.daily.length * 100 : 0}%"></div></div>` : ""}
    ${state.daily.map(t => `<label class="quest ${done.includes(t.id) ? "done" : ""}"><input type="checkbox" data-daily="${t.id}" ${done.includes(t.id) ? "checked" : ""}>
      <div><b>${esc(t.txt)}</b></div><button type="button" class="btn small danger" data-ddel="${t.id}">✕</button></label>`).join("")}
    <div class="filters" style="margin:8px 0 0"><input id="dailyNew" placeholder="Nouvelle tâche quotidienne"><button id="dailyAdd" class="btn primary small">➕ Ajouter</button></div>
    ${sugg.length ? `<div class="pk" style="margin-top:8px"><small class="hint">Idées :</small> ${sugg.map(s => `<span class="pkchip" data-dsug="${esc(s)}">+ ${esc(s)}</span>`).join("")}</div>` : ""}
  </div>`;
}

// ---------- 4. Rappel de sauvegarde ----------
function backupDue(){
  initOrga();
  return !state.lastBackup || Date.now() - state.lastBackup > state.backupEvery * 86400000;
}
function renderBackupCard(){
  initOrga();
  const box = document.getElementById("backupBox"); if (!box) return;
  const last = state.lastBackup ? new Date(state.lastBackup).toLocaleDateString("fr-FR", { day:"numeric", month:"long", year:"numeric" }) : "jamais";
  const days = state.lastBackup ? Math.floor((Date.now() - state.lastBackup) / 86400000) : null;
  box.innerHTML = `<div class="card backup ${backupDue() ? "due" : ""}">
    <div class="chest-head"><h3>💾 Ma sauvegarde</h3>${backupDue() ? `<span class="tag gold">À faire</span>` : `<span class="tag">✅ À jour</span>`}</div>
    <p>Dernière sauvegarde : <b>${last}</b>${days === 0 ? " (aujourd'hui)" : days ? ` (il y a ${days} jour${days > 1 ? "s" : ""})` : ""}</p>
    <p class="hint">Tes données sont dans ton navigateur : si son historique est effacé, elles disparaissent. Le fichier exporté te permet de tout récupérer (bouton 📂 Importer dans Mes zones).</p>
    <div class="filters" style="margin:0">
      <label class="check">Me le rappeler tous les
        <select id="backupEvery">${[1,3,7,14,30].map(d => `<option value="${d}" ${d === state.backupEvery ? "selected" : ""}>${d} jour${d > 1 ? "s" : ""}</option>`).join("")}</select></label>
      <button class="btn primary" data-backupnow="1">💾 Sauvegarder maintenant</button>
    </div></div>`;
}
function backupNow(){ $("#exportBtn").click(); }

// ---------- Rappels du jour (version complète) ----------
function renderReminders(force){
  initOrga();
  const box = document.getElementById("remindBox"); if (!box) return;
  const t = today();
  if (state.remindHidden === t && !force){ box.innerHTML = ""; return; }
  const now = Date.now(), r = [];
  const fin = state.timers.filter(x => x.end <= now), run = state.timers.filter(x => x.end > now).sort((a, b) => a.end - b.end);
  if (fin.length) r.push(`🏗️ <b>${fin.length} chantier${fin.length > 1 ? "s" : ""} terminé${fin.length > 1 ? "s" : ""}</b> : ${fin.map(x => esc(x.label)).join(", ")} <button class="btn small" onclick="goTab('chantiers');renderTimers()">Voir</button>`);
  else if (run.length) r.push(`⏳ ${run.length} chantier${run.length > 1 ? "s" : ""} en cours, le prochain finit dans <b>${fmtLeft(run[0].end - now).replace(/ \d+ s$/, "")}</b>.`);
  if (state.dreamDay !== t) r.push(`🌙 Tu n'as pas encore fait ton <b>Île Rêve</b> aujourd'hui. <button class="btn small" data-dream="1">✅ C'est fait</button>`);
  else r.push(`🌙 Île Rêve faite aujourd'hui ✅`);
  const left = state.daily.filter(x => !state.dailyDone.ids.includes(x.id)).length;
  if (left) r.push(`📋 Il te reste <b>${left} tâche${left > 1 ? "s" : ""}</b> dans ta checklist du jour. <button class="btn small" onclick="goTab('accueil');renderDash()">Voir</button>`);
  else if (state.daily.length) r.push(`📋 Checklist du jour terminée ✅`);
  const low = lowStock();
  if (low.length) r.push(`⚠️ <b>Stock bas</b> : ${low.map(([i, m, h]) => `${esc(i)} (${h}/${m})`).join(", ")} <button class="btn small" onclick="goTab('inventaire');renderInv();renderChests();renderStockAlerts()">Voir</button>`);
  if (!state.journal.some(j => j.date === t)) r.push(`📓 Pense à noter ta session dans le journal. <button class="btn small" onclick="goTab('journal');renderJournal()">Écrire</button>`);
  const miss = missingCount();
  if (miss) r.push(`🛒 Il te manque <b>${miss} objet${miss > 1 ? "s" : ""}</b> pour ta liste de courses. <button class="btn small" onclick="goTab('courses');renderCart()">Voir</button>`);
  if (backupDue()) r.push(`💾 ${state.lastBackup ? "Ta dernière sauvegarde date d'il y a plus de " + state.backupEvery + " jour" + (state.backupEvery > 1 ? "s" : "") : "Tu n'as encore jamais sauvegardé tes données"}. <button class="btn small" data-backupnow="1">Sauvegarder</button>`);
  let next = null;
  for (const g of questData()){ const q = g.list.find(x => x[1] && !state.quests[x[0]]); if (q){ next = { zone: g.zone, q }; break; } }
  if (next) r.push(`⭐ Prochaine quête : <b>${esc(next.q[2])}</b> (${ZONE_BY_ID[next.zone].name}) <button class="btn small" onclick="openQuestZone('${next.zone}')">Guide</button>`);
  const hour = new Date().getHours(), hello = hour < 6 ? "Bonne nuit" : hour < 18 ? "Bonjour" : "Bonsoir";
  box.innerHTML = `<div class="card reminders">
    <div class="chest-head"><h3>🔔 ${hello} ! Tes rappels du jour</h3><button class="btn small" id="remindHide">✖ Masquer pour aujourd'hui</button></div>
    <ul>${r.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
}

// ---------- Mise en place ----------
function setupOrga(){
  if (document.getElementById("moveDlg")) return;
  initOrga();

  // Fenêtre de transfert
  document.body.insertAdjacentHTML("beforeend", `<dialog id="moveDlg"><form method="dialog" id="moveForm">
    <h3 id="mvTitle">Déplacer</h3>
    <label>Depuis<span id="mvFrom" class="hab-info" style="margin:0"></span></label>
    <label>Vers<select id="mvTo"></select></label>
    <label>Quantité
      <div class="poke-input"><input id="mvQty" type="number" min="1"><button type="button" class="btn small" id="mvAll">Tout</button></div></label>
    <div class="dlg-actions"><span class="spacer"></span><button type="button" class="btn" onclick="this.closest('dialog').close()">Annuler</button><button class="btn primary">↔️ Déplacer</button></div>
  </form></dialog>`);
  $("#moveForm").addEventListener("submit", e => { e.preventDefault(); doMove(); });
  $("#mvAll").onclick = () => $("#mvQty").value = $("#mvQty").max;
  ["invList", "chestList"].forEach(id => new MutationObserver(addMoveButtons).observe(document.getElementById(id), { childList: true, subtree: true }));
  addMoveButtons();

  // Alertes de stock (onglet Inventaire)
  $("#whereBox").insertAdjacentHTML("beforebegin", `
    <h2 class="title" style="margin-top:24px">⚠️ Alertes de stock</h2>
    <div class="card">
      <p class="hint" style="margin-top:0">Fixe un minimum pour un objet : le site te prévient dans les rappels quand ton total (inventaire + coffres) passe en dessous.</p>
      <div class="filters" style="margin:0">
        <input id="minItem" list="invDatalist" placeholder="Objet (ex : Bois)" autocomplete="off">
        <input id="minQty" type="number" min="1" value="20" style="width:90px">
        <button id="minAdd" class="btn primary">🔔 Ajouter l'alerte</button>
      </div>
    </div>
    <div id="stockList" class="inv-grid" style="margin-top:10px"></div>`);
  $("#minAdd").onclick = () => {
    const i = $("#minItem").value.trim(); if (!i) return;
    const known = allItems().find(x => norm(x) === norm(i)) || i;
    state.minStock[known] = Math.max(1, +$("#minQty").value || 1);
    $("#minItem").value = ""; save(); renderStockAlerts(); renderReminders(); toast("🔔 Alerte enregistrée");
  };
  $("#stockList").addEventListener("change", e => {
    const c = e.target.closest("[data-minset]"); if (!c) return;
    state.minStock[c.dataset.minset] = Math.max(1, +c.value || 1); save(); renderStockAlerts(); renderReminders();
  });
  $("#stockList").addEventListener("click", e => {
    const b = e.target.closest("[data-mindel]"); if (!b) return;
    delete state.minStock[b.dataset.mindel]; save(); renderStockAlerts(); renderReminders();
  });
  // Mise à jour des alertes quand l'inventaire ou les coffres changent
  ["invList", "chestList"].forEach(id => document.getElementById(id).addEventListener("click", () => setTimeout(renderStockAlerts, 0)));
  ["invList", "chestList"].forEach(id => document.getElementById(id).addEventListener("change", () => setTimeout(renderStockAlerts, 0)));
  $("#invAdd").addEventListener("click", () => setTimeout(renderStockAlerts, 0));
  document.querySelector('#tabs [data-tab="inventaire"]').addEventListener("click", renderStockAlerts);

  // Checklist + sauvegarde sur l'accueil (au-dessus du tableau de bord)
  $("#dash").insertAdjacentHTML("beforebegin", `<div class="cards dash-top"><div id="dailyBox"></div><div id="backupBox"></div></div>`);
  $("#dailyBox").addEventListener("change", e => {
    const c = e.target.closest("[data-daily]"); if (!c) return;
    const ids = state.dailyDone.ids, id = c.dataset.daily;
    if (c.checked){ if (!ids.includes(id)) ids.push(id); } else state.dailyDone.ids = ids.filter(x => x !== id);
    save(); renderDaily(); renderReminders();
    if (state.daily.length && state.daily.every(t => state.dailyDone.ids.includes(t.id))) toast("🎉 Checklist du jour terminée !");
  });
  $("#dailyBox").addEventListener("click", e => {
    const del = e.target.closest("[data-ddel]"), sug = e.target.closest("[data-dsug]");
    if (del){ e.preventDefault(); state.daily = state.daily.filter(t => t.id !== del.dataset.ddel); save(); renderDaily(); renderReminders(); }
    if (sug){ state.daily.push({ id: uid(), txt: sug.dataset.dsug }); save(); renderDaily(); renderReminders(); }
    if (e.target.id === "dailyAdd"){
      const v = $("#dailyNew").value.trim(); if (!v) return;
      state.daily.push({ id: uid(), txt: v }); save(); renderDaily(); renderReminders();
    }
  });
  $("#dailyBox").addEventListener("keydown", e => { if (e.target.id === "dailyNew" && e.key === "Enter") $("#dailyAdd").click(); });

  $("#backupBox").addEventListener("change", e => { if (e.target.id === "backupEvery"){ state.backupEvery = +e.target.value; save(); renderBackupCard(); renderReminders(); } });
  document.addEventListener("click", e => { if (e.target.closest("[data-backupnow]")) backupNow(); });
  // Chaque export met à jour la date de dernière sauvegarde
  $("#exportBtn").addEventListener("click", () => setTimeout(() => { state.lastBackup = Date.now(); save(); renderBackupCard(); renderReminders(); }, 0));

  document.querySelector('#tabs [data-tab="accueil"]').addEventListener("click", () => { renderDaily(); renderBackupCard(); });
  // Remise à zéro de la checklist si le site reste ouvert après minuit
  setInterval(() => { if (state.dailyDone.date !== today()){ initOrga(); save(); renderDaily(); renderReminders(); } }, 60000);
}

setupOrga();
renderDaily();
renderBackupCard();
renderStockAlerts();
renderReminders();// ===================== AJOUT : COMPTE & SYNCHRO, PROFILS, RÉGLAGES, STATUTS, ÉTIQUETTES, CORBEILLE, TRIS =====================

// ⬇️⬇️⬇️ COLLE ICI TA CONFIGURATION FIREBASE (Console Firebase → Paramètres du projet → Tes applications → Config) ⬇️⬇️⬇️
var FIREBASE_CONFIG = {
  apiKey: "AIzaSyA772zSAB2-SBo9adfGBm17PWNW4NrJ8xo",
  authDomain: "guide-pokopia-26f38.firebaseapp.com",
  projectId: "guide-pokopia-26f38",
  storageBucket: "guide-pokopia-26f38.firebasestorage.app",
  messagingSenderId: "110704656357",
  appId: "1:110704656357:web:33002bc6cda8da952eb90c"
};
// ⬆️⬆️⬆️ ------------------------------------------------------------------------------------------- ⬆️⬆️⬆️

// ---------- Réglages de l'appareil (taille du texte, onglets, affichage) ----------
function ui(){
  if (!window._ui){ try { window._ui = JSON.parse(localStorage.getItem("pokopia-ui") || "{}"); } catch(e) { window._ui = {}; } }
  window._ui.tabOrder ||= []; window._ui.hiddenTabs ||= []; window._ui.zoom ||= 1; window._ui.compact ||= false;
  return window._ui;
}
function saveUi(){ try { localStorage.setItem("pokopia-ui", JSON.stringify(ui())); } catch(e) {} }

// ---------- Profils ----------
function profiles(){
  if (!window._prof){ try { window._prof = JSON.parse(localStorage.getItem("pokopia-profiles") || "null"); } catch(e) {} }
  if (!window._prof) window._prof = { active: "main", list: [{ id: "main", name: "Ma partie" }] };
  return window._prof;
}
function saveProfiles(){ try { localStorage.setItem("pokopia-profiles", JSON.stringify(profiles())); } catch(e) {} }
function profileKey(pid){ return pid === "main" ? KEY : KEY + "-" + pid; }
function readProfile(pid){ try { return JSON.parse(localStorage.getItem(profileKey(pid)) || "null"); } catch(e) { return null; } }
function activeProfile(){ const p = profiles(); return p.list.find(x => x.id === p.active) || p.list[0]; }

// ---------- Sauvegarde (remplace l'ancienne : profil actif + corbeille + synchro) ----------
function save(){
  try {
    // Tant que le bon profil n'est pas chargé, on n'écrase rien
    if (!window._profileLoaded && profiles().active !== "main") return true;
    state._updated = Date.now();
    trackTrash();
    localStorage.setItem(profileKey(profiles().active), JSON.stringify(state));
    scheduleCloud();
    return true;
  } catch(e){ toast("⚠️ Impossible d'enregistrer"); return false; }
}

// ---------- Corbeille (30 jours) ----------
function trashTypes(){
  return {
    markers: ["🌿", "Habitat", m => `${markerTitle(m)} (${ZONE_BY_ID[m.zone]?.name || ""})`],
    chests: ["📦", "Coffre", c => c.name],
    journal: ["📓", "Journal", j => `${j.title || "Session"} (${j.date})`],
    myQuests: ["📜", "Quête perso", q => q.txt]
  };
}
function snapshot(){
  const s = {};
  Object.keys(trashTypes()).forEach(k => { s[k] = {}; (state[k] || []).forEach(x => { if (x && x.id) s[k][x.id] = x; }); });
  window._snap = s;
}
function trackTrash(){
  if (!window._snap || window._snapPaused){ snapshot(); return; }
  state.trash ||= [];
  Object.keys(trashTypes()).forEach(k => {
    const now = new Set((state[k] || []).map(x => x.id));
    Object.values(window._snap[k] || {}).forEach(x => {
      if (!now.has(x.id) && !(k === "markers" && x.kind === "repere")) state.trash.push({ tid: uid(), type: k, item: JSON.parse(JSON.stringify(x)), deletedAt: Date.now() });
    });
  });
  const limit = Date.now() - 30 * 86400000;
  state.trash = state.trash.filter(t => t.deletedAt > limit);
  snapshot();
}
function restoreTrash(tid){
  const t = (state.trash || []).find(x => x.tid === tid); if (!t) return;
  state[t.type] ||= [];
  if (!state[t.type].some(x => x.id === t.item.id)) state[t.type].push(t.item);
  state.trash = state.trash.filter(x => x.tid !== tid);
  save(); renderEverything(); renderSettings(); toast("♻️ Restauré !");
}
function renderTrash(){
  const box = document.getElementById("trashList"); if (!box) return;
  const T = trashTypes(), list = [...(state.trash || [])].sort((a, b) => b.deletedAt - a.deletedAt);
  box.innerHTML = list.map(t => {
    const [ic, lb, title] = T[t.type] || ["🗑️", t.type, () => "?"];
    const left = Math.max(0, 30 - Math.floor((Date.now() - t.deletedAt) / 86400000));
    return `<div class="inv-item"><div><b>${ic} ${esc(title(t.item))}</b><small>${lb} · supprimé le ${new Date(t.deletedAt).toLocaleDateString("fr-FR")} · encore ${left} jour${left > 1 ? "s" : ""}</small></div>
      <div class="qty"><button class="btn small primary" data-restore="${t.tid}">♻️ Restaurer</button><button class="btn small danger" data-purge="${t.tid}">✕</button></div></div>`;
  }).join("") || `<p class="hint">La corbeille est vide.</p>`;
}

// ---------- Tout ré-afficher ----------
function renderEverything(){
  [() => applyTheme(), () => applyZoneTheme(), () => renderAll(), () => renderQuests(), () => renderDash(), () => renderCart(),
   () => renderInfos(), () => renderInv(), () => renderChests(), () => renderStockAlerts(), () => renderJournal(), () => renderTimers(),
   () => renderStatsTab(), () => renderDaily(), () => renderBackupCard(), () => renderReminders(), () => updateCartTab(),
   () => updateTimerTab(), () => renderProfileBtn()].forEach(f => { try { f(); } catch(e) {} });
}
function loadProfile(pid){
  const data = readProfile(pid);
  window._snapPaused = true;
  state = data || { zone: "terrassec", markers: [] };
  profiles().active = pid; saveProfiles();
  window._snap = null; window._snapPaused = false; snapshot();
  renderEverything();
}

// ---------- Statut, quantité, localisation, étiquettes des habitats ----------
function statuses(){ return { projet: ["🧩", "En projet", "#8a6fc7"], construit: ["✅", "Construit", "#5fae5b"], ameliorer: ["🔧", "À améliorer", "#e8743b"] }; }
function parseTags(s){ return [...new Set(String(s || "").split(",").map(t => t.trim()).filter(Boolean))]; }
function tagChips(tags, attr){ return (tags || []).map(t => `<span class="tagchip" ${attr}="${esc(t)}">#${esc(t)}</span>`).join(""); }

function renderMine(){
  const z = ZONE_BY_ID[state.zone], q = norm($("#sideSearch").value);
  const sf = document.getElementById("stFilter")?.value || "", so = document.getElementById("mzSort")?.value || "num";
  const S = statuses();
  $("#addZoneName").textContent = z.name;
  const all = myHabs().filter(m => m.zone === z.id);
  const list = all.filter(m => (!sf || (m.status || "construit") === sf) &&
    (!q || norm([markerTitle(m), m.hab, m.pokes.join(" "), m.place, (m.tags || []).join(" "), m.note].join(" ")).includes(q)));
  const by = {
    num: (a, b) => (a.hab || "999").localeCompare(b.hab || "999"),
    nom: (a, b) => markerTitle(a).localeCompare(markerTitle(b), "fr"),
    statut: (a, b) => (a.status || "construit").localeCompare(b.status || "construit"),
    qty: (a, b) => (b.qty || 1) - (a.qty || 1),
    pokes: (a, b) => b.pokes.length - a.pokes.length,
    date: (a, b) => (b.date || 0) - (a.date || 0)
  };
  list.sort(by[so] || by.num);
  const nbPokes = new Set(all.flatMap(m => m.pokes.map(norm))).size;
  const count = st => all.filter(m => (m.status || "construit") === st).length;
  $("#zoneSummary").innerHTML = `<b>${z.name}</b> : ${all.reduce((a, m) => a + (m.qty || 1), 0)} habitat(s) · ${nbPokes} Pokémon différent(s) · `
    + Object.entries(S).map(([k, [ic, lb]]) => `${ic} ${count(k)} ${lb.toLowerCase()}`).join(" · ");
  $("#mineList").innerHTML = list.map(m => {
    const h = m.hab && HAB_BY_NUM[m.hab], c = h ? h.cat : CATS.at(-1), st = S[m.status || "construit"];
    return `<div class="hab mine" data-id="${m.id}" style="--c:${c.color}">
      <span class="num">${c.emoji} ${h ? "N°" + h.num : "Habitat perso"}</span>
      <span class="status" style="--sc:${st[2]}">${st[0]} ${st[1]}</span>
      <h4>${esc(markerTitle(m))}${(m.qty || 1) > 1 ? ` <span class="qtyb">× ${m.qty}</span>` : ""}</h4>
      ${m.name && h ? `<small class="hint">${esc(h.name)}</small>` : ""}
      ${m.place ? `<div class="place">📍 ${esc(m.place)}</div>` : ""}
      ${h ? `<div class="compo">🧱 ${esc(h.compo)}</div>` : ""}
      <div class="pk">${m.pokes.length ? m.pokes.map(p => `<span class="pkchip have" onclick="showPoke('${esc(p).replace(/'/g, "\\'")}')">${esc(p)}</span>`).join("") : `<small class="hint">Aucun Pokémon noté</small>`}</div>
      ${m.tags?.length ? `<div class="pk">${tagChips(m.tags, "data-tagf")}</div>` : ""}
      ${m.note ? `<div class="note">📝 ${esc(m.note)}</div>` : ""}
      <button class="btn small" data-edit="${m.id}">✏️ Modifier</button>
    </div>`;
  }).join("") || `<p class="hint">Aucun habitat ne correspond dans ${z.name}.</p>`;
}

// ---------- Coffres avec étiquettes et tri ----------
function renderChests(){
  initCoffres();
  const box = document.getElementById("chestList"); if (!box) return;
  const q = norm(($("#invSearch") || {}).value || ""), so = document.getElementById("chSort")?.value || "nom";
  const zoneOpts = id => `<option value="">Sans zone</option>` + ZONES.map(z => `<option value="${z.id}" ${z.id === id ? "selected" : ""}>${z.name}</option>`).join("");
  const tot = c => Object.values(c.items).reduce((a, b) => a + b, 0);
  const chests = [...state.chests].sort(so === "qty" ? (a, b) => tot(b) - tot(a) : so === "zone" ? (a, b) => (a.zone || "zz").localeCompare(b.zone || "zz") : (a, b) => a.name.localeCompare(b.name, "fr"));
  const itemSort = document.getElementById("invSort")?.value === "qty" ? (a, b) => b[1] - a[1] : (a, b) => a[0].localeCompare(b[0], "fr");
  box.innerHTML = chests.map(c => {
    const z = ZONE_BY_ID[c.zone], meta = norm([c.name, c.place, (c.tags || []).join(" ")].join(" "));
    const items = Object.entries(c.items).filter(([i]) => !q || norm(i).includes(q) || meta.includes(q)).sort(itemSort);
    if (q && !items.length && !meta.includes(q)) return "";
    return `<div class="card chest" data-chest="${c.id}" style="--zc:${z ? z.head : "#a07c52"}">
      <div class="chest-head">
        <div><h3>📦 ${esc(c.name)}</h3><small>${z ? `<span class="loc" style="--zc:${z.head}">${z.name}</span> ` : ""}${c.place ? "📍 " + esc(c.place) : ""}</small>
        ${c.tags?.length ? `<div class="pk" style="margin-top:4px">${tagChips(c.tags, "data-ctagf")}</div>` : ""}</div>
        <div class="jact"><button class="btn small" data-cedit="${c.id}">✏️</button><button class="btn small danger" data-cdel="${c.id}">🗑️</button></div>
      </div>
      <div class="chest-edit hidden" data-ceditbox="${c.id}">
        <input data-cf="name" value="${esc(c.name)}" placeholder="Nom du coffre">
        <select data-cf="zone">${zoneOpts(c.zone)}</select>
        <input data-cf="place" value="${esc(c.place || "")}" placeholder="Emplacement (ex : dans ma maison, à côté du PC)">
        <input data-cf="tags" value="${esc((c.tags || []).join(", "))}" placeholder="Étiquettes, séparées par des virgules (ex : déco, matériaux)">
        <button class="btn small primary" data-csave="${c.id}">💾 Enregistrer</button>
      </div>
      <small class="hint">${Object.keys(c.items).length} objet(s) différent(s) · ${tot(c)} au total</small>
      <div class="chest-items">${items.map(([i, n]) => `<div class="inv-item">
        <b>${esc(i)}</b>
        <div class="qty"><button class="btn small" data-ci="${esc(i)}" data-d="-1">−</button>
        <input type="number" min="0" value="${n}" data-ciset="${esc(i)}">
        <button class="btn small" data-ci="${esc(i)}" data-d="1">+</button></div>
      </div>`).join("") || `<p class="hint">Vide pour l'instant.</p>`}</div>
      <div class="filters chest-add">
        <input data-cnew="item" list="invDatalist" placeholder="Ajouter un objet" autocomplete="off">
        <input data-cnew="qty" type="number" min="1" value="1" style="width:80px">
        <button class="btn small primary" data-cadd="${c.id}">➕</button>
      </div>
    </div>`;
  }).join("") || `<p class="hint">Aucun coffre${q ? " ne correspond" : ". Crée ton premier rangement ci-dessus !"}</p>`;
  const found = document.getElementById("whereBox");
  if (found){
    if (q){
      const names = [...new Set([...Object.keys(state.inv), ...state.chests.flatMap(c => Object.keys(c.items))])].filter(i => norm(i).includes(q));
      found.innerHTML = names.length ? `<div class="card where"><h3>🔎 Où sont mes objets ?</h3>${names.map(i => `<p><b>${esc(i)}</b> : ${totalQty(i)} au total (${whereIs(i)})</p>`).join("")}</div>` : "";
    } else found.innerHTML = "";
  }
}

// ---------- Inventaire trié ----------
function renderInv(){
  initSuivi();
  const box = document.getElementById("invList"); if (!box) return;
  const q = norm($("#invSearch").value), so = document.getElementById("invSort")?.value || "nom";
  const items = Object.entries(state.inv).filter(([i]) => !q || norm(i).includes(q))
    .sort(so === "qty" ? (a, b) => b[1] - a[1] : (a, b) => a[0].localeCompare(b[0], "fr"));
  const total = Object.values(state.inv).reduce((a, b) => a + b, 0);
  $("#invCount").textContent = `(${Object.keys(state.inv).length} objets · ${total} au total)`;
  box.innerHTML = items.map(([i, n]) => `<div class="inv-item">
      <b>${esc(i)}</b>
      <div class="qty"><button class="btn small" data-inv="${esc(i)}" data-d="-1">−</button>
      <input type="number" min="0" value="${n}" data-invset="${esc(i)}">
      <button class="btn small" data-inv="${esc(i)}" data-d="1">+</button>
      <button class="btn small" data-inv="${esc(i)}" data-d="10">+10</button></div>
    </div>`).join("") || `<p class="hint">Ton coffre est vide. Ajoute un objet avec le champ au-dessus.</p>`;
}

// ---------- Habitadex trié ----------
function renderHabs(){
  initExtra();
  const zf = document.getElementById("habZone")?.value || "", so = document.getElementById("habSort")?.value || "num";
  const q = norm($("#habSearch").value), cat = $("#habCat").value, mine = $("#habMine").checked;
  const own = ownedPokes(), placed = placedHabNums();
  const list = HABS.filter(h => {
    const l = habLoc(h.num);
    return (!cat || h.cat.id === cat) && (!mine || placed.has(h.num)) &&
      (!zf || (zf === "all" ? l === "all" : zf.startsWith("only-") ? l === zf.slice(5) : (l === zf || l === "all"))) &&
      (!q || norm(h.num + " " + h.name + " " + h.compo + " " + h.pokes.map(p => p.name).join(" ")).includes(q));
  });
  const missing = h => h.pokes.filter(p => !own.has(norm(p.name))).length;
  const by = { num: (a, b) => a.num.localeCompare(b.num), cost: (a, b) => habCost(a) - habCost(b) || a.num.localeCompare(b.num),
    costd: (a, b) => habCost(b) - habCost(a), pokes: (a, b) => b.pokes.length - a.pokes.length, missing: (a, b) => missing(b) - missing(a),
    nom: (a, b) => a.name.localeCompare(b.name, "fr") };
  list.sort(by[so] || by.num);
  $("#habCount").textContent = `(${list.length} / ${HABS.length} habitats)`;
  $("#habList").innerHTML = list.map(h => {
    const count = state.markers.filter(m => m.hab === h.num && m.kind !== "repere").length;
    return `<div class="hab" style="--c:${h.cat.color}">
      <button class="cart-btn ${state.cart[h.num] ? "on" : ""}" onclick="toggleCart('${h.num}')" title="Liste de courses">🛒</button>
      <span class="num">${h.cat.emoji} N°${h.num} · ${habCost(h)} objet${habCost(h) > 1 ? "s" : ""}</span>
      <h4>${esc(h.name)}</h4>
      ${habLocLabel(h.num)}
      <div class="compo">🧱 ${esc(h.compo)}</div>
      <div class="pk">${h.pokes.map(p => pokeChip(p, own)).join("")}</div>
      ${count ? `<span class="placed">📋 Noté ${count} fois dans tes zones</span>` : ""}
      <button class="btn small" onclick="startAddWithHab('${h.num}')">➕ Ajouter à mes zones</button>
    </div>`;
  }).join("") || `<p class="hint">Aucun habitat ne correspond.</p>`;
}

// ---------- Pokédex trié ----------
function renderDex(){
  initExtra();
  const q = norm($("#dexSearch").value), f = $("#dexFilter").value, so = document.getElementById("dexSort")?.value || "nom", own = ownedPokes();
  const list = ALL_POKES.filter(n => {
    const has = own.has(norm(n)), fav = state.favs.includes(n);
    return (!q || norm(n).includes(q)) && (f === "all" || (f === "fav" ? fav : f === "found" ? has : !has));
  });
  const H = n => POKE_INDEX[n].habs.length;
  if (so === "habsd") list.sort((a, b) => H(b) - H(a) || a.localeCompare(b, "fr"));
  if (so === "habs") list.sort((a, b) => H(a) - H(b) || a.localeCompare(b, "fr"));
  if (so === "have") list.sort((a, b) => own.has(norm(b)) - own.has(norm(a)) || a.localeCompare(b, "fr"));
  const found = ALL_POKES.filter(n => own.has(norm(n))).length;
  $("#dexCount").textContent = `(${found} / ${ALL_POKES.length} chez toi · ❤️ ${state.favs.length})`;
  $("#dexList").innerHTML = list.map(n => {
    const p = POKE_INDEX[n], has = own.has(norm(n)), fav = state.favs.includes(n), sn = esc(n).replace(/'/g, "\\'"), id = spriteId(n);
    return `<div class="mon ${has ? "have" : ""}" onclick="showPoke('${sn}')">
      <div class="ball">${id ? `<img src="${spriteUrl(id)}" alt="" loading="lazy">` : ""}${has ? `<span class="ok">✅</span>` : (id ? "" : "◓")}</div>
      <div style="flex:1"><b>${esc(n)}${p.vn ? " ★" : ""}</b><small>${p.habs.length} habitat(s) : ${p.habs.slice(0,3).join(", ")}${p.habs.length > 3 ? "…" : ""}</small></div>
      <button class="fav ${fav ? "on" : ""}" onclick="toggleFav('${sn}', event)" title="Favori">${fav ? "❤️" : "🤍"}</button>
    </div>`;
  }).join("") || `<p class="hint">Aucun Pokémon trouvé.</p>`;
}

// ---------- Onglets personnalisables ----------
function allTabs(){ return [...document.querySelectorAll("#tabs button[data-tab]")]; }
function applyTabs(){
  const U = ui(), tabs = $("#tabs"), btns = allTabs();
  const order = [...U.tabOrder.filter(id => btns.some(b => b.dataset.tab === id)), ...btns.map(b => b.dataset.tab).filter(id => !U.tabOrder.includes(id))];
  order.forEach(id => tabs.appendChild(btns.find(b => b.dataset.tab === id)));
  btns.forEach(b => b.classList.toggle("hidden", b.dataset.tab !== "reglages" && U.hiddenTabs.includes(b.dataset.tab)));
}
function applyDisplay(){
  const U = ui();
  document.body.style.zoom = U.zoom;
  document.body.classList.toggle("compact", !!U.compact);
}

// ---------- Synchronisation Firebase ----------
function fbReady(){ return FIREBASE_CONFIG.apiKey && !/REMPLIR/.test(FIREBASE_CONFIG.apiKey); }
function loadScript(src){ return new Promise((ok, ko) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
async function initFirebase(){
  if (!fbReady() || window._fb) return;
  try {
    const v = "10.12.2";
    await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-app-compat.js`);
    await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-auth-compat.js`);
    await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-firestore-compat.js`);
    const app = firebase.apps.find(a => a.name === "pokopia") || firebase.initializeApp(FIREBASE_CONFIG, "pokopia");
    window._fb = { auth: app.auth(), db: app.firestore() };
    window._fb.auth.onAuthStateChanged(u => { window._fbUser = u || null; setCloud(u ? "☁️" : "", u ? "Connecté" : ""); renderSettings(); renderProfileBtn(); if (u) syncAll(); });
    window.addEventListener("focus", () => { if (window._fbUser) syncAll(); });
  } catch(e){ setCloud("⚠️", "Firebase n'a pas pu se charger"); }
}
function profilesRef(){ return window._fb.db.collection("pokopia").doc(window._fbUser.uid).collection("profiles"); }
function setCloud(ic, txt){ window._cloud = { ic, txt }; const b = document.getElementById("cloudBadge"); if (b){ b.textContent = ic; b.title = txt; b.classList.toggle("hidden", !ic); } }
function scheduleCloud(){
  if (!window._fbUser || window._syncing) return;
  (window._pending ||= new Set()).add(profiles().active);
  clearTimeout(window._cloudT);
  setCloud("🔄", "Synchronisation…");
  window._cloudT = setTimeout(async () => {
    try {
      const ids = [...window._pending]; window._pending.clear();
      for (const id of ids){
        const p = profiles().list.find(x => x.id === id), data = readProfile(id);
        if (p && data) await profilesRef().doc(id).set({ name: p.name, data: JSON.stringify(data), updatedAt: data._updated || Date.now() });
      }
      setCloud("☁️", "Synchronisé");
    } catch(e){ setCloud("⚠️", "Erreur de synchronisation : " + e.message); }
  }, 1500);
}
async function syncAll(){
  if (!window._fbUser || window._syncing) return;
  window._syncing = true; setCloud("🔄", "Synchronisation…");
  try {
    const snap = await profilesRef().get(), P = profiles(), remote = {};
    snap.forEach(d => remote[d.id] = d.data());
    let reloadActive = false;
    // Profils présents en ligne mais pas ici → on les ajoute
    Object.entries(remote).forEach(([id, r]) => { if (!P.list.some(p => p.id === id)) P.list.push({ id, name: r.name || "Partie" }); });
    for (const p of P.list){
      const local = readProfile(p.id), r = remote[p.id];
      const lt = local?._updated || 0, rt = r?.updatedAt || 0;
      if (r && rt > lt){
        localStorage.setItem(profileKey(p.id), r.data);
        if (r.name) p.name = r.name;
        if (p.id === P.active) reloadActive = true;
      } else if (local && lt > rt){
        await profilesRef().doc(p.id).set({ name: p.name, data: JSON.stringify(local), updatedAt: lt });
      }
    }
    saveProfiles();
    if (reloadActive){ loadProfile(P.active); toast("☁️ Données récupérées depuis ton compte"); }
    setCloud("☁️", "Synchronisé à " + new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }));
  } catch(e){ setCloud("⚠️", "Erreur de synchronisation : " + e.message); toast("⚠️ Synchro impossible : " + e.message); }
  window._syncing = false; renderSettings();
}
async function fbLogin(create){
  const email = $("#fbEmail").value.trim(), pass = $("#fbPass").value;
  if (!email || pass.length < 6) return toast("E-mail et mot de passe (6 caractères min.)");
  try {
    if (create) await window._fb.auth.createUserWithEmailAndPassword(email, pass);
    else await window._fb.auth.signInWithEmailAndPassword(email, pass);
    toast("✅ Connecté !");
  } catch(e){ toast("❌ " + ({ "auth/invalid-credential": "E-mail ou mot de passe incorrect", "auth/email-already-in-use": "Ce compte existe déjà : connecte-toi", "auth/unauthorized-domain": "Ce site n'est pas autorisé dans Firebase (voir les instructions)" }[e.code] || e.message)); }
}

// ---------- Page Réglages ----------
function renderProfileBtn(){ const b = document.getElementById("profileBtn"); if (b) b.textContent = "👤 " + activeProfile().name; }
function renderSettings(){
  const box = document.getElementById("settingsBox"); if (!box) return;
  const P = profiles(), U = ui(), u = window._fbUser;
  const tabs = allTabs();
  box.innerHTML = `
  <div class="cards set-cards">
    <div class="card"><h3>☁️ Compte et synchronisation</h3>
      ${!fbReady() ? `<p class="hint">La synchronisation n'est pas encore activée : colle ta configuration Firebase tout en haut du bloc « COMPTE & SYNCHRO » dans <code>script.js</code>.</p>`
      : !window._fb ? `<p class="hint">Chargement de Firebase…</p>`
      : u ? `<p>Connecté : <b>${esc(u.email)}</b></p><p class="hint">${esc(window._cloud?.txt || "")}</p>
          <div class="filters" style="margin:0"><button class="btn primary" id="fbSync">🔄 Synchroniser maintenant</button><button class="btn" id="fbOut">Se déconnecter</button></div>`
      : `<p class="hint">Connecte-toi pour retrouver toutes tes parties sur ton PC et ton téléphone.</p>
          <div class="set-form"><input id="fbEmail" type="email" placeholder="E-mail" autocomplete="email"><input id="fbPass" type="password" placeholder="Mot de passe (6 caractères min.)" autocomplete="current-password">
          <div class="filters" style="margin:0"><button class="btn primary" id="fbIn">Se connecter</button><button class="btn" id="fbNew">Créer un compte</button></div></div>`}
    </div>

    <div class="card"><h3>👥 Profils</h3>
      <p class="hint">Une partie séparée par personne. Chaque profil a ses propres habitats, quêtes, coffres, journal…</p>
      ${P.list.map(p => `<div class="inv-item ${p.id === P.active ? "active-prof" : ""}"><b>${p.id === P.active ? "▶️ " : ""}${esc(p.name)}</b>
        <div class="qty">${p.id !== P.active ? `<button class="btn small primary" data-pswitch="${p.id}">Jouer</button>` : `<span class="tag">Actif</span>`}
        <button class="btn small" data-pren="${p.id}">✏️</button>${p.id !== "main" ? `<button class="btn small danger" data-pdel="${p.id}">🗑️</button>` : ""}</div></div>`).join("")}
      <div class="filters" style="margin:8px 0 0"><input id="profNew" placeholder="Nom du nouveau profil"><button class="btn primary" id="profAdd">➕ Créer</button></div>
    </div>

    <div class="card"><h3>🗂️ Mes onglets</h3>
      <p class="hint">Décoche pour masquer, flèches pour changer l'ordre.</p>
      ${tabs.map((b, i) => `<div class="tab-row"><label class="check"><input type="checkbox" data-tabvis="${b.dataset.tab}" ${U.hiddenTabs.includes(b.dataset.tab) ? "" : "checked"} ${b.dataset.tab === "reglages" ? "disabled" : ""}> ${esc(b.textContent)}</label>
        <span><button class="btn small" data-tabup="${b.dataset.tab}" ${i === 0 ? "disabled" : ""}>▲</button><button class="btn small" data-tabdown="${b.dataset.tab}" ${i === tabs.length - 1 ? "disabled" : ""}>▼</button></span></div>`).join("")}
      <button class="btn small" id="tabsReset" style="margin-top:8px">↺ Ordre d'origine</button>
    </div>

    <div class="card"><h3>🔠 Affichage</h3>
      <label class="set-line">Taille du texte : <b>${Math.round(U.zoom * 100)} %</b>
        <input type="range" id="zoomRange" min="0.8" max="1.4" step="0.05" value="${U.zoom}"></label>
      <div class="filters" style="margin:0"><button class="btn small" data-zoom="0.9">Petit</button><button class="btn small" data-zoom="1">Normal</button><button class="btn small" data-zoom="1.15">Grand</button><button class="btn small" data-zoom="1.3">Très grand</button></div>
      <p style="margin-top:14px"><b>Présentation des listes</b></p>
      <div class="filters" style="margin:0"><button class="btn ${U.compact ? "" : "primary"}" data-view="cards">🃏 Cartes</button><button class="btn ${U.compact ? "primary" : ""}" data-view="list">📃 Liste compacte</button></div>
    </div>

    <div class="card trash-card"><h3>🗑️ Corbeille <small class="hint">(${(state.trash || []).length})</small></h3>
      <p class="hint">Ce que tu supprimes (habitats, coffres, entrées du journal, quêtes perso) reste ici 30 jours.</p>
      <div id="trashList"></div>
      ${(state.trash || []).length ? `<button class="btn small danger" id="trashEmpty" style="margin-top:8px">Vider la corbeille</button>` : ""}
    </div>
  </div>`;
  renderTrash();
}

// ---------- Mise en place ----------
function setupReglages(){
  if (document.getElementById("tab-reglages")) return;

  // Onglet Réglages + boutons de l'en-tête
  const b = document.createElement("button"); b.dataset.tab = "reglages"; b.textContent = "⚙️ Réglages";
  b.onclick = () => { showTab("reglages"); renderSettings(); };
  $("#tabs").appendChild(b);
  document.querySelector("main").insertAdjacentHTML("beforeend", `<section id="tab-reglages" class="tab"><h2 class="title">⚙️ Réglages</h2><div id="settingsBox"></div></section>`);
  document.querySelector(".brand > div").insertAdjacentHTML("beforeend", `<div class="prof-line"><button id="profileBtn" class="profile-btn"></button><span id="cloudBadge" class="cloud-badge hidden"></span></div>`);
  // Regroupe les boutons ronds de l'en-tête
  const acts = document.createElement("div"); acts.className = "top-actions";
  ["#themeBtn", "#bellBtn", ".theme-wrap"].forEach(sel => { const el = document.querySelector(sel); if (el) acts.appendChild(el); });
  document.querySelector(".top").appendChild(acts);
  $("#profileBtn").onclick = () => { showTab("reglages"); renderSettings(); };
  renderProfileBtn();

  const S = $("#settingsBox");
  S.addEventListener("click", async e => {
    const t = e.target.closest("button"); if (!t) return;
    const P = profiles(), U = ui();
    if (t.id === "fbIn") fbLogin(false);
    if (t.id === "fbNew") fbLogin(true);
    if (t.id === "fbOut"){ await window._fb.auth.signOut(); toast("Déconnecté"); }
    if (t.id === "fbSync") syncAll();
    if (t.dataset.pswitch){ save(); loadProfile(t.dataset.pswitch); renderSettings(); toast("👤 Profil : " + activeProfile().name); }
    if (t.dataset.pren){ const p = P.list.find(x => x.id === t.dataset.pren), n = prompt("Nouveau nom du profil :", p.name); if (n && n.trim()){ p.name = n.trim(); saveProfiles(); if (p.id === P.active) save(); renderSettings(); renderProfileBtn(); } }
    if (t.dataset.pdel){
      const p = P.list.find(x => x.id === t.dataset.pdel);
      if (!confirm(`Supprimer le profil « ${p.name} » et toutes ses données ? (aussi sur ton compte en ligne)`)) return;
      if (p.id === P.active){ save(); loadProfile("main"); }
      P.list = P.list.filter(x => x.id !== p.id); saveProfiles(); localStorage.removeItem(profileKey(p.id));
      if (window._fbUser) try { await profilesRef().doc(p.id).delete(); } catch(err) {}
      renderSettings();
    }
    if (t.id === "profAdd"){
      const n = $("#profNew").value.trim(); if (!n) return toast("Donne un nom au profil");
      const id = uid(); P.list.push({ id, name: n }); saveProfiles();
      save(); loadProfile(id); save(); renderSettings(); toast("👤 Nouveau profil créé : " + n);
    }
    if (t.dataset.tabup || t.dataset.tabdown){
      const ids = allTabs().map(x => x.dataset.tab), id = t.dataset.tabup || t.dataset.tabdown, i = ids.indexOf(id), j = t.dataset.tabup ? i - 1 : i + 1;
      [ids[i], ids[j]] = [ids[j], ids[i]]; U.tabOrder = ids; saveUi(); applyTabs(); renderSettings();
    }
    if (t.id === "tabsReset"){ U.tabOrder = []; U.hiddenTabs = []; saveUi(); location.reload(); }
    if (t.dataset.zoom){ U.zoom = +t.dataset.zoom; saveUi(); applyDisplay(); renderSettings(); }
    if (t.dataset.view){ U.compact = t.dataset.view === "list"; saveUi(); applyDisplay(); renderSettings(); }
    if (t.dataset.restore) restoreTrash(t.dataset.restore);
    if (t.dataset.purge){ state.trash = state.trash.filter(x => x.tid !== t.dataset.purge); save(); renderSettings(); }
    if (t.id === "trashEmpty" && confirm("Vider définitivement la corbeille ?")){ state.trash = []; save(); renderSettings(); }
  });
  S.addEventListener("change", e => {
    const U = ui();
    if (e.target.dataset.tabvis){ const id = e.target.dataset.tabvis; U.hiddenTabs = e.target.checked ? U.hiddenTabs.filter(x => x !== id) : [...U.hiddenTabs, id]; saveUi(); applyTabs(); }
    if (e.target.id === "zoomRange"){ U.zoom = +e.target.value; saveUi(); applyDisplay(); renderSettings(); }
  });
  S.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "fbPass") $("#fbIn").click(); if (e.key === "Enter" && e.target.id === "profNew") $("#profAdd").click(); });

  // Champs en plus dans la fenêtre d'habitat
  $("#fNote").closest("label").insertAdjacentHTML("beforebegin", `
    <div class="extra-row">
      <label>Statut<select id="fStatus">${Object.entries(statuses()).map(([k, [ic, lb]]) => `<option value="${k}">${ic} ${lb}</option>`).join("")}</select></label>
      <label>Quantité<input id="fQty" type="number" min="1" value="1"></label>
    </div>
    <label>Localisation dans la zone<input id="fPlace" placeholder="Ex : à côté du Centre Pokémon, sur la colline au nord"></label>
    <label>Étiquettes<input id="fTags" placeholder="Séparées par des virgules (ex : déco, près de la maison)"></label>`);
  const origOpen = openMarker;
  openMarker = function(id){
    origOpen(id);
    const m = id ? state.markers.find(x => x.id === id) : null;
    $("#fStatus").value = m?.status || "construit"; $("#fQty").value = m?.qty || 1;
    $("#fPlace").value = m?.place || ""; $("#fTags").value = (m?.tags || []).join(", ");
  };
  let before = 0, wasEdit = null;
  $("#markerForm").addEventListener("submit", () => { before = state.markers.length; wasEdit = editingId; }, true);
  $("#markerForm").addEventListener("submit", () => {
    const m = wasEdit ? state.markers.find(x => x.id === wasEdit) : (state.markers.length > before ? state.markers.at(-1) : null);
    if (!m) return;
    Object.assign(m, { status: $("#fStatus").value, qty: Math.max(1, +$("#fQty").value || 1), place: $("#fPlace").value.trim(), tags: parseTags($("#fTags").value) });
    save(); renderMine(); renderZoneTabs();
  });

  // Filtres et tris de « Mes zones »
  $("#sideSearch").insertAdjacentHTML("afterend", `
    <select id="stFilter"><option value="">Tous les statuts</option>${Object.entries(statuses()).map(([k, [ic, lb]]) => `<option value="${k}">${ic} ${lb}</option>`).join("")}</select>
    <select id="mzSort"><option value="num">Trier : numéro</option><option value="nom">Trier : nom</option><option value="statut">Trier : statut</option><option value="qty">Trier : quantité</option><option value="pokes">Trier : nb de Pokémon</option><option value="date">Trier : plus récents</option></select>`);
  ["#stFilter", "#mzSort"].forEach(s => $(s).addEventListener("input", renderMine));
  $("#mineList").addEventListener("click", e => { const t = e.target.closest("[data-tagf]"); if (t){ $("#sideSearch").value = t.dataset.tagf; renderMine(); } });

  // Tris Habitadex / Pokédex / inventaire / coffres
  $("#habCat").insertAdjacentHTML("beforebegin", `<select id="habSort"><option value="num">Trier : numéro</option><option value="cost">Trier : moins d'objets</option><option value="costd">Trier : plus d'objets</option><option value="pokes">Trier : plus de Pokémon</option><option value="missing">Trier : Pokémon qui me manquent</option><option value="nom">Trier : nom</option></select>`);
  $("#habSort").addEventListener("input", renderHabs);
  $("#dexFilter").insertAdjacentHTML("afterend", `<select id="dexSort"><option value="nom">Trier : nom</option><option value="habsd">Trier : plus d'habitats</option><option value="habs">Trier : moins d'habitats</option><option value="have">Trier : les miens d'abord</option></select>`);
  $("#dexSort").addEventListener("input", renderDex);
  $("#invSearch").insertAdjacentHTML("afterend", `<select id="invSort"><option value="nom">Trier : nom</option><option value="qty">Trier : quantité</option></select>`);
  $("#invSort").addEventListener("input", () => { renderInv(); renderChests(); });
  $("#chAdd").insertAdjacentHTML("beforebegin", `<input id="chTags" placeholder="Étiquettes (ex : déco, matériaux)">`);
  $("#chestList").insertAdjacentHTML("beforebegin", `<div class="filters" style="margin:12px 0 0"><select id="chSort"><option value="nom">Coffres : par nom</option><option value="qty">Coffres : les plus remplis</option><option value="zone">Coffres : par zone</option></select></div>`);
  $("#chSort").addEventListener("input", renderChests);

  // Étiquettes des coffres
  let nbChests = 0;
  $("#chAdd").addEventListener("click", () => { nbChests = state.chests.length; }, true);
  $("#chAdd").addEventListener("click", () => {
    if (state.chests.length > nbChests){ state.chests.at(-1).tags = parseTags($("#chTags").value); $("#chTags").value = ""; save(); renderChests(); }
  });
  $("#chestList").addEventListener("click", e => {
    const s = e.target.closest("[data-csave]");
    if (s){ const c = state.chests.find(x => x.id === s.dataset.csave), inp = s.closest("[data-chest]").querySelector('[data-cf="tags"]'); if (c && inp) c.tags = parseTags(inp.value); }
    const t = e.target.closest("[data-ctagf]"); if (t){ $("#invSearch").value = t.dataset.ctagf; renderInv(); renderChests(); }
  }, true);

  // Appliquer réglages
  applyTabs(); applyDisplay();
  window._profileLoaded = true;
  if (profiles().active !== "main") loadProfile(profiles().active);
  snapshot();
  // Nettoyage de la corbeille (plus de 30 jours)
  if (state.trash?.length){ const lim = Date.now() - 30 * 86400000, n = state.trash.length; state.trash = state.trash.filter(t => t.deletedAt > lim); if (state.trash.length !== n) save(); }
  initFirebase();
}

setupReglages();
renderMine();
renderHabs();
renderDex();
renderInv();
renderChests();// ===================== AJOUT : ANNULER, HISTORIQUE, PENSE-BÊTE, RÉCAP DE LA SEMAINE, NETTOYAGE, APPLI TÉLÉPHONE =====================

// ---------- Noms lisibles ----------
function questNames(){
  if (!window._qn){
    window._qn = {};
    questData().forEach(g => g.list.forEach(q => window._qn[q[0]] = q[2]));
    initiationSteps().forEach(s => window._qn[s[0]] = "Défi d'initiation — " + s[1]);
  }
  return window._qn;
}
function cleanForDiff(s){ const c = { ...s }; delete c.history; delete c._updated; delete c.trash; return c; }

// ---------- Historique : compare l'état avant / après chaque sauvegarde ----------
function diffHistory(a, b){
  const out = [], add = (type, txt) => out.push({ t: Date.now(), type, txt });
  const zn = id => ZONE_BY_ID[id]?.name || "";
  const title = m => markerTitle(m);
  // Habitats
  const A = Object.fromEntries((a.markers || []).filter(m => m.kind !== "repere").map(m => [m.id, m]));
  const B = Object.fromEntries((b.markers || []).filter(m => m.kind !== "repere").map(m => [m.id, m]));
  Object.values(B).forEach(m => {
    const o = A[m.id];
    if (!o){ add("hab_add", `🌿 Habitat ajouté : ${title(m)} (${zn(m.zone)})${m.pokes.length ? " avec " + m.pokes.join(", ") : ""}`); return; }
    m.pokes.filter(p => !o.pokes.includes(p)).forEach(p => add("poke_add", `➕ ${p} ajouté à ${title(m)}`));
    o.pokes.filter(p => !m.pokes.includes(p)).forEach(p => add("poke_del", `➖ ${p} retiré de ${title(m)}`));
    if ((o.status || "construit") !== (m.status || "construit")) add("hab_edit", `🔁 ${title(m)} : ${statuses()[m.status || "construit"][1]}`);
    if ((o.qty || 1) !== (m.qty || 1)) add("hab_edit", `🔢 ${title(m)} : quantité ${o.qty || 1} → ${m.qty || 1}`);
    if (o.zone !== m.zone) add("hab_edit", `🗺️ ${title(m)} déplacé vers ${zn(m.zone)}`);
  });
  Object.values(A).forEach(m => { if (!B[m.id]) add("hab_del", `🗑️ Habitat supprimé : ${title(m)} (${zn(m.zone)})`); });
  // Nouveaux Pokémon chez toi
  const own = s => new Set((s.markers || []).filter(m => m.kind !== "repere").flatMap(m => m.pokes));
  const oa = own(a); [...own(b)].filter(p => !oa.has(p)).forEach(p => add("poke_new", `🆕 Nouveau Pokémon chez toi : ${p}`));
  // Objets (inventaire + coffres), avec détection des déplacements
  const deltas = [];
  const items = (o, place) => Object.entries(o || {}).forEach(([i, q]) => deltas.push({ place, i, q }));
  const placeQty = s => { const r = {}; Object.entries(s.inv || {}).forEach(([i, q]) => r["inv|" + i] = q); (s.chests || []).forEach(c => Object.entries(c.items).forEach(([i, q]) => r[c.id + "|" + i] = q)); return r; };
  const pa = placeQty(a), pb = placeQty(b);
  const keys = new Set([...Object.keys(pa), ...Object.keys(pb)]), moves = [];
  keys.forEach(k => { const d = (pb[k] || 0) - (pa[k] || 0); if (d){ const [place, ...rest] = k.split("|"); moves.push({ place, i: rest.join("|"), d }); } });
  const pname = id => id === "inv" ? "ton inventaire" : ((b.chests || []).find(c => c.id === id) || (a.chests || []).find(c => c.id === id))?.name || "un coffre";
  const used = new Set();
  moves.forEach((m, x) => {
    if (used.has(x) || m.d >= 0) return;
    const y = moves.findIndex((n, j) => !used.has(j) && n.i === m.i && n.d === -m.d);
    if (y >= 0){ used.add(x); used.add(y); add("item_move", `↔️ ${-m.d} × ${m.i} : ${pname(m.place)} → ${pname(moves[y].place)}`); }
  });
  moves.forEach((m, x) => { if (!used.has(x)) add("item", `${m.place === "inv" ? "🎒" : "📦"} ${m.d > 0 ? "+" : "−"}${Math.abs(m.d)} ${m.i} (${pname(m.place)})`); });
  // Coffres créés / supprimés
  const ca = new Set((a.chests || []).map(c => c.id)), cb = new Set((b.chests || []).map(c => c.id));
  (b.chests || []).filter(c => !ca.has(c.id)).forEach(c => add("chest", `📦 Coffre créé : ${c.name}`));
  (a.chests || []).filter(c => !cb.has(c.id)).forEach(c => add("chest", `🗑️ Coffre supprimé : ${c.name}`));
  // Quêtes
  const qn = questNames();
  Object.keys(b.quests || {}).filter(k => b.quests[k] && !(a.quests || {})[k]).forEach(k => add("quest", `📜 Quête terminée : ${qn[k] || k}`));
  (b.myQuests || []).filter(q => q.done && !(a.myQuests || []).find(x => x.id === q.id)?.done).forEach(q => add("quest", `📜 Quête terminée : ${q.txt}`));
  // Journal, chantiers, légendaires, peluches, favoris, niveaux, Île Rêve, checklist, courses
  const ja = new Set((a.journal || []).map(j => j.id));
  (b.journal || []).filter(j => !ja.has(j.id)).forEach(j => add("journal", `📓 Journal : ${j.title || "nouvelle session"}`));
  const ta = new Set((a.timers || []).map(t => t.id));
  (b.timers || []).filter(t => !ta.has(t.id)).forEach(t => add("timer", `⏱️ Chantier lancé : ${t.label}`));
  const L = Object.fromEntries(legendsData().map(l => [l[0], l[1]]));
  Object.keys(b.legends || {}).filter(k => b.legends[k] && !(a.legends || {})[k]).forEach(k => add("legend", `⭐ Légendaire rencontré : ${L[k] || k}`));
  const PL = Object.fromEntries(plushData().map(p => [p[0], p[1]]));
  Object.keys(b.plush || {}).filter(k => b.plush[k] && !(a.plush || {})[k]).forEach(k => add("plush", `🧸 Peluche obtenue : ${PL[k] || k}`));
  (b.favs || []).filter(f => !(a.favs || []).includes(f)).forEach(f => add("fav", `❤️ ${f} ajouté aux favoris`));
  Object.keys(b.levels || {}).filter(k => (b.levels[k] || 0) !== ((a.levels || {})[k] || 0)).forEach(k => add("level", `📈 ${zn(k)} : niveau d'environnement ${b.levels[k] || 0}`));
  if (b.dreamDay && b.dreamDay !== a.dreamDay) add("dream", "🌙 Île Rêve faite");
  if (b.dailyDone?.date === a.dailyDone?.date) (b.dailyDone?.ids || []).filter(id => !(a.dailyDone?.ids || []).includes(id)).forEach(id => {
    const t = (b.daily || []).find(x => x.id === id); if (t) add("daily", `✅ Tâche du jour : ${t.txt}`);
  });
  Object.keys(b.cart || {}).filter(n => !(a.cart || {})[n]).forEach(n => add("cart", `🛒 Ajouté aux courses : ${HAB_BY_NUM[n]?.name || n}`));
  Object.keys(b.zoneNotes || {}).filter(z => (b.zoneNotes[z] || "") !== ((a.zoneNotes || {})[z] || "")).forEach(z => add("note", `📝 Pense-bête de ${zn(z)} modifié`));
  return out;
}
function addHistory(entries){
  if (!entries.length) return;
  state.history ||= [];
  // Regroupe les modifications répétées du pense-bête
  entries.forEach(e => {
    const last = state.history[state.history.length - 1];
    if (last && last.type === e.type && last.txt === e.txt && e.t - last.t < 10 * 60000) last.t = e.t;
    else state.history.push(e);
  });
  if (state.history.length > 1500) state.history = state.history.slice(-1500);
}

// ---------- Sauvegarde (avec historique et annulation) ----------
// Les sauvegardes rapprochées (ex : un transfert = 2 sauvegardes) sont regroupées en une seule action.
function save(){
  try {
    if (!window._profileLoaded && profiles().active !== "main") return true;
    const cur = JSON.stringify(cleanForDiff(state));
    if (window._lastJSON && cur !== window._lastJSON && !window._undoing){
      if (!window._batch){
        window._batch = { base: window._lastJSON };
        (window._undo ||= []).push({ json: window._lastJSON, label: "Modification" });
        if (window._undo.length > 40) window._undo.shift();
      }
      clearTimeout(window._batchT);
      window._batchT = setTimeout(flushBatch, 350);
    }
    window._lastJSON = cur;
    writeState();
    updateUndoBtn();
    return true;
  } catch(e){ toast("⚠️ Impossible d'enregistrer"); return false; }
}
function writeState(){
  state._updated = Date.now();
  trackTrash();
  localStorage.setItem(profileKey(profiles().active), JSON.stringify(state));
  scheduleCloud();
}
function flushBatch(){
  const b = window._batch; if (!b) return;
  window._batch = null; clearTimeout(window._batchT);
  let h = [];
  try { h = diffHistory(JSON.parse(b.base), cleanForDiff(state)); } catch(e) {}
  const u = window._undo || [];
  if (!h.length){ if (u.length && u[u.length - 1].json === b.base) u.pop(); updateUndoBtn(); return; }
  addHistory(h);
  if (u.length) u[u.length - 1].label = h.length > 1 && h[0].type !== "item_move" ? `${h[0].txt} (+${h.length - 1})` : h[0].txt;
  try { writeState(); } catch(e) {}
  updateUndoBtn();
  if (document.getElementById("tab-historique")?.classList.contains("active")) renderHistory();
}
function resetBaseline(){ window._batch = null; clearTimeout(window._batchT); window._lastJSON = JSON.stringify(cleanForDiff(state)); window._undo = []; updateUndoBtn(); }
function undo(){
  flushBatch();
  const u = window._undo || []; if (!u.length) return toast("Rien à annuler");
  const last = u.pop(), hist = state.history || [], trash = state.trash || [];
  state = { ...JSON.parse(last.json), history: hist, trash };
  const label = last.label.replace(/^\S+\s/, "");
  addHistory([{ t: Date.now(), type: "undo", txt: `↩️ Annulé : ${label}` }]);
  window._undoing = true; window._snapPaused = true;
  save();
  window._undoing = false; window._snapPaused = false;
  renderEverything(); renderHistory(); renderZoneNote(true);
  toast("↩️ Annulé : " + label);
}
function updateUndoBtn(){
  const b = document.getElementById("undoBtn"); if (!b) return;
  const u = window._undo || [];
  b.classList.toggle("hidden", !u.length);
  if (u.length) b.title = "Annuler : " + (u[u.length - 1].label || "dernière action") + " (Ctrl+Z)";
}

// ---------- Page Historique ----------
function renderHistory(){
  const box = document.getElementById("histList"); if (!box) return;
  const q = norm($("#histSearch").value), f = $("#histFilter").value;
  const groups = { "": null, habitats: ["hab_add", "hab_del", "hab_edit", "poke_add", "poke_del", "poke_new"], objets: ["item", "item_move", "chest", "cart"],
    quetes: ["quest", "daily", "dream", "legend", "plush", "level"], autres: ["journal", "timer", "fav", "note", "undo"] };
  const list = [...(state.history || [])].reverse().filter(h => (!f || groups[f].includes(h.type)) && (!q || norm(h.txt).includes(q))).slice(0, 400);
  let day = "";
  box.innerHTML = list.map(h => {
    const d = new Date(h.t), ds = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    const head = ds !== day ? `<h3 class="jdate">📅 ${ds}</h3>` : ""; day = ds;
    return `${head}<div class="hist-line"><span class="hist-time">${d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span><span>${esc(h.txt)}</span></div>`;
  }).join("") || `<p class="hint">Rien pour l'instant : tes prochaines actions apparaîtront ici automatiquement.</p>`;
  $("#histCount").textContent = `(${(state.history || []).length} actions)`;
}

// ---------- Pense-bête par zone ----------
function renderZoneNote(force){
  const ta = document.getElementById("zoneNoteText"); if (!ta) return;
  const z = ZONE_BY_ID[state.zone];
  $("#zoneNoteTitle").textContent = `📝 Pense-bête — ${z.name}`;
  $("#zoneNoteCard").style.setProperty("--zc", z.head);
  if (force || ta.dataset.zone !== state.zone || document.activeElement !== ta){ ta.value = (state.zoneNotes || {})[state.zone] || ""; ta.dataset.zone = state.zone; }
  const n = (state.zoneNotes || {})[state.zone];
  $("#zoneNoteCard").classList.toggle("has-note", !!(n && n.trim()));
}

// ---------- Récap de la semaine ----------
function weekStart(offset){ const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7); return d; }
function renderRecap(){
  const box = document.getElementById("recapBox"); if (!box) return;
  const off = window._recapOff || 0, s = weekStart(off), e = new Date(+s + 7 * 86400000);
  const H = (state.history || []).filter(h => h.t >= +s && h.t < +e);
  const c = t => H.filter(h => t.includes(h.type));
  const uniq = arr => [...new Set(arr)];
  const newPokes = uniq(c(["poke_new"]).map(h => h.txt.split(" : ").slice(1).join(" : ")));
  const habs = c(["hab_add"]).length, quests = c(["quest"]).map(h => h.txt.replace(/^📜 Quête terminée : /, ""));
  const days = uniq(H.map(h => new Date(h.t).toDateString())).length;
  const legend = c(["legend"]).map(h => h.txt.split(" : ")[1]);
  const fmt = d => d.toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
  box.innerHTML = `<div class="card recap">
    <div class="chest-head"><h3>📅 Récap de la semaine</h3>
      <span><button class="btn small" data-recap="-1">◀</button> <b class="recap-dates">${fmt(s)} → ${fmt(new Date(+e - 1))}</b> <button class="btn small" data-recap="1" ${off >= 0 ? "disabled" : ""}>▶</button></span></div>
    ${H.length ? `<div class="kpis recap-kpis">
      <div class="kpi"><b>${days}</b><small>jour${days > 1 ? "s" : ""} de jeu</small></div>
      <div class="kpi"><b>${habs}</b><small>habitat${habs > 1 ? "s" : ""} ajouté${habs > 1 ? "s" : ""}</small></div>
      <div class="kpi"><b>${newPokes.length}</b><small>nouveau${newPokes.length > 1 ? "x" : ""} Pokémon</small></div>
      <div class="kpi"><b>${quests.length}</b><small>quête${quests.length > 1 ? "s" : ""} finie${quests.length > 1 ? "s" : ""}</small></div>
      <div class="kpi"><b>${c(["journal"]).length}</b><small>session${c(["journal"]).length > 1 ? "s" : ""} au journal</small></div>
      <div class="kpi"><b>${c(["timer"]).length}</b><small>chantier${c(["timer"]).length > 1 ? "s" : ""} lancé${c(["timer"]).length > 1 ? "s" : ""}</small></div>
    </div>
    ${newPokes.length ? `<p><b>🆕 Pokémon arrivés :</b></p><div class="pk">${newPokes.map(p => `<span class="pkchip have">${esc(p)}</span>`).join("")}</div>` : ""}
    ${quests.length ? `<p><b>📜 Quêtes terminées :</b> ${quests.map(esc).join(" · ")}</p>` : ""}
    ${legend.length ? `<p><b>⭐ Légendaires :</b> ${legend.map(esc).join(", ")}</p>` : ""}`
    : `<p class="hint">Aucune activité enregistrée cette semaine-là. (L'historique démarre à partir de maintenant.)</p>`}
  </div>`;
}

// ---------- Nettoyage des données ----------
function cleanupPlan(){
  const p = [];
  const inv0 = Object.entries(state.inv || {}).filter(([, q]) => !q).map(([i]) => i);
  if (inv0.length) p.push(["inv0", `${inv0.length} objet(s) à 0 dans l'inventaire`, () => inv0.forEach(i => delete state.inv[i])]);
  const ch0 = (state.chests || []).reduce((a, c) => a + Object.values(c.items).filter(q => !q).length, 0);
  if (ch0) p.push(["ch0", `${ch0} objet(s) à 0 dans les coffres`, () => state.chests.forEach(c => Object.keys(c.items).forEach(i => { if (!c.items[i]) delete c.items[i]; }))]);
  const empty = (state.chests || []).filter(c => !Object.values(c.items).some(q => q > 0));
  if (empty.length) p.push(["chempty", `${empty.length} coffre(s) vide(s) : ${empty.map(c => c.name).join(", ")}`, () => state.chests = state.chests.filter(c => !empty.includes(c))]);
  const habEmpty = (state.markers || []).filter(m => m.kind !== "repere" && !m.pokes.length && (m.status || "construit") !== "projet");
  if (habEmpty.length) p.push(["habempty", `${habEmpty.length} habitat(s) sans Pokémon (ceux « en projet » sont gardés)`, () => state.markers = state.markers.filter(m => !habEmpty.includes(m))]);
  const reps = (state.markers || []).filter(m => m.kind === "repere");
  if (reps.length) p.push(["reps", `${reps.length} ancien(s) repère(s) de l'ancienne carte`, () => state.markers = state.markers.filter(m => m.kind !== "repere")]);
  const tdone = (state.timers || []).filter(t => t.end <= Date.now());
  if (tdone.length) p.push(["timers", `${tdone.length} minuteur(s) de chantier terminé(s)`, () => state.timers = state.timers.filter(t => t.end > Date.now())]);
  const cart0 = Object.keys(state.cart || {}).filter(n => !HAB_BY_NUM[n] || state.cart[n] <= 0);
  if (cart0.length) p.push(["cart0", `${cart0.length} ligne(s) vide(s) dans la liste de courses`, () => cart0.forEach(n => delete state.cart[n])]);
  const have = Object.keys(state.cartHave || {}).filter(i => !Object.keys(state.cart || {}).some(n => HAB_BY_NUM[n] && parseCompo(HAB_BY_NUM[n].compo).some(([x]) => x === i)));
  if (have.length) p.push(["have", `${have.length} coche(s) de courses qui ne servent plus`, () => have.forEach(i => delete state.cartHave[i])]);
  return p;
}
function renderCleanup(){
  const box = document.getElementById("cleanBox"); if (!box) return;
  const p = cleanupPlan();
  box.innerHTML = p.length ? `<p class="hint">Coche ce que tu veux ranger. Ce qui est supprimé passe par la 🗑️ corbeille (30 jours) et peut être annulé avec ↩️.</p>
    ${p.map(([id, lb]) => `<label class="quest"><input type="checkbox" data-clean="${id}" checked><div><b>${esc(lb)}</b></div></label>`).join("")}
    <button class="btn primary" id="cleanGo">🧹 Ranger maintenant</button>`
    : `<p>✨ Tout est déjà bien rangé !</p>`;
}

// ---------- Application sur le téléphone (PWA) ----------
function setupPWA(){
  const onCodePen = /codepen|cdpn/.test(location.hostname) || location.protocol === "file:";
  if (!onCodePen){
    document.head.insertAdjacentHTML("beforeend", `<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#4f9e57">
      <link rel="apple-touch-icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Pokopia">`);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); window._installEvt = e; renderInstall(); });
  window.addEventListener("appinstalled", () => { window._installEvt = null; toast("📲 Appli installée !"); renderInstall(); });
}
function renderInstall(){
  const box = document.getElementById("installBox"); if (!box) return;
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const onCodePen = /codepen|cdpn/.test(location.hostname) || location.protocol === "file:";
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  box.innerHTML = standalone ? `<p>✅ Tu utilises déjà le guide comme une appli.</p>`
    : onCodePen ? `<p class="hint">L'installation marche sur ta version en ligne (GitHub Pages), pas sur CodePen. Ajoute les fichiers <code>manifest.webmanifest</code>, <code>sw.js</code>, <code>icon-192.png</code> et <code>icon-512.png</code> à côté de ton <code>index.html</code>.</p>`
    : window._installEvt ? `<button class="btn primary" id="installGo">📲 Installer l'appli Pokopia</button>`
    : ios ? `<p>Sur iPhone / iPad (Safari) : touche <b>Partager</b> <span class="tag">⬆️</span> puis <b>« Sur l'écran d'accueil »</b>.</p>`
    : `<p>Dans le menu de ton navigateur (⋮), choisis <b>« Installer l'application »</b> ou <b>« Ajouter à l'écran d'accueil »</b>.</p>`;
}

// ---------- Mise en place ----------
function setupHistorique(){
  if (document.getElementById("tab-historique")) return;
  state.history ||= []; state.zoneNotes ||= {};

  // Bouton Annuler flottant + Ctrl+Z
  document.body.insertAdjacentHTML("beforeend", `<button id="undoBtn" class="undo-btn hidden">↩️ Annuler</button>`);
  $("#undoBtn").onclick = undo;
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z"){
      const t = e.target; if (t.matches && t.matches("input, textarea, select, [contenteditable]")) return;
      e.preventDefault(); undo();
    }
  });

  // Onglet Historique
  const b = document.createElement("button"); b.dataset.tab = "historique"; b.textContent = "🕘 Historique";
  b.onclick = () => { showTab("historique"); renderHistory(); };
  $("#tabs").insertBefore(b, document.querySelector('#tabs [data-tab="reglages"]'));
  document.querySelector("main").insertAdjacentHTML("beforeend", `<section id="tab-historique" class="tab">
    <h2 class="title">🕘 Historique <small id="histCount"></small></h2>
    <div class="filters"><input id="histSearch" type="search" placeholder="🔎 Chercher (ex : Bulbizarre, Bois, Coffre…)">
      <select id="histFilter"><option value="">Tout</option><option value="habitats">🌿 Habitats et Pokémon</option><option value="objets">📦 Objets et coffres</option><option value="quetes">📜 Quêtes et progression</option><option value="autres">📓 Le reste</option></select>
      <button class="btn" id="histUndo">↩️ Annuler la dernière action</button><button class="btn danger" id="histClear">Effacer l'historique</button></div>
    <div id="histList" class="card"></div></section>`);
  ["#histSearch", "#histFilter"].forEach(s => $(s).addEventListener("input", renderHistory));
  $("#histUndo").onclick = undo;
  $("#histClear").onclick = () => { if (confirm("Effacer tout l'historique ? (Le récap de la semaine s'appuie dessus.)")){ state.history = []; save(); renderHistory(); renderRecap(); } };
  applyTabs();

  // Pense-bête dans « Mes zones »
  $("#zoneSummary").insertAdjacentHTML("afterend", `<details class="card zone-note" id="zoneNoteCard" open>
    <summary><b id="zoneNoteTitle">📝 Pense-bête</b> <small class="hint">idées, choses à faire, plans de construction…</small></summary>
    <textarea id="zoneNoteText" rows="5" placeholder="- Construire un 2e coin pique-nique près de la plage&#10;- Trouver de la Grosse pierre&#10;- Idée : un jardin fleuri autour du Centre Pokémon"></textarea>
    <small class="hint">Enregistré automatiquement.</small></details>`);
  let noteT = 0;
  $("#zoneNoteText").addEventListener("input", e => {
    clearTimeout(noteT);
    noteT = setTimeout(() => { state.zoneNotes ||= {}; const v = e.target.value; if (v.trim()) state.zoneNotes[e.target.dataset.zone] = v; else delete state.zoneNotes[e.target.dataset.zone]; save(); renderZoneNote(); }, 600);
  });
  const origMine = renderMine;
  renderMine = function(){ origMine(); renderZoneNote(); };

  // Récap de la semaine sur l'accueil (+ rappel le lundi)
  $("#dash").insertAdjacentHTML("afterend", `<div id="recapBox" style="margin-top:16px"></div>`);
  $("#recapBox").addEventListener("click", e => { const t = e.target.closest("[data-recap]"); if (t){ window._recapOff = Math.min(0, (window._recapOff || 0) + +t.dataset.recap); renderRecap(); } });
  document.querySelector('#tabs [data-tab="accueil"]').addEventListener("click", renderRecap);
  const origRem = renderReminders;
  renderReminders = function(force){
    origRem(force);
    const ul = document.querySelector("#remindBox .reminders ul"); if (!ul) return;
    const ws = weekStart(0).toDateString();
    if (state.recapSeen !== ws && (state.history || []).some(h => h.t < +weekStart(0) && h.t >= +weekStart(-1)))
      ul.insertAdjacentHTML("afterbegin", `<li>📅 Ton <b>récap de la semaine dernière</b> est prêt ! <button class="btn small" data-seerecap="1">Voir</button></li>`);
  };
  $("#remindBox").addEventListener("click", e => {
    if (e.target.dataset.seerecap){ state.recapSeen = weekStart(0).toDateString(); window._recapOff = -1; save(); goTab("accueil"); renderRecap(); renderReminders(); setTimeout(() => $("#recapBox").scrollIntoView({ behavior: "smooth" }), 300); }
  });

  // Nettoyage + installation dans les Réglages
  const origSet = renderSettings;
  renderSettings = function(){
    origSet();
    const cards = document.querySelector("#settingsBox .set-cards"); if (!cards) return;
    cards.insertAdjacentHTML("beforeend", `<div class="card"><h3>🧹 Nettoyage des données</h3><div id="cleanBox"></div></div>
      <div class="card"><h3>📲 Appli sur le téléphone</h3><p class="hint">Installe le guide comme une vraie appli, avec son icône, utilisable même sans internet.</p><div id="installBox"></div></div>`);
    renderCleanup(); renderInstall();
  };
  $("#settingsBox").addEventListener("click", async e => {
    if (e.target.id === "cleanGo"){
      const chosen = [...document.querySelectorAll("[data-clean]:checked")].map(c => c.dataset.clean);
      if (!chosen.length) return toast("Rien de coché");
      if (!confirm("Ranger les éléments cochés ?")) return;
      cleanupPlan().filter(([id]) => chosen.includes(id)).forEach(([, , fn]) => fn());
      save(); renderEverything(); renderSettings(); toast("🧹 C'est rangé !");
    }
    if (e.target.id === "installGo" && window._installEvt){ window._installEvt.prompt(); await window._installEvt.userChoice; window._installEvt = null; renderInstall(); }
  });

  // Réinitialise « Annuler » quand on change de profil
  const origLoad = loadProfile;
  loadProfile = function(pid){ origLoad(pid); resetBaseline(); renderHistory(); renderRecap(); renderZoneNote(true); };

  setupPWA();
  resetBaseline();
}

setupHistorique();
renderMine();
renderRecap();
renderReminders();// ===================== AJOUT : PLANS, TÂCHES PAR ZONE, SAISIE RAPIDE, DICTÉE, LECTURE SEULE, COFFRES PERSO, GLISSER-DÉPOSER, ACCESSIBILITÉ =====================

function chestIcons(){ return ["📦","🧰","🗄️","🎒","🧺","🪵","🪨","⛏️","🍯","🍎","🌸","🧶","👕","🍳","📚","🧪","🛠️","💎","🎁","⭐"]; }
function initPratique(){ state.plans ||= []; state.cartPlans ||= {}; state.zoneTodos ||= {}; }

// ---------- 1. Plans de construction ----------
function planCost(p){ return Object.values(p.items).reduce((a, b) => a + b, 0); }
function renderPlans(){
  initPratique();
  const box = document.getElementById("planList"); if (!box) return;
  box.innerHTML = state.plans.map(p => `<div class="card plan" data-plan="${p.id}">
      <div class="chest-head"><div><h3>📐 ${esc(p.name)}</h3><small class="hint">${Object.keys(p.items).length} objet(s) différent(s) · ${planCost(p)} au total</small></div>
        <div class="jact"><button class="btn small" data-pren2="${p.id}">✏️</button><button class="btn small danger" data-pdel2="${p.id}">🗑️</button></div></div>
      ${p.note ? `<p class="hint">${esc(p.note)}</p>` : ""}
      <div class="chest-items">${Object.entries(p.items).sort((a, b) => a[0].localeCompare(b[0], "fr")).map(([i, n]) => `<div class="inv-item"><b>${esc(i)}</b>
        <div class="qty"><button class="btn small" data-pi="${esc(i)}" data-d="-1">−</button><input type="number" min="0" value="${n}" data-piset="${esc(i)}"><button class="btn small" data-pi="${esc(i)}" data-d="1">+</button></div></div>`).join("") || `<p class="hint">Ajoute les objets de ton plan ci-dessous.</p>`}</div>
      <div class="filters chest-add"><input data-pnew="item" list="invDatalist" placeholder="Ajouter un objet" autocomplete="off"><input data-pnew="qty" type="number" min="1" value="1" style="width:80px"><button class="btn small primary" data-padd="${p.id}">➕</button></div>
      <div class="filters" style="margin:0"><button class="btn primary" data-pcart="${p.id}">🛒 Ajouter à la liste de courses${state.cartPlans[p.id] ? ` (déjà ×${state.cartPlans[p.id]})` : ""}</button></div>
    </div>`).join("") || `<p class="hint">Aucun plan. Crée ta première combinaison d'objets (ex : « Ma maison type »).</p>`;
}

// ---------- Liste de courses : habitats + plans ----------
function cartTotals(){
  initPratique();
  const totals = {};
  Object.keys(state.cart || {}).filter(n => HAB_BY_NUM[n]).forEach(n => parseCompo(HAB_BY_NUM[n].compo).forEach(([i, q]) => totals[i] = (totals[i] || 0) + q * state.cart[n]));
  Object.entries(state.cartPlans).forEach(([id, k]) => { const p = state.plans.find(x => x.id === id); if (p) Object.entries(p.items).forEach(([i, q]) => totals[i] = (totals[i] || 0) + q * k); });
  return totals;
}
function missingCount(){ initCoffres(); return Object.entries(cartTotals()).filter(([i, q]) => totalQty(i) < q && !state.cartHave[i]).length; }
function updateCartTab(){
  const b = document.querySelector('#tabs [data-tab="courses"]'); if (!b) return;
  const n = Object.keys(state.cart || {}).length + Object.keys(state.cartPlans || {}).length;
  b.textContent = "🛒 Courses" + (n ? ` (${n})` : "");
}
function renderCart(){
  initCoffres(); initPratique();
  const box = document.getElementById("cartBox"); if (!box) return;
  const nums = Object.keys(state.cart).filter(n => HAB_BY_NUM[n]);
  const plans = Object.keys(state.cartPlans).map(id => state.plans.find(p => p.id === id)).filter(Boolean);
  if (!nums.length && !plans.length){
    box.innerHTML = `<div class="card"><p>Ta liste est vide.</p><p class="hint">Clique sur <b>🛒</b> sur un habitat de l'Habitadex, ou envoie un de tes 📐 plans ci-dessous.</p>
      <button class="btn primary" onclick="goTab('habitats')">🌿 Aller à l'Habitadex</button></div>`;
    return;
  }
  const items = Object.entries(cartTotals()).sort((a, b) => a[0].localeCompare(b[0], "fr"));
  const ready = items.filter(([i, q]) => totalQty(i) >= q || state.cartHave[i]).length;
  box.innerHTML = `
    <div class="cart-grid">
      <div class="card"><h3>🏠 À construire (${nums.length + plans.length})</h3>
        ${nums.map(n => { const h = HAB_BY_NUM[n]; return `<div class="cart-hab">
          <div><b>N°${n} ${esc(h.name)}</b>${habLocLabel(n)}</div>
          <div class="qty"><button class="btn small" data-cq="${n}" data-d="-1">−</button><b>${state.cart[n]}</b><button class="btn small" data-cq="${n}" data-d="1">+</button>
          <button class="btn small" data-built2="${n}" title="Retire les objets de ton inventaire puis de tes coffres">🏗️ Construit</button></div>
        </div>`; }).join("")}
        ${plans.map(p => `<div class="cart-hab">
          <div><b>📐 ${esc(p.name)}</b><span class="loc all">Mon plan</span></div>
          <div class="qty"><button class="btn small" data-cpq="${p.id}" data-d="-1">−</button><b>${state.cartPlans[p.id]}</b><button class="btn small" data-cpq="${p.id}" data-d="1">+</button>
          <button class="btn small" data-builtp="${p.id}">🏗️ Construit</button></div>
        </div>`).join("")}
        <button class="btn danger small" id="cartClear">🗑️ Vider la liste</button>
      </div>
      <div class="card"><h3>🧱 Objets à réunir <small>${ready}/${items.length} prêts</small></h3>
        <p class="hint">Comparé à ton 🎒 inventaire et à tes 📦 coffres.</p>
        ${items.map(([i, q]) => { const have = totalQty(i), ok = have >= q || state.cartHave[i], w = whereIs(i);
          return `<label class="quest ${ok ? "done" : ""}"><input type="checkbox" data-have="${esc(i)}" ${ok ? "checked" : ""}>
          <div><b>${q} × ${esc(i)}</b><small>${have >= q ? `✅ Tu en as ${have}` : have ? `Tu en as ${have} · <b class="warn">il en manque ${q - have}</b>` : `<b class="warn">Il en manque ${q}</b>`}${w ? ` <span class="where-s">(${esc(w)})</span>` : ""}</small></div>
          <button type="button" class="btn small" data-addinv="${esc(i)}" title="+1 dans l'inventaire">+1</button></label>`; }).join("")}
      </div>
    </div>`;
}
function takeItems(list){
  list.forEach(([i, q]) => {
    let rest = q;
    const a = Math.min(rest, state.inv[i] || 0); if (a){ setInv(i, state.inv[i] - a); rest -= a; }
    state.chests.forEach(c => { const t = Math.min(rest, c.items[i] || 0); if (t){ setChestItem(c.id, i, c.items[i] - t); rest -= t; } });
  });
}

// ---------- 2. Tâches à cocher dans le pense-bête ----------
function renderZoneTodos(){
  initPratique();
  const box = document.getElementById("zoneTodoList"); if (!box) return;
  const list = state.zoneTodos[state.zone] || [], done = list.filter(t => t.done).length;
  box.innerHTML = list.map(t => `<label class="quest ${t.done ? "done" : ""}"><input type="checkbox" data-ztodo="${t.id}" ${t.done ? "checked" : ""}><div><b>${esc(t.txt)}</b></div>
    <button type="button" class="btn small danger" data-ztdel="${t.id}">✕</button></label>`).join("") || `<p class="hint" style="margin:4px 0">Aucune tâche pour cette zone.</p>`;
  $("#zoneTodoCount").textContent = list.length ? `${done}/${list.length} fait${done > 1 ? "s" : ""}` : "";
}

// ---------- 3. Saisie rapide ----------
function quickAdd(text){
  const words = text.trim().split(/\s+/).filter(Boolean); if (!words.length) return;
  let hab = null, qty = 1; const tags = [], rest = [];
  words.forEach(w => {
    if (!hab && /^\d{1,3}$/.test(w) && HAB_BY_NUM[w.padStart(3, "0")]) hab = w.padStart(3, "0");
    else if (/^[x×]\d+$/i.test(w)) qty = +w.slice(1);
    else if (w.startsWith("#") && w.length > 1) tags.push(w.slice(1));
    else rest.push(w);
  });
  // Reconnaît les noms de Pokémon (même en plusieurs mots : « Ronflex moussu », « M. Mime »…)
  const pokes = [], unknown = [];
  for (let i = 0; i < rest.length;){
    let found = null, len = 0;
    for (let n = Math.min(3, rest.length - i); n >= 1 && !found; n--){
      const cand = norm(rest.slice(i, i + n).join(" "));
      const p = ALL_POKES.find(x => norm(x) === cand); if (p){ found = p; len = n; }
    }
    if (found){ if (!pokes.includes(found)) pokes.push(found); i += len; } else { unknown.push(rest[i]); i++; }
  }
  if (!hab && unknown.length){
    const name = norm(unknown.join(" ")), h = HABS.find(x => norm(x.name) === name) || HABS.find(x => norm(x.name).startsWith(name));
    if (h){ hab = h.num; unknown.length = 0; }
  }
  if (!hab && !unknown.length) return toast("Indique un numéro d'habitat (ex : 001 Bulbizarre)");
  const m = { id: uid(), zone: state.zone, hab, name: hab ? "" : unknown.join(" "), pokes: [...pokes, ...(hab ? unknown.map(w => w.charAt(0).toUpperCase() + w.slice(1)) : [])],
    note: "", date: Date.now(), status: "construit", qty: Math.max(1, qty), place: "", tags };
  state.markers.push(m);
  save(); renderAll();
  toast(`⚡ Ajouté : ${markerTitle(m)}${m.pokes.length ? " avec " + m.pokes.join(", ") : ""}`);
}

// ---------- 4. Dictée vocale ----------
function micButton(targetSel){ return `<button type="button" class="btn small mic-btn" data-mic="${targetSel}" title="Dicter (parler au lieu d'écrire)">🎤</button>`; }
function startDictation(btn){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast("🎤 La dictée n'est pas disponible dans ce navigateur (essaie Chrome, Edge ou Safari)");
  const target = document.querySelector(btn.dataset.mic); if (!target) return;
  if (window._rec){ window._rec.stop(); return; }
  const rec = new SR(); rec.lang = "fr-FR"; rec.interimResults = true; rec.continuous = true;
  const start = target.value ? target.value.replace(/\s*$/, " ") : "";
  let finalTxt = "";
  rec.onresult = e => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++){ const r = e.results[i]; if (r.isFinal) finalTxt += r[0].transcript + " "; else interim += r[0].transcript; }
    target.value = start + finalTxt + interim;
    target.dispatchEvent(new Event("input", { bubbles: true }));
  };
  rec.onerror = e => toast(e.error === "not-allowed" ? "🎤 Autorise le micro dans ton navigateur" : "🎤 Dictée interrompue");
  rec.onend = () => { window._rec = null; document.querySelectorAll(".mic-btn").forEach(b => b.classList.remove("listening")); target.dispatchEvent(new Event("input", { bubbles: true })); };
  window._rec = rec; btn.classList.add("listening"); rec.start(); toast("🎤 Je t'écoute… reclique sur 🎤 pour arrêter");
}

// ---------- 5. Lecture seule ----------
function isReadOnly(){ return !!ui().readOnly; }
function applyReadOnly(){
  document.body.classList.toggle("readonly", isReadOnly());
  const b = document.getElementById("roBadge"); if (b) b.classList.toggle("hidden", !isReadOnly());
}

// ---------- 7. Glisser-déposer ----------
function makeSortable(container, itemSel, onDrop){
  container.addEventListener("pointerdown", e => {
    const handle = e.target.closest(".drag-handle"); if (!handle) return;
    const item = handle.closest(itemSel); if (!item) return;
    e.preventDefault();
    item.classList.add("dragging");
    const move = ev => {
      const el = document.elementFromPoint(ev.clientX, ev.clientY)?.closest(itemSel);
      if (!el || el === item || el.parentNode !== item.parentNode) return;
      const r = el.getBoundingClientRect();
      const after = ev.clientY > r.bottom - r.height / 3 || (ev.clientY >= r.top + r.height / 3 && ev.clientX > r.left + r.width / 2);
      el.parentNode.insertBefore(item, after ? el.nextSibling : el);
    };
    const up = () => {
      document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up);
      item.classList.remove("dragging");
      onDrop([...container.querySelectorAll(itemSel)].map(x => x.dataset.id || x.dataset.chest));
    };
    document.addEventListener("pointermove", move); document.addEventListener("pointerup", up);
  });
}
function reorderSubset(arr, ids, key = "id"){
  const pos = new Map(ids.map((id, i) => [id, i])), sub = arr.filter(x => pos.has(x[key])).sort((a, b) => pos.get(a[key]) - pos.get(b[key]));
  let k = 0; return arr.map(x => pos.has(x[key]) ? sub[k++] : x);
}

// ---------- Mes zones (avec ordre perso et poignée ⠿) ----------
function renderMine(){
  const z = ZONE_BY_ID[state.zone], q = norm($("#sideSearch").value);
  const sf = document.getElementById("stFilter")?.value || "", so = document.getElementById("mzSort")?.value || "perso";
  const S = statuses();
  $("#addZoneName").textContent = z.name;
  const all = myHabs().filter(m => m.zone === z.id);
  const list = all.filter(m => (!sf || (m.status || "construit") === sf) &&
    (!q || norm([markerTitle(m), m.hab, m.pokes.join(" "), m.place, (m.tags || []).join(" "), m.note].join(" ")).includes(q)));
  const by = {
    num: (a, b) => (a.hab || "999").localeCompare(b.hab || "999"),
    nom: (a, b) => markerTitle(a).localeCompare(markerTitle(b), "fr"),
    statut: (a, b) => (a.status || "construit").localeCompare(b.status || "construit"),
    qty: (a, b) => (b.qty || 1) - (a.qty || 1),
    pokes: (a, b) => b.pokes.length - a.pokes.length,
    date: (a, b) => (b.date || 0) - (a.date || 0)
  };
  if (by[so]) list.sort(by[so]);
  const nbPokes = new Set(all.flatMap(m => m.pokes.map(norm))).size;
  const count = st => all.filter(m => (m.status || "construit") === st).length;
  $("#zoneSummary").innerHTML = `<b>${z.name}</b> : ${all.reduce((a, m) => a + (m.qty || 1), 0)} habitat(s) · ${nbPokes} Pokémon différent(s) · `
    + Object.entries(S).map(([k, [ic, lb]]) => `${ic} ${count(k)} ${lb.toLowerCase()}`).join(" · ");
  $("#mineList").innerHTML = list.map(m => {
    const h = m.hab && HAB_BY_NUM[m.hab], c = h ? h.cat : CATS.at(-1), st = S[m.status || "construit"];
    return `<div class="hab mine" data-id="${m.id}" style="--c:${c.color}">
      <span class="drag-handle" title="Glisser pour déplacer">⠿</span>
      <span class="num">${c.emoji} ${h ? "N°" + h.num : "Habitat perso"}</span>
      <span class="status" style="--sc:${st[2]}">${st[0]} ${st[1]}</span>
      <h4>${esc(markerTitle(m))}${(m.qty || 1) > 1 ? ` <span class="qtyb">× ${m.qty}</span>` : ""}</h4>
      ${m.name && h ? `<small class="hint">${esc(h.name)}</small>` : ""}
      ${m.place ? `<div class="place">📍 ${esc(m.place)}</div>` : ""}
      ${h ? `<div class="compo">🧱 ${esc(h.compo)}</div>` : ""}
      <div class="pk">${m.pokes.length ? m.pokes.map(p => `<span class="pkchip have" onclick="showPoke('${esc(p).replace(/'/g, "\\'")}')">${esc(p)}</span>`).join("") : `<small class="hint">Aucun Pokémon noté</small>`}</div>
      ${m.tags?.length ? `<div class="pk">${tagChips(m.tags, "data-tagf")}</div>` : ""}
      ${m.note ? `<div class="note">📝 ${esc(m.note)}</div>` : ""}
      <button class="btn small" data-edit="${m.id}">✏️ Modifier</button>
    </div>`;
  }).join("") || `<p class="hint">Aucun habitat ne correspond dans ${z.name}.</p>`;
}

// ---------- Coffres (couleur, icône, ordre perso) ----------
function renderChests(){
  initCoffres();
  const box = document.getElementById("chestList"); if (!box) return;
  const q = norm(($("#invSearch") || {}).value || ""), so = document.getElementById("chSort")?.value || "perso";
  const zoneOpts = id => `<option value="">Sans zone</option>` + ZONES.map(z => `<option value="${z.id}" ${z.id === id ? "selected" : ""}>${z.name}</option>`).join("");
  const tot = c => Object.values(c.items).reduce((a, b) => a + b, 0);
  const chests = [...state.chests];
  if (so === "qty") chests.sort((a, b) => tot(b) - tot(a));
  if (so === "zone") chests.sort((a, b) => (a.zone || "zz").localeCompare(b.zone || "zz"));
  if (so === "nom") chests.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  const itemSort = document.getElementById("invSort")?.value === "qty" ? (a, b) => b[1] - a[1] : (a, b) => a[0].localeCompare(b[0], "fr");
  box.innerHTML = chests.map(c => {
    const z = ZONE_BY_ID[c.zone], meta = norm([c.name, c.place, (c.tags || []).join(" ")].join(" "));
    const items = Object.entries(c.items).filter(([i]) => !q || norm(i).includes(q) || meta.includes(q)).sort(itemSort);
    if (q && !items.length && !meta.includes(q)) return "";
    const col = c.color || (z ? z.head : "#a07c52");
    return `<div class="card chest" data-chest="${c.id}" style="--zc:${col}">
      <div class="chest-head">
        <div><h3><span class="drag-handle" title="Glisser pour déplacer">⠿</span> <span class="chest-ic" style="background:${col}">${c.icon || "📦"}</span> ${esc(c.name)}</h3>
        <small>${z ? `<span class="loc" style="--zc:${z.head}">${z.name}</span> ` : ""}${c.place ? "📍 " + esc(c.place) : ""}</small>
        ${c.tags?.length ? `<div class="pk" style="margin-top:4px">${tagChips(c.tags, "data-ctagf")}</div>` : ""}</div>
        <div class="jact"><button class="btn small" data-cedit="${c.id}">✏️</button><button class="btn small danger" data-cdel="${c.id}">🗑️</button></div>
      </div>
      <div class="chest-edit hidden" data-ceditbox="${c.id}">
        <input data-cf="name" value="${esc(c.name)}" placeholder="Nom du coffre">
        <select data-cf="zone">${zoneOpts(c.zone)}</select>
        <input data-cf="place" value="${esc(c.place || "")}" placeholder="Emplacement (ex : dans ma maison, à côté du PC)">
        <input data-cf="tags" value="${esc((c.tags || []).join(", "))}" placeholder="Étiquettes, séparées par des virgules (ex : déco, matériaux)">
        <div class="pick-row"><span>Icône :</span>${chestIcons().map(ic => `<button type="button" class="ic-pick ${ic === (c.icon || "📦") ? "on" : ""}" data-icpick="${ic}">${ic}</button>`).join("")}</div>
        <label class="pick-row">Couleur : <input type="color" data-cf="color" value="${c.color || (z ? z.head : "#a07c52")}"></label>
        <button class="btn small primary" data-csave="${c.id}">💾 Enregistrer</button>
      </div>
      <small class="hint">${Object.keys(c.items).length} objet(s) différent(s) · ${tot(c)} au total</small>
      <div class="chest-items">${items.map(([i, n]) => `<div class="inv-item">
        <b>${esc(i)}</b>
        <div class="qty"><button class="btn small" data-ci="${esc(i)}" data-d="-1">−</button>
        <input type="number" min="0" value="${n}" data-ciset="${esc(i)}">
        <button class="btn small" data-ci="${esc(i)}" data-d="1">+</button></div>
      </div>`).join("") || `<p class="hint">Vide pour l'instant.</p>`}</div>
      <div class="filters chest-add">
        <input data-cnew="item" list="invDatalist" placeholder="Ajouter un objet" autocomplete="off">
        <input data-cnew="qty" type="number" min="1" value="1" style="width:80px">
        <button class="btn small primary" data-cadd="${c.id}">➕</button>
      </div>
    </div>`;
  }).join("") || `<p class="hint">Aucun coffre${q ? " ne correspond" : ". Crée ton premier rangement ci-dessus !"}</p>`;
  const found = document.getElementById("whereBox");
  if (found){
    if (q){
      const names = [...new Set([...Object.keys(state.inv), ...state.chests.flatMap(c => Object.keys(c.items))])].filter(i => norm(i).includes(q));
      found.innerHTML = names.length ? `<div class="card where"><h3>🔎 Où sont mes objets ?</h3>${names.map(i => `<p><b>${esc(i)}</b> : ${totalQty(i)} au total (${whereIs(i)})</p>`).join("")}</div>` : "";
    } else found.innerHTML = "";
  }
}

// ---------- 8. Accessibilité ----------
function applyA11y(){
  const U = ui();
  document.body.classList.toggle("hc", !!U.contrast);
  document.body.dataset.font = U.font || "";
  if (U.font === "lisible" && !document.getElementById("fontAtk")) document.head.insertAdjacentHTML("beforeend", `<link id="fontAtk" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap">`);
  if (U.font === "dys" && !document.getElementById("fontDys")) document.head.insertAdjacentHTML("beforeend", `<link id="fontDys" rel="stylesheet" href="https://fonts.cdnfonts.com/css/opendyslexic">`);
}

// ---------- Mise en place ----------
function setupPratique(){
  if (document.getElementById("planList")) return;
  initPratique();

  // --- Plans (onglet Courses)
  $("#cartBox").insertAdjacentHTML("afterend", `
    <h2 class="title" style="margin-top:26px">📐 Mes plans de construction</h2>
    <div class="card"><p class="hint" style="margin-top:0">Enregistre tes propres combinaisons d'objets pour les réutiliser.</p>
      <div class="filters" style="margin:0"><input id="planName" placeholder="Nom du plan (ex : Ma maison type, Mon coin cuisine)">
        <select id="planFrom"><option value="">Vide</option>${HABS.map(h => `<option value="${h.num}">Copier N°${h.num} ${esc(h.name)}</option>`).join("")}</select>
        <button id="planAdd" class="btn primary">➕ Créer le plan</button></div></div>
    <div id="planList" class="cards" style="margin-top:14px"></div>`);
  $("#planAdd").onclick = () => {
    const name = $("#planName").value.trim(); if (!name) return toast("Donne un nom à ton plan");
    const items = {}; const h = HAB_BY_NUM[$("#planFrom").value];
    if (h) parseCompo(h.compo).forEach(([i, q]) => items[i] = (items[i] || 0) + q);
    state.plans.push({ id: uid(), name, items, note: "" }); $("#planName").value = ""; $("#planFrom").value = "";
    save(); renderPlans(); toast("📐 Plan créé");
  };
  const PL = $("#planList");
  PL.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const card = b.closest("[data-plan]"), p = state.plans.find(x => x.id === card?.dataset.plan); if (!p) return;
    const setQ = (i, q) => { q = Math.max(0, Math.round(+q || 0)); if (q) p.items[i] = q; else delete p.items[i]; };
    if (b.dataset.pi){ setQ(b.dataset.pi, (p.items[b.dataset.pi] || 0) + +b.dataset.d); save(); renderPlans(); }
    if (b.dataset.padd){ const it = card.querySelector('[data-pnew="item"]').value.trim(); if (!it) return;
      const known = allItems().find(x => norm(x) === norm(it)) || it; setQ(known, (p.items[known] || 0) + Math.max(1, +card.querySelector('[data-pnew="qty"]').value || 1)); save(); renderPlans(); }
    if (b.dataset.pren2){ const n = prompt("Nom du plan :", p.name); if (n && n.trim()){ p.name = n.trim(); const note = prompt("Petite note (facultatif) :", p.note || ""); if (note !== null) p.note = note.trim(); save(); renderPlans(); renderCart(); } }
    if (b.dataset.pdel2 && confirm(`Supprimer le plan « ${p.name} » ?`)){ state.plans = state.plans.filter(x => x !== p); delete state.cartPlans[p.id]; save(); renderPlans(); renderCart(); updateCartTab(); }
    if (b.dataset.pcart){ if (!Object.keys(p.items).length) return toast("Ce plan est vide"); state.cartPlans[p.id] = (state.cartPlans[p.id] || 0) + 1; save(); renderPlans(); renderCart(); updateCartTab(); toast("🛒 Plan ajouté à la liste de courses"); }
  });
  PL.addEventListener("change", e => { const i = e.target.closest("[data-piset]"); if (!i) return; const p = state.plans.find(x => x.id === i.closest("[data-plan]").dataset.plan); const q = Math.max(0, Math.round(+i.value || 0)); if (q) p.items[i.dataset.piset] = q; else delete p.items[i.dataset.piset]; save(); renderPlans(); });
  PL.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.pnew) e.target.closest("[data-plan]").querySelector("[data-padd]").click(); });
  $("#cartBox").addEventListener("click", e => {
    const q = e.target.closest("[data-cpq]");
    if (q){ const id = q.dataset.cpq; state.cartPlans[id] = (state.cartPlans[id] || 0) + +q.dataset.d; if (state.cartPlans[id] <= 0) delete state.cartPlans[id]; save(); renderCart(); renderPlans(); updateCartTab(); }
    const bp = e.target.closest("[data-builtp]");
    if (bp){ const p = state.plans.find(x => x.id === bp.dataset.builtp); if (!p || !confirm(`Tu as construit « ${p.name} » ? Les objets seront retirés de ton inventaire, puis de tes coffres.`)) return;
      takeItems(Object.entries(p.items)); state.cartPlans[p.id]--; if (state.cartPlans[p.id] <= 0) delete state.cartPlans[p.id];
      save(); renderCart(); renderPlans(); updateCartTab(); toast("🏗️ Bravo !"); }
    if (e.target.id === "cartClear"){ setTimeout(() => { if (!Object.keys(state.cart).length && Object.keys(state.cartPlans).length){ state.cartPlans = {}; save(); renderCart(); renderPlans(); updateCartTab(); } }, 0); }
  });
  document.querySelector('#tabs [data-tab="courses"]').addEventListener("click", renderPlans);

  // --- Tâches à cocher dans le pense-bête + dictée
  $("#zoneNoteText").insertAdjacentHTML("afterend", `
    <div class="zone-todos"><div class="chest-head"><b>☑️ À faire dans cette zone</b><small class="hint" id="zoneTodoCount"></small></div>
      <div id="zoneTodoList"></div>
      <div class="filters" style="margin:6px 0 0"><input id="ztNew" placeholder="Nouvelle tâche (ex : Poser 4 Herbe verte près du pont)">${micButton("#ztNew")}<button class="btn small primary" id="ztAdd">➕</button>
        <button class="btn small" id="ztFromNote" title="Chaque ligne du pense-bête qui commence par - devient une case à cocher">➡️ Lignes « - » en cases</button>
        <button class="btn small" id="ztClear">🧹 Retirer les faites</button></div></div>`);
  $("#zoneNoteText").insertAdjacentHTML("beforebegin", `<div class="mic-row">${micButton("#zoneNoteText")}</div>`);
  const ZT = $("#zoneNoteCard");
  const todos = () => (state.zoneTodos[state.zone] ||= []);
  ZT.addEventListener("click", e => {
    const t = e.target;
    if (t.id === "ztAdd"){ const v = $("#ztNew").value.trim(); if (!v) return; todos().push({ id: uid(), txt: v, done: false }); $("#ztNew").value = ""; save(); renderZoneTodos(); }
    if (t.id === "ztFromNote"){
      const lines = $("#zoneNoteText").value.split("\n"), keep = [];
      let n = 0; lines.forEach(l => { const m = l.match(/^\s*[-*•]\s*(.+)$/); if (m){ todos().push({ id: uid(), txt: m[1].trim(), done: false }); n++; } else keep.push(l); });
      if (!n) return toast("Aucune ligne commençant par « - » dans le pense-bête");
      $("#zoneNoteText").value = keep.join("\n").trim(); state.zoneNotes[state.zone] = $("#zoneNoteText").value; if (!state.zoneNotes[state.zone]) delete state.zoneNotes[state.zone];
      save(); renderZoneTodos(); renderZoneNote(true); toast(`☑️ ${n} tâche(s) créée(s)`);
    }
    if (t.id === "ztClear"){ state.zoneTodos[state.zone] = todos().filter(x => !x.done); save(); renderZoneTodos(); }
    const d = t.closest("[data-ztdel]"); if (d){ e.preventDefault(); state.zoneTodos[state.zone] = todos().filter(x => x.id !== d.dataset.ztdel); save(); renderZoneTodos(); }
  });
  ZT.addEventListener("change", e => { const c = e.target.closest("[data-ztodo]"); if (!c) return; const t = todos().find(x => x.id === c.dataset.ztodo); if (t){ t.done = c.checked; save(); renderZoneTodos(); } });
  ZT.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "ztNew") $("#ztAdd").click(); });
  const origNote = renderZoneNote;
  renderZoneNote = function(force){ origNote(force); renderZoneTodos(); };

  // --- Saisie rapide (Mes zones)
  $("#zoneSummary").insertAdjacentHTML("beforebegin", `<div class="card quick">
    <div class="filters" style="margin:0"><b>⚡ Saisie rapide</b>
      <input id="quickIn" placeholder="Ex : 001 Bulbizarre Carapuce   ·   021 Boustiflor x2 #déco" autocomplete="off">${micButton("#quickIn")}
      <button class="btn primary" id="quickGo">Ajouter</button></div>
    <small class="hint">Numéro de l'habitat (ou son nom), puis les Pokémon. Option : <b>x3</b> pour la quantité, <b>#mot</b> pour une étiquette. L'habitat est ajouté dans la zone affichée.</small></div>`);
  $("#quickGo").onclick = () => { quickAdd($("#quickIn").value); $("#quickIn").value = ""; $("#quickIn").focus(); };
  $("#quickIn").addEventListener("keydown", e => { if (e.key === "Enter") $("#quickGo").click(); });

  // --- Dictée dans le journal
  $("#jText").insertAdjacentHTML("beforebegin", `<div class="mic-row">${micButton("#jText")} <small class="hint">Dicte ta session au lieu de l'écrire</small></div>`);
  document.addEventListener("click", e => { const m = e.target.closest("[data-mic]"); if (m) startDictation(m); });

  // --- Couleur et icône des coffres (enregistrées avec ✏️ → 💾)
  $("#chestList").addEventListener("click", e => {
    const ic = e.target.closest("[data-icpick]");
    if (ic){ ic.parentNode.querySelectorAll(".ic-pick").forEach(b => b.classList.remove("on")); ic.classList.add("on"); return; }
    const s = e.target.closest("[data-csave]"); if (!s) return;
    const c = state.chests.find(x => x.id === s.dataset.csave), card = s.closest("[data-chest]");
    if (c){ c.icon = card.querySelector(".ic-pick.on")?.dataset.icpick || c.icon; c.color = card.querySelector('[data-cf="color"]').value; }
  }, true);

  // --- Glisser-déposer
  ["#mzSort", "#chSort"].forEach(sel => $(sel).insertAdjacentHTML("afterbegin", `<option value="perso">${sel === "#mzSort" ? "Trier" : "Coffres"} : mon ordre (glisser ⠿)</option>`));
  $("#mzSort").value = "perso"; $("#chSort").value = "perso";
  makeSortable($("#mineList"), ".hab.mine", ids => {
    state.markers = reorderSubset(state.markers, ids); $("#mzSort").value = "perso"; save(); renderMine();
  });
  makeSortable($("#chestList"), ".chest", ids => {
    state.chests = reorderSubset(state.chests, ids); $("#chSort").value = "perso"; save(); renderChests();
  });

  // --- Lecture seule + accessibilité dans les Réglages
  document.querySelector(".prof-line").insertAdjacentHTML("beforeend", `<button id="roBadge" class="profile-btn ro-badge hidden" title="Quitter le mode lecture seule">🔒 Lecture seule</button>`);
  $("#roBadge").onclick = () => { if (confirm("Quitter le mode lecture seule ?")){ ui().readOnly = false; saveUi(); applyReadOnly(); renderSettings(); toast("🔓 Modifications autorisées"); } };
  const origSettings = renderSettings;
  renderSettings = function(){
    origSettings();
    const cards = document.querySelector("#settingsBox .set-cards"); if (!cards) return;
    const U = ui();
    cards.insertAdjacentHTML("beforeend", `
      <div class="card"><h3>🔒 Mode lecture seule</h3>
        <p class="hint">Pour montrer ton guide à quelqu'un : tout reste visible, mais rien ne peut être modifié. Toute modification est annulée tout de suite.</p>
        <button class="btn ${U.readOnly ? "" : "primary"}" id="roToggle">${U.readOnly ? "🔓 Quitter la lecture seule" : "🔒 Activer la lecture seule"}</button></div>
      <div class="card"><h3>♿ Accessibilité</h3>
        <label class="check"><input type="checkbox" id="a11yContrast" ${U.contrast ? "checked" : ""}> Contraste élevé (textes plus foncés, bords marqués)</label>
        <p style="margin:12px 0 6px"><b>Police</b></p>
        <div class="filters" style="margin:0">
          <button class="btn ${!U.font ? "primary" : ""}" data-font="">Normale</button>
          <button class="btn ${U.font === "lisible" ? "primary" : ""}" data-font="lisible" style="font-family:'Atkinson Hyperlegible',sans-serif">Très lisible</button>
          <button class="btn ${U.font === "dys" ? "primary" : ""}" data-font="dys" style="font-family:'OpenDyslexic',sans-serif">Dyslexie</button></div>
        <p class="hint">« Très lisible » : lettres bien distinctes. « Dyslexie » : police OpenDyslexic avec plus d'espace entre les lettres.</p></div>`);
  };
  $("#settingsBox").addEventListener("click", e => {
    const U = ui();
    if (e.target.id === "roToggle"){
      if (!U.readOnly){ U.readOnly = true; saveUi(); applyReadOnly(); renderSettings(); toast("🔒 Lecture seule activée"); }
      else if (confirm("Quitter le mode lecture seule ?")){ U.readOnly = false; saveUi(); applyReadOnly(); renderSettings(); }
    }
    const f = e.target.closest("button[data-font]"); if (f){ U.font = f.dataset.font; saveUi(); applyA11y(); renderSettings(); }
  });
  $("#settingsBox").addEventListener("change", e => { if (e.target.id === "a11yContrast"){ ui().contrast = e.target.checked; saveUi(); applyA11y(); } });

  // Bloque toute sauvegarde en lecture seule (et remet l'affichage comme avant)
  const origSave = save;
  save = function(){
    if (isReadOnly() && window._profileLoaded){
      try { state = JSON.parse(localStorage.getItem(profileKey(profiles().active))) || state; } catch(e) {}
      clearTimeout(window._roT);
      window._roT = setTimeout(() => { renderEverything(); renderPlans(); renderZoneNote(true); document.querySelectorAll("dialog[open]").forEach(d => d.close()); }, 0);
      toast("🔒 Mode lecture seule : rien n'a été modifié");
      return true;
    }
    return origSave();
  };

  // Historique (et Annuler) pour les plans et les tâches de zone
  const origDiff = diffHistory;
  diffHistory = function(a, b){
    const out = origDiff(a, b), add = (type, txt) => out.push({ t: Date.now(), type, txt });
    const pa = Object.fromEntries((a.plans || []).map(p => [p.id, p]));
    (b.plans || []).forEach(p => { if (!pa[p.id]) add("cart", `📐 Plan créé : ${p.name}`); else if (JSON.stringify(pa[p.id]) !== JSON.stringify(p)) add("cart", `📐 Plan modifié : ${p.name}`); });
    (a.plans || []).filter(p => !(b.plans || []).some(x => x.id === p.id)).forEach(p => add("cart", `🗑️ Plan supprimé : ${p.name}`));
    Object.keys(b.cartPlans || {}).filter(id => (b.cartPlans[id] || 0) > ((a.cartPlans || {})[id] || 0)).forEach(id => add("cart", `🛒 Plan ajouté aux courses : ${(b.plans || []).find(p => p.id === id)?.name || ""}`));
    Object.keys({ ...(a.zoneTodos || {}), ...(b.zoneTodos || {}) }).forEach(z => {
      const A = (a.zoneTodos || {})[z] || [], B = (b.zoneTodos || {})[z] || [], zn = ZONE_BY_ID[z]?.name || "";
      B.forEach(t => { const o = A.find(x => x.id === t.id); if (!o) add("note", `☑️ Tâche ajoutée (${zn}) : ${t.txt}`); else if (t.done && !o.done) add("daily", `✅ Tâche faite (${zn}) : ${t.txt}`); });
      A.filter(t => !B.some(x => x.id === t.id)).forEach(t => add("note", `🗑️ Tâche retirée (${zn}) : ${t.txt}`));
    });
    return out;
  };

  applyReadOnly(); applyA11y();
}

setupPratique();
renderMine();
renderChests();
renderCart();
renderPlans();
renderZoneTodos();
updateCartTab();// ===================== AJOUT : RECETTES, CHRONO DE JEU, ÉVOLUTION DES STOCKS, COPIES, AJOUT EN MASSE, QUESTIONS JOURNAL, DÉCOS DE SAISON =====================
function initFab(){ state.recipes ||= {}; state.playLog ||= {}; state.stockLog ||= {}; }
function fmtDur(s){ s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h} h ${String(m).padStart(2, "0")}` : `${m} min`; }
function dayKey(d){ const x = new Date(d); return new Date(x - x.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }

// ---------- 1. Recettes de fabrication ----------
function renderRecipes(){
  initFab();
  const box = document.getElementById("recipeList"); if (!box) return;
  const list = Object.entries(state.recipes).sort((a, b) => a[0].localeCompare(b[0], "fr"));
  box.innerHTML = list.map(([item, r]) => `<div class="card recipe" data-recipe="${esc(item)}">
      <div class="chest-head"><div><h3>🔨 ${esc(item)}</h3><small class="hint">Donne ${r.makes || 1} exemplaire${(r.makes || 1) > 1 ? "s" : ""} par fabrication</small></div>
        <div class="jact"><button class="btn small" data-rmakes="1" title="Quantité produite">🔢</button><button class="btn small danger" data-rdel="1">🗑️</button></div></div>
      <div class="chest-items">${Object.entries(r.ing).map(([i, q]) => `<div class="inv-item"><b>${esc(i)}${state.recipes[i] ? ` <span class="tag">🔨</span>` : ""}</b>
        <div class="qty"><button class="btn small" data-ri="${esc(i)}" data-d="-1">−</button><b>${q}</b><button class="btn small" data-ri="${esc(i)}" data-d="1">+</button></div></div>`).join("") || `<p class="hint">Ajoute les ingrédients.</p>`}</div>
      <div class="filters chest-add"><input data-rnew="item" list="invDatalist" placeholder="Ingrédient (ex : Pierre)" autocomplete="off"><input data-rnew="qty" type="number" min="1" value="1" style="width:80px"><button class="btn small primary" data-radd="1">➕</button></div>
    </div>`).join("") || `<p class="hint">Aucune recette. Exemple : « Feu de camp » = 1 Branche robuste + 1 Pierre.</p>`;
}
function rawMaterials(){
  initFab(); initCoffres();
  const pool = {}, raw = {}, crafted = {};
  const stock = i => (i in pool ? pool[i] : (pool[i] = totalQty(i)));
  const need = (item, q, depth, seen) => {
    const use = Math.min(stock(item), q); pool[item] -= use; let rest = q - use;
    if (rest <= 0) return;
    const r = state.recipes[item];
    if (r && depth < 6 && !seen.has(item)){
      const n = Math.ceil(rest / (r.makes || 1));
      crafted[item] = (crafted[item] || 0) + n;
      const extra = n * (r.makes || 1) - rest; if (extra) pool[item] = (pool[item] || 0) + extra;
      Object.entries(r.ing).forEach(([i, k]) => need(i, k * n, depth + 1, new Set([...seen, item])));
    } else raw[item] = (raw[item] || 0) + rest;
  };
  Object.entries(cartTotals()).forEach(([i, q]) => { if (!state.cartHave[i]) need(i, q, 0, new Set()); });
  return { raw, crafted };
}

// ---------- 2. Chrono de session ----------
function addPlay(start, end){
  initFab();
  let t = start;
  while (t < end){
    const next = new Date(t); next.setHours(24, 0, 0, 0);
    const stop = Math.min(+next, end), k = dayKey(t);
    state.playLog[k] = (state.playLog[k] || 0) + (stop - t) / 1000;
    t = stop;
  }
}
function playSeconds(from, to){
  initFab();
  let s = 0;
  Object.entries(state.playLog).forEach(([k, v]) => { const d = new Date(k + "T12:00"); if (d >= from && d < to) s += v; });
  if (state.playStart){ const a = Math.max(state.playStart, +from), b = Math.min(Date.now(), +to); if (b > a) s += (b - a) / 1000; }
  return s;
}
function togglePlay(){
  initFab();
  if (state.playStart){
    const dur = (Date.now() - state.playStart) / 1000;
    addPlay(state.playStart, Date.now()); state.playStart = null;
    addHistory([{ t: Date.now(), type: "timer", txt: `🎮 Session de jeu : ${fmtDur(dur)}` }]);
    save(); toast(`🎮 Session terminée : ${fmtDur(dur)}`);
  } else { state.playStart = Date.now(); save(); toast("🎮 Bon jeu ! Le chrono tourne"); }
  updatePlayBtn();
}
function updatePlayBtn(){
  const b = document.getElementById("playBtn"); if (!b) return;
  if (state.playStart){ b.classList.add("on"); b.innerHTML = `⏸️ <span>${fmtClock((Date.now() - state.playStart) / 1000)}</span>`; b.title = "Arrêter la session"; }
  else { b.classList.remove("on"); b.innerHTML = "🎮 <span>Je joue</span>"; b.title = "Démarrer le chrono de jeu"; }
}
function fmtClock(s){ s = Math.floor(s); return `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }

// ---------- 3. Évolution des stocks ----------
function stockTotals(){
  const t = {};
  Object.entries(state.inv || {}).forEach(([i, q]) => t[i] = (t[i] || 0) + q);
  (state.chests || []).forEach(c => Object.entries(c.items).forEach(([i, q]) => t[i] = (t[i] || 0) + q));
  return t;
}
function logStock(){
  initFab();
  const k = today(), t = stockTotals();
  const prevKeys = Object.keys(state.stockLog).filter(x => x < k).sort(), prev = prevKeys.length ? state.stockLog[prevKeys.at(-1)] : {};
  // On garde aussi les objets tombés à 0 ce jour-là
  Object.keys(prev).forEach(i => { if (!(i in t)) t[i] = 0; });
  state.stockLog[k] = t;
  const keys = Object.keys(state.stockLog).sort(); if (keys.length > 180) keys.slice(0, keys.length - 180).forEach(x => delete state.stockLog[x]);
}
function stockSeries(item){
  initFab();
  return Object.keys(state.stockLog).sort().filter(k => item in state.stockLog[k] || Object.keys(state.stockLog).some(x => x < k && item in state.stockLog[x]))
    .map(k => ({ d: k, v: state.stockLog[k][item] || 0 }));
}
function lineChart(pts, color = "#5fae5b"){
  if (!pts.length) return `<p class="hint">Pas encore de données pour cet objet.</p>`;
  if (pts.length === 1) pts = [{ d: pts[0].d, v: pts[0].v }, pts[0]];
  const W = 640, H = 220, P = 34, max = Math.max(1, ...pts.map(p => p.v));
  const x = i => P + i * (W - P * 2) / (pts.length - 1), y = v => H - P - v / max * (H - P * 2);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  const ticks = [0, Math.round(max / 2), max];
  const lab = d => new Date(d + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  const every = Math.ceil(pts.length / 6);
  return `<svg viewBox="0 0 ${W} ${H}" class="chart">
    ${ticks.map(t => `<line x1="${P}" x2="${W - P}" y1="${y(t)}" y2="${y(t)}" class="grid-l"/><text x="${P - 6}" y="${y(t) + 4}" text-anchor="end" class="ax">${t}</text>`).join("")}
    <path d="${line} L${x(pts.length - 1)},${H - P} L${x(0)},${H - P} Z" fill="${color}" opacity=".15"/>
    <path d="${line}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    ${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.v)}" r="4" fill="${color}"><title>${lab(p.d)} : ${p.v}</title></circle>`).join("")}
    ${pts.map((p, i) => i % every === 0 || i === pts.length - 1 ? `<text x="${x(i)}" y="${H - 10}" text-anchor="middle" class="ax">${lab(p.d)}</text>` : "").join("")}
  </svg>`;
}
function openStockChart(item){
  const pts = stockSeries(item);
  $("#infoBody").innerHTML = `<h3>📈 Évolution : ${esc(item)}</h3><p class="hint">Aujourd'hui : <b>${totalQty(item)}</b> (${esc(whereIs(item) || "aucun")}). Un point par jour où tu as ouvert le site.</p>${lineChart(pts)}`;
  $("#infoDlg").showModal();
}
function addChartButtons(){
  document.querySelectorAll("#invList .inv-item, #chestList .inv-item, #stockList .inv-item").forEach(el => {
    if (el.querySelector(".chart-btn")) return;
    const item = el.querySelector("b")?.firstChild?.textContent?.trim(); if (!item) return;
    const b = document.createElement("button"); b.className = "btn small chart-btn"; b.textContent = "📈"; b.title = "Voir l'évolution";
    b.onclick = () => openStockChart(item);
    (el.querySelector(".qty") || el).appendChild(b);
  });
}

// ---------- 4 & 5. Copier vers une zone / un profil ----------
function cloneMarker(m, zone){ return { ...JSON.parse(JSON.stringify(m)), id: uid(), zone, date: Date.now() }; }
function sendToProfile(kind, obj){
  const P = profiles(), others = P.list.filter(p => p.id !== P.active);
  if (!others.length) return toast("Crée d'abord un autre profil dans ⚙️ Réglages");
  $("#sendWhat").textContent = { marker: "l'habitat", chest: "le coffre", plan: "le plan" }[kind] + " « " + (kind === "marker" ? markerTitle(obj) : obj.name) + " »";
  $("#sendTo").innerHTML = others.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
  $("#sendZoneRow").classList.toggle("hidden", kind !== "marker");
  $("#sendZone").value = obj.zone || state.zone;
  window._sending = { kind, obj };
  $("#sendDlg").showModal();
}
function doSend(){
  const { kind, obj } = window._sending || {}; if (!obj) return;
  const pid = $("#sendTo").value, data = readProfile(pid) || { zone: "terrassec", markers: [] };
  const copy = { ...JSON.parse(JSON.stringify(obj)), id: uid() };
  if (kind === "marker"){ copy.zone = $("#sendZone").value; copy.date = Date.now(); (data.markers ||= []).push(copy); }
  if (kind === "chest") (data.chests ||= []).push(copy);
  if (kind === "plan") (data.plans ||= []).push(copy);
  data._updated = Date.now();
  localStorage.setItem(profileKey(pid), JSON.stringify(data));
  if (window._fbUser){ const p = profiles().list.find(x => x.id === pid); profilesRef().doc(pid).set({ name: p.name, data: JSON.stringify(data), updatedAt: data._updated }).catch(() => {}); }
  $("#sendDlg").close();
  toast(`👥 Copié dans le profil « ${profiles().list.find(x => x.id === pid).name} »`);
}

// ---------- 6. Ajout en masse ----------
function bulkAdd(text){
  const lines = text.split("\n").map(l => l.trim()).filter(Boolean); if (!lines.length) return;
  const before = state.markers.length, z0 = state.zone, errors = [];
  const realToast = toast; toast = () => {};
  lines.forEach(l => {
    let line = l;
    const m = l.match(/^([^:]{3,25}):\s*(.+)$/);
    if (m){ const z = ZONES.find(x => norm(x.name).startsWith(norm(m[1].trim()))); if (z){ state.zone = z.id; line = m[2]; } }
    const n = state.markers.length; quickAdd(line);
    if (state.markers.length === n) errors.push(l);
    else if (!state.markers.at(-1).hab){ state.markers.pop(); errors.push(l); }
    state.zone = z0;
  });
  toast = realToast;
  save(); renderAll();
  toast(`📋 ${state.markers.length - before} habitat(s) ajouté(s)${errors.length ? ` · ${errors.length} ligne(s) non comprise(s)` : ""}`);
  return errors;
}

// ---------- 7. Questions pour le journal ----------
function journalQuestions(){
  const base = ["Quel Pokémon est arrivé aujourd'hui ?", "Qu'as-tu construit ?", "Quelle zone as-tu améliorée ?", "Quel habitat veux-tu faire la prochaine fois ?",
    "Qu'est-ce qui t'a fait plaisir pendant cette session ?", "Quelle quête as-tu avancée ?", "Qu'as-tu trouvé sur l'Île Rêve ?", "Quelle ressource te manque le plus ?",
    "Quel Pokémon t'a aidé avec sa spécialité ?", "Un endroit dont tu es fier ?", "Qu'as-tu cuisiné ?", "Quel est ton prochain objectif ?"];
  const t0 = new Date(); t0.setHours(0, 0, 0, 0);
  const H = (state.history || []).filter(h => h.t >= +t0), dyn = [];
  const news = H.filter(h => h.type === "poke_new").map(h => h.txt.split(" : ")[1]);
  if (news.length) dyn.push(`Raconte l'arrivée de ${news.slice(0, 2).join(" et ")} !`);
  const habs = H.filter(h => h.type === "hab_add").map(h => h.txt.replace(/^🌿 Habitat ajouté : /, "").split(" (")[0]);
  if (habs.length) dyn.push(`Comment as-tu installé « ${habs[0]} » ?`);
  const q = H.filter(h => h.type === "quest").map(h => h.txt.replace(/^📜 Quête terminée : /, ""));
  if (q.length) dyn.push(`Comment s'est passée la quête « ${q[0]} » ?`);
  const shuffled = base.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  return [...dyn, ...shuffled].slice(0, 4);
}
function renderJournalQuestions(){
  const box = document.getElementById("jQuestions"); if (!box) return;
  box.innerHTML = `<small class="hint">💡 Besoin d'idées ?</small> ${journalQuestions().map(q => `<span class="pkchip jq" data-jq="${esc(q)}">${esc(q)}</span>`).join("")} <button type="button" class="btn small" id="jqMore">🔄</button>`;
}

// ---------- 8. Décorations de saison ----------
function seasonInfo(d = new Date()){
  const m = d.getMonth() + 1, day = d.getDate();
  if (m === 12 && day <= 26) return { id: "noel", name: "Noël", fx: ["❄️", "❄️", "✨", "⭐"], deco: "🎄" };
  if (m === 10 && day >= 20) return { id: "halloween", name: "Halloween", fx: ["🍂", "🦇", "🍁"], deco: "🎃" };
  if (m === 12 || m <= 2) return { id: "hiver", name: "l'hiver", fx: ["❄️", "❄️", "❅"], deco: "⛄" };
  if (m <= 5) return { id: "printemps", name: "le printemps", fx: ["🌸", "🌸", "🌼"], deco: "🌷" };
  if (m <= 8) return { id: "ete", name: "l'été", fx: ["🦋", "✨", "🌻"], deco: "☀️" };
  return { id: "automne", name: "l'automne", fx: ["🍂", "🍁", "🍂"], deco: "🍄" };
}
function applySeason(){
  document.getElementById("seasonFx")?.remove(); document.getElementById("seasonDeco")?.remove();
  if (ui().seasonOff) return;
  const s = seasonInfo(), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelector(".brand h1")?.insertAdjacentHTML("beforeend", `<span id="seasonDeco" class="season-deco" title="Décoration de ${s.name}">${s.deco}</span>`);
  if (reduce) return;
  const fx = Array.from({ length: 16 }, (_, i) => {
    const e = s.fx[i % s.fx.length], left = Math.random() * 100, dur = 9 + Math.random() * 10, delay = -Math.random() * 20, size = 12 + Math.random() * 14, drift = (Math.random() * 80 - 40).toFixed(0);
    return `<span style="left:${left}%;animation-duration:${dur}s;animation-delay:${delay}s;font-size:${size}px;--drift:${drift}px">${e}</span>`;
  }).join("");
  document.body.insertAdjacentHTML("beforeend", `<div id="seasonFx" class="season-fx season-${s.id}" aria-hidden="true">${fx}</div>`);
}

// ---------- Mise en place ----------
function setupFabrication(){
  if (document.getElementById("recipeList")) return;
  initFab();

  // --- Recettes (onglet Courses)
  $("#planList").insertAdjacentHTML("afterend", `
    <h2 class="title" style="margin-top:26px">🔨 Mes recettes de fabrication</h2>
    <div class="card"><p class="hint" style="margin-top:0">Note comment fabriquer un objet. La liste de courses calcule ensuite les matières premières à récolter (même pour des recettes dans des recettes).</p>
      <div class="filters" style="margin:0"><input id="recItem" list="invDatalist" placeholder="Objet fabriqué (ex : Feu de camp)" autocomplete="off">
        <label class="check">donne <input id="recMakes" type="number" min="1" value="1" style="width:70px"> exemplaire(s)</label>
        <button id="recAdd" class="btn primary">➕ Créer la recette</button></div></div>
    <div id="recipeList" class="cards" style="margin-top:14px"></div>`);
  $("#recAdd").onclick = () => {
    const it = $("#recItem").value.trim(); if (!it) return toast("Indique l'objet fabriqué");
    const name = allItems().find(x => norm(x) === norm(it)) || it;
    state.recipes[name] ||= { makes: 1, ing: {} }; state.recipes[name].makes = Math.max(1, +$("#recMakes").value || 1);
    $("#recItem").value = ""; save(); renderRecipes(); toast("🔨 Recette créée : ajoute ses ingrédients");
  };
  const RL = $("#recipeList");
  RL.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const card = b.closest("[data-recipe]"), name = card.dataset.recipe, r = state.recipes[name]; if (!r) return;
    const setI = (i, q) => { q = Math.max(0, Math.round(+q || 0)); if (q) r.ing[i] = q; else delete r.ing[i]; };
    if (b.dataset.ri) setI(b.dataset.ri, (r.ing[b.dataset.ri] || 0) + +b.dataset.d);
    if (b.dataset.radd){ const it = card.querySelector('[data-rnew="item"]').value.trim(); if (!it) return; const k = allItems().find(x => norm(x) === norm(it)) || it;
      if (norm(k) === norm(name)) return toast("Un objet ne peut pas être son propre ingrédient"); setI(k, (r.ing[k] || 0) + Math.max(1, +card.querySelector('[data-rnew="qty"]').value || 1)); }
    if (b.dataset.rmakes){ const n = prompt("Combien d'exemplaires donne une fabrication ?", r.makes || 1); if (n) r.makes = Math.max(1, Math.round(+n) || 1); }
    if (b.dataset.rdel){ if (!confirm(`Supprimer la recette « ${name} » ?`)) return; delete state.recipes[name]; }
    save(); renderRecipes(); renderCart();
  });
  RL.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.rnew) e.target.closest("[data-recipe]").querySelector("[data-radd]").click(); });
  const origCart = renderCart;
  renderCart = function(){
    origCart();
    const grid = document.querySelector("#cartBox .cart-grid"); if (!grid || !Object.keys(state.recipes || {}).length) return;
    const { raw, crafted } = rawMaterials();
    const R = Object.entries(raw).sort((a, b) => b[1] - a[1]), C = Object.entries(crafted);
    grid.insertAdjacentHTML("beforeend", `<div class="card raw-card"><h3>⛏️ Matières premières</h3>
      <p class="hint">Calculé avec tes recettes, en tenant compte de ce que tu as déjà. Les objets sans recette notée sont à récolter, acheter ou trouver.</p>
      ${C.length ? `<p><b>🔨 À fabriquer :</b> ${C.map(([i, n]) => `${n} × ${esc(i)}`).join(" · ")}</p>` : ""}
      ${R.length ? R.map(([i, q]) => `<div class="inv-item"><b>${esc(i)}</b><span class="warn"><b>${q}</b> ${state.recipes[i] ? "à fabriquer" : "à récolter / obtenir"}</span></div>`).join("") : `<p>✅ Tu as tout ce qu'il faut !</p>`}</div>`);
  };
  document.querySelector('#tabs [data-tab="courses"]').addEventListener("click", renderRecipes);

  // --- Chrono de session
  document.querySelector(".top-actions").insertAdjacentHTML("afterbegin", `<button id="playBtn" class="play-btn"></button>`);
  $("#playBtn").onclick = togglePlay;
  setInterval(() => { if (state.playStart) updatePlayBtn(); }, 1000);
  updatePlayBtn();
  const origStatsTab = renderStatsTab;
  renderStatsTab = function(){
    origStatsTab();
    const box = document.getElementById("statsBox"); if (!box) return;
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(t0); d.setDate(d.getDate() - 13 + i); return d; });
    const vals = days.map(d => playSeconds(d, new Date(+d + 86400000))), max = Math.max(60, ...vals);
    const total = Object.values(state.playLog || {}).reduce((a, b) => a + b, 0) + (state.playStart ? (Date.now() - state.playStart) / 1000 : 0);
    const items = Object.keys(stockTotals()).sort((a, b) => a.localeCompare(b, "fr"));
    box.insertAdjacentHTML("beforeend", `<div class="cards wide2" style="margin-top:16px">
      <div class="card"><h3>🎮 Temps de jeu</h3>
        <div class="kpis recap-kpis"><div class="kpi"><b>${fmtDur(vals[13])}</b><small>aujourd'hui</small></div><div class="kpi"><b>${fmtDur(playSeconds(weekStart(0), new Date(+weekStart(0) + 7 * 86400000)))}</b><small>cette semaine</small></div><div class="kpi"><b>${fmtDur(total)}</b><small>au total</small></div></div>
        <div class="play-bars">${days.map((d, i) => `<div class="pbar" title="${d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} : ${fmtDur(vals[i])}"><div style="height:${vals[i] / max * 100}%"></div><small>${d.toLocaleDateString("fr-FR", { weekday: "narrow" })}</small></div>`).join("")}</div>
        <p class="hint">Les 14 derniers jours. Lance le chrono avec le bouton 🎮 en haut.</p></div>
      <div class="card"><h3>📈 Évolution d'un objet</h3>
        ${items.length ? `<select id="stockPick">${items.map(i => `<option>${esc(i)}</option>`).join("")}</select><div id="stockChart"></div>` : `<p class="hint">Ajoute des objets dans ton inventaire ou tes coffres pour voir leur évolution.</p>`}</div></div>`);
    const pick = document.getElementById("stockPick");
    if (pick){ const draw = () => document.getElementById("stockChart").innerHTML = lineChart(stockSeries(pick.value)); pick.onchange = draw; draw(); }
  };
  const origRecap = renderRecap;
  renderRecap = function(){
    origRecap();
    const r = document.querySelector("#recapBox .recap-kpis"); if (!r) { const c = document.querySelector("#recapBox .recap"); if (c && playSeconds(weekStart(window._recapOff || 0), new Date(+weekStart(window._recapOff || 0) + 7 * 86400000)) > 0) c.insertAdjacentHTML("beforeend", `<p><b>🎮 Temps de jeu :</b> ${fmtDur(playSeconds(weekStart(window._recapOff || 0), new Date(+weekStart(window._recapOff || 0) + 7 * 86400000)))}</p>`); return; }
    const s = weekStart(window._recapOff || 0);
    r.insertAdjacentHTML("afterbegin", `<div class="kpi"><b>${fmtDur(playSeconds(s, new Date(+s + 7 * 86400000)))}</b><small>de jeu</small></div>`);
  };

  // --- Évolution des stocks : on enregistre le total du jour à chaque sauvegarde
  const origSave = save;
  save = function(){ try { if (!isReadOnly()) logStock(); } catch(e) {} return origSave(); };
  ["invList", "chestList", "stockList"].forEach(id => new MutationObserver(addChartButtons).observe(document.getElementById(id), { childList: true, subtree: true }));
  addChartButtons();

  // --- Copier vers une zone / un profil (fenêtre d'habitat, coffres, plans)
  document.body.insertAdjacentHTML("beforeend", `<dialog id="sendDlg"><form method="dialog" id="sendForm">
    <h3>👥 Copier vers un autre profil</h3><p>Copier <b id="sendWhat"></b> dans :</p>
    <label>Profil<select id="sendTo"></select></label>
    <label id="sendZoneRow">Zone<select id="sendZone">${ZONES.map(z => `<option value="${z.id}">${z.name}</option>`).join("")}</select></label>
    <div class="dlg-actions"><span class="spacer"></span><button type="button" class="btn" onclick="this.closest('dialog').close()">Annuler</button><button class="btn primary">👥 Copier</button></div></form></dialog>`);
  $("#sendForm").addEventListener("submit", e => { e.preventDefault(); doSend(); });
  $("#dlgDelete").insertAdjacentHTML("afterend", `<span class="copy-box" id="copyBox"><select id="copyZone">${ZONES.map(z => `<option value="${z.id}">${z.name}</option>`).join("")}</select>
    <button type="button" class="btn small" id="copyGo" title="Dupliquer cet habitat dans une zone">📋 Copier vers</button>
    <button type="button" class="btn small" id="copyProf" title="Copier dans un autre profil">👥</button></span>`);
  const origOpen = openMarker;
  openMarker = function(id, pos){ origOpen(id, pos); $("#copyBox").style.display = id ? "" : "none"; if (id){ const m = state.markers.find(x => x.id === id); const o = ZONES.find(z => z.id !== m.zone); $("#copyZone").value = o ? o.id : m.zone; } };
  $("#copyGo").onclick = () => {
    const m = state.markers.find(x => x.id === editingId); if (!m) return;
    const c = cloneMarker(m, $("#copyZone").value); state.markers.push(c); save(); $("#markerDlg").close(); renderAll();
    toast(`📋 Copié dans ${ZONE_BY_ID[c.zone].name}`);
  };
  $("#copyProf").onclick = () => { const m = state.markers.find(x => x.id === editingId); if (m){ $("#markerDlg").close(); sendToProfile("marker", m); } };
  const addSendButtons = () => {
    document.querySelectorAll("#chestList .chest .jact, #planList .plan .jact").forEach(j => {
      if (j.querySelector(".send-btn")) return;
      const b = document.createElement("button"); b.className = "btn small send-btn"; b.textContent = "👥"; b.title = "Copier dans un autre profil";
      b.onclick = () => { const ch = j.closest("[data-chest]"), pl = j.closest("[data-plan]");
        if (ch) sendToProfile("chest", state.chests.find(c => c.id === ch.dataset.chest));
        if (pl) sendToProfile("plan", state.plans.find(p => p.id === pl.dataset.plan)); };
      j.prepend(b);
    });
  };
  ["chestList", "planList"].forEach(id => new MutationObserver(addSendButtons).observe(document.getElementById(id), { childList: true, subtree: true }));
  addSendButtons();

  // --- Ajout en masse (sous la saisie rapide)
  document.querySelector(".quick").insertAdjacentHTML("beforeend", `<details class="bulk"><summary>📋 Ajout en masse (coller une liste)</summary>
    <textarea id="bulkIn" rows="6" placeholder="Une ligne par habitat :&#10;001 Bulbizarre Carapuce&#10;021 Boustiflor x2 #déco&#10;Grisemer: 050 Mimigal Larvibule&#10;Collinangle: 098 Riolu"></textarea>
    <small class="hint">Même format que la saisie rapide. Commence une ligne par <b>Nom de zone:</b> pour l'ajouter dans une autre zone.</small>
    <div class="filters" style="margin:6px 0 0"><button class="btn primary" id="bulkGo">📋 Tout ajouter</button></div><div id="bulkErr"></div></details>`);
  $("#bulkGo").onclick = () => {
    const err = bulkAdd($("#bulkIn").value) || [];
    $("#bulkIn").value = err.join("\n");
    $("#bulkErr").innerHTML = err.length ? `<p class="warn">Lignes non comprises (laissées dans la case) : vérifie le numéro de l'habitat.</p>` : "";
  };

  // --- Questions pour le journal
  $("#jText").insertAdjacentHTML("afterend", `<div id="jQuestions" class="pk jquestions"></div>`);
  $("#jQuestions").addEventListener("click", e => {
    if (e.target.id === "jqMore") return renderJournalQuestions();
    const q = e.target.closest("[data-jq]"); if (!q) return;
    const ta = $("#jText"); ta.value = (ta.value ? ta.value.replace(/\s*$/, "\n\n") : "") + q.dataset.jq + "\n→ "; ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
  });
  document.querySelector('#tabs [data-tab="journal"]').addEventListener("click", renderJournalQuestions);
  renderJournalQuestions();

  // --- Décorations de saison + réglage
  applySeason();
  const origSettings = renderSettings;
  renderSettings = function(){
    origSettings();
    const cards = document.querySelector("#settingsBox .set-cards"); if (!cards) return;
    const s = seasonInfo();
    cards.insertAdjacentHTML("beforeend", `<div class="card"><h3>${s.deco} Décorations de saison</h3>
      <p class="hint">Le site se décore tout seul selon la période (en ce moment : ${s.name}).</p>
      <label class="check"><input type="checkbox" id="seasonToggle" ${ui().seasonOff ? "" : "checked"}> Afficher les décorations</label></div>`);
  };
  $("#settingsBox").addEventListener("change", e => { if (e.target.id === "seasonToggle"){ ui().seasonOff = !e.target.checked; saveUi(); applySeason(); } });

  // Historique : recettes
  const origDiff = diffHistory;
  diffHistory = function(a, b){
    const out = origDiff(a, b);
    Object.keys(b.recipes || {}).forEach(k => { const o = (a.recipes || {})[k]; if (!o) out.push({ t: Date.now(), type: "cart", txt: `🔨 Recette créée : ${k}` }); else if (JSON.stringify(o) !== JSON.stringify(b.recipes[k])) out.push({ t: Date.now(), type: "cart", txt: `🔨 Recette modifiée : ${k}` }); });
    Object.keys(a.recipes || {}).filter(k => !(b.recipes || {})[k]).forEach(k => out.push({ t: Date.now(), type: "cart", txt: `🗑️ Recette supprimée : ${k}` }));
    return out;
  };
  // « Annuler » ne touche pas au temps de jeu ni à l'évolution des stocks
  const origUndo = undo;
  undo = function(){
    const keep = { playLog: state.playLog, stockLog: state.stockLog, playStart: state.playStart, recipesKeep: null };
    origUndo();
    state.playLog = keep.playLog; state.stockLog = keep.stockLog; state.playStart = keep.playStart;
    window._undoing = true; save(); window._undoing = false; updatePlayBtn();
  };
  $("#undoBtn").onclick = () => undo();
  $("#histUndo").onclick = () => undo();
  // Les onglets appellent les nouvelles versions
  document.querySelector('#tabs [data-tab="stats"]').addEventListener("click", () => renderStatsTab());
  document.querySelector('#tabs [data-tab="courses"]').addEventListener("click", () => renderCart());
  document.querySelector('#tabs [data-tab="accueil"]').addEventListener("click", () => renderRecap());
  const origClean = cleanForDiff;
  cleanForDiff = function(s){ const c = origClean(s); delete c.stockLog; delete c.playStart; delete c.playLog; return c; };
}

setupFabrication();
renderRecipes();
renderCart();
try { logStock(); } catch(e) {}// ===================== AJOUT : SUCCÈS DU JEU, SPÉCIALITÉS DE MES POKÉMON, ÉCHANGES, BARRE MOBILE, AIDE ❓, RAPPEL DE PAUSE, ZONE D'OUVERTURE =====================

// ---------- Données : spécialités de chaque Pokémon (source : Pokébip) ----------
function specialtyMap(){
  if (window._specMap) return window._specMap;
  const raw = {
    "Animation": "Joliflor,Muciole,Lumivole,Raichu,Azurill,Marill,Mélo,Mélofée,Mélodelfe,Toudoudou,Rondoudou,Grodoudou,Taupiqueur,Triopikeur,Ludicolo,Crikzik,Mélokrik,Pijako,Pyrobut,Salarsen,Rongourmand,Tarpaud,Miascarade,Nymphali",
    "Arrosage": "Carapuce,Carabaffe,Tortank,Ramoloss,Flagadoss,Roigada,Léviator,Sancoki,Tritosor,Mucuscule,Colimucus,Muplodocus,Nigosier,Lokhlass,Azurill,Marill,Azumarill,Goélise,Tiplouf,Prinplouf,Pingoléon,Nénupiot,Lombre,Ludicolo,Ptitard,Têtarte,Tartard,Tarpaud,Minidraco,Draco,Dracolosse,Grenousse,Croâporal,Amphinobi,Aquali,Suicune",
    "Aplanissement": "Onix,Steelix,Goinfrex,Ronflex,Makuhita,Hariyama,Terraiste,Manzaï,Embrylex,Ymphect,Tyranocif,Kraknoix,Vibraninf,Libégon",
    "Bâillement": "Ramoloss",
    "Broyage": "Onix,Steelix,Bétochef,Élekable,Pohmotte,Pohmarmotte,Triopikeur,Racaillou,Gravalanch,Grolem,Maganon,Embrylex,Ymphect,Tyranocif,Métalosse,Kranidos,Charkos,Dinoclier,Bastiodon,Ptyranidur,Rexillius,Amagara,Dragmara",
    "Collection": "Mordudor,Gromago",
    "Combustion": "Salamèche,Reptincel,Dracaufeu,Funécire,Mélancolux,Lugularbre,Caninos,Arcanin,Poussifeu,Galifeu,Braségali,Magby,Magmar,Maganon,Chartor,Pyronille,Pyrax,Flambino,Lapyro,Pyrobut,Charbi,Wagomine,Monthracite,Charbambin,Carmadura,Malvalame,Goupix,Feunard,Héricendre,Feurisson,Typhlosion,Pyroli,Entei,Volcanion",
    "Construction": "Osselait,Ossatueur,Scarabrute,Scarhino,Charpenti,Ouvrifier,Bétochef,Canarticho,Azumarill,Galifeu,Braségali,Makuhita,Hariyama,Machoc,Machopeur,Mackogneur,Mysdibule,Riolu,Lucario,Tartard,M. Mime,Gallame,Forgerette,Forgella",
    "Coupe de bois": "Roucarnage,Empiflor,Insécateur,Cizayox,Scarabrute,Scarhino,Minotaupe,Coupenotte,Incisache,Tranchodon,Nostenfer,Canarticho,Absol,Zoroark,Larvibule,Chrysapile,Lucanon,Efflèche,Archéduc,Amphinobi,Minisange,Bleuseille,Corvaillus",
    "Désordre": "Florizarre,Rafflesia,Chétiflor,Boustiflor,Cacturne,Apitrini,Tranchodon,Tadmorv,Grotadmorv,Leuphorie,Mimigal,Migalos,Wattouat,Lainergie,Axoloto,Terraiste,Miasmax,Pyronille,Pyrax,Germéclat,Floréclat,Kraknoix,Tylton,Altaria,Vipélierre,Lianaja,Majaspic,Charkos,Bastiodon,Rexillius,Dragmara",
    "DJ": "Motisma",
    "Électrification": "Magnéti,Magnéton,Magnézone,Pichu,Pikachu,Raichu,Voltorbe,Électrode,Élekid,Élektek,Élekable,Wattouat,Lainergie,Pharamp,Chrysapile,Lucanon,Pohm,Pohmotte,Pohmarmotte,Toxizap,Salarsen,Posipi,Négapi,Zapétrel,Fulgulairo,Dedenne,Voltali,Raikou",
    "Expertise": "Bouldeneu",
    "Explosion": "Voltorbe,Électrode",
    "Fertilisation": "Bulbizarre,Herbizarre,Florizarre,Mystherbe,Ortide,Rafflesia,Joliflor,Chétiflor,Boustiflor,Empiflor,Saquedeneu,Cacnea,Cacturne,Noeunoeuf,Noadkoko,Brindibou,Efflèche,Archéduc,Vipélierre,Lianaja,Majaspic,Poussacha,Matourgeon,Miascarade,Phyllali",
    "Fête": "Rongrigou",
    "Gloutonnerie": "Ronflex moussu",
    "Île Rêve": "Baudrive",
    "Luminescence": "Pikapâle",
    "Minerai rare": "Porygon-Z",
    "Peinture": "Queulorior",
    "Rangement": "Grodrive,Chinchidou,Pashmilla,Machoc,Machopeur,Mackogneur,Charbi,Wagomine,Monthracite,Mime Jr.,M. Mime,Magirêve,Girafarig,Farigiraf,Skelénox,Téraclope,Noctunoir,Fantyrm,Dispareptil,Lanssorien,Mentali",
    "Recherche": "Roucool,Roucoups,Paras,Parasect,Mimitoss,Aéromite,Apireine,Rototaupe,Minotaupe,Nosferapti,Nosferalto,Nostenfer,Psykokwak,Akwakwak,Caninos,Arcanin,Abo,Arbok,Rongourmand,Pâtachiot,Briochien,Fantyrm,Dispareptil,Dedenne,Sonistrelle,Bruyverne,Noctali",
    "Récolte de miel": "Apireine",
    "Recyclage": "Magnézone,Smogo,Smogogo,Miamiasme,Miasmax,Pashmilla,Porygon,Porygon2,Terhal,Métang,Métalosse",
    "Stockage": "Gloupti,Avaltout",
    "Téléportation": "Roigada,Noeunoeuf,Noadkoko,Abra,Kadabra,Alakazam,Tarsal,Kirlia,Gardevoir,Gallame,Mewtwo,Mew",
    "Travaux": "Forgelina",
    "Troc": "Tortank,Flagadoss,Debugant,Kicklee,Tygnon,Kapoera,Hoothoot,Noarfang,Tritosor,Muplodocus,Miaouss,Persian,Ptiravi,Leveinard,Leuphorie,Ronflex,Pharamp,Prinplouf,Pingoléon,Nanméouïe,Zorua,Zoroark,Mimiqui,Nigirigon,Mélodelfe,Grolem,Simularbre,Cornèbre,Corboss,Mysdibule,Briochien,Carmadura,Malvalame,Alakazam,Typhlosion,Feuforêve,Magirêve,Gardevoir,Lanssorien,Évoli,Givrali",
    "Vol": "Dracaufeu,Roucool,Roucoups,Roucarnage,Hoothoot,Noarfang,Grodrive,Nigosier,Goélise,Bekipan,Cornèbre,Corboss,Pijako,Dracolosse,Vibraninf,Libégon,Altaria,Sonistrelle,Bruyverne,Corvaillus,Fulgulairo,Ptéra,Artikodin,Électhor,Sulfura"
  };
  const bySpec = {}, byPoke = {};
  Object.entries(raw).forEach(([s, list]) => { bySpec[s] = list.split(","); bySpec[s].forEach(p => (byPoke[norm(p)] ||= []).push(s)); });
  return window._specMap = { bySpec, byPoke };
}
function specIcon(s){ const d = (specialtiesData().find(x => x[1] === s) || [])[0]; return d || ({ "Bâillement": "🥱", "Expertise": "🔬", "Explosion": "💥", "Île Rêve": "🌙", "Luminescence": "💡", "Minerai rare": "💎" }[s] || "✨"); }

// ---------- Succès du jeu (défis du PC + récompenses du Pokédex) ----------
function challengeData(){
  return [
    ["rencontres", "🔍", "Rencontres de Pokémon", "Rencontrer de nouveaux Pokémon", 20, "de 6 à 300 Pokémon", null, "50 à 500 pièces Poké Vie"],
    ["habitats", "🌿", "Nouveaux habitats", "Créer des habitats différents", 20, "de 5 à 200 habitats", null, "100 à 500 pièces Poké Vie"],
    ["constructions", "🏗️", "Constructions variées", "Construire des bâtiments différents", 11, "de 3 à 33 bâtiments", null, "100 à 500 pièces Poké Vie"],
    ["pieces", "🪙", "Pièces à dépenser", "Dépenser des pièces Poké Vie", 5, "de 100 à 9 999 pièces", null, "100 à 500 pièces Poké Vie"],
    ["sublimes", "🌺", "Fleurs sublimes", "Faire pousser des fleurs sublimes", 3, "", [5, 10, 20], "100, 200, 500 pièces"],
    ["ravissantes", "🌸", "Fleurs ravissantes", "Faire pousser des fleurs ravissantes", 3, "", [5, 10, 20], "100, 200, 500 pièces"],
    ["elegantes", "🌷", "Fleurs élégantes", "Faire pousser des fleurs élégantes", 3, "", [5, 10, 20], "100, 200, 500 pièces"],
    ["resistantes", "🌼", "Fleurs résistantes", "Faire pousser des fleurs résistantes", 3, "", [5, 10, 20], "100, 200, 500 pièces"]
  ];
}
function dexRewards(){
  return [[7,"Coffre de rangement"],[15,"Assiette en bois"],[20,"Revêtement pierres"],[25,"Panneaux"],[30,"Gros coffre de rangement"],[35,"Tasse"],[40,"Blocs de pilier forestier rembourrés"],
    [45,"Décoration murale végétale"],[50,"Sol herbu"],[55,"Nichoir en bois"],[60,"Revêtement élégant"],[65,"Couronne végétale"],[70,"Charrette"],[75,"Paravent en bois"],[80,"Poteaux en bois"],
    [85,"Corde"],[90,"Déversoir pour bassin"],[95,"Fauteuil chic"],[100,"Tabouret élégant"],[110,"Mur à lamelles verticales"],[120,"Cheminée en pierre"],[130,"Chevalet en ardoise"],
    [140,"Guéridon"],[150,"Pot à crayons"],[160,"Torche murale"],[170,"Ventilateur"],[180,"Girouette"],[190,"Nécessaire à tricot"],[200,"Brouette"],[210,"Outils de construction"],
    [220,"Outils pour creuser"],[230,"Équipement de laboratoire"],[240,"Table comptoir"],[250,"Vaisselier"],[260,"Humidificateur d'air"],[270,"Rouleau mural"],[280,"Quart de pilier d'eau"],
    [290,"Quart de pilier simple"],[300,"Cherch'Objet 2.0"]];
}
function dexRewardsBB(){ return [[5,"Lampadaires à têtes suspendues"],[10,"Escaliers minimalistes"],[15,"Sections de barrière arquée"],[25,"Coffre au trésor imposant"],[35,"Motif farandole Métamorph"],[50,"Boule de confettis"]]; }
function initSucces(){ state.succes ||= {}; state.trades ||= { give: [], want: [] }; }
function renderSucces(){
  initSucces();
  const box = document.getElementById("succesBox"); if (!box) return;
  const own = ownedPokes(), siteDex = ALL_POKES.filter(p => own.has(norm(p))).length, siteHabs = placedHabNums().size;
  const C = challengeData(), totalTiers = C.reduce((a, c) => a + c[4], 0), doneTiers = C.reduce((a, c) => a + Math.min(c[4], state.succes[c[0]] || 0), 0);
  const dex = state.dexGame || 0, R = dexRewards(), got = R.filter(r => dex >= r[0]).length, next = R.find(r => dex < r[0]);
  const bb = state.dexBB || 0, RB = dexRewardsBB(), gotBB = RB.filter(r => bb >= r[0]).length;
  box.innerHTML = `
    <div class="kpis"><div class="card kpi"><b>${doneTiers}/${totalTiers}</b><small>paliers de défis</small></div>
      <div class="card kpi"><b>${got}/${R.length}</b><small>récompenses du Pokédex</small></div>
      <div class="card kpi"><b>${gotBB}/${RB.length}</b><small>récompenses Fonds-Bulleux</small></div></div>

    <h3 class="sub-title">🖥️ Défis du PC</h3>
    <p class="hint">Les défis se trouvent dans le menu Défis du PC. Chaque série a plusieurs paliers, à faire dans l'ordre, et rapporte des pièces Poké Vie. Note ici le dernier palier validé.</p>
    <div class="cards">${C.map(([id, ic, name, goal, n, range, tiers, reward]) => {
      const v = Math.min(n, state.succes[id] || 0);
      const hint = id === "rencontres" ? `<small class="hint">Sur ce site : ${siteDex} Pokémon notés chez toi</small>` : id === "habitats" ? `<small class="hint">Sur ce site : ${siteHabs} types d'habitats notés</small>` : "";
      return `<div class="card succ ${v >= n ? "complete" : ""}">
        <h3>${ic} ${name}</h3><p>${goal}${range ? ` · ${range}` : ""}</p>
        ${tiers ? `<div class="tiers">${tiers.map((t, i) => `<span class="${i < v ? "on" : ""}">${t}</span>`).join("")}</div>` : ""}
        <div class="qprog small"><div style="width:${v / n * 100}%"></div></div>
        <div class="succ-row"><span><b>Palier ${v}/${n}</b>${v >= n ? " 🏆" : ""}</span>
          <span class="qty"><button class="btn small" data-succ="${id}" data-d="-1">−</button><button class="btn small" data-succ="${id}" data-d="1">+</button></span></div>
        <small class="hint">🎁 ${reward}</small>${hint}</div>`; }).join("")}</div>
    <div class="card" style="margin-top:12px"><p style="margin:0"><b>📅 Défis journaliers</b> : ils apparaissent à partir du niveau d'environnement 2, disparaissent au bout d'un moment et rapportent plus de pièces. Pense à les valider au PC (Y valide tout d'un coup).</p></div>

    <h3 class="sub-title">📖 Récompenses du Pokédex</h3>
    <div class="card"><div class="filters" style="margin:0"><label class="check">Pokémon enregistrés dans ton Pokédex (en jeu) :
      <input type="number" id="dexGame" min="0" max="300" value="${dex}" style="width:90px"></label>
      <small class="hint">Astuce : dans le jeu, la touche − du Pokédex montre la prochaine récompense.</small></div>
      ${next ? `<p class="next-rew">🎯 Prochaine récompense : <b>méthode « ${next[1]} »</b> à ${next[0]} Pokémon (encore ${next[0] - dex}).</p>` : `<p class="next-rew">🏆 Toutes les récompenses obtenues : imprime ton diplôme !</p>`}
      <div class="rew-grid">${R.map(([n, r]) => `<div class="rew ${dex >= n ? "on" : ""}"><b>${n}</b><span>${r}</span></div>`).join("")}</div></div>
    <div class="card" style="margin-top:12px"><div class="filters" style="margin:0"><label class="check">🫧 Pokémon découverts à Fonds-Bulleux :
      <input type="number" id="dexBB" min="0" max="60" value="${bb}" style="width:90px"></label></div>
      <div class="rew-grid">${RB.map(([n, r]) => `<div class="rew ${bb >= n ? "on" : ""}"><b>${n}</b><span>${r}</span></div>`).join("")}</div></div>`;
}

// ---------- Mes Pokémon par spécialité ----------
function mySpecialties(){
  const { bySpec } = specialtyMap(), own = ownedPokes();
  return Object.entries(bySpec).map(([s, list]) => ({ s, all: list, mine: list.filter(p => own.has(norm(p))) }));
}
function specCardHTML(){
  const rows = mySpecialties().sort((a, b) => (a.mine.length > 0) - (b.mine.length > 0) || a.s.localeCompare(b.s, "fr"));
  const have = rows.filter(r => r.mine.length).length;
  return `<div class="card my-spec"><h3>🧑‍🔧 Mes Pokémon par spécialité <small class="hint">${have}/${rows.length} spécialités chez toi</small></h3>
    <p class="hint">D'après les Pokémon notés dans tes habitats. Celles qui te manquent sont en premier, avec des Pokémon à faire venir.</p>
    <div class="spec-grid">${rows.map(r => {
      const sugg = r.all.filter(p => !r.mine.includes(p) && POKE_INDEX[p]).slice(0, 4);
      return `<div class="spec-row ${r.mine.length ? "" : "missing"}"><div class="spec-head"><b>${specIcon(r.s)} ${r.s}</b><span class="tag ${r.mine.length ? "" : "gold"}">${r.mine.length || "0 ⚠️"}</span></div>
        ${r.mine.length ? `<div class="pk">${r.mine.map(p => `<span class="pkchip have" onclick="showPoke('${esc(p).replace(/'/g, "\\'")}')">${esc(p)}</span>`).join("")}</div>`
          : sugg.length ? `<div class="pk"><small class="hint">À faire venir :</small> ${sugg.map(p => `<span class="pkchip" onclick="showPoke('${esc(p).replace(/'/g, "\\'")}')">${esc(p)}</span>`).join("")}</div>` : `<small class="hint">Pokémon spécial : ${r.all.join(", ")}</small>`}
      </div>`; }).join("")}</div></div>`;
}

// ---------- Liste d'échanges ----------
function renderTrades(){
  initSucces();
  const box = document.getElementById("tradeBox"); if (!box) return;
  const col = (key, title, hint) => {
    const list = state.trades[key];
    return `<div class="card trade-col"><h3>${title} <small class="hint">(${list.length})</small></h3><p class="hint">${hint}</p>
      ${list.map(t => `<div class="inv-item"><div><b>${t.qty} × ${esc(t.item)}</b>${t.who || t.note ? `<small>${t.who ? "👤 " + esc(t.who) : ""}${t.who && t.note ? " · " : ""}${esc(t.note || "")}</small>` : ""}</div>
        <div class="qty"><button class="btn small primary" data-tdone="${key}|${t.id}" title="Échange fait">✅</button><button class="btn small danger" data-tdel="${key}|${t.id}">✕</button></div></div>`).join("") || `<p class="hint">Rien pour l'instant.</p>`}
      <div class="trade-add">
        <input data-tnew="${key}" data-f="item" list="invDatalist" placeholder="Objet" autocomplete="off">
        <input data-tnew="${key}" data-f="qty" type="number" min="1" value="1" style="width:70px">
        <input data-tnew="${key}" data-f="who" placeholder="Ami (facultatif)">
        <input data-tnew="${key}" data-f="note" placeholder="Note (facultatif)">
        <button class="btn primary small" data-tadd="${key}">➕</button></div></div>`;
  };
  const surplus = Object.entries(stockTotals()).filter(([i, q]) => q >= Math.max(30, (state.minStock?.[i] || 0) * 2) && !state.trades.give.some(t => t.item === i)).slice(0, 8);
  box.innerHTML = `<div class="cart-grid">${col("give", "🎁 À donner", "Les objets que tu as en trop.")}${col("want", "🔎 Je cherche", "Les objets que tu aimerais recevoir.")}</div>
    ${surplus.length ? `<div class="card" style="margin-top:12px"><b>💡 Tu as beaucoup de :</b> <span class="pk">${surplus.map(([i, q]) => `<span class="pkchip" data-surplus="${esc(i)}">+ ${esc(i)} (${q})</span>`).join("")}</span></div>` : ""}
    <div class="filters" style="margin-top:12px"><button class="btn" id="tradeCopy">📋 Copier ma liste pour l'envoyer</button></div>`;
}
function tradeText(){
  const l = (arr) => arr.map(t => `- ${t.qty} × ${t.item}${t.note ? " (" + t.note + ")" : ""}`).join("\n") || "- (rien)";
  return `🔄 Mes échanges Pokopia\n\n🎁 Je donne :\n${l(state.trades.give)}\n\n🔎 Je cherche :\n${l(state.trades.want)}`;
}

// ---------- Aide ❓ ----------
function helpTexts(){
  return {
    accueil: ["🏡 Bases", "Ton tableau de bord : checklist du jour, sauvegarde, prochain objectif, habitats faciles, niveaux d'environnement (clique sur les étoiles) et récap de la semaine. En dessous : les bases du jeu."],
    zones: ["🗺️ Zones", "Une fiche par zone du jeu : objectif, capacités, légendaires, cultures et astuces. Le bouton en bas de chaque fiche ouvre tes habitats de cette zone."],
    habitats: ["🌿 Habitadex", "Les 209 habitats avec leurs objets et leurs Pokémon. Cherche, filtre par catégorie ou par zone, trie, clique sur 🛒 pour les ajouter à la liste de courses et sur « Ajouter à mes zones » pour les noter."],
    pokedex: ["📖 Pokédex", "Tous les Pokémon des habitats. ✅ = noté chez toi. Clique sur un Pokémon pour voir où le faire venir et sa spécialité, ❤️ pour le mettre en favori. Filtre « Spécialité » pour trouver qui sait arroser, construire…"],
    quetes: ["📜 Quêtes", "Coche les quêtes faites. ⭐ = quête principale. « 📖 Comment faire ? » ouvre le guide. Ajoute tes propres quêtes tout en bas."],
    courses: ["🛒 Courses", "La liste des objets à réunir pour les habitats (🛒) et plans que tu as choisis, comparée à ton inventaire et tes coffres. En bas : tes plans de construction et tes recettes de fabrication (pour calculer les matières premières)."],
    infos: ["📚 Infos", "Les spécialités, capacités de Métamorph, légendaires, cuisine et Îles Rêves. En haut des spécialités : celles que tes Pokémon ont déjà."],
    inventaire: ["🎒 Inventaire", "Ce que tu as sur toi, tes alertes de stock et tes coffres. ↔️ déplace un objet, 📈 montre son évolution, la recherche te dit où est rangé un objet."],
    journal: ["📓 Journal", "Raconte tes sessions. 🎤 pour dicter, ⚡ pour un résumé automatique, et les idées de questions sous le texte."],
    chantiers: ["⏱️ Chantiers", "Lance un minuteur quand tu démarres une construction : le site te prévient quand c'est fini (même si tu as fermé la page)."],
    stats: ["📊 Stats", "Tes chiffres : Pokédex par zone, quêtes, habitats, temps de jeu et évolution d'un objet."],
    carte: ["📋 Mes zones", "Tes habitats zone par zone. ⚡ Saisie rapide : « 001 Bulbizarre Carapuce ». ⠿ pour réorganiser. Le pense-bête et les tâches à cocher sont propres à chaque zone."],
    historique: ["🕘 Historique", "Tout ce que tu fais est noté ici avec l'heure. ↩️ Annuler (ou Ctrl+Z) revient en arrière."],
    reglages: ["⚙️ Réglages", "Compte et synchronisation, profils, onglets, affichage, corbeille, nettoyage, appli téléphone, lecture seule, accessibilité, décorations, pause et page d'ouverture."],
    echanges: ["🔄 Échanges", "Note ce que tu donnes et ce que tu cherches. ✅ quand l'échange est fait : l'objet est retiré ou ajouté à ton inventaire si tu veux. 📋 copie ta liste pour l'envoyer à un ami."],
    succes: ["🏆 Succès", "Les défis du PC (note ton palier avec + / −) et les récompenses du Pokédex : indique ton nombre de Pokémon enregistrés en jeu pour voir la prochaine récompense."]
  };
}
function showHelp(tab){
  const h = helpTexts()[tab]; if (!h) return;
  $("#infoBody").innerHTML = `<h3>❓ ${h[0]}</h3><p style="line-height:1.6">${h[1]}</p>`;
  $("#infoDlg").showModal();
}
function addHelpButtons(){
  document.querySelectorAll("main > section.tab").forEach(sec => {
    const id = sec.id.replace("tab-", ""); if (!helpTexts()[id]) return;
    const h = sec.querySelector("h2"); if (!h || h.querySelector(".help-btn")) return;
    h.insertAdjacentHTML("beforeend", ` <button class="help-btn" data-help="${id}" title="Comment ça marche ?">❓</button>`);
  });
}

// ---------- Barre d'onglets en bas (téléphone) ----------
function topTabs(){
  const U = ui(), use = U.tabUse || {}, visible = allTabs().filter(b => !b.classList.contains("hidden"));
  const def = ["accueil", "carte", "habitats", "pokedex", "inventaire"];
  return visible.map(b => b.dataset.tab).sort((a, b) => (use[b] || 0) - (use[a] || 0) || (def.indexOf(a) + 1 || 99) - (def.indexOf(b) + 1 || 99)).slice(0, 5);
}
function renderBottomNav(){
  const nav = document.getElementById("bottomNav"); if (!nav) return;
  const active = document.querySelector(".tab.active")?.id.replace("tab-", "");
  const label = id => { const b = document.querySelector(`#tabs [data-tab="${id}"]`); const t = (b?.textContent || id).trim(); const [ic, ...rest] = t.split(" "); return [ic, rest.join(" ").replace(/\s*\(.*\)$/, "").replace(/ ✅\d+$/, "")]; };
  const top = topTabs();
  nav.innerHTML = top.map(id => { const [ic, lb] = label(id); return `<button data-bn="${id}" class="${id === active ? "on" : ""}"><span>${ic}</span><small>${lb}</small></button>`; }).join("")
    + `<button data-bn="__more" class="${top.includes(active) ? "" : "on"}"><span>☰</span><small>Plus</small></button>`;
  const sheet = document.getElementById("moreSheet");
  sheet.innerHTML = `<div class="sheet-inner"><b>Tous les onglets</b><div class="sheet-grid">${allTabs().filter(b => !b.classList.contains("hidden")).map(b => { const [ic, lb] = label(b.dataset.tab); return `<button data-bn="${b.dataset.tab}"><span>${ic}</span><small>${lb}</small></button>`; }).join("")}</div></div>`;
}

// ---------- Rappel de pause ----------
function checkBreak(){
  const every = ui().breakEvery || 0;
  if (!every || !state.playStart) return;
  window._lastBreak = Math.max(window._lastBreak || 0, state.playStart);
  if (Date.now() - window._lastBreak >= every * 60000){
    window._lastBreak = Date.now();
    const mins = Math.round((Date.now() - state.playStart) / 60000);
    $("#infoBody").innerHTML = `<h3>💧 Petite pause ?</h3><p>Tu joues depuis <b>${fmtDur(mins * 60)}</b>. C'est le bon moment pour boire un verre d'eau, t'étirer et reposer tes yeux 👀.</p>
      <div class="filters"><button class="btn primary" id="breakStop">⏸️ Je fais une pause (arrêter le chrono)</button><button class="btn" onclick="document.getElementById('infoDlg').close()">Encore un peu</button></div>`;
    if (!$("#infoDlg").open) $("#infoDlg").showModal();
    beep();
  }
}

// ---------- Mise en place ----------
function setupSucces(){
  if (document.getElementById("tab-succes")) return;
  initSucces();

  // Onglets Succès et Échanges
  const before = document.querySelector('#tabs [data-tab="historique"]');
  [["succes", "🏆 Succès", renderSucces], ["echanges", "🔄 Échanges", renderTrades]].forEach(([id, label, fn]) => {
    const b = document.createElement("button"); b.dataset.tab = id; b.textContent = label;
    b.onclick = () => { showTab(id); fn(); };
    $("#tabs").insertBefore(b, before);
  });
  document.querySelector("main").insertAdjacentHTML("beforeend", `
    <section id="tab-succes" class="tab"><h2 class="title">🏆 Succès du jeu</h2><div id="succesBox"></div></section>
    <section id="tab-echanges" class="tab"><h2 class="title">🔄 Liste d'échanges</h2><div id="tradeBox"></div></section>`);
  applyTabs();

  $("#succesBox").addEventListener("click", e => {
    const b = e.target.closest("[data-succ]"); if (!b) return;
    const c = challengeData().find(x => x[0] === b.dataset.succ);
    state.succes[c[0]] = Math.max(0, Math.min(c[4], (state.succes[c[0]] || 0) + +b.dataset.d));
    save(); renderSucces();
    if (+b.dataset.d > 0) toast(state.succes[c[0]] >= c[4] ? `🏆 Série « ${c[2]} » terminée !` : `✅ Palier ${state.succes[c[0]]} validé`);
  });
  $("#succesBox").addEventListener("change", e => {
    if (e.target.id === "dexGame"){ state.dexGame = Math.max(0, +e.target.value || 0); save(); renderSucces(); }
    if (e.target.id === "dexBB"){ state.dexBB = Math.max(0, +e.target.value || 0); save(); renderSucces(); }
  });

  // Échanges
  const TB = $("#tradeBox");
  TB.addEventListener("click", async e => {
    const b = e.target.closest("button, [data-surplus]"); if (!b) return;
    if (b.dataset.tadd){
      const k = b.dataset.tadd, f = n => TB.querySelector(`[data-tnew="${k}"][data-f="${n}"]`);
      const it = f("item").value.trim(); if (!it) return toast("Indique un objet");
      state.trades[k].push({ id: uid(), item: allItems().find(x => norm(x) === norm(it)) || it, qty: Math.max(1, +f("qty").value || 1), who: f("who").value.trim(), note: f("note").value.trim() });
      save(); renderTrades();
    }
    if (b.dataset.surplus){ state.trades.give.push({ id: uid(), item: b.dataset.surplus, qty: 10, who: "", note: "" }); save(); renderTrades(); }
    if (b.dataset.tdel){ const [k, id] = b.dataset.tdel.split("|"); state.trades[k] = state.trades[k].filter(t => t.id !== id); save(); renderTrades(); }
    if (b.dataset.tdone){
      const [k, id] = b.dataset.tdone.split("|"), t = state.trades[k].find(x => x.id === id);
      if (k === "give" && totalQty(t.item) && confirm(`Retirer ${t.qty} × ${t.item} de ton inventaire / tes coffres ?`)) takeItems([[t.item, t.qty]]);
      if (k === "want" && confirm(`Ajouter ${t.qty} × ${t.item} à ton inventaire ?`)) setInv(t.item, (state.inv[t.item] || 0) + t.qty);
      state.trades[k] = state.trades[k].filter(x => x.id !== id);
      addHistory([{ t: Date.now(), type: "item", txt: `🔄 Échange fait : ${k === "give" ? "donné" : "reçu"} ${t.qty} × ${t.item}${t.who ? " (" + t.who + ")" : ""}` }]);
      save(); renderTrades(); toast("🔄 Échange enregistré");
    }
    if (b.id === "tradeCopy"){
      try { await navigator.clipboard.writeText(tradeText()); toast("📋 Liste copiée : colle-la dans un message"); }
      catch(err){ $("#infoBody").innerHTML = `<h3>📋 Ma liste d'échanges</h3><textarea rows="12" style="width:100%">${esc(tradeText())}</textarea><p class="hint">Sélectionne le texte et copie-le.</p>`; $("#infoDlg").showModal(); }
    }
  });
  TB.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.tnew) TB.querySelector(`[data-tadd="${e.target.dataset.tnew}"]`).click(); });

  // Spécialités : carte « Mes Pokémon par spécialité », fiche Pokémon, filtre du Pokédex
  const origInfos = renderInfos;
  renderInfos = function(){
    origInfos();
    if ((state.infoSec || "spec") === "spec") document.getElementById("infoBox")?.insertAdjacentHTML("afterbegin", specCardHTML());
  };
  const origPoke = showPoke;
  showPoke = function(name){
    origPoke(name);
    const sp = specialtyMap().byPoke[norm(name)];
    if (sp) $("#infoBody h3").insertAdjacentHTML("afterend", `<p>${sp.map(s => `<span class="tag">${specIcon(s)} ${s}</span>`).join(" ")}</p>`);
  };
  $("#dexFilter").insertAdjacentHTML("afterend", `<select id="dexSpec"><option value="">Toutes les spécialités</option>${Object.keys(specialtyMap().bySpec).sort((a, b) => a.localeCompare(b, "fr")).map(s => `<option value="${s}">${specIcon(s)} ${s}</option>`).join("")}</select>`);
  const origDex = renderDex;
  renderDex = function(){
    origDex();
    const s = document.getElementById("dexSpec")?.value; if (!s) return;
    const ok = new Set(specialtyMap().bySpec[s].map(norm));
    document.querySelectorAll("#dexList .mon").forEach(m => { const n = m.querySelector("b")?.textContent.replace(/ ★$/, "").trim(); m.style.display = ok.has(norm(n)) ? "" : "none"; });
  };
  $("#dexSpec").addEventListener("input", () => renderDex());
  ["#dexSearch", "#dexFilter", "#dexSort"].forEach(sel => document.querySelector(sel)?.addEventListener("input", () => renderDex()));
  document.querySelector('#tabs [data-tab="infos"]')?.addEventListener("click", () => renderInfos());

  // Aide ❓
  addHelpButtons();
  document.addEventListener("click", e => { const h = e.target.closest("[data-help]"); if (h){ e.stopPropagation(); showHelp(h.dataset.help); } });

  // Barre d'onglets en bas (téléphone)
  document.body.insertAdjacentHTML("beforeend", `<nav id="bottomNav" class="bottom-nav"></nav><div id="moreSheet" class="more-sheet hidden"></div>`);
  $("#tabs").addEventListener("click", e => {
    const b = e.target.closest("[data-tab]"); if (!b) return;
    const U = ui(); U.tabUse ||= {}; U.tabUse[b.dataset.tab] = (U.tabUse[b.dataset.tab] || 0) + 1; saveUi();
    setTimeout(renderBottomNav, 0);
  });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-bn]");
    if (!b){ if (!e.target.closest("#moreSheet")) $("#moreSheet").classList.add("hidden"); return; }
    if (b.dataset.bn === "__more"){ $("#moreSheet").classList.toggle("hidden"); return; }
    $("#moreSheet").classList.add("hidden");
    document.querySelector(`#tabs [data-tab="${b.dataset.bn}"]`)?.click();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  renderBottomNav();
  const origShow = showTab;
  showTab = function(id){ origShow(id); renderBottomNav(); };

  // Rappel de pause
  setInterval(checkBreak, 20000);
  document.addEventListener("click", e => { if (e.target.id === "breakStop"){ $("#infoDlg").close(); if (state.playStart) togglePlay(); } });

  // Réglages : pause + page d'ouverture
  const origSettings = renderSettings;
  renderSettings = function(){
    origSettings();
    const cards = document.querySelector("#settingsBox .set-cards"); if (!cards) return;
    const U = ui();
    cards.insertAdjacentHTML("beforeend", `
      <div class="card"><h3>💧 Rappel de pause</h3><p class="hint">Quand le chrono 🎮 tourne, un petit message te propose une pause.</p>
        <select id="breakEvery">${[[0,"Jamais"],[30,"Toutes les 30 min"],[45,"Toutes les 45 min"],[60,"Toutes les heures"],[90,"Toutes les 1 h 30"],[120,"Toutes les 2 h"]].map(([v, l]) => `<option value="${v}" ${v === (U.breakEvery || 0) ? "selected" : ""}>${l}</option>`).join("")}</select></div>
      <div class="card"><h3>🚪 À l'ouverture du site</h3>
        <label class="set-line">Onglet<select id="startTab"><option value="">Bases (par défaut)</option>${allTabs().map(b => `<option value="${b.dataset.tab}" ${b.dataset.tab === U.startTab ? "selected" : ""}>${esc(b.textContent.replace(/\s*\(.*\)$/, ""))}</option>`).join("")}</select></label>
        <label class="set-line">Zone<select id="startZone"><option value="">La dernière zone ouverte</option>${ZONES.map(z => `<option value="${z.id}" ${z.id === U.startZone ? "selected" : ""}>${z.name}</option>`).join("")}</select></label></div>`);
  };
  $("#settingsBox").addEventListener("change", e => {
    const U = ui();
    if (e.target.id === "breakEvery"){ U.breakEvery = +e.target.value; saveUi(); window._lastBreak = Date.now(); toast(U.breakEvery ? "💧 Rappel de pause activé" : "Rappel de pause désactivé"); }
    if (e.target.id === "startTab"){ U.startTab = e.target.value; saveUi(); toast("🚪 Page d'ouverture enregistrée"); }
    if (e.target.id === "startZone"){ U.startZone = e.target.value; saveUi(); toast("🚪 Zone d'ouverture enregistrée"); }
  });

  // Zone et onglet d'ouverture
  const U = ui();
  if (U.startZone && ZONE_BY_ID[U.startZone]){ state.zone = U.startZone; renderMap(); }
  if (U.startTab && U.startTab !== "accueil") setTimeout(() => { document.querySelector(`#tabs [data-tab="${U.startTab}"]`)?.click(); renderBottomNav(); }, 0);

  // Les nouveaux onglets apparaissent aussi dans la recherche d'aide et la barre du bas
  new MutationObserver(() => { addHelpButtons(); }).observe(document.querySelector("main"), { childList: true });
}

setupSucces();
renderSucces();
renderTrades();// ===================== AJOUT : COLLECTIONS (MÉTHODES, BÂTIMENTS, TABLETTES, ÉCRITS, TAMPONS, CADEAUX MYSTÈRE) =====================

// ---------- Données ----------
function collMethods(){
  // Code d'obtention : B = boutique, AB = boutique ou au hasard dans les points d'eau, P = récompense du Pokédex, R = requête, D = dès le départ, L = lieu précis, M = autre (événement, matériau…)
  const raw = {
    "🛋️ Ameublement": "Coffre de rangement:P;Coffre de rangement mural:AB;Gros coffre de rangement:P;Commode style naturel:AB;Petit meuble de bureau:L;Frigo gaming:B;Coffre Poké Ball:B;Commode antique:B;Armoire style naturel:AB;Casier de bureau:AB;Armoire antique:B;Armoire de bureau:AB;Table sur paille:L;Table en rondins:D;Guéridon:P;Table de jardin:B;Table en bois:AB;Comptoir:B;Table comptoir:P;Comptoir de Centre Pokémon:AB;Comptoir de cuisine:AB;Chariot:AB;Présentoir:M;Meuble bas style naturel:AB;Meuble bas en fer:AB;Table de buffet:AB;Table style naturel:L;Table antique:B;Bureau industriel:B;Table en fer:L;Bureau d'entreprise:L;Bureau à tiroirs:AB;Table mimi:B;Rangement en fer:AB;Table balnéaire:B;Table chic:AB;Table pop art:B;Table Poké Ball:B;Table Baie:B;Table en pierre:AB;Table luxueuse:B;Table de bureau:L;Siège en paille:L;Chaise Baie:B;Coussin ordinaire:AB;Tabouret en rondins:D;Tabouret style naturel:AB;Tabouret balnéaire:B;Tabouret élégant:P;Tabouret industriel:B;Tabouret de bain:AB;Tabouret en bois:AB;Tabouret en fer:L;Siège public:AB;Pouf moelleux:AB;Canapé modulable:AB;Chaise style naturel:L;Chaise balnéaire:B;Fauteuil chic:P;Chaise raffinée:AB;Chaise antique:B;Siège de gradin:AB;Chaise luxueuse:B;Chaise de jardin:B;Chaise pliable:AB;Chaise de bureau:L;Chaise mimi:B;Chaise pop art:B;Chaise gaming:B;Banc en bois:L;Banc en pierre:AB;Canapé style naturel:B;Canapé balnéaire:B;Canapé chic:AB;Canapé antique:B;Banc en fer:AB;Banc industriel:B;Canapé luxueux:B;Banc de jardin:B;Canapé mimi:B;Canapé pop art:B;Canapé Poké Ball:B;Lit en rondins:AB;Petit lit style naturel:AB;Lit balnéaire:B;Lit en fer:B;Chaise longue:AB;Chaise de plage:AB;Lit en paille:R;Lit pop art:B;Lit Poké Ball:B;Lit Baie:B;Lit en bois:L;Lit style naturel:L;Hamac balnéaire:B;Lit de cabine:AB;Lit antique:B;Lit industriel:L;Lit luxueux:B;Lit mimi:B;Lit gaming:B;Miroir mural:B;Grand miroir:AB;Coiffeuse antique:B;Coiffeuse luxueuse:B;Coiffeuse mimi:B",
    "🧸 Objets divers": "Assiette en bois:P;Assiette:B;Assiette de fête:R;Panier de pique-nique:M;Tasse:P;Service à thé:AB;Couverts de table:AB;Gobelets de fête:AB;Panier à Baies:B;Vase uniflore:M;Fleurs somptueuses:AB;Corbeille:AB;Pot à crayons:P;Stylo raffiné:AB;Lettre:AB;Bloc-notes:AB;Livre:AB;Livre ouvert:AB;Documents:AB;Journal:AB;Cadre photo:AB;Cadre photo mural:AB;Panneau en liège:AB;Étagère à CD:B;Porte-revue:AB;Petite étagère:M;Bibliothèque:AB;Cheminée en pierre:P;Vaisselier:P;Évier:AB;Cuisinière:AB;Four à micro-ondes:AB;Réfrigérateur:B;Ventilateur:P;Climatiseur:AB;Imprimante:L;Lave-linge:B;Toilettes:AB;Lavabo:AB;Porte-serviette:AB;Produits de bain:AB;Produits de nettoyage:AB;Douche:R;Baignoire:AB;Tablette:AB;Téléphone portable:AB;Ordinateur portable:AB;Ordinateur:AB;Ordinateur gaming:B;Télévision:AB;Écran mural:AB;Réveil:L;Jeu de construction:R;Moulins à vent:M;Nécessaire à tricot:P;Console Game Boy:B;Humidificateur d'air:P;Trousse de premiers soins:AB;Boule de cristal:R;Microscope:AB;Équipement de laboratoire:AB;Câbles emmêlés:AB;Lecteur CD:B;Micro de table:AB;Micro sur pied:AB;Gros tambour:AB;Guitare électrique cool:M;Basse électrique cool:M;Table de mixage:AB;Enceinte:AB;Ballons de baudruche:AB;Machine à coup de poing:AB;Escabeau:AB;Boîtes en carton:AB;Tableau blanc:AB;Panneau de contrôle:AB;Armure de la Fortune:M;Armure de la Rancune:M;Glas Transparent:L;Glas Tempête:L;Barre de bateau:L;Calendrier mural:AB;Couronne végétale:P;Étagère avec livres:AB;Étagère avec récipients:AB;Étagère avec plantes:AB;Pendule antique:B;Bannière suspendue:AB;Décoration murale festive:B;Décoration murale végétale:P;Décoration murale Baie:B;Rouleau mural:P;Ventilateur de plafond:AB",
    "🌳 Extérieur": "Feu de camp:D;Torche:AB;Bougie fine:AB;Torche murale:P;Braséro:AB;Grand feu de camp:AB;Bac à sable:L;Pneu récréatif:AB;Tuyau:M;Sac de frappe:AB;Toboggan:AB;Distributeur de boissons:AB;Bac à fleurs mural:AB;Arbuste Leveinard:AB;Jardinière:R;Fleurs de jardin:B;Charrette:P;Perchoir:L;Nichoir en bois:P;Boîtes aux lettres:AB;Girouette:P;Tombe:AB;Canon:R;Cloche:AB;Scène portative:B;Déversoir pour bassin:P;Bassine:L;Barque:AB;Lit gonflable:AB;Parasol de plage:AB;Panneau fléché:AB;Chevalet en ardoise:P;Panneau:P;Panneau sur pied:AB;Panneau d'information:AB;Caisse en bois usée:AB;Caisse en bois:AB;Tonneau:AB;Sacs-poubelle:M;Poubelle:L;Poubelle pour canettes:AB;Cône de chantier:AB;Plaque d'égout:AB;Borne d'incendie:AB;Sacs de sable:AB;Outils pour creuser:P;Pneus:AB;Baril:AB;Outils de construction:P;Brouette:P;Gros ventilateur d'extraction:AB",
    "🔧 Objets utiles": "Drapeau de Métamorph:M;Établi:B;Boîte commune:B;Cadre:M;Planche à découper:R;Poêle:R;Poêle élégante:AB;Marmite:L;Marmite élégante:AB;Four à pain:R;Fourneau:M;Fourneau en métal:B;Bétonnière:R;Rails:L;Barrière de passage à niveau:R;Wagonnet:M;Entrée d'ascenseur:R;Station de téléphérique:R;Caisse:B;Arroseur automatique:AB;Petite vanne:AB;Poteau électrique:L;Transmetteur sans fil activable:R;Transmetteur sans fil:R;Petit générateur:B;Interrupteur au sol:B;Interrupteur mural:B;Lecteur de cartes:L;Détecteur de mouvements:B",
    "💡 Éclairage": "Lampadaire champignon:L;Lampadaire urbain:B;Lampadaire portuaire:B;Lampadaire chic:AB;Lampadaire double:AB;Lampe champignon:M;Lampe style naturel:B;Lampe de bureau:AB;Lampe néon Poké Ball:B;Lampe de chevet Baie:B;Lampe mimi:B;Lampe Poké Ball:AB;Maquette de planète:AB;Lampe luxueuse:B;Lampe de jardin:B;Lanterne:B;Boule à facettes:AB;Lampe murale:AB;Lampe coquillage:R;Lampe fluorescente:AB;Lampe néon gaming:B;Lampe balnéaire:AB;Guirlande de lanternes:AB;Lampe pop art:B;Suspension Baie:B"
  };
  return Object.entries(raw).map(([cat, s]) => [cat, s.split(";").map(x => x.split(":"))]);
}
function methodHow(code){ return { B: "🛒 Boutique du PC", AB: "🛒 Boutique · 💧 au hasard dans les points d'eau", P: "📖 Récompense du Pokédex", R: "📜 Récompense de requête", D: "🎁 Dès le départ", L: "📍 À trouver dans un lieu précis", M: "✨ Autre (événement, objet…)" }[code] || code; }

function collKits(){
  return [
    ["🏠 Maisons feuille", "Abri feuille|3 Branche robuste, 3 Feuille|2|Construction|15 min;Cabane feuille|15 Bois, 15 Feuille|4|Construction, Coupe de bois|1 h;Maison feuille|20 Bois, 20 Feuille, 20 Pierre|6|Construction, Coupe de bois, Vol|le lendemain;Grande maison feuille|25 Bois, 25 Feuille, 25 Pierre, 25 Corde de lierre|8|Construction, Coupe de bois, Fertilisation, Vol|le lendemain"],
    ["🏖️ Maisons sable", "Abri sable|5 Coquillage, 5 Pierre, 5 Sable de plage|2|Construction|15 min;Cabane sable|10 Coquillage, 10 Feuille, 10 Sable de plage|4|Construction, Arrosage|1 h;Maison sable|20 Pierre, 20 Brique, 20 Sable de plage, 20 Coquillage|6|Construction, Arrosage, Électrification|le lendemain;Grande maison sable|25 Pierre, 25 Brique, 25 Sable de plage, 25 Coquillage|8|Construction, Arrosage, Électrification, Recyclage|le lendemain"],
    ["🪨 Maisons pierre", "Abri pierre|5 Pierre, 10 Cendre volcanique|2|Construction|15 min;Cabane pierre|10 Pierre, 20 Cendre volcanique, 10 Lingot de cuivre|4|Construction, Broyage|1 h;Maison pierre|25 Pierre, 25 Brique, 25 Lingot de fer|6|Construction, Broyage, Combustion|le lendemain;Grande maison pierre|25 Pierre, 25 Brique, 25 Lingot de fer, 25 Béton|8|Construction, Animation, Broyage, Combustion|le lendemain"],
    ["🏙️ Maisons citadines", "Abri citadin|5 Poké Métal, 5 Bois, 5 Pierre|2|Construction|15 min;Cabane citadine|15 Poké Métal, 10 Bois, 10 Pierre, 10 Verre|4|Construction, Rangement|1 h;Maison citadine|20 Poké Métal, 20 Verre, 20 Brique, 20 Béton|6|Construction, Rangement, Vol|le lendemain;Grande maison citadine|25 Poké Métal, 25 Verre, 25 Béton, 25 Lingot de fer|8|Construction, Rangement, Vol, Téléportation|le lendemain"],
    ["🎨 Maisons de couleur", "Maison Poké Ball|10 Béton, 10 Verre, 10 Poké Métal|4|Travaux, Électrification|15 min;Cabane rose|10 Bois, 10 Pierre, 5 Feuille, 5 Argile malléable|5|Broyage, Construction|le lendemain;Maison rose|20 Bois, 20 Argile malléable, 20 Fil de tissu, 20 Coquillage|5|Construction, 2× Combustion|le lendemain;Cabane orange|10 Bois, 10 Brique, 5 Fil de tissu, 5 Coquillage|5|Construction, Combustion|le lendemain;Maison orange|20 Bois, 20 Brique, 20 Fil de tissu, 20 Coquillage|7|Construction, Rangement|le lendemain;Cabane grise|10 Pierre, 10 Calcaire, 5 Verre, 5 Lingot de fer|5|Construction, Rangement|le lendemain;Maison grise|20 Lingot de fer, 20 Lingot d'or, 20 Calcaire, 20 Pierre|7|Construction, 2× Broyage|le lendemain;Cabane jaune|10 Béton, 10 Verre, 5 Lingot de fer, 5 Poké Métal|5|Construction, Électrification|le lendemain;Maison jaune|20 Lingot de fer, 20 Béton, 20 Poké Métal|5|Construction, 2× Électrification|le lendemain;Maison en rondins|20 Feuille, 20 Petit rondin, 20 Bois|7|Construction, 2× Fertilisation|le lendemain"],
    ["🏥 Centres Pokémon", "Centre Pokémon de la plaine|20 Bois, 20 Pierre, 10 Feuille, 10 Corde de lierre|8|Broyage, Construction|le lendemain;Centre Pokémon du rivage|10 Fil de tissu, 30 Brique, 10 Fragments de verre de mer, 5 Fer|8|Construction, Aplanissement, Arrosage|le lendemain;Centre Pokémon des collines|25 Pierre, 25 Lingot de cuivre, 25 Lingot de fer, 5 Fragment de cristal|8|Construction, Aplanissement, Broyage|le lendemain;Centre Pokémon de Flotîles|25 Poké Métal, 25 Béton, 25 Verre, 25 Lingot d'or|8|Construction, Aplanissement, Rangement|le lendemain"],
    ["⚡ Énergie", "Aérogénérateur|5 Bois, 5 Fil de tissu|2|Construction|15 min;Hydrogénérateur|15 Bois, 5 Pierre|2|Construction|15 min;Pyrogénérateur|15 Fer, 5 Fragments de verre de mer|2|Construction|15 min;Point de charge|10 Lingot de fer, 10 Poké Métal|2|Construction|le lendemain"],
    ["🏛️ Lieux et monuments", "Boutique Pokémon|10 Béton, 10 Verre, 10 Poké Métal|4|Construction, Troc|le lendemain;Fontaine Pikachu|10 Brique, 5 Fragments de verre de mer, 5 Lingot de fer, 10 Pierre|3|Construction|le lendemain;Statue de danse lunaire|10 Lingot de fer, 10 Lingot de cuivre, 10 Pierre|3|Construction|le lendemain;Petit bureau|10 Lingot de fer, 10 Béton, 10 Verre, 5 Poké Métal|7|Construction, 2× Vol|le lendemain;Parc relaxant|20 Feuille, 20 Petit rondin, 20 Bois|7|Construction, 2× Rangement|le lendemain;Café élégant|10 Bois, 10 Fer, 10 Fil de tissu, 10 Coquillage|7|Construction, 2× Électrification|le lendemain;Salle de concert|10 Lingot de cuivre, 5 Verre, 10 Roche lumineuse, 5 Poké Métal|7|Construction, 2× Animation|le lendemain;Place de la fontaine|20 Bois, 20 Pierre, 20 Cuivre|7|Construction, 2× Arrosage|le lendemain"],
    ["⭐ Bâtiments légendaires", "Autel braise|50 Lingot de cuivre, 50 Lingot d'or, 50 Roche magmatique, 10 Poké Métal|15|Broyage, Construction, Combustion, Vol|le lendemain;Centrale abandonnée|50 Lingot de cuivre, 50 Lingot de verre, 50 Fragments de verre de mer, 50 Brique, 10 Poké Métal|15|Broyage, Construction, Électrification, Vol|le lendemain;Glacières jumelles|50 Pierre, 50 Glace, 10 Fragment de cristal, 10 Poké Métal|15|Broyage, Construction, Arrosage, Vol|le lendemain"],
    ["🫧 Fonds-Bulleux", "Maison majestueuse|20 Argile malléable, 20 Coquillage, 20 Conglomérat d'étoiles, 2 Perle brillante|2|Construction|le lendemain;Grande maison majestueuse|25 Argile malléable, 25 Coquillage, 20 Conglomérat d'étoiles, 3 Perle brillante|4|Construction|le lendemain;Sous-marin Sharpedo|10 Fer, 5 Fragment de verre de mer|4|Construction|1 h;Centre Pokémon des fonds marins|10 Coquillage, 10 Fragment de verre de mer, 25 Conglomérat d'étoiles, 5 Perle brillante|8|Construction, Aplanissement, Nettoyage|le lendemain;Tour de l'horloge de Lamantine|20 Poké Métal, 10 Conglomérat d'étoiles, 3 Perle brillante|4|Construction|le lendemain;Maison bleu clair|20 Pierre, 20 Brique, 20 Conglomérat d'étoiles|7|Construction, Arrosage|le lendemain;Supermarché|10 Poké Métal, 10 Fragment de verre de mer, 10 Conglomérat d'étoiles|4|Construction, Troc|le lendemain;Laboratoire|10 Poké Métal, 10 Fragment de verre de mer, 10 Conglomérat d'étoiles, 10 Lingot de fer|7|Construction, Nettoyage|le lendemain"],
    ["🎀 Déclic déco", "Maison gourmandise|10 Bois, 5 Pierre, 5 Coquillage, 5 Argile malléable|7|Construction, Arrosage, Animation|le lendemain;Boutique de vêtements|10 Calcaire, 5 Lingot de fer, 5 Pierre, 5 Verre|7|Construction, Troc, Animation|le lendemain"]
  ].map(([cat, s]) => [cat, s.split(";").map(x => x.split("|"))]);
}
function collWritings(){
  return [
    ["terrassec", "Journal d'un certain Professeur (1)|Sur la route prise avec Bouldeneu au début du jeu;Spécial Salutations Pokémon|Derrière le Centre Pokémon;Journal d'un certain Professeur (2)|Près d'une maison en ruine, à gauche du Centre Pokémon;La famille de ninjas légendaire|Ruines d'une maison à l'est du Centre Pokémon;La tendance de l'année|Magazine en hauteur, près d'une barrière en bois;Le jardin recelait un secret|En hauteur à l'est du Centre, à gauche d'une maison en ruine;Le vrai visage d'Ondine|Tunnel à l'ouest du Centre, accès par le bord de mer;Ma chère Elina|Lettre en hauteur, face à la structure de plage en forme de phare;Message de la boutique Pokémon|Boutique en ruine, au nord du Centre;Photo souvenir n°1|Salle secrète de la grotte nord, près d'Onix;Photo souvenir n°2|En hauteur, près de la boutique en ruine et d'une porte;Rapport d'élevage de Sancoki|Article en hauteur, à l'est du Centre;Route fermée à la circulation|À côté de la route du grand pont;Genèse de l'appli Poké Vie (1)|Salle cachée au sud-ouest du Centre;Journal de Billy|Un peu en hauteur, à l'est de la zone de Carapuce et Bulbizarre;À mon grand frère féru de pêche|Ponton au sud, près de Magicarpe;Journal de Sbire de la Team R (1)|Maison en ruine près de la 1re rencontre avec Baudrive;Conseils pour vivre mieux|Maison en ruine près de la grande porte (route vers Rototaupe);Journal de Sbire de la Team R (8)|Près de la fresque mystérieuse, salle aux cubes dorés derrière un mur à creuser;Journal d'un hacker (3)|Près de la fresque mystérieuse, derrière une grille (Coupe améliorée);Journal anonyme (1)|Dans le Centre Pokémon"],
    ["collinangle", "Journal de Yasmine|Maison à droite en arrivant à Collinangle;Félicitations, vous avez gagné|Au sol, dans la zone où l'on apprend à cuisiner;Journal de Sbire de la Team R (4)|À l'étage du bâtiment de cuisine (échelle ou lianes);Menu de demain|Zone de la fête, à gauche peu après l'arrivée;Capture Hebdo n°8|Près d'un portail, à droite de l'escalier qui descend vers Collinangle;Nouvelle source chaude|Entrée de la grotte des sources chaudes, près du Centre;Genèse de l'appli Poké Vie (2)|Plus loin dans la grotte des sources chaudes;Journal d'un hacker (4)|Même grotte, le long des rails près d'un fourneau (Coupe améliorée);Coucou Orla|Zone de lave au fond de la grotte : corde puis blocs fragiles;Passion Insecte (septembre)|Près du fourneau de Magmar, au nord de la mine, derrière une grille;Photo souvenir n°4|Fond de la grotte nord, derrière une grille, zone de magma;À Antoine|Entrée de la grotte nord, à gauche;Genèse de l'appli Poké Vie (4)|À gauche de la 1re grotte, à l'ouest du Centre (zone de culture);La Belle Vie n°866|Étage du musée de Mordudor, studio de musique;Photo souvenir n°5|Même étage, pièce secrète derrière des blocs;Demande d'annulation du projet|Même étage, derrière la lourde porte noire, dans un recoin;Revue d'ophtalmologie (printemps)|Mines volcaniques derrière le manoir, sur une caisse le long des rails;Journal d'un certain Professeur (4)|Jardin du manoir de Mordudor, près des ballons"]
  ].map(([z, s]) => [z, s.split(";").map(x => x.split("|"))]);
}
function collStamps(){
  return [["⚪ Communs", 50, "Bulbizarre,Salamèche,Carapuce,Pikachu,Goupix,Miaouss,Abra,Ramoloss,Saquedeneu,Scarabrute,Évoli,Porygon"],
    ["🔵 Rares", 100, "Florizarre,Dracaufeu,Tortank,Arcanin,Ectoplasma,Léviator,Dracolosse"],
    ["🟡 Légendaires", 200, "Artikodin,Électhor,Sulfura,Mewtwo"], ["🌈 Fabuleux", 1000, "Mew"]].map(([c, p, l]) => [c, p, l.split(",")]);
}
function collGifts(){
  return [["CELEBRATE30TH", "Set « Brillant élégant » : commode antique, lit mimi, coiffeuse mimi, tabouret élégant, tapis en dentelle, service à thé", "2027-01-07"],
    ["D1VE1NTHESEA", "Set « Balnéaire » : canapé, table, hamac, tabouret balnéaires, plante en pot tordue", "2028-02-29"],
    ["P0K0P1AGARDENS", "Arbuste Leveinard", "2026-10-07"],
    ["(sans code) Recevoir via Internet", "Tapis Métamorph (bonus de précommande)", "2027-01-31"],
    ["(sans code) Pass d'extension", "30 lingots rares (acheteurs du Pass d'extension)", ""],
    ["(sans code) Pass d'extension", "Collection Métamorph (détenteurs du Pass d'extension)", ""]];
}
function slateLabels(){ return [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "?!"]; }

// ---------- État ----------
function initColl(){ state.coll ||= {}; ["methodes", "batiments", "tablettes", "ecrits", "tampons", "cadeaux"].forEach(k => state.coll[k] ||= {}); state.collCustom ||= { methodes: [], ecrits: [], cadeaux: [] }; state.stampCard ||= { week: "", slots: [] }; }
function stampWeek(){ const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 2) % 7)); return dayKey(d); } // la carte change le vendredi

// ---------- Affichage ----------
function collCheck(kind, id, done, title, sub, extra = ""){
  return `<label class="quest coll-item ${done ? "done" : ""}"><input type="checkbox" data-coll="${kind}" data-cid="${esc(id)}" ${done ? "checked" : ""}>
    <div><b>${title}</b>${sub ? `<small>${sub}</small>` : ""}</div>${extra}</label>`;
}
function collHeader(done, total, label){
  return `<div class="qprog"><div style="width:${total ? done / total * 100 : 0}%"></div><span>${done} / ${total} ${label}</span></div>`;
}
function renderColl(){
  initColl();
  const box = document.getElementById("collBox"); if (!box) return;
  const sec = state.collSec || "methodes", q = norm(($("#collSearch") || {}).value || ""), hide = $("#collHide")?.checked;
  document.querySelectorAll("#collNav [data-csec]").forEach(b => b.classList.toggle("active", b.dataset.csec === sec));
  const C = state.coll[sec], show = (done, ...t) => (!hide || !done) && (!q || norm(t.join(" ")).includes(q));
  let html = "";

  if (sec === "methodes"){
    const cats = collMethods(), custom = state.collCustom.methodes;
    const all = [...cats.flatMap(([, l]) => l.map(x => x[0])), ...custom];
    html += collHeader(all.filter(n => C[n]).length, all.length, "méthodes débloquées");
    html += `<div class="filters" style="margin-top:10px"><select id="methFilter"><option value="">Toutes les obtentions</option>${["B", "AB", "P", "R", "D", "L", "M"].map(c => `<option value="${c}" ${state.methFilter === c ? "selected" : ""}>${methodHow(c)}</option>`).join("")}</select></div>`;
    cats.forEach(([cat, list]) => {
      const rows = list.filter(([n, c]) => (!state.methFilter || c === state.methFilter) && show(C[n], n, methodHow(c)));
      if (!rows.length) return;
      html += `<div class="card coll-group"><h3>${cat} <small class="hint">${list.filter(([n]) => C[n]).length}/${list.length}</small></h3><div class="coll-grid">${rows.map(([n, c]) => collCheck("methodes", n, C[n], esc(n), methodHow(c))).join("")}</div></div>`;
    });
    const cr = custom.filter(n => show(C[n], n));
    html += `<div class="card coll-group"><h3>✏️ Mes méthodes ajoutées <small class="hint">(papiers peints, sols, murs, événements…)</small></h3>
      <div class="coll-grid">${cr.map(n => collCheck("methodes", n, C[n], esc(n), "Ajoutée par toi", `<button type="button" class="btn small danger" data-cdelc="methodes|${esc(n)}">✕</button>`)).join("")}</div>
      <div class="filters" style="margin:8px 0 0"><input id="newMeth" placeholder="Nom de la méthode"><button class="btn primary small" id="addMeth">➕ Ajouter</button></div></div>`;
  }

  if (sec === "batiments"){
    const cats = collKits(), all = cats.flatMap(([, l]) => l.map(x => x[0])), built = all.filter(n => C[n]).length;
    html += collHeader(built, all.length, "bâtiments différents construits");
    html += `<p class="hint">🏆 Défi « Constructions variées » : ${built} bâtiment${built > 1 ? "s" : ""} différent${built > 1 ? "s" : ""} sur 33 demandés. Le bouton 🛒 envoie les matériaux du kit dans ta liste de courses.</p>`;
    cats.forEach(([cat, list]) => {
      const rows = list.filter(([n, mat, nb, spec, dur]) => show(C[n], n, mat, spec)); if (!rows.length) return;
      html += `<div class="card coll-group"><h3>${cat} <small class="hint">${list.filter(([n]) => C[n]).length}/${list.length}</small></h3><div class="coll-grid wide">${rows.map(([n, mat, nb, spec, dur]) =>
        collCheck("batiments", n, C[n], esc(n) + (C[n] > 1 ? ` <span class="qtyb">× ${C[n]}</span>` : ""), `🧱 ${esc(mat)}<br>👥 ${nb} Pokémon · ${esc(spec)} · ⏱️ ${dur}`,
          `<span class="coll-act">${C[n] ? `<button type="button" class="btn small" data-bplus="${esc(n)}" title="J'en ai construit un de plus">+1</button>` : ""}<button type="button" class="btn small" data-kitcart="${esc(n)}" title="Ajouter les matériaux aux courses">🛒</button></span>`)).join("")}</div></div>`;
    });
  }

  if (sec === "tablettes"){
    const L = slateLabels(), n = L.filter(l => C[l]).length;
    html += collHeader(n, 27, "tablettes mystérieuses");
    html += `<div class="card coll-group"><h3>🗿 Mes tablettes Zarbi</h3><p class="hint">Clique sur une tablette quand tu l'as trouvée.</p>
      <div class="slate-grid">${L.map(l => `<button type="button" class="slate ${C[l] ? "on" : ""}" data-slate="${l}">${l}</button>`).join("")}</div>
      ${n >= 27 ? `<p class="next-rew">🎉 Toutes les tablettes sont trouvées : va compléter la fresque pour rencontrer Mew !</p>` : `<p class="hint">Il t'en manque ${27 - n}.</p>`}</div>
      <div class="card coll-group"><h3>💡 Indices pour les trouver</h3><ol class="tips">
        <li>Les tablettes sont cachées dans les <b>blocs brillants</b> (terrain qui brille) de toutes les zones. Casse-les avec <b>Éclate-Roc</b>.</li>
        <li>Leur emplacement est <b>aléatoire</b> : creuse un maximum de trésors. Tant que la fresque n'est pas finie, tu ne retombes jamais sur une tablette déjà trouvée.</li>
        <li>Emmène un Pokémon avec la spécialité <b>Recherche</b> (Roucool, Rototaupe…) et utilise le <b>Cherch'Objet</b> pour repérer les trésors plus vite.</li>
        <li>La <b>fresque mystérieuse</b> est à <b>Terrassec</b>, dans des ruines souterraines de la plaine nord, un peu au nord du Centre Pokémon.</li>
        <li>Pose chaque tablette dans l'emplacement de son symbole, reliefs tournés vers toi. <b>ZL</b> ajuste la position ; monte sur des blocs pour les emplacements en hauteur. Une tablette bien placée s'illumine.</li>
        <li>Une fois les 27 posées, la fresque dessine la silhouette de <b>Mew</b> et un portail apparaît.</li></ol></div>`;
  }

  if (sec === "ecrits"){
    const groups = collWritings(), custom = state.collCustom.ecrits;
    const all = [...groups.flatMap(([, l]) => l.map(x => x[0])), ...custom.map(c => c.name)];
    html += collHeader(all.filter(n => C[n]).length, all.length, "écrits trouvés");
    html += `<p class="hint">Les guides ne listent pas encore les écrits de Grisemer et Flotîles-Millefeux : ajoute-les toi-même en bas quand tu les trouves.</p>`;
    groups.forEach(([z, list]) => {
      const rows = list.filter(([n, h]) => show(C[n], n, h)); if (!rows.length) return;
      html += `<div class="card coll-group"><h3 style="color:${ZONE_BY_ID[z].head}">📜 ${ZONE_BY_ID[z].name} <small class="hint">${list.filter(([n]) => C[n]).length}/${list.length}</small></h3>
        <div class="coll-grid">${rows.map(([n, h]) => collCheck("ecrits", n, C[n], esc(n), "📍 " + esc(h))).join("")}</div></div>`;
    });
    const cr = custom.filter(c => show(C[c.name], c.name, c.where));
    html += `<div class="card coll-group"><h3>✏️ Écrits ajoutés par moi</h3><div class="coll-grid">${cr.map(c => collCheck("ecrits", c.name, C[c.name], esc(c.name), `${ZONE_BY_ID[c.zone]?.name || ""}${c.where ? " · 📍 " + esc(c.where) : ""}`, `<button type="button" class="btn small danger" data-cdelc="ecrits|${esc(c.name)}">✕</button>`)).join("")}</div>
      <div class="filters" style="margin:8px 0 0"><input id="newWrit" placeholder="Titre de l'écrit"><select id="newWritZone">${ZONES.map(z => `<option value="${z.id}">${z.name}</option>`).join("")}</select><input id="newWritWhere" placeholder="Où (facultatif)"><button class="btn primary small" id="addWrit">➕</button></div></div>`;
  }

  if (sec === "tampons"){
    const groups = collStamps(), all = groups.flatMap(([, , l]) => l), got = all.filter(n => C[n]).length;
    if (state.stampCard.week !== stampWeek()) state.stampCard = { week: stampWeek(), slots: [] };
    const card = state.stampCard.slots;
    html += collHeader(got, all.length, "tampons différents obtenus");
    html += `<div class="card coll-group"><h3>🗓️ Carte de la semaine <small class="hint">nouvelle carte chaque vendredi</small></h3>
      <p class="hint">Un tampon par jour en allant au PC. Les cases 1, 3 et 5 donnent un cadeau en plus.</p>
      <div class="stamp-card">${[0, 1, 2, 3, 4].map(i => `<div class="stamp-slot ${card[i] ? "on" : ""}">${card[i] ? `<b>${esc(card[i])}</b><button type="button" data-sclear="${i}" title="Effacer">✕</button>` : `<span>${i + 1}${[0, 2, 4].includes(i) ? " 🎁" : ""}</span>`}</div>`).join("")}</div>
      ${card.length < 5 ? `<div class="filters" style="margin:8px 0 0"><select id="stampPick">${all.map(n => `<option>${n}</option>`).join("")}</select><button class="btn primary small" id="stampAdd">➕ Tampon du jour</button></div>` : `<p class="next-rew">✅ Carte complète cette semaine !</p>`}</div>`;
    groups.forEach(([cat, pts, list]) => {
      const rows = list.filter(n => show(C[n], n)); if (!rows.length) return;
      html += `<div class="card coll-group"><h3>${cat} <small class="hint">${pts} pièces Poké Vie chacun · ${list.filter(n => C[n]).length}/${list.length}</small></h3>
        <div class="coll-grid">${rows.map(n => collCheck("tampons", n, C[n], esc(n), C[n] > 1 ? `Obtenu ${C[n]} fois` : C[n] ? "Obtenu" : "Pas encore")).join("")}</div></div>`;
    });
    html += `<p class="hint">Les îles de tes amis et les Îles-Nuages donnent aussi des tampons en plus.</p>`;
  }

  if (sec === "cadeaux"){
    const list = [...collGifts().map(g => ({ code: g[0], what: g[1], exp: g[2] })), ...state.collCustom.cadeaux];
    const t = today();
    html += collHeader(list.filter(g => C[g.code + "|" + g.what]).length, list.length, "cadeaux récupérés");
    html += `<p class="hint">Au PC d'un Centre Pokémon → <b>Cadeau Mystère</b> → « Recevoir via un code » ou « Recevoir via Internet ». Le menu se débloque après le tutoriel.</p>`;
    html += `<div class="card coll-group"><div class="coll-grid wide">${list.filter(g => show(C[g.code + "|" + g.what], g.code, g.what)).map(g => {
      const id = g.code + "|" + g.what, expired = g.exp && g.exp < t, isCode = !g.code.startsWith("(");
      return collCheck("cadeaux", id, C[id], isCode ? `<code>${esc(g.code)}</code>` : esc(g.code), `🎁 ${esc(g.what)}<br>${g.exp ? (expired ? `<span class="warn">⛔ Expiré le ${new Date(g.exp + "T12:00").toLocaleDateString("fr-FR")}</span>` : `⏳ Jusqu'au ${new Date(g.exp + "T12:00").toLocaleDateString("fr-FR")}`) : "Sans date limite connue"}`,
        `<span class="coll-act">${isCode ? `<button type="button" class="btn small" data-copycode="${esc(g.code)}" title="Copier le code">📋</button>` : ""}${g.custom ? `<button type="button" class="btn small danger" data-cdelc="cadeaux|${esc(g.code)}">✕</button>` : ""}</span>`);
    }).join("")}</div></div>
    <div class="card coll-group"><h3>✏️ Ajouter un nouveau code</h3><div class="filters" style="margin:0"><input id="newGiftCode" placeholder="Code"><input id="newGiftWhat" placeholder="Contenu"><input id="newGiftExp" type="date"><button class="btn primary small" id="addGift">➕</button></div>
      <p class="hint">De nouveaux codes sortent régulièrement : ajoute-les ici pour les garder sous la main.</p></div>`;
  }
  box.innerHTML = html || `<p class="hint">Rien ne correspond.</p>`;
}

// ---------- Mise en place ----------
function setupCollections(){
  if (document.getElementById("tab-collections")) return;
  initColl();
  const b = document.createElement("button"); b.dataset.tab = "collections"; b.textContent = "🗂️ Collections";
  b.onclick = () => { showTab("collections"); renderColl(); };
  $("#tabs").insertBefore(b, document.querySelector('#tabs [data-tab="succes"]'));
  document.querySelector("main").insertAdjacentHTML("beforeend", `<section id="tab-collections" class="tab">
    <h2 class="title">🗂️ Collections</h2>
    <div class="zone-tabs" id="collNav">
      <button class="ztab" data-csec="methodes" style="--zc:#3b9ad9">📐 Méthodes</button>
      <button class="ztab" data-csec="batiments" style="--zc:#c9963d">🏠 Bâtiments</button>
      <button class="ztab" data-csec="tablettes" style="--zc:#8a6fc7">🗿 Tablettes</button>
      <button class="ztab" data-csec="ecrits" style="--zc:#5d6b78">📜 Écrits</button>
      <button class="ztab" data-csec="tampons" style="--zc:#e66f9a">💮 Tampons</button>
      <button class="ztab" data-csec="cadeaux" style="--zc:#5fae5b">🎁 Cadeaux mystère</button></div>
    <div class="filters"><input id="collSearch" type="search" placeholder="🔎 Chercher dans cette collection"><label class="check"><input type="checkbox" id="collHide"> Cacher ce qui est fait</label></div>
    <div id="collBox"></div></section>`);
  applyTabs();
  const helps = helpTexts();
  const origHelp = helpTexts;
  helpTexts = function(){ return { ...origHelp(), collections: ["🗂️ Collections", "Coche tout ce que tu as fait ou trouvé dans le jeu : méthodes de fabrication débloquées, bâtiments construits (+1 si tu en construis plusieurs, 🛒 pour les matériaux), tablettes mystérieuses pour Mew, écrits d'humains, tampons (avec la carte de la semaine) et codes Cadeau Mystère (📋 copie le code)."] }; };
  addHelpButtons();

  $("#collNav").addEventListener("click", e => { const t = e.target.closest("[data-csec]"); if (t){ state.collSec = t.dataset.csec; save(); renderColl(); } });
  ["#collSearch", "#collHide"].forEach(s => $(s).addEventListener("input", renderColl));
  const BX = $("#collBox");
  BX.addEventListener("change", e => {
    const c = e.target;
    if (c.dataset.coll){
      const K = state.coll[c.dataset.coll], id = c.dataset.cid;
      if (c.checked) K[id] = K[id] || 1; else delete K[id];
      save(); renderColl();
      if (c.checked) toast("✅ Coché !");
    }
    if (c.id === "methFilter"){ state.methFilter = c.value; renderColl(); }
  });
  BX.addEventListener("click", async e => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.slate){ const K = state.coll.tablettes; if (K[t.dataset.slate]) delete K[t.dataset.slate]; else K[t.dataset.slate] = 1; save(); renderColl();
      if (Object.keys(K).length === 27) toast("🎉 27 tablettes ! Direction la fresque pour Mew"); return; }
    if (t.dataset.bplus){ e.preventDefault(); state.coll.batiments[t.dataset.bplus] = (state.coll.batiments[t.dataset.bplus] || 1) + 1; save(); renderColl(); return; }
    if (t.dataset.kitcart){
      e.preventDefault();
      const kit = collKits().flatMap(([, l]) => l).find(k => k[0] === t.dataset.kitcart); if (!kit) return;
      initPratique();
      let p = state.plans.find(x => x.name === "Kit : " + kit[0]);
      if (!p){ const items = {}; kit[1].split(",").map(s => s.trim()).forEach(s => { const m = s.match(/^(\d+)\s+(.+)$/); if (m) items[m[2]] = (items[m[2]] || 0) + +m[1]; });
        p = { id: uid(), name: "Kit : " + kit[0], items, note: "Kit de construction" }; state.plans.push(p); }
      state.cartPlans[p.id] = (state.cartPlans[p.id] || 0) + 1;
      save(); updateCartTab(); toast(`🛒 Matériaux de « ${kit[0]} » ajoutés aux courses`); return;
    }
    if (t.dataset.cdelc){
      e.preventDefault();
      const [k, ...rest] = t.dataset.cdelc.split("|"), n = rest.join("|");
      if (k === "methodes") state.collCustom.methodes = state.collCustom.methodes.filter(x => x !== n);
      if (k === "ecrits") state.collCustom.ecrits = state.collCustom.ecrits.filter(x => x.name !== n);
      if (k === "cadeaux") state.collCustom.cadeaux = state.collCustom.cadeaux.filter(x => x.code !== n);
      save(); renderColl(); return;
    }
    if (t.dataset.copycode){ e.preventDefault(); try { await navigator.clipboard.writeText(t.dataset.copycode); toast("📋 Code copié : " + t.dataset.copycode); } catch(err){ prompt("Copie ce code :", t.dataset.copycode); } return; }
    if (t.dataset.sclear){ state.stampCard.slots.splice(+t.dataset.sclear, 1); save(); renderColl(); return; }
    if (t.id === "stampAdd"){
      const n = $("#stampPick").value; state.stampCard.slots.push(n); state.coll.tampons[n] = (state.coll.tampons[n] || 0) + 1;
      save(); renderColl(); toast(`💮 Tampon ${n} ajouté`); return;
    }
    if (t.id === "addMeth"){ const v = $("#newMeth").value.trim(); if (!v) return; if (!state.collCustom.methodes.includes(v)) state.collCustom.methodes.push(v); save(); renderColl(); }
    if (t.id === "addWrit"){ const v = $("#newWrit").value.trim(); if (!v) return; state.collCustom.ecrits.push({ name: v, zone: $("#newWritZone").value, where: $("#newWritWhere").value.trim() }); save(); renderColl(); }
    if (t.id === "addGift"){ const c = $("#newGiftCode").value.trim(); if (!c) return; state.collCustom.cadeaux.push({ code: c, what: $("#newGiftWhat").value.trim() || "?", exp: $("#newGiftExp").value, custom: true }); save(); renderColl(); }
  });
  BX.addEventListener("keydown", e => { if (e.key === "Enter"){ const m = { newMeth: "addMeth", newWrit: "addWrit", newGiftCode: "addGift", newGiftWhat: "addGift" }[e.target.id]; if (m) document.getElementById(m)?.click(); } });

  // Historique (et Annuler) pour les collections
  const labels = { methodes: "📐 Méthode", batiments: "🏠 Bâtiment construit", tablettes: "🗿 Tablette mystérieuse", ecrits: "📜 Écrit trouvé", tampons: "💮 Tampon", cadeaux: "🎁 Cadeau mystère récupéré" };
  const origDiff = diffHistory;
  diffHistory = function(a, b){
    const out = origDiff(a, b);
    Object.keys(labels).forEach(k => {
      const A = a.coll?.[k] || {}, B = b.coll?.[k] || {};
      Object.keys(B).filter(x => !A[x]).forEach(x => out.push({ t: Date.now(), type: "quest", txt: `${labels[k]} : ${x.split("|")[0]}` }));
      Object.keys(B).filter(x => A[x] && B[x] > A[x]).forEach(x => out.push({ t: Date.now(), type: "quest", txt: `${labels[k]} : ${x.split("|")[0]} (× ${B[x]})` }));
      Object.keys(A).filter(x => !B[x]).forEach(x => out.push({ t: Date.now(), type: "quest", txt: `⬜ ${labels[k].split(" ").slice(1).join(" ")} décoché : ${x.split("|")[0]}` }));
    });
    if (JSON.stringify(a.collCustom || {}) !== JSON.stringify(b.collCustom || {}) || JSON.stringify(a.stampCard || {}) !== JSON.stringify(b.stampCard || {})) out.push({ t: Date.now(), type: "quest", txt: "🗂️ Collections mises à jour" });
    return out;
  };

  // Succès : le défi « Constructions variées » se remplit avec les bâtiments cochés
  const origSucc = renderSucces;
  renderSucces = function(){
    origSucc();
    const n = Object.keys(state.coll?.batiments || {}).length;
    const card = [...document.querySelectorAll("#succesBox .succ")].find(c => c.textContent.includes("Constructions variées"));
    if (card) card.insertAdjacentHTML("beforeend", `<small class="hint">Dans 🗂️ Collections : ${n} bâtiment${n > 1 ? "s" : ""} différent${n > 1 ? "s" : ""} coché${n > 1 ? "s" : ""}</small>`);
  };
  document.querySelector('#tabs [data-tab="succes"]')?.addEventListener("click", () => renderSucces());
}

setupCollections();
renderColl();// ===================== AJOUT : CONNEXION AVEC UN COMPTE GOOGLE (GMAIL) =====================
function isMobileDevice(){ return /android|iphone|ipad|ipod/i.test(navigator.userAgent); }
async function googleLogin(){
  if (!window._fb) return toast("Firebase n'est pas encore prêt : vérifie ta configuration");
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  try {
    if (isMobileDevice()) { await window._fb.auth.signInWithRedirect(provider); return; }
    await window._fb.auth.signInWithPopup(provider);
    toast("✅ Connecté avec Google !");
  } catch(e){
    if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment"){
      try { await window._fb.auth.signInWithRedirect(provider); return; } catch(err){ e = err; }
    }
    const msg = {
      "auth/popup-closed-by-user": "Connexion annulée",
      "auth/cancelled-popup-request": "Connexion annulée",
      "auth/unauthorized-domain": "Ce site n'est pas autorisé dans Firebase : ajoute son adresse dans Authentication → Paramètres → Domaines autorisés",
      "auth/operation-not-allowed": "La connexion Google n'est pas activée dans Firebase (Authentication → Méthodes de connexion → Google)",
      "auth/account-exists-with-different-credential": "Un compte existe déjà avec cet e-mail : connecte-toi avec ton mot de passe, puis utilise « Relier mon compte Google »"
    }[e.code] || e.message;
    toast("❌ " + msg);
  }
}
async function linkGoogle(){
  const u = window._fb?.auth.currentUser; if (!u) return;
  try { await u.linkWithPopup(new firebase.auth.GoogleAuthProvider()); toast("🔗 Compte Google relié !"); renderSettings(); }
  catch(e){ toast("❌ " + ({ "auth/credential-already-in-use": "Ce compte Google est déjà utilisé par un autre compte", "auth/provider-already-linked": "Ton compte Google est déjà relié" }[e.code] || e.message)); }
}
function googleBtn(label, id){
  return `<button class="btn google-btn" id="${id}"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>${label}</button>`;
}

function setupGoogle(){
  if (window._googleReady) return;
  window._googleReady = true;

  // Bouton Google dans la carte « Compte et synchronisation »
  const origSettings = renderSettings;
  renderSettings = function(){
    origSettings();
    const card = [...document.querySelectorAll("#settingsBox .card")].find(c => c.querySelector("h3")?.textContent.includes("Compte et synchronisation"));
    if (!card || !window._fb) return;
    const u = window._fbUser;
    if (!u){
      const form = card.querySelector(".set-form");
      form?.insertAdjacentHTML("beforebegin", `${googleBtn("Se connecter avec Google", "gIn")}<div class="or-sep"><span>ou avec un e-mail</span></div>`);
    } else {
      const google = (u.providerData || []).some(p => p.providerId === "google.com");
      const who = u.displayName ? `${esc(u.displayName)} (${esc(u.email || "")})` : esc(u.email || "");
      const p = card.querySelector("p"); if (p) p.innerHTML = `${u.photoURL ? `<img src="${esc(u.photoURL)}" class="g-avatar" alt="" referrerpolicy="no-referrer">` : ""}Connecté : <b>${who}</b>${google ? ` <span class="tag">Google</span>` : ""}`;
      if (!google) card.querySelector(".filters")?.insertAdjacentHTML("beforeend", googleBtn("Relier mon compte Google", "gLink"));
    }
  };
  document.addEventListener("click", e => {
    if (e.target.closest("#gIn")) googleLogin();
    if (e.target.closest("#gLink")) linkGoogle();
  });

  // Retour d'une connexion par redirection (téléphone) + prénom dans l'en-tête
  const wait = setInterval(() => {
    if (!window._fb) return;
    clearInterval(wait);
    window._fb.auth.getRedirectResult().then(r => { if (r && r.user) toast("✅ Connecté avec Google !"); })
      .catch(e => { if (e.code && e.code !== "auth/no-auth-event") toast("❌ " + e.message); });
    window._fb.auth.onAuthStateChanged(u => {
      window._fbUser = u || null;
      const b = document.getElementById("profileBtn"); if (!b) return;
      b.title = u ? "Connecté : " + (u.displayName || u.email) : "";
      renderSettings();
    });
  }, 300);
  setTimeout(() => clearInterval(wait), 20000);
}
setupGoogle();
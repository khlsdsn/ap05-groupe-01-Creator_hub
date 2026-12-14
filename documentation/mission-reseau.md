# Mission 1 — Modernisation de l’infrastructure réseau (CREATOR HUB)
**Suivi individuel des travaux de l'équipe (Elyes & Ethan)**

---

## Elyes — Câblage, interconnexion fibre et chiffrage financier
 **Calcul des longueurs de câbles (Excel) :** Analyse des plans cotés des bâtiments A et B, mesure des distances minimale (3 m) et maximale (48 m) depuis les baies techniques A10 et B10, et automatisation du calcul des métrés avec marge de sécurité de 10 % (soit 3 814,8 m au total pour 136 prises RJ45).
 **Étude de la liaison interbâtiments :** Comparatif technique entre cuivre, fibre multimode (OM4) et fibre monomode (OS2) pour le passage dans le fourreau extérieur de 52 m, et sélection de la solution fibre OM4 avec modules SFP+ 10GBASE-SR.
 **Élaboration du devis chiffré :** Recherche des tarifs fournisseurs pour les bobines de câble Cat 6A, les panneaux de brassage, les switchs 10 GbE, le matériel optique et les 82 cartes réseau PCIe, puis rédaction du devis complet conforme aux mentions légales de la DGCCRF.

## Ethan — Architecture LAN, audit du parc et conseil stockage (NAS)
 **Dimensionnement du réseau local (LAN 10 GbE) & adressage IP :** Rédaction de la documentation technique justifiant le passage au câble cuivre Catégorie 6A blindé (S/FTP), le choix des switchs administrables 48 ports 10GBASE-T dans les locaux A10 et B10, ainsi que la définition du plan d'adressage IPv4 (`172.16.0.0 / 255.255.0.0`).
 **Inventaire et mise à niveau des postes :** Analyse de l'existant sur les 94 stations de travail et identification des 82 ordinateurs nécessitant l'ajout d'une carte réseau PCI Express 10 Gbit/s.
 **Catalogue comparatif de NAS & préconisation client :** Étude des besoins réels des cinq entreprises résidentes, réalisation du tableau comparatif de 4 modèles de NAS professionnels 10 GbE et rédaction de la fiche conseil dédiée à l'entreprise *Motion Factory* (Synology RS2423+ de 72 To utiles en RAID 6 installé en baie A10).
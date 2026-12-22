# DóraViola

Statikus, reszponzív művészi weboldal, 13 önálló HTML-oldallal. Az ellenőrzési fázisban minden oldalon noindex,nofollow. Egyéni domain még nincs beállítva. A fotók a megrendelő által átadott eredeti fotókból származnak; az illusztráció külön grafikai elem. A végleges szöveg és fotóhasználat jóváhagyása, valamint az impresszum/adatkezelési információk egyeztetése szükséges.

## Élesítés
A jóváhagyott élesítéskor (az impresszum és adatkezelés pótlása, az aktuális programok és a domain ellenőrzése után) futtasd egyszer: `python3 launch.py https://doraviola.hu/ --confirm-launch`, majd ellenőrizd a diffet és commitold. Ez eltávolítja a 13 noindex,nofollow címkét, generálja a sitemap.xml-t és az éles robots.txt-t, átállítja a canonical, Open Graph és strukturált adat URL-eket. A domain DNS/Pages beállítása külön feladat. A Google Search Console sitemap-beküldést csak az élesítés után végezd.

A belső SEO/AIO ellenőrzőlista nem része a közzétett webgyökérnek.

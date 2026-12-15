# New languages and country pages on Google Play

Two different things:

- **Translations** (`Languages/`): the main store page in another language. Google shows it to every phone in that language.
- **Custom store listings** (`Countries/`): a separate store page only for people in one country.

Do this **after** version 1.0.20 is approved. Before that, a new user could read a Spanish page and get an app without a Spanish voice.

## A. Translations (13)

Play Console → Grow users → Store presence → **Main store listing** → **Manage translations** → Add your own translation.

| Language in Play Console | Folder |
|---|---|
| Spanish (Latin America) – es-419 | `Languages/es-419` |
| Portuguese (Brazil) – pt-BR | `Languages/pt-BR` |
| Indonesian – id | `Languages/id` |
| Filipino – fil | `Languages/fil` |
| Russian – ru-RU | `Languages/ru-RU` |
| Turkish – tr-TR | `Languages/tr-TR` |
| Vietnamese – vi | `Languages/vi` |
| Marathi – mr-IN | `Languages/mr-IN` |
| Bengali – bn-BD | `Languages/bn-BD` |
| Tamil – ta-IN | `Languages/ta-IN` |
| Telugu – te-IN | `Languages/te-IN` |
| Gujarati – gu | `Languages/gu` |
| Kannada – kn-IN | `Languages/kn-IN` |

In each language: paste the name, short text and full text from `LISTING.md`, then upload `feature-graphic.png` and the pictures in `screenshots/` in number order.

## B. Country pages (4)

Play Console → Grow users → Store presence → **Custom store listings** → **Create listing** → choose **By country / region**.

| Listing name | Country | Default language | Add translation |
|---|---|---|---|
| United States | United States | `Countries/United States/en-US` | es-US: `Countries/United States/es-US` |
| United Kingdom | United Kingdom | en-US: paste the text from `Countries/United Kingdom/en-GB` | en-GB: same folder |
| Philippines | Philippines | `Countries/Philippines/en-US` | fil: `Languages/fil` |
| Bangladesh | Bangladesh | en-US: paste the text from `Countries/United Kingdom/en-GB` | bn-BD: `Countries/Bangladesh/bn-BD` |

Every custom listing needs the app's default language (en-US) filled in. That is why the UK and Bangladesh have an en-US text too.

Brazil, Mexico, Indonesia, Russia, Turkey and Vietnam need no country page: the translation in part A covers them.
India keeps the main page (Default, Hindi) plus the six Indian languages. The `Change 1` folder is the Teachers page.

## C. Before you publish

1. Publishing overview: check why the earlier versions are not live yet.
2. App content → Target audience and content: check that the answers are still right for the new countries.
3. Ask someone who speaks each language to read the page. The texts were written by AI.
4. Countries/regions (Production): check that all the countries above are ticked.

Change a text: edit `store-listing/texts/<name>.txt`, then run `python3 PlayStoreThings/store-listing/make-listing.py <name>` (or `all`).

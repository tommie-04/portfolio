# offset · Coffee & Bakery

A bilingual, single-page concept for an independent coffee roaster. Built with HTML, CSS and vanilla JavaScript. Open index.html directly or serve the folder as a static site.

![Seasonal coffee](preview.jpg)

## Design

The supplied lowercase wordmark appears across the site, with a burgundy and rose palette. Four kraft-paper prints introduce the coffee origins. A coffee blossom connects the Ethiopia print with the ceramics and textiles.

[Mobile](mobile.jpg) · [Menu](menu.jpg) · [Origins](origins.jpg) · [Objects](objects.jpg) · [Store illustration](visit.jpg)

## Interaction

- Switch between English and Chinese from the header. The page keeps the active category, location and bag. Language persists where local storage is available.
- Explore three featured drinks by arrow, swipe or horizontal trackpad gesture. Slides advance every six seconds unless paused. Reduced motion starts paused.
- Browse 24 drinks, four pastries, four coffees and four objects. Open a product to choose options. The bag is local and resets on refresh. There is no checkout.
- Switch neighbourhood illustrations, zoom and reset. Locations, opening hours and addresses are fictional. The maps are schematic and email addresses are placeholders.

## Files and credits

index.html structures the page. style.css and brand.css define layout and identity. catalog.js holds the collection. shop.js handles the carousel, menu, bag and maps. language.js and language.css adapt the supplied Lucian UX/UI Prompt #267 by Seokwoooo (MIT) to this site. Product, store and bakery photography was generated with AI using the supplied lettering as a brand reference. The included font license is in assets/OFL.txt.

## Seasonal lettering & Cookie preferences

The three seasonal headings use locally hosted Poppins Black Italic. See assets/Poppins-OFL.txt for its license.

The footer opens the bilingual Cookie settings card, adapted from Lucian UX/UI Prompt #409 by Seokwoooo (MIT). No analytics or third-party cookie service is included. By default visitors see no automatic request. For a future optional service, add data-request-cookies to the html element or call window.offsetCookies.request() after cookies.js loads. The card remembers the visitor's choice in localStorage where available. Read window.offsetCookies.choice (null, "ess", "all") and listen for the window event "offset:consent" (event.detail is the new choice). Integrate the service separately, starting only on "all" and stopping it on withdrawal. Update the purpose copy to match the service.

[Matcha Latte](matcha-preview.jpg) · [Cookie settings](cookie-preview.jpg)

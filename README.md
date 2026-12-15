# Night

Tonight's sky over any place you pick: how many stars you'll see at the darkest, from the moon, twilight, clouds and the glow of nearby towns, with the planets, the Milky Way and shooting stars when a meteor shower is on.

**Use it:** https://mgilvryallen.github.io/night/

- The big number is how many stars you could see at the best moment left tonight, with the moon, twilight, the town glow where you are and the cloud forecast all counted. Under it, a few lines on when it's fully dark, how the clouds look and what's worth stepping out for.
- The sky on screen is the real sky. Once the sun is well down it shows right now; in the daytime it shows tonight at its best, and says what time that is.
- Drag sideways (or use the arrow keys) to turn and look around the horizon. Tap the moon, a planet or a bright star for its name and where it is.
- Stars fade toward the horizon and drop out as the sky brightens, the Milky Way shows only where and when it's dark enough, the moon is lit on the side facing the sun, and the horizon glows warm toward nearby towns.
- Clouds from the forecast drift across, and shooting stars streak away from a meteor shower's radiant while one is on. They come a few times more often than in life, so you see some; add `?meteors=many` to the link for a show.
- Tap the sky for the night hour by hour: how dark and how cloudy, when the moon is up, sunset, full dark, moonrise and moonset, the planets and where to look, meteor showers tonight and the next three with how bright the moon will be, and how dark the sky is where you are (its Bortle class).
- Settings: constellation lines, °F or °C, hide the words to leave only the sky, and keep the screen on.
- Starts on the Rogue Valley. Tap the place name to search any town in the world or use your location. To link straight to a spot, add its latitude and longitude: `mgilvryallen.github.io/night/#42.26,-122.81`. To see another moment, add a time: `?t=2026-12-14T23:00`.

## Put it on your phone

- **iPhone:** open the link in Safari, tap Share, then **Add to Home Screen**.
- **Android:** open it in Chrome, tap the menu, then **Install app** (or **Add to Home screen**).

It then opens like a regular app. The sky itself works offline; the cloud forecast shows the last one it loaded.

## Where the numbers come from

- **Sun, moon, planets and stars** are worked out on the phone, with nothing to look up: the sun from the standard low-precision formulas, the moon from the main terms of Meeus's lunar theory (seen from the ground, not the Earth's centre), the planets from JPL's [approximate orbital elements](https://ssd.jpl.nasa.gov/planets/approx_pos.html), and planet brightness from their distances and phase.
- **Stars, constellation lines and the Milky Way's outline** come from the Yale Bright Star Catalogue by way of Olaf Frohn's [d3-celestial](https://github.com/ofrohn/d3-celestial) (BSD licence, copy in `LICENSE-sky-data.txt`), packed into `sky-data.js`: about 5,000 stars to magnitude 6.
- **Town glow** is estimated from NASA's [Black Marble](https://earthobservatory.nasa.gov/features/NightLights) 2012 picture of the Earth's lights at night (public domain), averaged onto a tenth-of-a-degree grid in `lights.png`. The phone spreads each patch of light across the sky by distance, out to about 220 km, which gives the sky brightness overhead and the domes on the horizon. It's a rough estimate: a streetlight next door or a hill in the way isn't in it.
- **How bright the sky is** adds up twilight, moonlight (after Krisciunas and Schaefer) and town glow on top of a natural dark sky, then turns that into the faintest star you could see and counts the catalogue stars above the horizon brighter than that, dimmed near the horizon by the extra air.
- **Clouds, temperature and wind** come from [Open-Meteo](https://open-meteo.com/)'s free forecast (no key). High thin cloud counts for less than low cloud.
- **Meteor showers** follow the [International Meteor Organization](https://www.imo.net/resources/calendar/)'s calendar, by the sun's position so they work any year. Rates are for your sky: fewer when the radiant is low, the sky is bright or it's cloudy.
- **Place search** uses Open-Meteo's free geocoding, and the name for your own location comes from [OpenStreetMap](https://www.openstreetmap.org/copyright) through komoot's [Photon](https://photon.komoot.io) search.

## Make your own copy

Click **Use this template** on GitHub, change `DEFAULT_PLACE` in `index.html` to your own spot, then go to **Settings → Pages**, set the source to the `main` branch, and GitHub hosts it for free at `your-username.github.io/night/`. No build step.

Made by [M'Gilvry Allen](https://mgilvryallen.com).

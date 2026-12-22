# Openline 2.1 store delivery (App Store and Google Play)

Date: 22 December 2026. This replaces the previous delivery. App version: 2.1.x. Contents: listing text, screenshots, graphics, alt text and update checklists for both stores. The same files are in the ZIP, `openline-2.1-store-delivery.zip`.

## What changed in delivery 2.1

- Every screenshot and graphic is re-captured from the current designs: glass on iOS, Material 3 on Android.
- Phone sets now open on Home, "Your trips".
- iPad portrait and iPhone Duo open now show the glass tab bar, which the previous delivery had hidden.
- Screenshots are designed store frames with headlines, not plain captures.
- Screens are captured at each device's own shape, with no stretched frames or clipped edges.
- iPhone sets grew from 8 to 10 images (Home and Your eSIMs added). Android phone stays at 8.
- Google Play description now describes the Android design, not the iOS glass one.
- Demo dates moved to 2027. Delete any earlier screenshots already uploaded and use these.
- Check every image at https://brand.openline.com/review/ before uploading.

## What is new in the app (2.1)

- Redesigned app: glass look on iOS, Material 3 on Android.
- iPad and Android tablet layouts.
- More payment methods, guided activation, folders in My eSIMs.
- Help centre with Gary and a person, credits, orders, receipts and invoices.

## Screenshot sets at a glance

| Device | Store slot | ZIP folder | Size | Images | What to do |
|---|---|---|---|---|---|
| iPhone 6.9-inch | App Store, iPhone 6.9-inch | apple/screenshots/iphone-6.9in-1320x2868 | 1320 x 2868 | 10 | Upload |
| iPhone 6.3-inch | App Store, iPhone 6.3-inch | apple/screenshots/iphone-6.3in-1206x2622 | 1206 x 2622 | 10 | Upload, required |
| iPhone Duo, open | App Store, iPhone Duo | apple/screenshots/iphone-duo-open-2853x2007 | 2853 x 2007 | 8 | Upload if the build supports Duo |
| iPhone Duo, closed | App Store, iPhone Duo | apple/screenshots/iphone-duo-closed-1398x2034 | 1398 x 2034 | 10 | Alternative to the open set |
| iPad 13-inch, landscape | App Store, iPad 13-inch | apple/screenshots/ipad-13in-landscape-2752x2064 | 2752 x 2064 | 8 | Upload, required if the app runs on iPad |
| iPad 13-inch, portrait | App Store, iPad 13-inch | apple/screenshots/ipad-13in-portrait-2064x2752 | 2064 x 2752 | 8 | Alternative to landscape |
| Android phone | Google Play, Phone | google/screenshots/phone-1080x2340 | 1080 x 2340 | 8 | Upload |
| Android tablet | Google Play, 7-inch and 10-inch | google/screenshots/tablet-7in-and-10in-2560x1440 | 2560 x 1440 | 8 | Upload the same 8 files to both slots |

## Read first

1. All images come from the design prototypes at [openline-anims.fly.dev/delivery/glass-app](https://openline-anims.fly.dev/delivery/glass-app) and its [tablet page](https://openline-anims.fly.dev/delivery/glass-app/tablet), not from a release build. Each one is set in the Openline store layout: logo, headline, and the screen in a device shape (Google images have no hardware bezel). Before submitting, send release-build captures so they can be placed in the same layout. That remains a separate gate.
2. Prices are removed from every screenshot; pay bars show the plan instead. Plan labels read "Fixed usage" and "Unlimited usage". The demo identity is Alex Martin, alex@example.com, and demo dates fall in 2027.
3. Confirm against the shipped build: the "190+ countries" claim, iPad, iPhone Duo and tablet support, and the payment methods named in the text. They must match what the reviewer notes say. Reviewer notes are not part of this package.
4. The same files, with copy buttons and a tickable checklist, are on https://brand.openline.com/app (App Store) and https://brand.openline.com/app?store=google (Google Play). The visual review page is https://brand.openline.com/review/.
5. No comparative claims ("cheaper", "Tier-1") are used.

## Package map

```
openline-2.1-store-delivery/
  STORE-DELIVERY-2.1.md
  listing.json
  apple/
    listing.md
    graphics/  app-icon-1024.png, header.png, search.png, search-1920.png, universal.png, alternates/ (light variants)
    screenshots/
      iphone-6.9in-1320x2868/   10 images
      iphone-6.3in-1206x2622/   10 images
      iphone-duo-open-2853x2007/     8 images
      iphone-duo-closed-1398x2034/   10 images
      ipad-13in-landscape-2752x2064/   8 images
      ipad-13in-portrait-2064x2752/    8 images
  google/
    listing.md
    graphics/  feature-graphic-1024x500.png, app-icon-512.png, alternates/
    screenshots/
      phone-1080x2340/   8 images
      tablet-7in-and-10in-2560x1440/   8 images
      screenshot-alt-text.md
```

iPhone order (6.9, 6.3, Duo closed): 01 your trips, 02 explore countries, 03 choose plan type, 04 pick your data, 05 pay your way, 06 activation timing, 07 install eSIM, 08 track your data, 09 your eSIMs, 10 support with Gary. Android phone order: 01 your trips, 02 explore countries, 03 choose plan type, 04 pick your data, 05 pay your way, 06 install eSIM, 07 track your data, 08 support with Gary. Large-screen order (iPad, iPhone Duo open, Android tablet): 01 home, 02 explore, 03 choose plan type, 04 cart and payment, 05 after paying, 06 My eSIMs, 07 eSIM details, 08 support.

# Apple App Store

## Text fields (App Store Connect, version page)

### Name (27/30)

```
Openline: Travel eSIM Plans
```

### Subtitle (24/30)

```
Data plans for travelers
```

### Promotional text (146/170)

```
Travel eSIMs for 190+ countries. Choose Fixed usage or Unlimited usage, pay your way, install in minutes and get help from Gary or a person, 24/7.
```

### Keywords (88/100)

```
esim,travel,data,roaming,international,abroad,trip,vacation,hotspot,country,connectivity
```

### Description (1828/4000)

```
Heading abroad? Roaming charges from your home operator can catch you off guard. Openline gives you a separate travel eSIM for mobile data, so maps, messages and travel apps stay within reach.

Choose Fixed usage for a set data allowance or Unlimited usage for the days you need, where available. Browse countries and regions, compare plans and review the validity, fair-use and usage terms before you pay. Your plan starts when you activate it, not when you buy.

NEW IN OPENLINE 2.1
- A redesigned app with a glass look and a floating tab bar.
- iPad support, with a sidebar and a list-and-detail layout.
- More ways to pay: Apple Pay, cards, local payment methods and crypto.
- Guided activation: when to activate, where to install and a reminder before you fly.
- My eSIMs: check remaining data, top up, rename, organise in folders and replace a profile.
- Help centre: chat with Gary, Openline's assistant, or talk to a person, 24/7.
- Credits, invites, orders, receipts and invoices in one place.

Getting started is simple. Before you travel, turn off data roaming on your home SIM to help avoid unexpected charges. Install your Openline eSIM with the QR code or manual details, on a private Wi-Fi network: airports and public Wi-Fi often block eSIM downloads. At your destination, select Openline for mobile data, turn on data roaming for Openline and turn off automatic cellular data switching where available, so your device uses Openline as intended.

On compatible dual-SIM iPhones, your home SIM can stay active for calls and SMS. Your home operator's charges may still apply for those services.

Openline works with compatible unlocked eSIM-capable iPhones and iPads. Check the phone compatibility screen before you buy.

Questions? Reach our team any time via 24/7 live chat in the app or at openline.com/contact.
```

### What's New (471/4000)

```
Openline 2.1 is a new app.
- Redesigned with a glass look and a floating tab bar.
- Now on iPad, with a sidebar and a list-and-detail layout.
- More ways to pay, including Apple Pay, cards, local payment methods and crypto.
- Guided activation with timing advice, Wi-Fi guidance and an arrival reminder.
- My eSIMs: remaining data, top up, folders, rename and replace profile.
- Help centre with Gary and a person, 24/7.
- Credits, invites, orders, receipts and invoices.
```

## Screenshots: iPhone

Where: version page > App Previews and Screenshots > iPhone.

1. iPhone 6.9-inch: upload the 10 files in `iphone-6.9in-1320x2868`, in number order.
2. iPhone 6.3-inch: upload the 10 files in `iphone-6.3in-1206x2622`, in number order.

## Screenshots: iPhone Duo

Where: version page > App Previews and Screenshots > iPhone Duo.

| Set | Folder | Size | Use |
|---|---|---|---|
| Open, inner display, landscape | iphone-duo-open-2853x2007 | 2853 x 2007 | Recommended |
| Closed, outer display, portrait | iphone-duo-closed-1398x2034 | 1398 x 2034 | Alternative, or replace a few open images |

- Upload only if the 2.1 build runs properly on iPhone Duo. Uploading Duo screenshots adds a made-for-iPhone-Duo badge to the listing.
- Not required today. Apple requires them from April 2027 for apps built with the iOS 27.1 SDK or later ([Apple screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)).
- These are layout mockups. The prototype has no Duo design, so the open set is its iPad layout and the closed set is its iPhone layout, both at Duo sizes. Replace the screens with captures from the real build, in the same layout.

## Screenshots: iPad

Where: version page > App Previews and Screenshots > iPad.

| Set | Folder | Size | Use |
|---|---|---|---|
| iPad 13-inch, landscape | ipad-13in-landscape-2752x2064 | 2752 x 2064 | Recommended |
| iPad 13-inch, portrait | ipad-13in-portrait-2064x2752 | 2064 x 2752 | Alternative |

- Required if the app runs on iPad. Upload one orientation, 8 files, in number order.

Apple accepts 1 to 10 screenshots per size, PNG or JPEG, no transparency ([Apple screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)).

## Graphics

| File | Size | Use |
|---|---|---|
| app-icon-1024.png | 1024x1024 | App icon, part of the build |
| header.png | 3840x1646 | Product page header (optional, iOS 27 and later) |
| search.png | 3840x2560 | Search results (optional, iOS 27 and later) |
| universal.png | 5244x2950 | One file for both, instead of header.png and search.png |
| search-1920.png | 1920x1280 | Spare, minimum search size |

Where: version page > Product Page Information > Header and Search Results. Check the crop in the App Store Connect preview before saving ([Apple creative asset specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications)).

Light variants are in `alternates/`.

## Upload steps

1. App Store Connect > Apps > Openline (existing record). Create version 2.1.
2. Paste Promotional text, Description, Keywords and What's New. Name and Subtitle are under App Information.
3. Upload the iPhone, iPhone Duo and iPad sets as described above.
4. Upload the header and search graphics.
5. Attach the 2.1 build. Check App Privacy, age rating and App Review information, then submit.

## Apple update checklist

- Legal entity: Openline EOOD
- Account holder: Paul Fleury
- Privacy policy URL: https://openline.com/privacy
- Support URL: https://openline.com/contact
- Account deletion path: once logged in, head to "Settings" (or "Me"), then "Privacy & data", then "Delete account".
- Version: 2.1.x. Support email: ask@openline.com. Storefronts: unchanged.
- To provide: build number, deletion URL, age rating answers.
- Release-build captures replace the prototype screens inside the same layout.

# Google Play

## Text fields (Main store listing)

### App name (26/30)

```
Openline: Travel eSIM Data
```

### Short description (77/80)

```
Travel eSIM data for 190+ countries. Install in minutes. 24/7 live chat help.
```

### Full description (1862/4000)

```
Heading abroad? Roaming charges from your home operator can catch you off guard. Openline gives you a separate travel eSIM for mobile data, so maps, messages and travel apps stay within reach.

Choose Fixed usage for a set data allowance or Unlimited usage for the days you need, where available. Browse countries and regions, compare plans and review the validity, fair-use and usage terms before you pay. Your plan starts when you activate it, not when you buy.

NEW IN OPENLINE 2.1
- A redesigned app with Material 3 and a bottom navigation bar.
- Tablet layouts for large screens, with a navigation rail and a list-and-detail view.
- More ways to pay: Google Pay, cards, local payment methods and crypto.
- Guided activation: when to activate, where to install and a reminder before you fly.
- My eSIMs: check remaining data, top up, rename, organise in folders and replace a profile.
- Help centre: chat with Gary, Openline's assistant, or talk to a person, 24/7.
- Credits, invites, orders, receipts and invoices in one place.

Getting started is simple. Before you travel, turn off data roaming on your home SIM to help avoid unexpected charges. Install your Openline eSIM with the QR code or manual details, on a private Wi-Fi network: airports and public Wi-Fi often block eSIM downloads. At your destination, select Openline for mobile data, turn on data roaming for Openline and turn off automatic mobile data switching where available, so your device uses Openline as intended.

On compatible dual-SIM Android devices, your home SIM can stay active for calls and SMS. Your home operator's charges may still apply for those services.

Openline works with compatible unlocked eSIM-capable Android devices. Check the phone compatibility screen before you buy.

Questions? Reach our team any time via 24/7 live chat in the app or at openline.com/contact.
```

### What's new (451/500)

```
Openline 2.1 is a new app.
- Redesigned with Material 3 and a bottom navigation bar.
- Tablet layouts for large screens.
- More ways to pay, including Google Pay, cards, local payment methods and crypto.
- Guided activation with timing advice, Wi-Fi guidance and an arrival reminder.
- My eSIMs: remaining data, top up, folders, rename and replace profile.
- Help centre with Gary and a person, 24/7.
- Credits, invites, orders, receipts and invoices.
```

## Graphics and screenshots: Android phone and tablet

| Asset | File | Size | Rule |
|---|---|---|---|
| App icon | app-icon-512.png | 512x512 | 32-bit PNG with alpha (converted to RGBA) |
| Feature graphic | feature-graphic-1024x500.png | 1024x500 | Required |
| Phone screenshots | phone-1080x2340 | 1080x2340 | 2 to 8, each side 320 to 3840 px. This set has 8. |
| Tablet screenshots | tablet-7in-and-10in-2560x1440 | 2560x1440 | At least 4 for each of 7-inch and 10-inch. One set serves both. |

Rules per [Google Play asset guidance](https://support.google.com/googleplay/android-developer/answer/9866151). Alt text for each image is in `google/screenshots/screenshot-alt-text.md`.

## Upload steps

1. Play Console, Openline, Grow, Store presence, Main store listing.
2. Paste the short and full descriptions. Upload icon, feature graphic, phone and tablet screenshots.
3. In the release, paste What's new into the release notes for 2.1.
4. Check Data safety, content rating and ads declaration, then roll out.

## Google update checklist

- Developer account: Openline EOOD, held by Paul Fleury
- Privacy policy URL: https://openline.com/privacy
- Support: https://openline.com/contact
- Account deletion path: as above. Also provide the deletion URL.
- Package name: com.openline.esim
- Version name: 2.1.x. Support email: ask@openline.com. Countries: unchanged.
- To provide: version code, deletion URL, ads yes or no, age groups.
- Release-build captures replace the prototype screens inside the same layout.

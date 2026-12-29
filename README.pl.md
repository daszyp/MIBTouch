**[Zobacz MIBTouch w akcji ↗](https://daszyp.github.io/MIBTouch/?lang=pl)**　 ·　 [English](README.md)

[Napisz do mnie · daszyp@icloud.com](mailto:daszyp@icloud.com)　 ·　 [☕ Postaw mi kawę](https://buycoffee.to/dawid_sz)

# Keep the dial. Touch the map.

Z poliftu wziąłem to, czego brakowało mi w moim Audi A4 B9. **Oryginalny ekran 10,1″ z dotykiem w Apple CarPlay i Android Auto.** Zostawiłem to, co lubię najbardziej. Pokrętło, przyciski i fabryczne MMI.

[Sprawdź, czy pasuje do Twojego Audi](https://daszyp.github.io/MIBTouch/?lang=pl#fit)　 ·　 [Zobacz oba systemy](#za-kierownicą)

> W aucie z filmów mam też mod odblokowujący CarPlay na Virtual Cockpit. Zgodność Twojego zestawu sprawdzam przed instalacją.

> ⚠️ **Ważne ograniczenie: mody i ich aktualizacje.** Masz albo chcesz wgrać mod odblokowujący CarPlay lub Android Auto na Virtual Cockpit? Przed instalacją napisz, jaki i w jakiej wersji. Nie każdy mod i nie każda wersja są obsługiwane. Przed wgraniem lub aktualizacją takiego moda odinstaluj dotyk MIBTouch. Nowsza wersja moda może wyłączyć dotyk i wymagać aktualizacji MIBTouch.

![Powiększanie i przesuwanie mapy w CarPlay w Audi A4 B9](media/map.webp)

*Audi A4 allroad, 2017. Tak działa mapa w moim aucie.*

## Po co mi dotyk, skoro tak lubię pokrętło?

Spróbuj wpisać „Warszawa” pokrętłem. A potem spróbuj zmienić tryb Audi drive select, kiedy ręka już leży na tunelu i pod palcami czujesz każde kliknięcie.

Właśnie dlatego przez kilka miesięcy pracowałem nad MIBTouch. Chciałem móc wybrać cel palcem, a po powrocie do menu Audi obsługiwać wszystko z pamięci. **Fabryczne menu MMI nadal działa na pokrętło.**

## Za kierownicą

![Wpisywanie celu w CarPlay i sterowanie muzyką w Android Auto](media/demo.webp)

| [▶ Apple CarPlay · 5 s](media/carplay.mp4) | [▶ Android Auto · 7 s](media/android-auto.mp4) |
|:---:|:---:|
| [![Klawiatura Map Google w CarPlay](media/carplay.jpg)](media/carplay.mp4) | [![Sterowanie Spotify w Android Auto](media/android-auto.jpg)](media/android-auto.mp4) |
| Wpisujesz cel bezpośrednio na ekranie. | Dotykasz pauzy w Spotify. |

## Czy to zadziała u mnie?

Sam rocznik nie wystarczy. Tak wygląda konfiguracja auta z nagrań.

| | Sprawdzona konfiguracja |
|:--|:--|
| Auto | Audi A4 allroad B9, 2017, kierownica po lewej |
| Fabryczne wyposażenie | Ekran 8,3″, MMI Navigation plus, Audi smartphone interface |
| Wersja MMI | `MHI2Q_ER_AUG22_P5092` · MU 1329 |
| CarPlay | Z modem odblokowującym go na Virtual Cockpit |
| Nowy ekran | OEM Audi 10,1″ |

Zostawiasz swoją jednostkę MMI. Potrzebujesz ekranu dotykowego oraz pasujących mocowań i listew. Fabryczny ekran 8,3″ nie wykrywa dotyku. MIBTouch nie aktywuje CarPlay ani Android Auto w aucie, które ich nie ma.

Masz inny soft, kierownicę po prawej, A5 albo Q5? Takie konfiguracje zbieram osobno.

Testy instalatora trwają. W repozytorium znajdziesz prezentację projektu, bez plików do wgrania do MMI.

**[Zapytaj o swoje Audi ↗](https://daszyp.github.io/MIBTouch/?lang=pl#fit)** · Bez konta GitHub. Wiadomość wysyłasz prywatnie.

## FAQ

**Z jakim ryzykiem wiąże się przeróbka?**

Żeby uruchomić dotyk, trzeba zmienić oprogramowanie jednostki MMI. Jeśli zapis się nie powiedzie albo zostanie przerwany, radio może przestać działać i wymagać naprawy w serwisie. Sam formularz przygotowuje tylko wiadomość i nie łączy się z autem.

## Podziękowania

Dzięki za pomoc przy MIBTouch! LuKa za dodatek do CarPlay, Hightower za sposób wymiany ekranu, a Illia za pomysł z kartą SD i testy na ławce.

*Niezależny projekt daszyp. Bez powiązań z Audi, Apple ani Google.*

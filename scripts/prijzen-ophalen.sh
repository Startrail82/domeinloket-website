#!/bin/sh
# Haalt de prijzen uit de app op en zet ze als prijzen.json in de webroot van de website.
# Bedoeld voor een nachtelijke cron op de hosting. Gebruik:
#   prijzen-ophalen.sh <webroot> [feed-url]
# Bij een fout blijft het vorige prijzen.json gewoon staan (de site toont dan de laatst bekende prijzen).
# Enkel ASCII, zodat het script overal draait.

set -eu

WEBROOT="${1:-}"
URL="${2:-https://app.domeinloket.be/api/public/v1/prijzen}"

if [ -z "$WEBROOT" ] || [ ! -d "$WEBROOT" ]; then
  echo "Gebruik: $0 <webroot> [feed-url]" >&2
  exit 2
fi

TMP="$(mktemp "$WEBROOT/.prijzen.XXXXXX")"
trap 'rm -f "$TMP"' EXIT

echo "Prijzen ophalen bij $URL"
curl --fail --silent --show-error --max-time 30 -H 'Accept: application/json' -o "$TMP" "$URL"

# Eenvoudige controle: het antwoord moet een lijst met extensies bevatten.
if ! grep -q '"tlds":\[{' "$TMP"; then
  echo "Antwoord bevat geen extensies, prijzen.json blijft ongewijzigd." >&2
  exit 1
fi

chmod 644 "$TMP"
mv "$TMP" "$WEBROOT/prijzen.json"
trap - EXIT
echo "Klaar: $WEBROOT/prijzen.json bijgewerkt."

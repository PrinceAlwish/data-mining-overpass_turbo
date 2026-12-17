
[out:json][timeout:180];

// FDB - Facility Database
// Study area: Kiambu County, Kenya

// 1. Identify Kiambu County boundary
{{geocodeArea:Kiambu County, Kenya}}->.kiambu;

// 2. Retrieve generalized electricity facility categories
(
  nwr["power"="plant"](area.kiambu);
  nwr["power"="generator"](area.kiambu);
  nwr["power"="substation"](area.kiambu);
  nwr["power"="transformer"](area.kiambu);
  nwr["power"="terminal"](area.kiambu);
  nwr["power"="portal"](area.kiambu);
  nwr["power"="street_lamp"](area.kiambu);
);

// 3. Return tagged feature records
out tags center;

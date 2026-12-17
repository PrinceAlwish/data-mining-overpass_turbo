
[out:json][timeout:180];

// Define Kiambu County boundary
{{geocodeArea:Kiambu County, Kenya}}->.searchArea;

// 1. High-voltage transmission lines
way["power"="line"](area.searchArea)->.highVoltage;

// 2. Distribution lines
way["power"="minor_line"](area.searchArea)->.distribution;

// 3. Underground cables
way["power"="cable"](area.searchArea)->.underground;

// 4. Transmission towers
node["power"="tower"](area.searchArea)->.towers;

// 5. Utility poles
node["power"="pole"](area.searchArea)->.poles;

// Combine all results
(
  .highVoltage;
  .distribution;
  .underground;
  .towers;
  .poles;
);

out body;
>;
out skel qt;

const d = require("./app/data.ts");
const { chromium } = require("playwright");
const rows = (items) =>
  items
    .map(
      ([name, ...info]) =>
        "<p><b>" + name + "</b> &nbsp; " + info.join(" · ") + "</p>",
    )
    .join("");
const works = (items) =>
  items
    .map(
      (w) =>
        "<p><b>" +
        w.name +
        "</b> — " +
        w.role +
        "<br>" +
        w.summary +
        "<br><em>" +
        w.stack +
        "</em></p>",
    )
    .join("");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  const p = await b.newPage();
  await p.setContent(
    "<style>@page{size:A4;margin:17mm}body{font:10pt/1.4 Arial;color:#222}h1{font-size:28pt;margin:0}h2{border-bottom:2px solid #f97316;font-size:15pt;margin:16px 0 5px}p{margin:8px 0}em{color:#555}</style><h1>Madina Akbari</h1>Dhaka, Bangladesh · " +
      d.social.email +
      " · " +
      d.social.github +
      "<p>" +
      d.intro +
      "</p><h2>Education</h2>" +
      rows(d.education) +
      "<h2>Research</h2>" +
      works(d.research) +
      "<h2>Experience</h2>" +
      rows(d.experience) +
      "<h2>Technical skills</h2>" +
      rows(d.skills) +
      '<h2 style="break-before:page">Selected projects</h2>' +
      works(d.projects) +
      "<h2>Leadership</h2>" +
      rows(d.leadership) +
      "<h2>Honors</h2>" +
      rows(d.honors) +
      "<h2>Languages</h2>" +
      d.languages.join(" · "),
  );
  const pdf = await p.pdf({
    path: "public/Madina_Akbari_CV.pdf",
    preferCSSPageSize: true,
  });
  console.log(
    "pages",
    pdf.toString("latin1").match(/\/Type \/Page\b/g)?.length,
  );
  await b.close();
})();

const digitalImages = [
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.4&permmsgid=msg-a:r4021851222619800142&th=19eb9738c3942624&view=fimg&disp=thd&attbid=ANGjdJ9XK6zGkoG0xvY09daZVMbdLTYA4xHjh0G-iJq95RfVducsqb2CTuBEBIRTc_s5IauiXOxSxXzWihcUh5Fx4jnUAgx6CMHUm6TrP5bd56tzcXKuzkZ9jp5d93I&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.3&permmsgid=msg-a:r4021851222619800142&th=19eb9738c3942624&view=fimg&disp=thd&attbid=ANGjdJ9aYjZRh0RQqXGBFebzFTnxMrZXImnaH0N95CmujhghZV8g2QAjdr_bzWgcrWE_-4YTfrpuh3nmo_4GUyi3GzrHDkaqntDehO_u-T9lUUboD9WnyxNXH0bUPU0&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.2&permmsgid=msg-a:r4021851222619800142&th=19eb9738c3942624&view=fimg&disp=thd&attbid=ANGjdJ88kBC8Q5mS3nJ0DTvosXDi9VBfc8mIcT1m7JEEx-UaoROu_M63uQIQkmRplGS4pPFHcLsPxou4V84SHAxzry9HAxoSHTnxX-9Ih-ZbVZGkY_CLZTaq_ABd4MY&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.1&permmsgid=msg-a:r4021851222619800142&th=19eb9738c3942624&view=fimg&disp=thd&attbid=ANGjdJ9MKF7dN4ckJL9lRmaSze4p6m7gZYXQ5oda9nCEAmCZzuzJ6lXQqu_U4mNdX9SccgQ5XY1eopejUicUs_YnaDteQ8aZ0Cuv0RJMG8BPehOgI0luuG_VqyW5cMw&ats=2524608000000&sz=w2560-h1398&auditContext=forDisplay",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.6&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqa91t625&disp=thd&attbid=ANGjdJ-GFql7r69td_DI9AoL10ezzwDGI3_XbMNENcKx8w6F0-vWVc3y4MdkQCPKn-If3PF_TDJ-UZHuWY2RhzlLzhgnl5BGfO6O0qQlTrUBfSo4DgGWgoevPLJXKpg&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.5&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqa91t5h4&disp=thd&attbid=ANGjdJ91rCzfkFX5fqrj_BXwygnQAR6i5dq8gHjfeLNHzlYWODdrxVH7MO3zOZm0H9mbIQewZgPxLXWr30Wxs9TsGYyx0RWAaID6f-Xqqy7olzokH_8Uwy4FDN6UjqI&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.10&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbeb83m9&disp=thd&attbid=ANGjdJ_-mWkJzk48DmhNCXFnLK78XHxKqmqoc7uC51yuK5bOErZf-suMKndPGv3LsMgc1O7enQE4rrYHZLpgzAvCFPkw0qbxSc0fRZc0zc1Id3kGLWtL7TP2Sr9B0nQ&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.11&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbeb84b10&disp=thd&attbid=ANGjdJ-7kloE5NevG_Zl6kifj1XipA4RWfRveNtGmFOMv2FUZpn9C5G82AlWSiPwSIyK6arpaxsi_RC7NA4LFsqIorK0h2WJ3tguIPbijYz4-aeHvMhC0XWj_nuXwB8&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.12&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbeb85011&disp=thd&attbid=ANGjdJ9DG1Fg2B65ASGrFsZ8n7Toi3r3HHCsfVJSUc_qiPWIcvULLRXXxlwNeQBb0x8KfWTDXhfg-Zfps0aj0_dTd9EqiJeXYmcEY4PUg26W9zWuUpf7hifZ6xPU590&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.7&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbeb80s6&disp=thd&attbid=ANGjdJ_fWWJpM41CIeT8OVB9KMh6Tx3jYlkmgVzDc6tq_aQvaa731wp5Hg2b2qE9W6ipsW7p9X4O4sxKfBOHK6bF03H5V_L4v-ySGclOkHUZXO8VBQcOmwKKzKRgetw&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
]

const printImages = [
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.13&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbebkp113&disp=thd&attbid=ANGjdJ9hhDwJpTexT44mrP_8qdDkTSUQnAQGXPWkI1rgd1BhlXRjPwtaELLSTUUARY1TZnjscP_Vlb5RoLWGFNa-xW27OM7CkWG17bddy1s7Ei-0SAS0YxukYr2RGHE&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.17&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbebkp914&disp=thd&attbid=ANGjdJ9iMAenZy8X59ul4wvFUdx0zP5nGujpDZxLz4iGJSf_XWjRC57k85XqEut5LAQnyJfhF9E0DSUtzdNAeADyHlGaUI21N9r7pqM9d1sNMFvzkg2Bo5Cb1hqFswI&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.21&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbecaj220&disp=thd&attbid=ANGjdJ84PcOvsYm_DDiJAChbODd7xUlGIfFM6G2Brs6iJQxCs0sURdt-vTxxPr-gwxscik_a7vGMR5rwpHdnzc34nZdZorgN_qyDaD_ZzPjYuVSsWn5chVNXhJENHYQ&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.19&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbecaiw19&disp=thd&attbid=ANGjdJ_UiXIqNA6fnMsEi6ex9UbZwGW699VeSGyNYXYxWVirX-uNf305HIp3e-YP_XW201UKgygP2te9QVEsq9zL0H5rDnwvGas0xukDeQCm36tamt5ZM0UCL1cxTTM&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.20&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbecaio18&disp=thd&attbid=ANGjdJ_MOafDJJfDUEQW9d_VSWMwDuhkFHuzqlF44XsQiQgcOAK6cB78FY1mQoc-2vfjZs32Y3b_UkLgUUfQChZqQUrVjnnxhx153n-kud6bOlR40k4h1QgddFLfdIg&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.22&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbecaj921&disp=thd&attbid=ANGjdJ8HzrgOguipz861l5G-ZO21zn-WV-baQ4U26LXU2d-OUrugcCBnRxXe6ZS0f57aNys6xIxHeSHE6zfmiKHNnEd5JAcemG9tl9grk1KElCUmo4W_ROJYgZaOT8Y&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.16&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbebkpe15&disp=thd&attbid=ANGjdJ-9DOEbcJsuEqTcyqwKTfHCcYtuSW1MB-bH4JHzb2fyR3mUPfi4vnTmQudWw0GmOhAULetkt7-WHIzbRZ-g5NcukR_W-O-oRDgYAtF2HvBm5u1fdP-6mxD0lz0&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.15&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbebkpk16&disp=thd&attbid=ANGjdJ8hlK2mLARMuEwGY1eWGHzzpq7l90a9U8YlSTjWJ0KNhqwgTKabEUa0LMFkui0KI_aDMBvSVhcAaNAku0BoE8bu7xVnIqPzqdrxh-Ul1YpV21KhqxNoAXJPFBc&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.18&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbebkpp17&disp=thd&attbid=ANGjdJ9Cdi088Dp42j-KddM2qkRoJRJ52lA1RJMB-i8NV1VG6mOLupN1xAORzjEpyMOzwmsVjBIUC4ia2QUAcjPDFZwoxj5ceSwaITacGJ_lxokgvXBXbgjkO9RKZT4&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
    "https://mail.google.com/mail/u/1/?ui=2&ik=798105db09&attid=0.14&permmsgid=msg-a:r9159264943059892412&th=19ebd95c78e61ff9&view=fimg&realattid=ii_mqbebkop12&disp=thd&attbid=ANGjdJ-c4Sin8XHi4-njuz9cmPQAztJuWwGdyutgfEaw3iy-Pyk6wdjM91kEfKorf0mrAyfo_DEnMEk6K1auXMfZIy3Cd33Otvhsu7oZP-fV2PUHDGFuA1tVNQUcYJA&ats=2524608000000&sz=w2560-h1398&auditContext=prefetch",
]

let currentIndex = 0;

const imageElement = document.getElementById("img-file");
const nextButtonDigital = document.getElementById("nextDigital");
const prevButtonDigital = document.getElementById("prevDigital");
const nextButtonPrint = document.getElementById("nextPrint");
const prevButtonPrint = document.getElementById("prevPrint");


// file-selection buttons
const bme1Button = document.getElementById("cardBME1");

bme1Button.addEventListener("click", () => {
  currentIndex=0
  imageElement.src = digitalImages[currentIndex];
  nextButtonDigital.hidden = false;
  prevButtonDigital.hidden = false;
  nextButtonPrint.hidden = true;
  prevButtonPrint.hidden = true;
    nextButtonDigital.disabled = false;
    prevButtonDigital.disabled = true;
  printVer.disabled = false;
  digitalVer.disabled = true;
});

const bme2Button = document.getElementById("cardBME2");

bme2Button.addEventListener("click", () => {
  currentIndex=2
  imageElement.src = digitalImages[currentIndex];
  nextButtonDigital.hidden = false;
  prevButtonDigital.hidden = false;
  nextButtonPrint.hidden = true;
  prevButtonPrint.hidden = true;
    nextButtonDigital.disabled = false;
    prevButtonDigital.disabled = true;
  printVer.disabled = false;
  digitalVer.disabled = true;
});


// next and previous pages buttons
nextButtonDigital.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % digitalImages.length;
  imageElement.src = digitalImages[currentIndex];
  nextButtonDigital.disabled = true;
  prevButtonDigital.disabled = false;
});

prevButtonDigital.addEventListener("click", () => {
  currentIndex = (currentIndex - 1) % digitalImages.length;
  imageElement.src = digitalImages[currentIndex];
  nextButtonDigital.disabled = false;
  prevButtonDigital.disabled = true;
});

nextButtonPrint.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % printImages.length;
  imageElement.src = printImages[currentIndex];
  nextButtonPrint.disabled = true;
  prevButtonPrint.disabled = false;
});

prevButtonPrint.addEventListener("click", () => {
  currentIndex = (currentIndex - 1) % printImages.length;
  imageElement.src = printImages[currentIndex];
  nextButtonPrint.disabled = false;
  prevButtonPrint.disabled = true;
});


// digital and print version buttons
const printVer = document.getElementById("print-version");
const digitalVer = document.getElementById("digital-version");
const digitalBtn = document.getElementsByClassName("Digital-Btn")
const printBtn = document.getElementsByClassName("Print-Btn")

printVer.addEventListener("click", () => {
  imageElement.src = printImages[currentIndex];
  digitalVer.disabled = false;
  printVer.disabled = true;
  nextButtonDigital.hidden = true;
  prevButtonDigital.hidden = true;
    nextButtonPrint.hidden = false;
    prevButtonPrint.hidden = false;
  if (currentIndex = 0,2,4,6,8) {
    nextButtonPrint.disabled = false;
    prevButtonPrint.disabled = true;
  } else {
    nextButtonPrint.disabled = true;
    prevButtonPrint.disabled = false;
  }
  
});

digitalVer.addEventListener("click", () => {
  imageElement.src = digitalImages[currentIndex];
  digitalVer.disabled = true;
  printVer.disabled = false;
  nextButtonPrint.hidden = true;
  prevButtonPrint.hidden = true;
    nextButtonDigital.hidden = false;
    prevButtonDigital.hidden = false;
  if (currentIndex = 0,2,4,6,8) {
    nextButtonDigital.disabled = false;
    prevButtonDigital.disabled = true;
  } else {
    nextButtonDigital.disabled = true;
    prevButtonDigital.disabled = false;
  }
});
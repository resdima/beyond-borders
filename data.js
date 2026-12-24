// All facts with their sources. Checked 2026-12-24. Every number must be called and confirmed by a person before launch.
window.CHECKED='2026-12-24';
// name: [file, crop focus, 1 = AI image (shows a label)]. Use 0 only for a real photo with written consent.
window.PHOTOS={
learn:['photos/learn.jpg','50% 20%',1],
business:['photos/business.jpg','55% 25%',1],
career:['photos/career.jpg','52% 33%',1],
protection:['photos/protection.jpg','52% 75%',1],
story1:['photos/story1.jpg','55% 22%',1],
story2:['photos/story2.jpg','50% 20%',1],
story3:['photos/story3.jpg','50% 25%',1]
};
const UK=c=>['GOV.UK','https://www.gov.uk/foreign-travel-advice/'+c+'/getting-help'];
window.HELP={
KGZ:{e:[['police','102'],['amb','103'],['resc','112']],es:UK('kyrgyzstan'),
 h:[['hl','117','',['24.kg','https://24.kg/english/181018_Kyrgyzstan_creates_helpline_for_domestic_violence_victims']],
    ['cc','+996 312 316 466','monfri 10:00–17:00',['sezim.org','https://sezim.org/'],'Sezim, Bishkek']],note:'kgn'},
KAZ:{e:[['police','102'],['amb','103'],['resc','112']],es:UK('kazakhstan'),
 h:[['hl','111','24/7',['gov.kz','https://www.gov.kz/situations/677/intro?lang=ru']],
    ['hl150','150','24/7',['UNFPA','https://kazakhstan.unfpa.org/sites/default/files/pub-pdf/COVID-19%20GBV%20%281%29%20%2811%29%20%281%29.pdf']]]},
UZB:{e:[['police','102'],['amb','103'],['resc','112']],es:UK('uzbekistan'),
 h:[['hl','1146','',['gov.uz','https://gov.uz/oz/advice/589/document/2348']]]},
TJK:{e:[['police','02 / 102'],['amb','03 / 103']],lm:1,es:UK('tajikistan'),
 h:[['hl','+992 37 221 40 30','monfri 8:00–17:00, sat 8:00–12:00',['Narodnaya gazeta','https://narodnaya.tj/2026/02/12/kontaktnyj-centr-protiv-nasilija-podderzhka-stala-dostupnee/']]],note:'tjn'},
TKM:{e:[['police','02 / 002'],['amb','03 / 003']],lm:1,es:UK('turkmenistan'),
 h:[['hf','+993 12 229389','monfri 8:00–20:00',['UNFPA','https://turkmenistan.unfpa.org/en/node/67700'],'Keyik Okara, Ashgabat'],
    ['hf','+993 422 32229','monfri 9:00–21:00',['UNFPA','https://turkmenistan.unfpa.org/en/node/67700'],'Beyik Eyyam, Turkmenabat']]},
AFG:{e:[['police','119'],['amb','']],es:UK('afghanistan'),
 h:[['info','410','',['UNHCR','https://help.unhcr.org/afghanistan/contact/'],'Awaaz']],note:'afn'}
};
window.LAWS={
KGZ:['law1','«Об охране и защите от семейного насилия», № 63, 27.04.2017','https://www.refworld.org/legal/legislation/natlegbod/2017/150141?lang=ru'],
KAZ:['law1','«О профилактике бытового насилия», № 214-IV, 04.12.2009','https://adilet.zan.kz/rus/docs/Z090000214_'],
UZB:['law1','«Xotin-qizlarni tazyiq va zoʻravonlikdan himoya qilish toʻgʻrisida», OʻRQ-561, 02.09.2019','https://lex.uz/uz/docs/-4494709'],
TJK:['law1','«О предупреждении насилия в семье», № 954, 19.03.2013','https://prg.kz/m/amp/document/31374104'],
TKM:['law2','CEDAW/C/TKM/CO/6, 20.02.2024','https://digitallibrary.un.org/record/4040903/files/CEDAW_C_TKM_CO_6-EN.pdf'],
AFG:['law3','UN Women, Afghanistan, EVAW law','https://open.unwomen.org/en/our-reach/AF/XM-DAC-41146-AFG_D_3.4?year=2021']
};
window.CC=['KAZ','KGZ','UZB','TJK','TKM','AFG'];
// World Bank API, latest value per country
window.STATS={
1:{w:{KAZ:62.65,KGZ:44.14,UZB:41.18,TJK:21.90,TKM:38.24,AFG:5.09},m:{KAZ:73.37,KGZ:71.40,UZB:73.93,TJK:55.78,TKM:46.10,AFG:69.76},s:'https://data.worldbank.org/indicator/SL.TLF.CACT.FE.ZS'},
2:{w:{KAZ:18.37,KGZ:33.33,UZB:38,TJK:28.57,TKM:25.6,AFG:27.02},y:{AFG:2021},s:'https://data.worldbank.org/indicator/SG.GEN.PARL.ZS'},
3:{w:{KAZ:53.72,KGZ:62.67,UZB:64.93,TJK:34.68,TKM:22.11,AFG:5.94},y:{AFG:2020,TJK:2024},s:'https://data.worldbank.org/indicator/SE.TER.ENRR.FE'}
};
window.OPPS=[
['osch','Erasmus Mundus Joint Masters','o1',CC,'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en'],
['osch','OSCE Academy in Bishkek','o2',CC,'https://osce-academy.net/call-for-applications/'],
['osch','Chevening','o3',['KAZ','KGZ','UZB','TKM'],'https://www.chevening.org/scholarships/'],
['ofin',"Cartier Women's Initiative",'o4',CC,'https://www.cartierwomensinitiative.com/awards'],
['ofin','EBRD Women in Business','o5',['KAZ','KGZ','UZB','TJK'],'https://www.ebrd.com/women-in-business.html'],
['owork','UN Online Volunteering','o6',CC,'https://www.unv.org/become-online-volunteer','unpaid'],
['owork','UN Women internships','o7',CC,'https://www.unwomen.org/en/about-us/employment/internship-programme','stip']
];
window.LIB=[['Khan Academy','lib1','https://www.khanacademy.org/'],['LearnEnglish, British Council','lib2','https://learnenglish.britishcouncil.org/'],['GCFGlobal','lib3','https://edu.gcfglobal.org/en/']];

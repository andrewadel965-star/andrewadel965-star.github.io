/* Shrimp Zone menu data.
   To add a photo: put the file in img/ and set img:"img/name.webp" on the item.
   Tray items: [ingredient key, quantity, unit]  unit: "k" = kg, "p" = pieces, "" = none.
   Prices in EGP, VAT included.
   Optional on an offer: serves:"4-6" (people), until:"2026-12-31" (the offer hides itself after this day).
   Optional on a branch, after the address: hours Arabic, hours English, Google Maps link. */
window.SZ = {
ing: {
  bf:{ar:"جمبري بترفلاي",en:"Butterfly shrimp",ph:"img/i-bf.webp",i:"shrimp",c:"#EFA23F"},
  gr:{ar:"جمبري مشوي",en:"Grilled shrimp",ph:"img/i-gr.webp",i:"shrimp",c:"#E0561C"},
  ht:{ar:"جمبري راس وديل كرسبي",en:"Crispy head & tail shrimp",ph:"img/i-ht.webp",i:"shrimp",c:"#C98A2E"},
  fr:{ar:"جمبري مقلي",en:"Fried shrimp",ph:"img/i-fr.webp",i:"shrimp",c:"#E6B24C"},
  dy:{ar:"جمبري ديناميت",en:"Dynamite shrimp",i:"shrimp",c:"#F07A3A"},
  bt:{ar:"جمبري زبدة",en:"Butter shrimp",i:"shrimp",c:"#F2B640"},
  ax:{ar:"جمبري اسكندراني",en:"Alexandrian shrimp",i:"shrimp",c:"#C8401A"},
  sh:{ar:"جمبري",en:"Shrimp",ph:"img/i-gr.webp",i:"shrimp",c:"#E0561C"},
  fl:{ar:"فيليه كرسبي",en:"Crispy fillet",ph:"img/i-fl.webp",i:"fillet",c:"#D9A24A"},
  fts:{ar:"فيليه كرسبي بصوص التارتار",en:"Crispy fillet, tartar sauce",ph:"img/i-fl.webp",i:"fillet",c:"#D9A24A"},
  ft:{ar:"فيليه تارتار",en:"Fillet tartar",ph:"img/i-fl.webp",i:"fillet",c:"#E3B663"},
  mu:{ar:"بلح بحر",en:"Mussels",ph:"img/i-mu.webp",i:"mussel",c:"#24323A"},
  cb:{ar:"كابوريا",en:"Crab",ph:"img/i-cb.webp",i:"crab",c:"#D8431B"},
  ca:{ar:"كابوريا اسكندراني",en:"Alexandrian crab",ph:"img/i-cb.webp",i:"crab",c:"#C23A16"},
  lb:{ar:"استاكوزا",en:"Lobster",ph:"img/i-lb.webp",i:"lobster",c:"#D33A1A"},
  lj:{ar:"استاكوزا جامبو",en:"Jumbo lobster",ph:"img/i-lb.webp",i:"lobster",c:"#C0301A"},
  sq:{ar:"سبيط كرسبي",en:"Crispy calamari",i:"rings",c:"#DDB060"},
  se:{ar:"بيض سبيط",en:"Squid roe",i:"roe",c:"#F0D9A8"},
  seg:{ar:"بيض سبيط مشوي",en:"Grilled squid roe",i:"roe",c:"#E9C27E"},
  ro:{ar:"بطارخ مشوي",en:"Grilled bottarga",i:"roe",c:"#C9772E"},
  tw:{ar:"طاجن الوحش",en:"El Wahsh tagine",ph:"img/i-tw.webp",i:"tagine",c:"#A9532A"},
  tq:{ar:"طاجن القنبلة",en:"El Qonbela tagine",i:"tagine",c:"#9C4422"},
  ts:{ar:"طاجن الشيف أبو جوليا",en:"Chef Abu Julia tagine",ph:"img/i-ts.webp",i:"tagine",c:"#B5482A"},
  ri:{ar:"أرز صيادية",en:"Sayadeya rice",i:"rice",c:"#B9853F"},
  ss:{ar:"شرمب شوت",en:"Shrimp shot",i:"shot",c:"#E0561C"},
  tc:{ar:"توت كوليسترول",en:"Toot cholesterol",i:"roe",c:"#E58A3A"}
},
cats: [
 {id:"offers",ar:"العروض",en:"Offers",i:"star",kind:"tray",note:true},
 {id:"mini",ar:"ميني صواني",en:"Mini trays",i:"shrimp",kind:"tray"},
 {id:"trays",ar:"الصواني",en:"Trays",i:"tray",kind:"tray"},
 {id:"tagines",ar:"الطواجن",en:"Tagines",i:"tagine",kind:"dish"},
 {id:"meals",ar:"وجبات",en:"Meals",i:"plate",kind:"dish"},
 {id:"soups",ar:"الشوربة",en:"Soups",i:"bowl",kind:"dish"},
 {id:"pasta",ar:"الباستا",en:"Pasta",i:"pasta",kind:"dish"},
 {id:"rice",ar:"الأرز",en:"Rice",i:"rice",kind:"dual",cols:[["صغير","Small"],["كبير","Large"]]},
 {id:"sand",ar:"السندوتشات",en:"Sandwiches",i:"sandwich",kind:"dual",cols:[["بلدي","Baladi"],["فينو","Fino"]]},
 {id:"starters",ar:"مقبلات",en:"Starters",i:"fries",kind:"list"},
 {id:"salads",ar:"سلطات وصوصات",en:"Salads & sauces",i:"sauce",kind:"list"},
 {id:"drinks",ar:"مشروبات",en:"Drinks",i:"drink",kind:"list"}
],
items: {
offers: [
 {ar:"ميني صينية نونو الشتوية",en:"Mini Nono winter tray",p:890,img:"img/t-nono-winter.webp",th:"img/s-nono-winter.webp",ra:1.008,bowls:[],x:[["ht",3,"p"],["bf",3,"p"],["gr",3,"p"],["fl",3,"p"],["mu",2,"p"]]},
 {ar:"صينية الموف أون",en:"Move On tray",p:2150,img:"img/t-move-on.webp",ra:0.912,th:"img/s-move-on.webp",bowls:[],x:[["fl",2,"p"],["lb",1,"p"],["mu",2,"p"],["ht",2,"p"],["tw",1,"p","ميني","mini"],["bf",2,"p"],["gr",2,"p"],["ss",1,"p"]]},
 {ar:"صينية رجعت الشتوية",en:"Winter's Back tray",p:2195,img:"img/t-winter-back.webp",th:"img/s-winter-back.webp",ra:0.974,bowls:[],x:[["ht",.25,"k"],["bf",.25,"k"],["gr",.25,"k"],["fl",.25,"k"],["tw",1,"p"]]},
 {ar:"صينية صوت الخرمشة",en:"Crunch Sound tray",p:2450,img:"img/t-sot-el-kharmasha.webp",ra:0.988,th:"img/s-sot-el-kharmasha.webp",bowls:[[0.4675, 0.488, 0.18]],x:[["fl",.25,"k"],["bf",.25,"k"],["cb",.25,"k"],["ht",.25,"k"],["dy",.25,"k"],["tw",1,"p"]]},
 {ar:"صينية كوليسترول في ديسمبر",en:"Cholesterol in December tray",p:4500,img:"img/t-chol-december.webp",th:"img/s-chol-december.webp",ra:1.054,bowls:[],x:[["lb",1,"p"],["ht",.25,"k"],["bf",.25,"k"],["gr",.25,"k"],["fl",.5,"k"],["mu",.25,"k"],["cb",.5,"k"],["tw",1,"p"]]},
 {ar:"صينية كوليسترول في السما",en:"Cholesterol in the Sky tray",p:4950,img:"img/t-crosterol.webp",th:"img/s-crosterol.webp",ra:1.056,bowls:[[0.5238, 0.476, 0.172]],x:[["fl",.5,"k"],["bf",.5,"k"],["cb",.5,"k"],["gr",.5,"k"],["mu",.25,"k"],["ht",.25,"k"],["ro",.25,"k"],["tw",1,"p"]]},
 {ar:"صينية الطعم بتاع زمان",en:"Old-school flavour tray",p:7950,img:"img/t-zaman.webp",ra:1.040,th:"img/s-zaman.webp",bowls:[[0.507, 0.457, 0.135]],x:[["lb",2,"p"],["fl",.5,"k"],["cb",.5,"k"],["bf",.5,"k"],["gr",.5,"k"],["mu",.25,"k"],["ro",.25,"k"],["ht",.25,"k"],["fr",.25,"k"],["tw",1,"p"]]},
 {ar:"صينية قاع الهامور",en:"Grouper's Deep tray",p:8500,img:"img/t-hamour.webp",ra:1.024,th:"img/s-hamour.webp",bowls:[[0.443, 0.45, 0.137]],x:[["lb",2,"p"],["fl",.5,"k"],["cb",.5,"k"],["mu",.5,"k"],["ht",.5,"k"],["bf",.5,"k"],["gr",.5,"k"],["fr",.5,"k"],["tw",1,"p"]]},
 {ar:"صينية أهل تونس",en:"Ahl Tunis tray",p:9950,off:30,img:"img/t-tunis.webp",ra:1.010,th:"img/s-tunis.webp",bowls:[[0.45, 0.747, 0.143]],x:[["lb",2,"p"],["bf",1,"k"],["fl",.5,"k"],["sq",.5,"k"],["fr",.5,"k"],["mu",.5,"k"],["ht",.5,"k"],["seg",.25,"k"],["ro",.25,"k"],["tw",1,"p"]]},
 {ar:"صينية أهل الكويت",en:"Ahl El Kuwait tray",p:9999,img:"img/t-kuwait.webp",ra:1.044,th:"img/s-kuwait.webp",bowls:[[0.227, 0.358, 0.15], [0.75, 0.354, 0.15]],x:[["lj",2,"p"],["fl",.5,"k"],["cb",.5,"k"],["mu",.5,"k"],["ht",.5,"k"],["bf",.5,"k"],["gr",.5,"k"],["fr",.5,"k"],["tw",1,"p"],["tq",1,"p"]]},
 {ar:"صينية سي وستك",en:"Sea Westak tray",p:10950,img:"img/t-sea-westak.webp",ra:1.003,th:"img/s-sea-westak.webp",bowls:[[0.483, 0.468, 0.135]],x:[["lb",2,"p"],["cb",1,"k"],["fl",.5,"k"],["ht",.5,"k"],["mu",.5,"k"],["bf",.5,"k"],["gr",.5,"k"],["fr",.5,"k"],["ro",.25,"k"],["sq",.25,"k"],["se",.25,"k"],["tw",1,"p"]]},
 {ar:"صينية بنت الأقصر",en:"Bent El Aqsor tray",p:12500,img:"img/t-bent-el-aqsor.webp",ra:1.046,th:"img/s-bent-el-aqsor.webp",bowls:[[0.467, 0.76, 0.13]],x:[["lb",2,"p"],["cb",1,"k"],["gr",.5,"k"],["ft",.5,"k"],["mu",.5,"k"],["ht",.5,"k"],["bf",.5,"k"],["dy",.5,"k"],["ro",.25,"k"],["tw",1,"p"]]},
 {ar:"صينية أسد",en:"Asad tray",p:13500,shape:"rect",img:"img/t-asad.webp",th:"img/s-asad.webp",ra:2.389,bowls:[],x:[["lj",2,"p","القطعة ½ ك","½ kg each"],["fr",1,"k"],["cb",1,"k"],["mu",1,"k"],["gr",1,"k"],["bf",.75,"k"],["fl",.5,"k"],["ht",.5,"k"]]},
 {ar:"صينية حبيبة بقى",en:"Habiba Ba'a tray",p:29999,img:"img/t-habiba.webp",ra:1.024,th:"img/s-habiba.webp",bowls:[[0.533, 0.324, 0.142]],x:[["lb",5,"p"],["fl",1,"k"],["cb",1,"k"],["mu",1,"k"],["ht",1,"k"],["sq",1,"k"],["bf",1,"k"],["gr",1,"k"],["fr",1,"k"],["tw",3,"k"]]},
 {ar:"صينية شيف أبو جوليا",en:"Chef Abu Julia tray",p:30999,img:"img/t-abu-julia.webp",ra:1.032,th:"img/s-abu-julia.webp",bowls:[[0.483, 0.172, 0.128], [0.5, 0.739, 0.16]],x:[["lb",2,"p"],["ht",1,"k"],["bf",1,"k"],["gr",1.5,"k"],["ts",1,"p","رد صوص حار مع 2 كيلو جمبري بالكاجو والسمسم","Hot red sauce with 2 kg shrimp, cashew & sesame"],["fl",.5,"k"],["cb",.5,"k"],["mu",.5,"k"],["fr",.5,"k"],["tw",1,"p"]]}
],
mini: [
 {ar:"المفتري",en:"El Moftary",p:850,img:"img/t-moftary.webp",th:"img/s-moftary.webp",ra:1.038,x:[["bf",3,"p"],["gr",3,"p"],["ht",3,"p"],["mu",2,"p"],["ss",1,"p"],["ri",0,""]]},
 {ar:"العتاولة",en:"El Ataw'la",p:925,img:"img/t-ataw-la.webp",th:"img/s-ataw-la.webp",ra:1.035,x:[["fr",5,"p"],["bf",3,"p"],["ht",3,"p"],["mu",3,"p"],["fl",2,"p"],["cb",1,"p"],["ss",1,"p"],["ri",0,""]]},
 {ar:"هاني فود",en:"Hany Food",p:925,img:"img/t-mini-hany-food.webp",th:"img/s-mini-hany-food.webp",ra:1.02,x:[["bf",5,"p"],["fr",5,"p"],["ht",2,"p"],["mu",2,"p"],["cb",1,"p"],["ss",1,"p"],["ri",0,""]]},
 {ar:"الهنا",en:"El Hana",p:695,img:"img/t-hana.webp",th:"img/s-hana.webp",ra:0.93,x:[["bf",3,"p"],["ht",3,"p"],["mu",2,"p"],["fl",2,"p"],["ss",1,"p"],["ri",0,""]]}
],
trays: [
 {ar:"صينية يلا بينا",en:"Yalla Bina tray",p:1750,img:"img/t-yalla-bina.webp",th:"img/s-yalla-bina.webp",ra:0.964,x:[["fl",.25,"k"],["gr",.25,"k"],["bf",.25,"k"],["ht",.25,"k"],["ri",0,""]]},
 {ar:"الكيس الحراري",en:"Heat bag",p:1950,shape:"photo",img:"img/t-kees.webp",th:"img/s-kees.webp",ra:1,x:[["sh",.75,"k"],["mu",.25,"k"],["ri",0,""]]},
 {ar:"صينية ابن حلال",en:"Ibn Halal tray",p:2995,img:"img/t-ibn-halal.webp",th:"img/s-ibn-halal.webp",ra:0.978,x:[["gr",.25,"k"],["bf",.25,"k"],["ht",.25,"k"],["dy",.25,"k"],["fl",.25,"k"],["tw",.25,"k"],["tc",4,"p"],["ri",0,""]]},
 {ar:"صينية الفياجرا",en:"El Viagra tray",p:3200,img:"img/t-viagra.webp",th:"img/s-viagra.webp",ra:0.987,x:[["gr",.5,"k"],["bf",.5,"k"],["ht",.5,"k"],["ca",.5,"k"],["ri",0,""]]},
 {ar:"صينية البترفلاي",en:"Butterfly tray",p:3250,img:"img/t-butterfly.webp",th:"img/s-butterfly.webp",ra:1.002,x:[["bf",1,"k"],["gr",.5,"k"],["fl",.5,"k"],["ri",0,""]]},
 {ar:"صينية شرمباوي",en:"Shrimbawy tray",p:3950,img:"img/t-shrimpawy.webp",th:"img/s-shrimpawy.webp",ra:0.989,x:[["bf",.5,"k"],["gr",.5,"k"],["ht",.5,"k"],["fts",.5,"k"],["mu",.5,"k"],["ri",0,""]]},
 {ar:"صينية هاني فود",en:"Hany Food tray",p:4500,img:"img/t-hany-food.webp",th:"img/s-hany-food.webp",ra:0.994,x:[["lb",2,"p"],["bf",.5,"k"],["dy",.25,"k"],["ht",.25,"k"],["ri",0,""]]},
 {ar:"المزاج العالي",en:"El Mazag El Aaly",p:4750,img:"img/t-mazag-aly.webp",th:"img/s-mazag-aly.webp",ra:0.99,x:[["lb",2,"p"],["ca",.5,"k"],["sq",.25,"k"],["bf",.25,"k"],["fl",.25,"k"],["gr",.25,"k"],["mu",.25,"k"],["ri",0,""]]},
 {ar:"صينية زلزال",en:"Zelzal tray",p:5150,img:"img/t-zelzal.webp",th:"img/s-zelzal.webp",ra:1.013,x:[["lb",2,"p"],["gr",.5,"k"],["bf",.5,"k"],["mu",.25,"k"],["ht",.25,"k"],["fl",.25,"k"],["cb",.25,"k"],["ri",0,""]]},
 {ar:"صينية مزاجنجي",en:"Mazagangy tray",p:5450,img:"img/t-mazagangy.webp",th:"img/s-mazagangy.webp",ra:1.011,x:[["ht",.5,"k"],["bf",.5,"k"],["gr",.5,"k"],["fr",.5,"k"],["fl",.5,"k"],["mu",.5,"k"],["ri",0,""]]},
 {ar:"تورتة الفورسيزون",en:"Four Seasons cake",p:6950,img:"img/t-four-seasons.webp",th:"img/s-four-seasons.webp",ra:0.996,x:[["fl",1,"k"],["cb",1,"k"],["bf",.5,"k"],["gr",.5,"k"],["ht",.5,"k"],["fr",.5,"k"],["mu",.5,"k"],["ri",0,""]]},
 {ar:"صينية عم المجال",en:"Am El Magal tray",p:9495,img:"img/t-am-elmagal.webp",th:"img/s-am-elmagal.webp",ra:0.999,x:[["bf",1,"k"],["gr",1,"k"],["ht",1,"k"],["fl",1,"k"],["bt",.5,"k"],["dy",.5,"k"],["mu",.5,"k"],["ri",0,""]]},
 {ar:"صينية شرمب زون",en:"Shrimp Zone tray",p:10950,img:"img/t-shrimp-zone.webp",th:"img/s-shrimp-zone.webp",ra:1.114,x:[["lb",3,"p"],["bf",1,"k"],["fl",1,"k"],["cb",1,"k"],["gr",.5,"k"],["ht",.5,"k"],["sq",.5,"k"],["mu",.5,"k"],["ri",0,""]]},
 {ar:"صينية نمبر وان",en:"Number One tray",p:10950,img:"img/t-number-one.webp",th:"img/s-number-one.webp",ra:1.015,x:[["bf",1.5,"k"],["fl",1.5,"k"],["gr",1,"k"],["ht",1,"k"],["mu",1,"k"],["bt",.5,"k"],["sq",.5,"k"],["ri",0,""]]},
 {ar:"صينية ملوك الفسفور",en:"Kings of Phosphorus tray",p:14950,img:"img/t-molok-fosfor.webp",th:"img/s-molok-fosfor.webp",ra:1.023,x:[["lb",5,"p"],["bf",1,"k"],["fl",1,"k"],["cb",1,"k"],["mu",1,"k"],["ht",.5,"k"],["gr",.5,"k"],["bt",.5,"k"],["sq",.5,"k"],["ri",0,""]]},
 {ar:"صينية كينج زون",en:"King Zone tray",p:18650,img:"img/t-king-zone.webp",th:"img/s-king-zone.webp",ra:1.007,x:[["lb",6,"p"],["bf",1,"k"],["ht",1,"k"],["sq",1,"k"],["fl",1,"k"],["cb",1,"k"],["mu",1,"k"],["bt",.5,"k"],["ri",0,""]]},
 {ar:"صينية المماليك",en:"Mamluks tray",p:19950,img:"img/t-mamalik.webp",th:"img/s-mamalik.webp",ra:0.99,x:[["lb",8,"p"],["bf",1.5,"k"],["ca",1.5,"k"],["ht",1,"k"],["ax",1,"k"],["bt",1,"k"],["fl",1,"k"],["ri",0,""]]}
],
tagines: [
 {img:"img/tg-dynamite.webp",th:"img/c-tg-dynamite.webp",ar:"طاجن ديناميت",en:"Dynamite tagine",p:750,i:"tagine",d:["بيض سبيط، جمبري، سبيط","Squid roe, shrimp, calamari"]},
 {img:"img/tg-caviar.webp",th:"img/c-tg-caviar.webp",ar:"طاجن كافيار",en:"Caviar tagine",p:895,i:"tagine",d:["كافيار، فيليه، جمبري، بلح بحر، سبيط","Caviar, fillet, shrimp, mussels, calamari"]},
 {img:"img/tg-squid-roe.webp",th:"img/c-tg-squid-roe.webp",ar:"طاجن بيض سبيط",en:"Squid roe tagine",p:895,i:"tagine",d:["صيادية أو وايت صوص","Sayadeya or white sauce"]},
 {img:"img/tg-shrimp-white.webp",th:"img/c-tg-shrimp-white.webp",ar:"طاجن جمبري وايت صوص",en:"Shrimp white-sauce tagine",p:695,i:"tagine"},
 {img:"img/tg-hany-food.webp",th:"img/c-tg-hany-food.webp",ar:"طاجن هاني فود",en:"Hany Food tagine",p:850,i:"tagine",d:["بلح بحر، كابوريا، بيض سبيط، جمبري، سبيط","Mussels, crab, squid roe, shrimp, calamari"]},
 {img:"img/tg-shrimp-sayadeya.webp",th:"img/c-tg-shrimp-sayadeya.webp",ar:"طاجن جمبري صيادية",en:"Shrimp sayadeya tagine",p:650,i:"tagine"},
 {img:"img/tg-seafood-white.webp",th:"img/c-tg-seafood-white.webp",ar:"طاجن سي فود وايت صوص",en:"Seafood white-sauce tagine",p:650,i:"tagine"},
 {img:"img/tg-seafood-sayadeya.webp",th:"img/c-tg-seafood-sayadeya.webp",ar:"طاجن سي فود صيادية",en:"Seafood sayadeya tagine",p:650,i:"tagine"},
 {img:"img/tg-shrimp-mayo.webp",th:"img/c-tg-shrimp-mayo.webp",ar:"طاجن جمبري بالمايونيز والموتزاريلا",en:"Shrimp mayo & mozzarella tagine",p:695,i:"tagine",d:["جمبري مغلي غرقان في المايونيز والموتزاريلا على الأرز","Boiled shrimp in mayo and mozzarella over rice"]},
 {ar:"طاجن الوحش أبو سمنة بلدي",en:"El Wahsh tagine, baladi ghee",p:995,i:"tagine"},
 {ar:"طاجن القنبلة",en:"El Qonbela tagine",p:850,i:"tagine",d:["جمبري، سبيط، بطارخ، بيض سبيط، فيليه","Shrimp, calamari, bottarga, squid roe, fillet"]}
],
meals: [
 {img:"img/ml-butterfly.webp",th:"img/c-ml-butterfly.webp",ar:"جمبري بترفلاي",en:"Butterfly shrimp",p:525,i:"shrimp",d:["جمبري بترفلاي وأرز صيادية","Butterfly shrimp with sayadeya rice"]},
 {img:"img/ml-grilled.webp",th:"img/c-ml-grilled.webp",ar:"جمبري مشوي فرن",en:"Oven-grilled shrimp",p:495,i:"shrimp",d:["جمبري قشر وسط مشوي في الفرن مع خضار وأرز صيادية","Medium shell-on shrimp, oven-grilled with vegetables and sayadeya rice"]},
 {img:"img/ml-butter.webp",th:"img/c-ml-butter.webp",ar:"جمبري زبدة",en:"Butter shrimp",p:595,i:"shrimp",d:["جمبري مخلي مع زبدة وثوم وخضار وأرز صيادية","Peeled shrimp with butter, garlic, vegetables and sayadeya rice"]},
 {img:"img/ml-sweet-sour.webp",th:"img/c-ml-sweet-sour.webp",ar:"جمبري سويت أند ساور",en:"Sweet & sour shrimp",p:595,i:"shrimp",d:["جمبري مخلي مع صوص سويت أند ساور وأرز صيادية","Peeled shrimp in sweet & sour sauce with sayadeya rice"]},
 {img:"img/ml-mexican.webp",th:"img/c-ml-mexican.webp",ar:"جمبري مكسيكي",en:"Mexican shrimp",p:550,i:"shrimp",d:["جمبري مخلي مكسيكي حار مع صوص باربكيو وأرز صيادية","Spicy Mexican peeled shrimp, barbecue sauce, sayadeya rice"]},
 {img:"img/ml-alexandrian.webp",th:"img/c-ml-alexandrian.webp",ar:"جمبري اسكندراني",en:"Alexandrian shrimp",p:495,i:"shrimp",d:["جمبري قشر على الطريقة الاسكندراني وأرز صيادية","Shell-on shrimp, Alexandria style, with sayadeya rice"]},
 {img:"img/ml-head-tail.webp",th:"img/c-ml-head-tail.webp",ar:"جمبري مقلي راس وديل كرسبي",en:"Crispy head & tail shrimp",p:525,i:"shrimp",d:["جمبري كرسبي راس وديل وأرز صيادية","Crispy head & tail shrimp with sayadeya rice"]},
 {img:"img/ml-fillet.webp",th:"img/c-ml-fillet.webp",ar:"فيليه مقلي كرسبي",en:"Crispy fried fillet",p:320,i:"fillet",d:["سمك فيليه مقلي وأرز صيادية","Fried fish fillet with sayadeya rice"]},
 {img:"img/ml-fillet-tartar.webp",th:"img/c-ml-fillet-tartar.webp",ar:"فيليه تارتار",en:"Fillet tartar",p:350,i:"fillet",d:["سمك فيليه مقلي مع صوص التارتار وأرز صيادية","Fried fillet with tartar sauce and sayadeya rice"]},
 {img:"img/ml-salmon-hot.webp",th:"img/c-ml-salmon-hot.webp",ar:"سالمون بالصوص الحار",en:"Salmon in hot sauce",p:750,i:"salmon",d:["سالمون مشوي مع صوص حار، زبدة وثوم","Grilled salmon, hot sauce, butter and garlic"]},
 {img:"img/ml-salmon-lemon.webp",th:"img/c-ml-salmon-lemon.webp",ar:"سالمون بكريمة الليمون",en:"Salmon in lemon cream",p:750,i:"salmon",d:["سالمون مشوي مع صوص وأرز صيادية","Grilled salmon with sauce and sayadeya rice"]}
],
soups: [
 {img:"img/sp-bisque.webp",th:"img/c-sp-bisque.webp",ar:"شوربة جمبري بيسك",en:"Shrimp bisque",p:310,i:"bowl"},
 {img:"img/sp-seafood-cream.webp",th:"img/c-sp-seafood-cream.webp",ar:"شوربة سي فود بالكريمة",en:"Creamy seafood soup",p:375,i:"bowl"},
 {img:"img/sp-hany-food.webp",th:"img/c-sp-hany-food.webp",ar:"شوربة هاني فود",en:"Hany Food soup",p:695,i:"bowl"},
 {ar:"ملوخية بالجمبري",en:"Molokhia with shrimp",p:275,i:"bowl"},
 {ar:"شرمب شوت",en:"Shrimp shot",p:75,i:"shot"},
 {ar:"توت كوليسترول",en:"Toot cholesterol",p:50,i:"roe"}
],
pasta: [
 {img:"img/ps-shrimp-oven.webp",th:"img/c-ps-shrimp-oven.webp",ar:"باستا فرن جمبري كريمة",en:"Baked shrimp pasta, cream",p:450,i:"pasta"},
 {img:"img/ps-seafood.webp",th:"img/c-ps-seafood.webp",ar:"باستا فرن سي فود كريمة",en:"Baked seafood pasta, cream",p:495,i:"pasta"},
 {img:"img/ps-red-sauce.webp",th:"img/c-ps-red-sauce.webp",ar:"باستا ريد صوص بالجمبري",en:"Red-sauce shrimp pasta",p:395,i:"pasta"},
 {img:"img/ps-mix-cheese.webp",th:"img/c-ps-mix-cheese.webp",ar:"باستا فرن جمبري مكس تشيز",en:"Baked shrimp pasta, mixed cheese",p:495,i:"pasta"},
 {img:"img/ps-alfredo-shrimp.webp",th:"img/c-ps-alfredo-shrimp.webp",ar:"باستا ألفريدو جمبري",en:"Shrimp alfredo",p:425,i:"pasta"},
 {img:"img/ps-alfredo-caviar.webp",th:"img/c-ps-alfredo-caviar.webp",ar:"باستا ألفريدو بالكافيار",en:"Alfredo with caviar",p:795,i:"pasta"},
 {img:"img/ps-hany-food.webp",th:"img/c-ps-hany-food.webp",ar:"باستا هاني فود",en:"Hany Food pasta",p:595,i:"pasta"}
],
rice: [
 {ar:"أرز صيادية سادة",en:"Plain sayadeya rice",p:[60]},
 {ar:"أرز جمبري ديناميت",en:"Dynamite shrimp rice",p:[250,320]},
 {ar:"أرز جمبري تارتار",en:"Tartar shrimp rice",p:[250,320]},
 {ar:"أرز جمبري مقلي",en:"Fried shrimp rice",p:[250,320]},
 {ar:"أرز فيليه كرسبي",en:"Crispy fillet rice",p:[160,190]}
],
sand: [
 {ar:"جمبري ديناميت حار",en:"Spicy dynamite shrimp",p:[165,220]},
 {ar:"جمبري تارتار",en:"Shrimp tartar",p:[165,220]},
 {ar:"جمبري بالمايونيز",en:"Shrimp mayo",p:[165,220]},
 {ar:"جمبري حار بالجبنة",en:"Spicy shrimp & cheese",p:[165,220]},
 {ar:"جمبري مقلي",en:"Fried shrimp",p:[165,220]},
 {ar:"جمبري كرسبي",en:"Crispy shrimp",p:[165,220]},
 {ar:"جمبري فاهيتا",en:"Shrimp fajita",p:[165,220]},
 {ar:"سبيط كرسبي",en:"Crispy calamari",p:[185,220]},
 {ar:"سمك فيليه كرسبي",en:"Crispy fish fillet",p:[95,150]}
],
starters: [
 {ar:"فرايز",en:"Fries",p:70},{ar:"فرايز مكس صوصات",en:"Fries, mixed sauces",p:120},
 {ar:"فرايز شرمب ديناميت",en:"Dynamite shrimp fries",p:295},{img:"img/st-dynamite.webp",th:"img/c-st-dynamite.webp",ar:"شرمب ديناميت",en:"Dynamite shrimp",p:275},
 {img:"img/st-tartar.webp",th:"img/c-st-tartar.webp",ar:"شرمب تارتار",en:"Shrimp tartar",p:275},{img:"img/st-mayo.webp",th:"img/c-st-mayo.webp",ar:"شرمب مايونيز",en:"Shrimp mayo",p:275}
],
salads: [
 {ar:"طحينة",en:"Tahini",p:45},{ar:"بابا غنوج",en:"Baba ghanoush",p:50},{ar:"سلطة خضرا",en:"Green salad",p:45},
 {ar:"سلطة سيزر",en:"Caesar salad",p:195},{ar:"سلطة سيزر جمبري",en:"Shrimp caesar",p:395},{ar:"سلطة بنجر",en:"Beetroot salad",p:50},
 {ar:"سلطة رنجة",en:"Herring salad",p:110},{ar:"رنجة بالكافيار",en:"Herring with caviar",p:220},{ar:"مخلل",en:"Pickles",p:30},
 {ar:"ثومية",en:"Toum",p:40},{ar:"باذنجان مخلل",en:"Pickled eggplant",p:40},{ar:"طماطم متبلة",en:"Spiced tomatoes",p:45},
 {ar:"زيتون تفاح مخلل",en:"Pickled olives",p:50},{ar:"زبادي بالخيار",en:"Yogurt & cucumber",p:50},{ar:"جرجير وليمون وفلفل",en:"Rocket, lemon & chili",p:25},
 {ar:"كفر عيش",en:"Bread basket",p:20},{ar:"صوص ديناميت",en:"Dynamite sauce",p:50},{ar:"صوص باربكيو",en:"Barbecue sauce",p:50},
 {ar:"صوص تارتار",en:"Tartar sauce",p:50},{ar:"صوص بترفلاي",en:"Butterfly sauce",p:50},{ar:"صوص بهاريز",en:"Bahariz sauce",p:195}
],
drinks: [
 {ar:"مياه",en:"Water",p:20},{ar:"شاي",en:"Tea",p:25},{ar:"مشروب غازي",en:"Soft drink",p:30},
 {ar:"قهوة",en:"Coffee",p:40},{ar:"آيس كريم",en:"Ice cream",p:40},{ar:"ليمون نعناع",en:"Lemon mint",p:50},
 {ar:"إسبريسو",en:"Espresso",p:60},{ar:"عصير برتقال",en:"Orange juice",p:60},{ar:"جوافة نعناع",en:"Guava mint",p:80}
]
},
branches: [
 ["شيراتون","Sheraton","مول سكاي لاين، شارع المشير أحمد إسماعيل","Skyline Mall, El Moshir Ahmed Ismail St.","","","https://maps.app.goo.gl/JoqAcUi2xXJ22Wwv6"],
 ["مدينة نصر","Nasr City","19 ش عباس العقاد، أمام الحديقة الدولية","19 Abbas El Akkad St., opposite the International Garden","","","https://maps.app.goo.gl/NnmXaj9EL8v5AP7u9"],
 ["التجمع","New Cairo","مجمع شل أوت، مدخل الرحاب (ميدان الأسود)","Shell Out complex, El Rehab entrance (Lions Sq.)","","","https://maps.app.goo.gl/H9XVZdThxKoK3nBP9"],
 ["زايد","Zayed","شل أوت، محور 26 يوليو، أمام أركان","Shell Out, 26 July Axis, opposite Arkan"],
 ["الساحل 1","North Coast 1","Marina 5، أمام فندق روتانا، لسان الوزراء","Marina 5, opposite Rotana hotel, Lesan El Wozaraa","","","https://maps.app.goo.gl/NV4FEsVXRAtpE22V8"],
 ["الساحل 2","North Coast 2","أمواج، مول سكاي كورت، بجوار واحة خطاب","Amwaj, Sky Court Mall, next to Wahet Khattab","","","https://maps.app.goo.gl/eB2qgw7q1VsCe2au6"]
]
};

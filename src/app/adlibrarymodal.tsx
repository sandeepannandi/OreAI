"use client";

import { useState } from "react";
import { X, Search, ChevronDown, MessageSquare } from "lucide-react";
import Image from "next/image";

type AdLibraryModalProps = {
    open: boolean;
    onClose: () => void;
    onSelectAd?: (prompt: string, imageUrl: string) => void;
    brandName?: string;
};


const categories = ["All", "Software", "Electronics", "Education", "Automotive", "Activewear", "More"];

const moreCategories = [
    "Beauty", "Beverage", "Construction", "Fashion", "Finance", 
    "Fitness", "Food", "Furnishing", "Healthcare", "Hospitality", 
    "Human Resources", "Media", "Real Estate", "Travel", "Wellness"
];

const softwareImages = [
    "1090568379669744.webp", "1139969374948349.webp", "1177805687329611.webp", 
    "1192732289599437.webp", "1199322725584925.webp", "1210462827456135.webp", 
    "1212990004235633.webp", "1213125340311041.webp", "1214048967170029.webp", 
    "1226956572750524.webp", "1232685005245204.webp", "1238141341576372.webp", 
    "1255171189847774.webp", "1288685606512798.webp", "1290154196287831.webp", 
    "1291913836080724.webp", "1355066069321305.webp", "1367040378557999.webp", 
    "1367924024642616.webp", "1391829009260208.webp", "1394863962319330.webp", 
    "1400893544849336.webp", "1405405221129825.webp", "1407977597732408.webp", 
    "1413754367167994.webp", "1415303853393379.webp", "1420546359772408.webp", 
    "1433112168472447.webp", "1435907037989395.webp", "1437143644727571.webp", 
    "1460489198864986.webp", "1491320529314111.webp", "1492223262320541.webp", 
    "1501438257777186.webp", "1508504967085204.webp", "1600297507882819.webp", 
    "1604059950725183.webp", "1604278130572432.webp", "1606581870470482.webp", 
    "1607775620349697.webp", "1635653057877932.webp", "1760707828220683.webp", 
    "1788581875170245.webp", "1896494251292792.webp", "1906726983537035.webp", 
    "1912681429285782.webp", "1968344717434245.webp", "1971765496715264.webp", 
    "1979421239626688.webp", "1980338872915836.webp", "1984336922153833.webp", 
    "1990178465184358.webp", "2007420656349244.webp", "2013513186715819.webp", 
    "2066736657444731.webp", "2287268625087598.webp", "2304413413297362.webp", 
    "2446936812376164.webp", "26026916316941424.webp", "2675530662805125.webp", 
    "2716936388665806.webp", "3450089245140437.webp", "3477806752374974.webp", 
    "3712753529032800.webp", "4093736134096401.webp", "4260148507632928.webp", 
    "4324275227784730.webp", "679095531933770.webp", "751646048017533.webp", 
    "768865049621621.webp", "770594739186368.webp", "773960711663494.webp", 
    "808757371549581.webp", "831840656608835.webp", "842062938849494.webp", 
    "847213408285760.webp", "848106851423586.webp", "872866432012637.webp", 
    "882401134194915.webp", "887695774096149.webp", "889485387245887.webp", 
    "892415089835921.webp", "893459706717119.webp", "902570466019595.webp", 
    "903098249105808.webp", "904412475544188.webp", "908625365435301.webp", 
    "916087651314043.webp", "933367185899458.webp", "934343539353146.webp", 
    "934848459039129.webp", "937112052589820.webp", "945932165072568.webp", 
    "951068680698804.webp", "987543250886172.webp"
];

const electronicsImages = [
    "1099042279075629.webp", "1123645059759849.webp", "1153730303426572.webp", "1183145623897015.webp", "1199913965273629.webp", 
    "1221254543457361.webp", "1222288635901938.webp", "1224688589600383.webp", "1230177292620151.webp", "1242795777425176 (1).webp", 
    "1242795777425176.webp", "1248420437421972.webp", "1252693030074547.webp", "1254811862808326.webp", "1262607089103262.webp", 
    "1263410379073373.webp", "1264572932267692.webp", "1265417848248669.webp", "1270735858241269.webp", "1276174997754674.webp", 
    "1279044067423341.webp", "1282338513805544.webp", "1286536016675355.webp", "1303965427949131.webp", "1309590874552391.webp", 
    "1382217893285371.webp", "1412789010302054.webp", "1413469213862450.webp", "1422297206080481.webp", "1430606325219787.webp", 
    "1437077881231507.webp", "1448319283513399.webp", "1451825743024504.webp", "1457071086048085.webp", "1461042518926925.webp", 
    "1464416425296579.webp", "1465690485091209.webp", "1466217218456115.webp", "1467009368460843.webp", "1470431921475840.webp", 
    "1471019581384515.webp", "1492925965510284.webp", "1518303529655764.webp", "1541400330273709.webp", "1553058319314296.webp", 
    "1580879579999027.webp", "1582419389731965.webp", "1595850685002009.webp", "1606680207443783.webp", "1615287839396264.webp", 
    "1624449581586823.webp", "1636380710700301.webp", "1670769110585496.webp", "1714293199980009.webp", "1795877341068037.webp", 
    "1819170518726858.webp", "1827113087940515.webp", "1866505444233155.webp", "1905979920284209.webp", "1935797797290215.webp", 
    "1956162738322563.webp", "1995134641377256.webp", "2004102350489935.webp", "2008443039768985.webp", "2010272269833839.webp", 
    "2027599048058847.webp", "2056711524882723.webp", "2057637184809351.webp", "2059642471559614.webp", "2063183884460219.webp", 
    "2077926603027439.webp", "2107784966664191.webp", "2160857371408226.webp", "2194397534721201.webp", "2245603185784369.webp", 
    "2273037349888191.webp", "2406242970209559.webp", "2425390187927392.webp", "2460154227747447.webp", "25671355052564087.webp", 
    "2600017410398955.webp", "2607033053030410.webp", "26113841221586737.webp", "26377496315187571.webp", "3241980655982536.webp", 
    "32444908345153202.webp", "3319014664929084.webp", "34756038707328738.webp", "4122735428017681.webp", "4193462130965416.webp", 
    "4399097020364996.webp", "4428608504037760.webp", "4474548629532534.webp", "577329458273215.webp", "707235975774850.webp", 
    "778881685273299.webp", "804596386059407.webp", "835277892754188.webp", "852881357794773.webp", "866079456167140.webp", 
    "882574480789230.webp", "896440623338915.webp", "897086073156460.webp", "910140725168266.webp", "914013571282733.webp", 
    "918760081005996.webp", "924251213321103.webp", "929101123200647.webp", "932196932833154.webp", "932444419110693.webp", 
    "936843029337643.webp", "946460818034600.webp", "951677997516423.webp", "966697779151619.webp"
];

const educationImages = [
    "1000144255862341.webp", "1026127939067350.webp", "1051590066394541.webp", "1082015830752321.webp", "1099104262373633.webp", 
    "1107459031274929.webp", "1120957116686692.webp", "1148382293858131.webp", "1159602662775563.webp", "1179634387118996.webp", 
    "1203098761611445.webp", "1205190158479018.webp", "1222972326370213.webp", "1224027736287616.webp", "1227150855617635.webp", 
    "1237207251959986.webp", "1240062594137198.webp", "1241562684816023.webp", "1245181754371128.webp", "1245759521069766.webp", 
    "1246695660741802.webp", "1248490216706129.webp", "1249180773980592.webp", "1267996165390802.webp", "1268011952201211.webp", 
    "1283154957075116.webp", "1286638400193056.webp", "1287940669262376.webp", "1289451343220693.webp", "1298175882152771.webp", 
    "1303488754872229.webp", "1310939954217409.webp", "1311123710762344.webp", "1311621829903887.webp", "1358879976047119.webp", 
    "1405469684355212.webp", "1409175160936638.webp", "1416090187185929.webp", "1418860446247402.webp", "1423359072859673.webp", 
    "1432691348599647.webp", "1433603125051787.webp", "1437403014719562.webp", "1451650492567578.webp", "1459479032301394.webp", 
    "1464145085382688.webp", "1467430974923852.webp", "1468813787560861.webp", "1475944303863025.webp", "1479931553515476.webp", 
    "1489565855898011.webp", "1496420112487148.webp", "1510173076993619.webp", "1514247940755342.webp", "1525860066207436.webp", 
    "1534312444337622.webp", "1540221023710020.webp", "1551397985847706.webp", "1552054932568203.webp", "1564857661251244.webp", 
    "1588442482428045.webp", "1595360144847143.webp", "1610514776739667.webp", "1620056648970867.webp", "1627025518727346.webp", 
    "1630841465002575.webp", "1643478986808631.webp", "1653040675875454.webp", "1655779125601708.webp", "1668547364144845.webp", 
    "1691277792253042.webp", "1692127701797579.webp", "1755275862009976.webp", "1755376885124879.webp", "1768332887457476.webp", 
    "1816496575716872.webp", "1842883576683650.webp", "1890536558325852.webp", "1897774028281986.webp", "1949112542315813.webp", 
    "1963892361166431.webp", "1973153730080790.webp", "1974290853489214.webp", "2018794929066919.webp", "2021887378702298.webp", 
    "2052226125572303.webp", "2158834791528664.webp", "2241206316702857.webp", "2348841998951808.webp", "2388426314997045.webp", 
    "2430107734077471.webp", "2447654205662915.webp", "2449601355496465.webp", "25436722012672327.webp", "26220753910892162.webp", 
    "3016069065451119.webp", "3139073286275314.webp", "3231125877061782.webp", "3499165926889004.webp", 
    "4181758482122772.webp", "4182488855334243.webp", "4236483639962289.webp", "4309710345954330.webp", "4323128657901722.webp", 
    "5209092682649820.webp", "701311952370502.webp", "717829554043721.webp", "780629624730187.webp", "791601540108888.webp", 
    "794177623393556.webp", "804776045349580.webp", "825984176812164.webp", "827688206955285.webp", "828363460276904.webp", 
    "834402496296273.webp", "846300885124233.webp", "856850197398640.webp", "857466447342508.webp", "866533373103236.webp", 
    "870791105586044.webp", "885781684286599.webp", "895152853484132.webp", "903562795744002.webp", "904511449046578.webp", 
    "906571808950838.webp", "910979311670477.webp", "913146001540593.webp", "922624024006129.webp", "923906553920420.webp", 
    "926610236834032.webp", "927156213036069.webp", "927295606863352.webp", "929299532762321.webp", "930330326218676.webp", 
    "947798667686290.webp", "948398167693497.webp", "951086270638738.webp", "959438723314246.webp", "970368372189819.webp", 
    "974996378375874.webp"
];

const automotiveImages = [
    "1155915103269654.webp", "1166040062116554.webp", "1176478694216738.webp", "1177868374462066.webp", "1209697807854984.webp",
    "1215073887454465.webp", "1218978070018617.webp", "1225303089807406.webp", "1248917903863935.webp", "1253053103636169.webp",
    "1258189352924867.webp", "1263409228942832.webp", "1264836358922181.webp", "1272009898132736.webp", "1273401247969539.webp",
    "1282242563787770.webp", "1294382495893336.webp", "1343627574252548.webp", "1352952393520050.webp", "1364625665514758.webp",
    "1407193107401930.webp", "1422967812635816.webp", "1425714985354940.webp", "1455018049390025.webp", "1455853502774324.webp",
    "1464601538381903.webp", "1471902331196523.webp", "1513609303082649.webp", "1515491346219910.webp", "1518523332550106.webp",
    "1527583124995908.webp", "1537821564090532.webp", "1555810912156627.webp", "1560994045184960.webp", "1585008379417742.webp",
    "1601303884451389.webp", "1613937366588225.webp", "1615456349467528.webp", "1622911718901549.webp", "1626190305073803.webp",
    "1630987231596560.webp", "1649452866052996.webp", "1652544502566935.webp", "1659254671744966.webp", "1664746934953955.webp",
    "1674110490256703.webp", "1694749298573601.webp", "1703827354306892.webp", "1814930649224938.webp", "1820502178615953.webp",
    "1833843073976856.webp", "1841778986699676.webp", "1853768275316932.webp", "1890585934902536.webp", "1903518073604988.webp",
    "1956728844925923.webp", "1963012638428311.webp", "1979939772920545.webp", "2008138073448905.webp", "2123872941773238.webp",
    "2129126081157476.webp", "2143010322902732.webp", "2145451592870849.webp", "2186309455242260.webp", "2305279783318825.webp",
    "2350841432061529.webp", "2362282837547293.webp", "2466045150481195.webp", "26076251695304921.webp", "26180430654931904.webp",
    "26350552794635450.webp", "26708336268756351.webp", "2757112761296570.webp", "2868252436678727.webp", "33685855624394696.webp",
    "3497308713743535.webp", "3585154714952651.webp", "3749846081816909.webp", "3781880951944293.webp", "3953092544834299.webp",
    "4182745062039383.webp", "4217824295200067.webp", "4232093660377565.webp", "4488342391487325.webp", "4831567537070141.webp",
    "648024425064740.webp", "757860713584994.webp", "772160729285818.webp", "777618764804245.webp", "777853234870467.webp",
    "796403096322156.webp", "801506716256112.webp", "829857700125683.webp", "849875404289678.webp", "869357636129687.webp",
    "874143345216745.webp", "876756605125626.webp", "879707415066800.webp", "888045900259909.webp", "891551350576516.webp",
    "893451936950801.webp", "896270836604104.webp", "897460286388820.webp", "898015682655215.webp", "899973272938722.webp",
    "900634862696451.webp", "900768706105060.webp", "904233685677711.webp", "907467681987891.webp", "907915472405103.webp",
    "917220631471640.webp", "917916707685154.webp", "924409570452475.webp", "927073626734371.webp", "927323576717216.webp",
    "929573733163597.webp", "959423113434114.webp", "964993582859692.webp", "973519311667908.webp", "987471624248387.webp"
];

const activewearImages = [
    "1132836705326496.webp", "1150793523121378.webp", "1173495051395769.webp", "1181061633906349.webp", "1182588980449660.webp",
    "1213574983943878.webp", "1221459729558372.webp", "1223605009927958.webp", "1224917799631620.webp", "1225632786300908.webp",
    "1226347896261294.webp", "1229679518808837.webp", "1236660002005886.webp", "1247772377308565.webp", "1248601077427065.webp",
    "1253890170172405.webp", "1259141989656248.webp", "1262935879079682.webp", "1270300251626061.webp", "1276782817669757.webp",
    "1281766777112911.webp", "1282759550333443.webp", "1289210646603389.webp", "1290495236597357.webp", "1296218875734332.webp",
    "1298377645560223.webp", "1328313812447267.webp", "1335307861964726.webp", "1345422584013707.webp", "1352231329956049.webp",
    "1366222838600694.webp", "1413434274133661.webp", "1417885129662006.webp", "1419572525969696.webp", "1419755066294469.webp",
    "1420366359771536.webp", "1425045939346547.webp", "1428194168804804.webp", "1428603282280909.webp", "1428987251965670.webp",
    "1433981254841353.webp", "1434910261514695.webp", "1437463190589346.webp", "1439730991130377.webp", "1443524913811029.webp",
    "1443921403774408.webp", "1447044466806599.webp", "1447127306903583.webp", "1455527039515219.webp", "1461443735335396.webp",
    "1464751585060416.webp", "1467633874982194.webp", "1470652004677892.webp", "1473487771079525.webp", "1501920981593631.webp",
    "1515783506573903.webp", "1524230655939970.webp", "1552923245804089.webp", "1560230118955088.webp", "1560591971731234.webp",
    "1601899404190824.webp", "1613664016540703.webp", "1625850645425503.webp", "1635886781103092.webp", "1637909963916856.webp",
    "1641514150379509.webp", "1648762959460418.webp", "1659575258402567.webp", "1669778284305805.webp", "1669848283975596.webp",
    "1692955372116582.webp", "1722613468712220.webp", "1727151818272230.webp", "1739989226961302.webp", "1839151160104866.webp",
    "1839303276769892.webp", "1847302359319886.webp", "1853652015305395.webp", "1857406734969009.webp", "1864022367596670.webp",
    "1869689580349275.webp", "1893578127939674.webp", "2004918627074203.webp", "2005333603356335.webp", "2026313721655270.webp",
    "2033914630487688.webp", "2052581275311508.webp", "2075238369937337.webp", "2087466528717311.webp", "2118125865457758.webp",
    "2124387554971072.webp", "2127519558082010.webp", "2185351365204713.webp", "2194566108041051.webp", "2217562445718307.webp",
    "2254629251737963.webp", "2290578518131732.webp", "2317475282069700.webp", "2331961280641875.webp", "2385822948602454.webp",
    "24041906842172958.webp", "2544291466029574.webp", "25933165893012939.webp", "2623317374737175.webp", "26241420305498722.webp",
    "26477234661894478.webp", "26497015786599198.webp", "26760974950166270.webp", "2704886609872213.webp", "2801244596890384.webp",
    "3152980231559063.webp", "3240056909514219.webp", "3645768698899743.webp", "3731043697190124.webp", "3848800802090599.webp",
    "3895428960757499.webp", "3911141665855698.webp", "3969873453147315.webp", "4189972767982516.webp", "4313738878902985.webp",
    "4388949944760495.webp", "4408893836060796.webp", "632234728801891.webp", "642815444500453.webp", "722123700854393.webp",
    "746902588302013.webp", "757331650754766.webp", "778748968624847.webp", "784834500838713.webp", "791753960146623.webp",
    "818002811313937.webp", "819270060506363.webp", "822607310854968.webp", "853373277482445.webp", "858759623514483.webp",
    "860798953163529.webp", "886817871014302.webp", "887564740711862.webp", "894643843276137.webp", "895457939938931.webp",
    "900131219316143.webp", "903353082313165.webp", "912061618370755.webp", "915517584272703.webp", "916066004674500.webp",
    "919836870799337.webp", "930706999539254.webp", "931708726490354.webp", "932479893044419.webp", "932709863029513.webp",
    "933612242865517.webp", "935148582379901.webp", "942861398201498.webp", "945075461412388.webp", "947309430972943.webp",
    "972533008433730.webp", "999948899133445.webp"
];

const beautyImages = [
    "1178726897666157.webp", "1209112884664363.webp", "1210560967513912.webp", "1213501926911521.webp", "1218798107090211.webp",
    "1222117946766710.webp", "1223615929500783.webp", "1233029869034692.webp", "1238805644344580.webp", "1245164083825968.webp",
    "1251151083787837.webp", "1257494925802066.webp", "1278487517462114.webp", "1281817450663247.webp", "1293035482881914.webp",
    "1298827352089430.webp", "1305834721353292.webp", "1333848992117135.webp", "1360100492549134.webp", "1360388655770736.webp",
    "1378316986819650.webp", "1404861218055332.webp", "1408818684355095.webp", "1426412585828664.webp", "1433361042131179.webp",
    "1433504128504311.webp", "1434013335054617.webp", "1434724361677864.webp", "1443026830709850.webp", "1445066360736056.webp",
    "1452292203260477.webp", "1459298665610134.webp", "1461959181563727.webp", "1475491587519553.webp", "1477383940391232.webp",
    "1477515187288840.webp", "1480194623774301.webp", "1482280379932455.webp", "1489869069169866.webp", "1510691420055077.webp",
    "1517562333441759.webp", "1525828071750532.webp", "1529344874803251.webp", "1550547759369316.webp", "1570331190717368.webp",
    "1579436780070977.webp", "1589772608978231.webp", "1593142018557280.webp", "1596445841568466.webp", "1600145577906647.webp",
    "1601843780833010.webp", "1605030217379542.webp", "1619635699269630.webp", "1632115114618875.webp", "1650480412777076.webp",
    "1668724667820422.webp", "1683928299262056.webp", "1691068352335798.webp", "1700343664709065.webp", "1706740866963843.webp",
    "1717327036339820.webp", "1786217068740955.webp", "1849296129046215.webp", "1858668098152060.webp", "1866997274189709.webp",
    "1911801789701986.webp", "1920039858725790.webp", "1953571545274698.webp", "1980668585994010.webp", "1994057328215508.webp",
    "2003856210202368.webp", "2013598179227258.webp", "2018364378713765.webp", "2064988817592285.webp", "2069106910532386.webp",
    "2102981423824346.webp", "2110834906419805.webp", "2153213045493142.webp", "2185767662185240.webp", "2197603691059274.webp",
    "2311856709309911.webp", "2320415208456107.webp", "2321001608377404.webp", "2427324377739832.webp", "2528422624220504.webp",
    "2534861776970170.webp", "25902648979429670.webp", "26839068172377422.webp", "2694014197650227.webp", "26993077296960634.webp",
    "3037001356654425.webp", "4199639100299580.webp", "4380638032182340.webp", "4484644125194690.webp", "699055506564124.webp",
    "783599644372838.webp", "799727239845195.webp", "815849230925500.webp", "817862501339699.webp", "840355021797100.webp",
    "846020331800974.webp", "851655620571214.webp", "857394707352851.webp", "893202563668393.webp", "895607683386597.webp",
    "898654266463795.webp", "902357199066103.webp", "904237892234779.webp", "908206715274911.webp", "911963037950827.webp",
    "917608804318413.webp", "919671147139005.webp", "927541810208350.webp", "931668466282351.webp", "946632487886743.webp",
    "958564973188055.webp", "958745263281642.webp", "966231305972959.webp", "997716273426707.webp"
];

const beverageImages = [
    "1160055602876515.webp", "1170375658414897.webp", "1182039427238212.webp", "1186578913263616.webp", "1192135622304608.webp",
    "1193892202672899.webp", "1196034182608837.webp", "1207291894704442.webp", "1222857790018748.webp", "1223621626506249.webp",
    "1243032324680688.webp", "1243243671265052.webp", "1250558927039758.webp", "1251038553888585.webp", "1253899122839516.webp",
    "1266375692107069.webp", "1277508754280323.webp", "1277609067611661.webp", "1371215871160193.webp", "1390784925979760.webp",
    "1419937582625213.webp", "1421544336260195.webp", "1428646098134415.webp", "1437731764491620.webp", "1442434547410619.webp",
    "1446796160439963.webp", "1452549976263565.webp", "1452934103139214.webp", "1459030139103468.webp", "1466698218208858.webp",
    "1475537660819324.webp", "1480860710141713.webp", "1489049432556014.webp", "1540593517240460.webp", "1547160996388247.webp",
    "1594799328403292.webp", "1597435661532011.webp", "1607061467212631.webp", "1607559760538061.webp", "1609778193539128.webp",
    "1629593748170567.webp", "1657922828717071.webp", "1665633254445612.webp", "1756709668626838.webp", "1805880883418320.webp",
    "1806240550056639.webp", "1822543475118137.webp", "1844634462907893.webp", "1849443509265122.webp", "1850875532235494.webp",
    "1887175671984743.webp", "1895723791312425.webp", "1911594369427895.webp", "1927979497796349.webp", "1930822290863957.webp",
    "1964392524466116.webp", "1982638129357109.webp", "2037944480439053.webp", "2069784143963725.webp", "2076908296463859.webp",
    "2079089576271606.webp", "2099583910798486.webp", "2132250654247679.webp", "2137330050352424.webp", "2165558934218585.webp",
    "2174763439681150.webp", "2194513251311783.webp", "2201737150359773.webp", "2208690379877631.webp", "2348778395546562.webp",
    "2414831935617279.webp", "2465998400504353.webp", "25119274917734463.webp", "25313073688366925.webp", "26011501555146975.webp",
    "26281137664903774.webp", "2678277029206827.webp", "26874391652161976.webp", "3010310885827736.webp", "3101796653341137.webp",
    "3185704818303012.webp", "34041590335432045.webp", "35140394452225741.webp", "35376556968610559.webp", "3585307338298285.webp",
    "3852287788405648.webp", "4228432787486278.webp", "4336517953331581.webp", "652147354623356.webp", "679278181783163.webp",
    "681080901262673.webp", "735838845537777.webp", "748809680912295.webp", "768740852970663.webp", "776069881641514.webp",
    "777677741737712.webp", "779029928596279.webp", "780027321843550.webp", "792560969941056.webp", "825320047259930.webp",
    "853740517180697.webp", "858565066525765.webp", "858881390506211.webp", "859100033516364.webp", "864396386452779.webp",
    "878984775081692.webp", "881219977761904.webp", "882167774730048.webp", "893128376846263.webp", "899274552861187.webp",
    "900669242883868.webp", "913128431313425.webp", "915559441261650.webp", "918191881076853.webp", "922176794050824.webp",
    "925726556479409.webp", "926741430317348.webp", "935534469450964.webp", "936804845593174.webp", "938423995208048.webp",
    "941998381847102.webp", "944411458170142.webp", "948302867703085.webp", "957292746944463.webp", "960003333048064.webp",
    "963980542976517.webp", "992001643257017.webp"
];

const constructionImages = [
    "1059430747254513.webp", "1082501197408912.webp", "1148311300639976.webp", "1149148450528156.webp", "1180279520852355.webp",
    "1192853309593790.webp", "1199179348712142.webp", "1206530541607980.webp", "1208013511140448.webp", "1216061013840271.webp",
    "1235326405391739.webp", "1254661440152014.webp", "1263145832537616.webp", "1270125048416566.webp", "1380394573776372.webp",
    "1390051929105247.webp", "1454300422527567.webp", "1459016078958516.webp", "1491881059229711.webp", "1495540845471805.webp",
    "1503357457876534.webp", "1513585266859309.webp", "1523524183107608.webp", "1562281248211192.webp", "1581333872973219.webp",
    "1588051255644678.webp", "1601356007955093.webp", "1608002900500512.webp", "1630024251363502.webp", "1637834894303284.webp",
    "1639326870600287.webp", "1680538199968870.webp", "1730161034654880.webp", "1767990754159382.webp", "1983435392555304.webp",
    "2021900528683736.webp", "2072747593293093.webp", "2114487612426374.webp", "2134290537317613.webp", "2152839375119952.webp",
    "2187348678701618.webp", "2333998617130335.webp", "2351219532062493.webp", "2439003699864305.webp", "25840653788968393.webp",
    "25921324397495321.webp", "2700826516950991.webp", "2751575751869293.webp", "3136078236576298.webp", "3824906204483362.webp",
    "4280020442257500.webp", "4313220758965450.webp", "4353589044961425.webp", "734289575613318.webp", "773996298803390.webp",
    "780708758431938.webp", "787386781093652.webp", "855875930244861.webp", "873130605773244.webp", "886127317529281.webp",
    "893730056801053.webp", "895777156666384.webp", "900477789281668.webp", "901965942642485.webp", "903078925956858.webp",
    "904285745666882.webp", "904832502518157.webp", "906157305368649.webp", "906916438628091.webp", "913284077959408.webp",
    "918853267659146.webp", "930785696576116.webp", "969244638951756.webp", "990201040101932.webp"
];

const allMixedImages = [
    ...softwareImages.map((img: string) => ({ name: img, category: 'software' as const })),
    ...electronicsImages.map((img: string) => ({ name: img, category: 'electronics' as const })),
    ...educationImages.map((img: string) => ({ name: img, category: 'education' as const })),
    ...automotiveImages.map((img: string) => ({ name: img, category: 'automotive' as const })),
    ...activewearImages.map((img: string) => ({ name: img, category: 'activewear' as const })),
    ...beautyImages.map((img: string) => ({ name: img, category: 'beauty' as const })),
    ...beverageImages.map((img: string) => ({ name: img, category: 'beverages' as const })),
    ...constructionImages.map((img: string) => ({ name: img, category: 'construction' as const }))
].sort(() => 0.5 - Math.random());

export default function AdLibraryModal({ open, onClose, onSelectAd, brandName }: AdLibraryModalProps) {
    const [activeCategory, setActiveCategory] = useState("All");
    const [isMoreOpen, setIsMoreOpen] = useState(false);


    const getPrompt = (category: string) => {
        const basePrompts: Record<string, string> = {
            Software: "A premium B2B software advertisement featuring clean UI elements and bold typography.",
            Electronics: "A high-tech electronics advertisement featuring cutting-edge design and sleek product shots.",
            Education: "A comprehensive educational advertisement featuring modern learning visuals and approachable design.",
            Automotive: "A high-performance automotive advertisement featuring sleek vehicle shots and dynamic lighting.",
            Activewear: "A high-performance activewear advertisement featuring clean UI elements and bold typography.",
            Beauty: "A premium beauty and skincare advertisement featuring elegant product presentation and soft lighting.",
            Beverage: "A premium beverage advertisement featuring refreshing product presentation, vibrant colors, and dynamic liquid splashes.",
            Construction: "A professional construction and architecture advertisement featuring high-quality structural shots and bold industrial typography."
        };
        const base = basePrompts[category] || `A premium ${category} advertisement featuring clean UI elements and bold typography.`;
        
        const name = brandName || "my brand";
        return `${base} but using the brand details and aesthetic of ${name}.`;
    };

    return (
        <div
            className={`fixed inset-0 z-[60] flex items-center justify-center px-4 transition-all duration-300 ${
                open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            }`}
            role="dialog"
            aria-modal="true"
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/30 backdrop-blur-md transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div
                className={`relative w-full max-h-[90vh] max-w-6xl transform rounded-xl bg-[#fff]/98 border border-[#222] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 max-h-[80vh] overflow-y-auto scroll-hidden ${
                    open ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
                }`}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="font-playfair text-2xl font-semibold text-black">
                                Ad Library
                            </h2>
                        </div>
                        <p className="font-archivo text-sm text-[#888]">
                            Browse ads from top brands and recreate them for your own
                        </p>
                    </div>
                </div>

                {/* Toolbar */}
                <div className="flex items-center w-full justify-left gap-4 mb-8">
                        {categories.map((cat) => (
                            <div key={cat} className="relative">
                                <button
                                    onClick={() => {
                                        if (cat === "More") {
                                            setIsMoreOpen(!isMoreOpen);
                                        } else {
                                            setActiveCategory(cat);
                                            setIsMoreOpen(false);
                                        }
                                    }}
                                    className={`px-4 py-1.5 rounded-lg text-sm font-archivo transition-colors flex items-center gap-1 ${
                                        activeCategory === cat || (cat === "More" && moreCategories.includes(activeCategory))
                                            ? "bg-gray-200 text-black font-normal"
                                            : "text-gray-500 hover:text-black hover:bg-gray-50"
                                    }`}
                                >
                                    {cat === "More" && moreCategories.includes(activeCategory) ? activeCategory : cat}
                                    {cat === "More" && <ChevronDown className="w-3.5 h-3.5 ml-0.5" />}
                                </button>
                                
                                {cat === "More" && isMoreOpen && (
                                    <>
                                        <div 
                                            className="fixed inset-0 z-40" 
                                            onClick={() => setIsMoreOpen(false)}
                                        />
                                        <div className="absolute top-full right-0 mt-2 w-42 bg-[#f5f5f5] rounded-xl shadow-[0_12px_30px_rgba(0,0,0,0.2)] border border-[#e5e5e5] z-50 overflow-hidden py-1 px-1 flex flex-col max-h-[220px] overflow-y-auto scroll-hidden">
                                            {moreCategories.map((moreCat) => (
                                                <button
                                                    key={moreCat}
                                                    onClick={() => {
                                                        setActiveCategory(moreCat);
                                                        setIsMoreOpen(false);
                                                    }}
                                                    className="w-full text-left px-4 py-2 text-sm font-archivo text-[#333] hover:bg-[#e5e5e5] rounded-lg transition-colors"
                                                >
                                                    {moreCat}
                                                </button>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}

                    
                </div>

                {/* Grid Content */}
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 space-y-3">

                    {/* All (Mixed) Images */}
                    {activeCategory === "All" && allMixedImages.map((img, index) => (
                        <div 
                            key={`all-${index}`}
                            onClick={() => onSelectAd?.(getPrompt(img.category), `/uploads/${img.category}/${img.name}`)}
                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm"
                        >
                            <img 
                                src={`/uploads/${img.category}/${img.name}`} 
                                alt={`${img.category} Ad ${index}`} 
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                    Recreate Ad
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Software Images */}
                    {activeCategory === "Software" && softwareImages.map((imgName, index) => (
                        <div 
                            key={`soft-${index}`}
                            onClick={() => onSelectAd?.(getPrompt("Software"), `/uploads/software/${imgName}`)}
                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm"
                        >
                            <img 
                                src={`/uploads/software/${imgName}`} 
                                alt={`Software Ad ${index}`} 
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                    Recreate Ad
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Electronics Images */}
                    {activeCategory === "Electronics" && electronicsImages.map((imgName, index) => (
                        <div 
                            key={`elec-${index}`}
                            onClick={() => onSelectAd?.(getPrompt("Electronics"), `/uploads/electronics/${imgName}`)}
                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm"
                        >
                            <img 
                                src={`/uploads/electronics/${imgName}`} 
                                alt={`Electronics Ad ${index}`} 
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                    Recreate Ad
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Education Images */}
                    {activeCategory === "Education" && educationImages.map((imgName, index) => (
                        <div 
                            key={`edu-${index}`}
                            onClick={() => onSelectAd?.(getPrompt("Education"), `/uploads/education/${imgName}`)}
                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm"
                        >
                            <img 
                                src={`/uploads/education/${imgName}`} 
                                alt={`Education Ad ${index}`} 
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                    Recreate Ad
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Automotive Images */}
                    {activeCategory === "Automotive" && automotiveImages.map((imgName: string, index: number) => (
                        <div 
                            key={`auto-${index}`}
                            onClick={() => onSelectAd?.(getPrompt("Automotive"), `/uploads/automotive/${imgName}`)}
                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm"
                        >
                            <img 
                                src={`/uploads/automotive/${imgName}`} 
                                alt={`Automotive Ad ${index}`} 
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                    Recreate Ad
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Activewear Images */}
                    {activeCategory === "Activewear" && activewearImages.map((imgName: string, index: number) => (
                        <div 
                            key={`active-${index}`}
                            onClick={() => onSelectAd?.(getPrompt("Activewear"), `/uploads/activewear/${imgName}`)}
                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm"
                        >
                            <img 
                                src={`/uploads/activewear/${imgName}`} 
                                alt={`Activewear Ad ${index}`} 
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                    Recreate Ad
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Beauty Images */}
                    {activeCategory === "Beauty" && beautyImages.map((imgName: string, index: number) => (
                        <div 
                            key={`beauty-${index}`}
                            onClick={() => onSelectAd?.(getPrompt("Beauty"), `/uploads/beauty/${imgName}`)}
                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm"
                        >
                            <img 
                                src={`/uploads/beauty/${imgName}`} 
                                alt={`Beauty Ad ${index}`} 
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                    Recreate Ad
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Beverage Images */}
                    {activeCategory === "Beverage" && beverageImages.map((imgName: string, index: number) => (
                        <div 
                            key={`beverage-${index}`}
                            onClick={() => onSelectAd?.(getPrompt("Beverage"), `/uploads/beverages/${imgName}`)}
                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm"
                        >
                            <img 
                                src={`/uploads/beverages/${imgName}`} 
                                alt={`Beverage Ad ${index}`} 
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                    Recreate Ad
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Construction Images */}
                    {activeCategory === "Construction" && constructionImages.map((imgName: string, index: number) => (
                        <div 
                            key={`const-${index}`}
                            onClick={() => onSelectAd?.(getPrompt("Construction"), `/uploads/construction/${imgName}`)}
                            className="group relative rounded-xl border border-gray-50 bg-gray-50 overflow-hidden hover:shadow-sm transition-all duration-300 break-inside-avoid shadow-sm"
                        >
                            <img 
                                src={`/uploads/construction/${imgName}`} 
                                alt={`Construction Ad ${index}`} 
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-5 py-2 rounded-xl cursor-pointer text-black bg-white shadow-sm text-sm font-semibold">
                                    Recreate Ad
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

}

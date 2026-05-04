"use client";

import { useState } from "react";
import { X, Search, ChevronDown, MessageSquare } from "lucide-react";
import Image from "next/image";

type AdLibraryModalProps = {
    open: boolean;
    onClose: () => void;
    onSelectAd?: (prompt: string, imageUrl: string) => void;
};

const adTemplates = [
    {
        title: "Q1 got you feeling stuck?",
        brand: "HubSpot",
        category: "Software",
        theme: "Dark Green Minimal",
        prompt: "A modern software advertisement with a dark green background (#0B3A32). Bold, clean white serif typography reading 'Q1 got you feeling stuck?'. A bright orange prominent call-to-action button saying 'Download Now' at the bottom left. Minimalist, professional, B2B aesthetic.",
        gradient: "bg-gradient-to-br from-[#0B3A32] to-[#0A2E28]",
        textPrimary: "text-white",
        tag: "B2B Marketing"
    },
    {
        title: "Complete Course For Work",
        brand: "Udemy",
        category: "Education",
        theme: "Corporate Blue Gradient",
        prompt: "An educational platform advertisement featuring a sleek corporate aesthetic. Top half is clean white with bold black serif headline. Bottom half features a surreal, luminous 3D glass icon floating over a stylized horizon with a subtle blue and cyan gradient sky. 'Start Course' button in stark black.",
        gradient: "bg-gradient-to-b from-white to-[#0c5989]",
        textPrimary: "text-black",
        tag: "E-Learning"
    },
    {
        title: "Organize Everything.",
        brand: "Notion",
        category: "Software",
        theme: "Bold Yellow",
        prompt: "A striking, highly legible software ad with a solid vibrant yellow background. The central focal point is a bold, heavyweight sans-serif typography stating 'Organize Everything.' accompanied by a simple, recognizable 3D cube logo at the top. The design feels friendly, structured, and modern.",
        gradient: "bg-[#F7B91B]",
        textPrimary: "text-black",
        tag: "Productivity"
    },
    {
        title: "Experience Reality.",
        brand: "Oculus",
        category: "Electronics",
        theme: "Neon Metaverse",
        prompt: "A futuristic electronics advertisement. A dark, moody background featuring horizontal, glowing neon scanlines in vibrant magenta and toxic green. A sleek white 3D geometric logo sits dead center. The aesthetic is extremely cyber, immersive, and high-tech.",
        gradient: "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900 via-black to-black",
        textPrimary: "text-white",
        tag: "Hardware"
    },
    {
        title: "Just Move.",
        brand: "Nike",
        category: "Apparel",
        theme: "High Contrast Grayscale",
        prompt: "A gritty, high-contrast black and white athletic wear advertisement. Extreme light and shadow emphasizing motion. A bold, capitalized sans-serif phrase dominates the composition. Raw, intense, and motivational aesthetic with subtle film grain.",
        gradient: "bg-neutral-900",
        textPrimary: "text-white",
        tag: "Sports"
    },
    {
        title: "Taste the Future.",
        brand: "Oatly",
        category: "F&B",
        theme: "Quirky Typographic",
        prompt: "A playful food & beverage ad featuring a muted pastel background (soft pink or oat color). The entire ad is driven by offbeat, chunky, hand-drawn typography that looks slightly imperfect and organic. The design is approachable, sustainable, and distinctly un-corporate.",
        gradient: "bg-[#F3E5D8]",
        textPrimary: "text-[#3D3B39]",
        tag: "Consumer Goods"
    }
];

const categories = ["All", "Software", "Electronics", "Education", "Automotive", "More"];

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

const allMixedImages = [
    ...softwareImages.map(img => ({ name: img, category: 'software' })),
    ...electronicsImages.map(img => ({ name: img, category: 'electronics' })),
    ...educationImages.map(img => ({ name: img, category: 'education' }))
].sort(() => 0.5 - Math.random());

export default function AdLibraryModal({ open, onClose, onSelectAd }: AdLibraryModalProps) {
    const [activeCategory, setActiveCategory] = useState("All");
    const [isMoreOpen, setIsMoreOpen] = useState(false);

    const filteredAds = activeCategory === "All" 
        ? adTemplates 
        : adTemplates.filter(ad => ad.category === activeCategory);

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
                            onClick={() => onSelectAd?.(`A premium ${img.category} advertisement featuring clean UI elements and bold typography.`, `/uploads/${img.category}/${img.name}`)}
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
                            onClick={() => onSelectAd?.("A premium B2B software advertisement featuring clean UI elements and bold typography.", `/uploads/software/${imgName}`)}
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
                            onClick={() => onSelectAd?.("A high-tech electronics advertisement featuring cutting-edge design and sleek product shots.", `/uploads/electronics/${imgName}`)}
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
                            onClick={() => onSelectAd?.("A comprehensive educational advertisement featuring modern learning visuals and approachable design.", `/uploads/education/${imgName}`)}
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
                </div>
            </div>
        </div>
    );

}

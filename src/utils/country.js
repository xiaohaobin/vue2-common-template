/*{*/
/*! countrys - 2014-09-10
 * 增加电站页面js
 * */
// <script type="text/javascript" src="<%=request.getContextPath()%>\v3\js\common\cookie.js?${urv}"></script>

const countrysHK = ["其他","中國","臺灣(中國)","新加坡","泰國","印尼","馬來西亞",
	"越南","日本","俄羅斯","美國","阿富汗","阿爾巴尼亞","阿爾及利亞","美屬薩摩亞",
	"安道爾","安哥拉","安圭拉島","安地卡及巴布達","阿根廷","亞美尼亞","阿魯巴","澳大利亞",
	"奧地利","亞塞拜然","巴哈馬群島","巴林","孟加拉","巴貝多","白俄羅斯","比利時","貝里斯",
	"貝南","百慕大","不丹","玻利維亞","波士尼亞赫塞哥維納","波札那","巴西","英屬維京群島",
	"汶萊","保加利亞","布吉納法索","布隆迪","柬埔寨","喀麥隆","加拿大","維德角","開曼群島",
	"中非共和國","查德","智利","哥倫比亞","科摩羅","剛果共和國","剛果民主共和國","庫克群島",
	"哥斯大黎加","克羅地亞","古巴","賽普勒斯","捷克共和國","丹麥","吉布地","多明尼加",
	"多明尼加共和國","東帝汶民主共和國","厄瓜多爾","埃及","薩爾瓦多","赤道幾內亞","厄立特里亞",
	"愛沙尼亞","埃塞俄比亞","瑪律維納斯群島","法羅群島","斐濟","芬蘭","法國","法屬圭亞那","法屬玻利尼西亞",
	"加蓬","甘比亞","格鲁吉亞","德國","迦納","直布羅陀","希臘","格陵蘭島","格瑞那達","瓜德羅普島","關島",
	"瓜地馬拉","幾內亞","幾內亞比索","圭亞那","海地","洪都拉斯","香港（中國）","匈牙利","冰島","印度",
	"米爾福德","伊拉克","愛爾蘭","曼島","以色列","義大利","牙買加","約旦","哈薩克斯坦","肯尼亞","基里巴斯",
	"科威特","吉爾吉斯斯坦","老撾","拉脫維亞","黎巴嫩","萊索托","利比裡亞","利比亞","列支敦斯登","立陶宛",
	"盧森堡","澳門(中國)","馬其頓","馬達加斯加","馬拉威","馬爾地夫","馬里","馬爾他","馬紹爾群島","馬提尼克島",
	"毛利塔尼亞","模里西斯","墨西哥","密克羅尼西亞聯邦","摩爾多瓦","摩納哥","蒙古","黑山共和國","蒙瑟拉特島","摩洛哥",
	"莫三比克","緬甸","納米比亞","諾魯","尼泊爾","荷蘭","法屬新赫里多尼亞","紐西蘭","尼加拉瓜","尼日爾","尼日利亞",
	"紐埃島","諾福克島","朝鮮","北馬里安納群島","挪威","阿曼","巴基斯坦","帛琉","巴勒斯坦","巴拿馬","巴布亞紐幾內亞",
	"巴拉圭","秘魯","菲律賓","皮特凱恩群島","波蘭","葡萄牙","波多黎各自治邦","卡塔爾","羅馬尼亞","盧安達共和國","聖赫勒拿島",
	"聖基茨和尼維斯聯邦","聖露西亞","聖皮爾和密克隆","聖文森特和格林納丁斯群島","薩摩亞","聖馬利諾共和國","沙烏地阿拉伯",
	"塞內加爾","塞爾維亞","塞席爾","塞拉利昂共和國","聖馬丁島","斯洛伐克","斯洛維尼亞","所羅門群島","索馬里","南非","韓國",
	"南蘇丹共和國","西班牙","斯里蘭卡","蘇丹","蘇里南","斯瓦爾巴群島","斯威士蘭","瑞典","瑞士","塔吉克斯坦","坦桑尼亞","多哥共和國",
	"托克勞","湯加王國","特立尼達和多巴哥共和國","突尼斯","土耳其","土庫曼斯坦","特克斯和凱科斯群島","圖瓦盧","美國維爾京群島",
	"烏干達","烏克蘭","阿聯酋","英國","烏拉圭","烏茲別克斯坦","瓦努阿圖","委內瑞拉","瓦利斯群島和富圖納群島","葉門","贊比亞",
	"津巴布韋","象牙海岸","荷屬加勒比地區","西撒哈拉","聖誕島","汶萊","科科斯群島","聖巴泰勒米島","庫拉索島","法屬聖馬丁",
	"美國海外領地","南格魯吉亞島和南桑威奇群島","南極洲","布韋島","法國南部領土","赫德島和麥克唐納群島","奧蘭群島","格恩西島","梵蒂岡",
	"澤西島","聖多美及普林西比島民主共和國","留尼旺","英屬印度洋領土","馬約特","博奈爾"];

const countrysCN = ["其他","中国","台湾(中国)","新加坡","泰国","印度尼西亚","马来西亚",
	"越南","日本","俄罗斯","美国","阿富汗","阿尔巴尼亚","阿尔及利亚","美属萨摩亚","安道尔","安哥拉","安圭拉岛",
	"安提瓜和巴布达","阿根廷","亚美尼亚","阿鲁巴","澳大利亚","奥地利","阿塞拜疆","巴哈马群岛","巴林","孟加拉国",
	"巴巴多斯","白俄罗斯","比利时","伯利兹","贝宁","百慕大","不丹","玻利维亚","波斯尼亚和黑塞哥维那","博茨瓦纳",
	"巴西","英属维尔京群岛","文莱","保加利亚","布基纳法索","布隆迪","柬埔寨","喀麦隆","加拿大","佛得角","开曼群岛",
	"中非共和国","查德","智利","哥伦比亚","科摩罗","刚果共和国","刚果民主共和国","库克群岛","哥斯达黎加","克罗地亚",
	"古巴","塞浦路斯","捷克共和国","丹麦","吉布提","多米尼加","多米尼加共和国","东帝汶民主共和国","厄瓜多尔","埃及",
	"萨尔瓦多","赤道几内亚","厄立特里亚","爱沙尼亚","埃塞俄比亚","马尔维纳斯群岛","法罗群岛","斐济","芬兰","法国",
	"法属圭亚那","法属玻利尼西亚","加蓬","冈比亚","格鲁吉亚","德国","加纳","直布罗陀","希腊","格陵兰岛","格林纳达",
	"瓜德罗普岛","关岛","危地马拉","几内亚","几内亚比绍","圭亚那","海地","洪都拉斯","香港（中国）","匈牙利","冰岛",
	"印度","米尔福德","伊拉克","爱尔兰","曼岛","以色列","意大利","牙买加","约旦","哈萨克斯坦","肯尼亚","基里巴斯",
	"科威特","吉尔吉斯斯坦","老挝","拉脱维亚","黎巴嫩","莱索托","利比里亚","利比亚","列支敦士登","立陶宛","卢森堡",
	"澳门(中国)","马其顿","马达加斯加","马拉维","马尔代夫","马里","马耳他","马绍尔群岛","马提尼克岛","毛利塔尼亚",
	"毛里求斯","墨西哥","密克罗尼西亚联邦","摩尔多瓦","摩纳哥","蒙古","黑山共和国","蒙特塞拉特","摩洛哥","莫桑比克",
	"缅甸","纳米比亚","瑙鲁","尼泊尔","荷兰","法属新喀里多尼亚","新西兰","尼加拉瓜","尼日尔","尼日利亚","纽埃岛",
	"诺福克岛","朝鲜","北马里亚纳群岛","挪威","阿曼","巴基斯坦","帛琉","巴勒斯坦","巴拿马","巴布亚新几内亚","巴拉圭",
	"秘鲁","菲律宾","皮特凯恩群岛","波兰","葡萄牙","波多黎各自治邦","卡塔尔","罗马尼亚","卢旺达共和国","圣赫勒拿岛",
	"圣基茨和尼维斯联邦","圣卢西亚","圣皮埃尔和密克隆","圣文森特和格林纳丁斯","萨摩亚","圣马力诺共和国","沙特阿拉伯",
	"塞内加尔","塞尔维亚","塞舌尔","塞拉利昂共和国","圣马丁岛","斯洛伐克","斯洛文尼亚","所罗门群岛","索马里","南非",
	"韩国","南苏丹共和国","西班牙","斯里兰卡","苏丹","苏里南","斯瓦尔巴群岛","斯威士兰","瑞典","瑞士","塔吉克斯坦",
	"坦桑尼亚","多哥共和国","托克劳","汤加王国","特立尼达和多巴哥共和国","突尼斯","土耳其","土库曼斯坦","特克斯和凯科斯群岛",
	"图瓦卢","美国维京群岛","乌干达","乌克兰","阿联酋","英国","乌拉圭","乌兹别克斯坦","瓦努阿图","委内瑞拉",
	"瓦利斯群岛和富图纳群岛","也门","赞比亚","津巴布韦","科特迪瓦","荷属加勒比地区","西撒哈拉","圣诞岛","文莱",
	"科科斯群岛","圣巴泰勒米岛","库拉索岛","法属圣马丁","美国海外领地","南格鲁吉亚岛和南桑威奇群岛","南极洲","布韦岛",
	"法国南部领土","赫德岛和麦克唐纳群岛","奥兰群岛","格恩西岛","梵蒂冈","泽西岛","圣多美和普林西比民主共和国","留尼汪","英属印度洋领土","马约特","博奈尔"];

const countrys = [ "Other", "China", "Taiwan(China)", "Singapore", "Thailand",
	"Indonesia", "Malaysia", "Vietnam", "Japan", "Russia", "UnitedStates",
	"Afghanistan", "Albania", "Algeria", "AmericanSamoa", "Andorra",
	"Angola", "Anguilla", "AntiguaAndBarbuda", "Argentina", "Armenia",
	"Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain",
	"Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin",
	"Bermuda", "Bhutan", "Bolivia", "BosniaAndHerzegovina", "Botswana",
	"Brazil", "TheBritishVirginIslands", "BruneiDarussalam", "Bulgaria",
	"BurkinaFaso", "Burundi", "Cambodia", "Cameroon", "Canada",
	"CapeVerde", "CaymanIslands", "CentralAfricanRepublic", "Chad",
	"Chile", "Colombia", "Comoros", "RepublicOfTheCongo", "CongoDemocraticRepublic",
	"CookIslands", "CostaRica", "Croatia", "Cuba", "Cyprus",
	"CzechRepublic", "Denmark", "Djibouti", "Dominica",
	"DominicanRepublic", "EastTimor", "Ecuador", "Egypt", "Salvador",
	"EquatorialGuinea", "Eritrea", "Estonia", "Ethiopia",
	"MalvinasIslands(Falkland)", "FaroeIslands", "Fiji", "Finland", "France",
	"FrenchGuiana", "FrenchPolynesia", "Gabon", "Gambia", "Georgia",
	"Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada",
	"Guadeloupe", "Guam", "Guatemala", "Guinea", "GuineaBissau", "Guyana",
	"Haiti", "Honduras", "HongKong(China)", "Hungary", "Iceland", "India", "MIDE for SI",
	"Iraq", "Ireland", "IsleOfMan", "Israel", "Italy", "Jamaica",
	"Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan",
	"Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya",
	"Liechtenstein", "Lithuania", "Luxembourg", "Macau(China)", "Macedonia",
	"Madagascar", "Malawi", "Maldives", "Mali", "Malta",
	"MarshallIslands", "Martinique", "Mauritania", "Mauritius", "Mexico",
	"FederatedStatesOfMicronesia", "Moldova", "Monaco", "Mongolia", "Montenegro",
	"Montserrat", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru",
	"Nepal", "Netherlands", "NewCaledonia", "NewZealand", "Nicaragua",
	"Niger", "Nigeria", "Niue", "NorfolkIsland", "NorthKorea",
	"NorthernMarianaIslands", "Norway", "Oman", "Pakistan", "Palau",
	"Palestine", "Panama", "PapuaNewGuinea", "Paraguay", "Peru",
	"Philippines", "PitcairnIslands", "Poland", "Portugal", "PuertoRico",
	"Qatar", "Romania", "Rwanda", "SaintHelena", "SaintKittsAndNevis",
	"SaintLucia", "SaintPierreAndMiquelon", "SaintVincentAndtheGrenadines",
	"Samoa", "SanMarino", "SaudiArabia", "Senegal", "Serbia", "Seychelles",
	"SierraLeone", "SintMaarten", "Slovakia", "Slovenia", "SolomonIslands",
	"Somalia", "SouthAfrica", "SouthKorea", "SouthSudan", "Spain",
	"SriLanka", "Sudan", "Suriname", "SvalbardAndJanMayen", "Swaziland",
	"Sweden", "Switzerland",  "Tajikistan", "Tanzania", "Togo",
	"Tokelau", "Tonga", "TrinidadAndTobago", "Tunisia", "Turkey",
	"Turkmenistan", "TurksAndCaicosIslands", "Tuvalu",
	"UnitedStatesVirginIslands", "Uganda", "Ukraine", "UnitedArabEmirates",
	"UnitedKingdom", "Uruguay", "Uzbekistan", "Vanuatu", "Venezuela",
	"WallisAndFutuna", "Yemen", "Zambia", "Zimbabwe", "IvoryCoast"
	,"DutchCaribbean","WesternSahara","ChristmasIsland","Brunei","Cocos(Keeling)Islands","SaintBarthelemy","Curacao","FrenchSaintMartin"
	,"USMinorOutlyingIslands","SouthGeorgiaAndTheSouthSand","Antarctica","BouvetIsland","FrenchSouthernTerritories","HeardIsland&McDonaldIsland"
	,"AlandIslands","Guernsey","Vatican","Jersey","SaoTomeAndPrincipe","Reunion","BritishIndianOceanTerritory","Mayotte","Bonaire"];/*}*/

const countryMap = {"Belarus":"3","Philippines":"8","SintMaarten":"-4","Morocco":"0","Kyrgyzstan":"6","Afghanistan":"4","Nicaragua":"-6","Haiti":"-5","France":"1",
		"MalvinasIslands(Falkland)":"-4","PuertoRico":"-4","Latvia":"2","CaymanIslands":"-4","Djibouti":"3","Bangladesh":"6","Panama":"-5","Uzbekistan":"5","Burundi":"2",
		"Guyana":"-4","Kiribati":"12","Mexico":"-6","Laos":"7","Canada":"-5","MarshallIslands":"12","Iceland":"0","PitcairnIslands":"-8","Guadeloupe":"-4",
		"Barbados":"-4","Lebanon":"2","EastTimor":"9","Lesotho":"2","NorfolkIsland":"11","Liechtenstein":"1","TheBritishVirginIslands":"-4",
		"CentralAfricanRepublic":"-7","SaintKittsAndNevis":"-4","Slovenia":"1","Montserrat":"-4","Macau(China)":"8","Mongolia":"8","Guatemala":"-6",
		"BosniaAndHerzegovina":"1","Egypt":"2","Russia":"3","SriLanka":"5","Angola":"1","MIDE for SI":"3","Taiwan(China)":"8","Slovakia":"1","Greece":"2","Maldives":"5",
		"SvalbardAndJanMayen":"1","Thailand":"7","Ukraine":"2","NewZealand":"12","Italy":"1","Iraq":"3","Tonga":"13","Moldova":"2","PapuaNewGuinea":"10",
		"Guinea":"0","Cyprus":"2","FederatedStatesOfMicronesia":"11","HongKong(China)":"8","Denmark":"1","Kuwait":"3","SaintPierreAndMiquelon":"-4","WallisAndFutuna":"12","Ghana":"0",
		"Pakistan":"5","SouthKorea":"9","BurkinaFaso":"0","CookIslands":"10","Gabon":"1","Montenegro":"1","CongoDemocraticRepublic":"2","Armenia":"4",
		"EquatorialGuinea":"1","Croatia":"1","Cameroon":"1","Sweden":"1","Zimbabwe":"2","Serbia":"1","Nigeria":"1","Estonia":"2","Martinique":"-4","Bolivia":"-4",
		"Liberia":"0","Turkmenistan":"5","Kenya":"3","TurksAndCaicosIslands":"-5","FrenchPolynesia":"-10","Peru":"-5","Malawi":"2","Dominica":"-4","Tunisia":"1",
		"China":"8","Gambia":"0","Uganda":"3","Togo":"0","Seychelles":"4","Sudan":"2","Malta":"1","Bahamas":"-5","Cambodia":"7","Zambia":"2","SaudiArabia":"3",
		"Belgium":"1","Anguilla":"-4","SolomonIslands":"11","DominicanRepublic":"-4","RepublicOfTheCongo":"1","Portugal":"0","Tanzania":"3","Mali":"0","Ecuador":"-5",
		"Indonesia":"7","SaintLucia":"-4","SaintVincentAndtheGrenadines":"-4","Luxembourg":"1","Chile":"-3","SouthAfrica":"2","SanMarino":"1","Bahrain":"3",
		"Fiji":"12","Niue":"-11","Palestine":"2","Samoa":"-11","Oman":"4","Turkey":"2","NewCaledonia":"11","Niger":"1","CzechRepublic":"2","Guam":"10","Chad":"1",
		"Mozambique":"2","Benin":"1","Romania":"2","TrinidadAndTobago":"-4","FrenchGuiana":"-3","Algeria":"1","Madagascar":"3","Comoros":"3","Belize":"-6",
		"Paraguay":"-4","Ireland":"0","Colombia":"-5","Switzerland":"1","SouthSudan":"3","Yemen":"3","Vanuatu":"11","Malaysia":"8","Aruba":"-4",
		"Albania":"1","SierraLeone":"0","SaintHelena":"0","Austria":"1","AmericanSamoa":"-11","Monaco":"1","Mauritania":"0","UnitedStates":"-8","Bermuda":"-4",
		"Hungary":"1","Mauritius":"4","Argentina":"-3","Poland":"1","Tokelau":"-10","Georgia":"4","Bulgaria":"2","Germany":"1","Norway":"1","Japan":"9",
		"UnitedArabEmirates":"4","Cuba":"-5","Nauru":"12","CostaRica":"-6","Tajikistan":"5","India":"5","Greenland":"-3","Macedonia":"1","Jordan":"2",
		"Senegal":"0","Eritrea":"3","Namibia":"1","Myanmar":"6","Uruguay":"-3","Libya":"2","Andorra":"1","Rwanda":"2","FaroeIslands":"0","Swaziland":"2",
		"NorthKorea":"9","Brazil":"-3","Venezuela":"-4","Qatar":"3","Tuvalu":"12","Salvador":"-6","Spain":"1","Palau":"9","Israel":"2","Bhutan":"6",
		"BruneiDarussalam":"8","Nepal":"5","Azerbaijan":"4","Vietnam":"7","Ethiopia":"3","Honduras":"-6","Australia":"10","NorthernMarianaIslands":"10",
		"Netherlands":"1","Gibraltar":"1","Somalia":"3","CapeVerde":"-1","AntiguaAndBarbuda":"-3","UnitedStatesVirginIslands":"-4","IsleOfMan":"0","Finland":"2",
		"Lithuania":"1","Suriname":"-3","Jamaica":"-5","UnitedKingdom":"0","Grenada":"-4","Singapore":"8","Botswana":"2","Kazakhstan":"6","GuineaBissau":"0","IvoryCoast":"0"};


        
const cityPositon = {
    "China":{"lng":116.233,"lat":39.542},
    "Taiwan(China)":{"lng":121.562405, "lat":24.728686},
    "SvalbardAndJanMayen":{"lng":15.864,"lat":78.157},
    "DutchCaribbean":{"lng":4.54,"lat":52.23},
    "Montserrat":{"lng":"-0.07","lat":"-53.3"},
    "WesternSahara":{"lng":"-13.12","lat":27.09},
    "Bhutan":{"lng":89.3813,"lat":27.2822},
    "EastTimor":{"lng":125.3447,"lat":8.3334},
    "Uzbekistan":{"lng":69.1607,"lat":41.1819},
    "Yemen":{"lng":44.1226,"lat":15.2107},
    "Armenia":{"lng":44.3032,"lat":40.0934},
    "Israel":{"lng":34.4611,"lat":32.0242},
    "Iraq":{"lng":44.2506,"lat":33.1955},
    "MIDE for SI":{"lng":51.2522,"lat":35.4146},
    "Qatar":{"lng":51.3103,"lat":25.1655},
    "Indonesia":{"lng":106.5042,"lat":6.1242},
    "India":{"lng":77.1311,"lat":28.3758},
    "Kyrgyzstan":{"lng":74.3516,"lat":42.5212},
    "Kazakhstan":{"lng":71.2648,"lat":51.1048},
    "Turkmenistan":{"lng":58.2248,"lat":37.5701},
    "Turkey":{"lng":32.5112,"lat":39.5545},
    "ChristmasIsland":{"lng":105.4,"lat":10.3},
    "Tajikistan":{"lng":68.4632,"lat":38.3356},
    "Cyprus":{"lng":33.2225,"lat":35.1003},
    "Bangladesh":{"lng":85.1,"lat":26.41},
    "Nepal":{"lng":85.1906,"lat":27.421},
    "Palestine":{"lng":35.1331,"lat":31.4626},
    "Pakistan":{"lng":73.0337,"lat":33.4305},
    "Bahrain":{"lng":50.3516,"lat":26.1253},
    "Brunei":{"lng":114.5655,"lat":4.5627},
    "SriLanka":{"lng":79.5054,"lat":6.5539},
    "Singapore":{"lng":103.493,"lat":1.1756},
    "Japan":{"lng":139.4927,"lat":35.4007},
    "NorthKorea":{"lng":125.4513,"lat":39.0155},
    "Cambodia":{"lng":104.5444,"lat":11.333},
    "Georgia":{"lng":44.4733,"lat":41.4235},
    "SaudiArabia":{"lng":46.433,"lat":24.3825},
    "Thailand":{"lng":100.3116,"lat":13.4351},
    "Kuwait":{"lng":48.0014,"lat":29.1946},
    "Cocos(Keeling)Islands":{"lng":96.3,"lat":"-12"},
    "Jordan":{"lng":35.5558,"lat":31.5658},
    "Myanmar":{"lng":96.0925,"lat":16.4701},
    "Laos":{"lng":102.3653,"lat":17.5746},
    "Philippines":{"lng":120.5857,"lat":14.3602},
    "Mongolia":{"lng":106.542,"lat":47.5517},
    "Vietnam":{"lng":105.5117,"lat":21.0127},
    "Azerbaijan":{"lng":49.5334,"lat":40.23},
    "Afghanistan":{"lng":69.1018,"lat":34.3143},
    "Oman":{"lng":58.3528,"lat":23.3652},
    "Argentina":{"lng":"-58.2503","lat":"-34.3644"},
    "UnitedArabEmirates":{"lng":55.2514,"lat":24.2835},
    "SouthKorea":{"lng":126.5727,"lat":37.3156},
    "Maldives":{"lng":73.3039,"lat":4.1027},
    "Malaysia":{"lng":101.4227,"lat":3.0902},
    "Lebanon":{"lng":35.3048,"lat":33.5314},
    "Belize":{"lng":"-88.4626","lat":17.1456},
    "Canada":{"lng":"-75.4154","lat":45.2442},
    "Guatemala":{"lng":"-90.32","lat":14.3713},
    "Cuba":{"lng":"-82.2318","lat":23.07},
    "CostaRica":{"lng":"-84.0455","lat":9.5538},
    "SaintLucia":{"lng":"-60.5903","lat":14.0014},
    "SaintKittsandNevis":{"lng":"-62.4351","lat":17.18},
    "SaintBarthelemy":{"lng":"-61.26","lat":16},
    "SaintVincentandtheGrenadines":{"lng":"-61.1604","lat":13.1218},
    "SaintPierreAndMiquelon":{"lng":"-56.12","lat":46.46},
    "Mexico":{"lng":"-99.075","lat":19.2438},
    "Dominica":{"lng":"-61.2318","lat":15.1758},
    "DominicanRepublic":{"lng":"-69.5327","lat":18.2845},
    "Anguilla":{"lng":"-63.0342","lat":18.131},
    "AntiguaAndBarbuda":{"lng":"-61.5042","lat":17.0656},
    "Nicaragua":{"lng":"-86.1619","lat":12.0852},
    "Bahamas":{"lng":"-77.2021","lat":25.0358},
    "Barbados":{"lng":"-59.3636","lat":13.055},
    "Panama":{"lng":"-79.3108","lat":8.594},
    "Curacao":{"lng":"-68.97","lat":12.17},
    "CaymanIslands":{"lng":"-81.2229","lat":19.1744},
    "Grenada":{"lng":"-61.4456","lat":12.031},
    "Greenland":{"lng":"-51.4317","lat":64.11},
    "FrenchSaintMartin":{"lng":"-63.03","lat":18.02},
    "PuertoRico":{"lng":"-66.0306","lat":18.26},
    "Honduras":{"lng":87.124,"lat":14.055},
    "Haiti":{"lng":"-72.2012","lat":18.3222},
    "Jamaica":{"lng":"-76.4732","lat":17.5934},
    "TurksAndCaicosIslands":{"lng":"-71.0842","lat":21.272},
    "TrinidadandTobago":{"lng":"-61.2844","lat":10.3934},
    "Guadeloupe":{"lng":"-61.432","lat":15.5954},
    "Bermuda":{"lng":"-64.47","lat":32.17},
    "UnitedStates":{"lng":"-77.0033","lat":38.5324},
    "USMinorOutlyingIslands":{"lng":"-77.02","lat":"-38.53"},
    "UnitedStatesVirginIslands":{"lng":"-64.5556","lat":18.2036},
    "TheBritishVirginIslands":{"lng":"-64.3719","lat":18.2537},
    "SintMaarten":{"lng":"-63.01","lat":18.01},
    "Salvador":{"lng":"-891205","lat":13.4224},
    "Aruba":{"lng":"-70.0135","lat":12.3128},
    "Martinique":{"lng":"-61.0317","lat":14.3634},
    "SouthGeorgiaAndTheSouthSand":{"lng":"-85.263","lat":"-25.671"},
    "Antarctica":{"lng":"-0.071389","lat":"-75.250973"},
    "BouvetIsland":{"lng":3.28,"lat":"-54.4"},
    "FrenchSouthernTerritories":{"lng":51.7561,"lat":"-46.4114"},
    "HeardIsland&McDonaldIsland":{"lng":149.07,"lat":"-35.17"},
    "Uruguay":{"lng":"-56.0925","lat":"-34.5338"},
    "Ecuador":{"lng":"-78.3043","lat":"-0.1323"},
    "Colombia":{"lng":"-74.0458","lat":4.3639},
    "Guyana":{"lng":"-58.0916","lat":6.482},
    "Venezuela":{"lng":"-66.5406","lat":10.2928},
    "Paraguay":{"lng":"-57.3814","lat":"-25.1801"},
    "Brazil":{"lng":"-47.5353","lat":"-15.4732"},
    "Chile":{"lng":"-70.3832","lat":"-33.2808"},
    "FrenchGuiana":{"lng":"-52.1949","lat":4.5605},
    "Bolivia":{"lng":"-68.0851","lat":"-16.3"},
    "Peru":{"lng":"-77.0243","lat":"-12.0535"},
    "Suriname":{"lng":"-55.1","lat":5.5},
    "MalvinasIslands(Falkland)":{"lng":"-59.51","lat":"-51.4"},
    "Guam":{"lng":144.4447,"lat":13.28},
    "NorthernMarianaIslands":{"lng":145.4522,"lat":15.1051},
    "Tuvalu":{"lng":179.1201,"lat":"-8.3059"},
    "Kiribati":{"lng":172.5843,"lat":1.1946},
    "FederatedStatesOfMicronesia":{"lng":158.1232,"lat":6.5737},
    "PapuaNewGuinea":{"lng":147.08,"lat":"-9.24"},
    "Palau":{"lng":134.2904,"lat":7.2038},
    "CookIslands":{"lng":"-159.45","lat":"-21.12"},
    "SolomonIslands":{"lng":159.5724,"lat":"-9.2552"},
    "Tokelau":{"lng":"-171.1126","lat":"-9.2154"},
    "Fiji":{"lng":178.3,"lat":"-18.06"},
    "NewCaledonia":{"lng":166.2656,"lat":"-22.1633"},
    "NewZealand":{"lng":174.4657,"lat":"-41.1858"},
    "Tonga":{"lng":"-174","lat":"-21.1"},
    "FrenchPolynesia":{"lng":"-149.3342","lat":"-17.3202"},
    "Australia":{"lng":149.0229,"lat":"-35.2059"},
    "Nauru":{"lng":166.5448,"lat":"-0.3132"},
    "WallisAndFutuna":{"lng":"-176.1029","lat":"-13.1655"},
    "Vanuatu":{"lng":168.1915,"lat":"-17.4425"},
    "PitcairnIslands":{"lng":"-130.06","lat":"-25.04"},
    "Niue":{"lng":"-169.55","lat":"-19.03"},
    "AmericanSamoa":{"lng":"-170.4212","lat":"-14.1626"},
    "Samoa":{"lng":"-171.45","lat":13.48},
    "NorfolkIsland":{"lng":167.5711,"lat":"-29.0202"},
    "MarshallIslands":{"lng":171.2149,"lat":7.0719},
    "Denmark":{"lng":12.34,"lat":55.41},
    "Ukraine":{"lng":30.28,"lat":50.3},
    "Russia":{"lng":37.35,"lat":55.45},
    "Bulgaria":{"lng":23.2,"lat":42.45},
    "Croatia":{"lng":15.58,"lat":45.5},
    "Iceland":{"lng":"-21.57","lat":64.1},
    "Liechtenstein":{"lng":9.31,"lat":47.08},
    "Hungary":{"lng":19.05,"lat":47.29},
    "Luxembourg":{"lng":6.09,"lat":49.37},
    "SanMarino":{"lng":12.3,"lat":43.55},
    "Serbia":{"lng":20.28,"lat":"-44.49"},
    "AlandIslands":{"lng":20.05,"lat":60.283},
    "Austria":{"lng":16.22,"lat":"-47.13"},
    "Andorra":{"lng":1.31,"lat":42.3},
    "Greece":{"lng":23.46,"lat":37.58},
    "Germany":{"lng":13.25,"lat":52.3},
    "Italy":{"lng":12.29,"lat":41.54},
    "Latvia":{"lng":24.08,"lat":56.53},
    "Norway":{"lng":10.45,"lat":59.55},
    "CzechRepublic":{"lng":14.26,"lat":50.05},
    "Moldova":{"lng":28.5,"lat":"-47"},
    "Monaco":{"lng":7.25,"lat":43.43},
    "Slovakia":{"lng":17.07,"lat":48.1},
    "Slovenia":{"lng":14.33,"lat":46.04},
    "Guernsey":{"lng":"-2.33","lat":49.26},
    "Vatican":{"lng":12.27,"lat":41.54},
    "Belgium":{"lng":4.21,"lat":50.51},
    "France":{"lng":2.2,"lat":48.5},
    "FaroeIslands":{"lng":"-6.56","lat":62.05},
    "Poland":{"lng":21,"lat":52.13},
    "Jersey":{"lng":"-2.12","lat":49.22},
    "Ireland":{"lng":"-6.15","lat":53.21},
    "Estonia":{"lng":24.48,"lat":59.22},
    "Sweden":{"lng":18.03,"lat":59.2},
    "Switzerland":{"lng":7.28,"lat":46.57},
    "Belarus":{"lng":27.3,"lat":53.52},
    "Gibraltar":{"lng":5.21,"lat":36.08},
    "Lithuania":{"lng":25.19,"lat":54.38},
    "Romania":{"lng":26.1,"lat":44.27},
    "Finland":{"lng":25.03,"lat":60.15},
    "UnitedKingdom":{"lng":"-0.05","lat":51.36},
    "Netherlands":{"lng":4.54,"lat":52.23},
    "Portugal":{"lng":"-9.1","lat":38.42},
    "Spain":{"lng":"-3.45","lat":40.25},
    "Albania":{"lng":19.5,"lat":41.2},
    "Macedonia":{"lng":21.26,"lat":42.01},
    "IsleOfMan":{"lng":"-4.54613","lat":54.25859},
    "Malta":{"lng":14.31,"lat":35.54},
    "Montenegro":{"lng":122.07,"lat":41.41},
    "CentralAfricanRepublic":{"lng":18.35,"lat":4.22},
    "Uganda":{"lng":32.3,"lat":0.2},
    "Chad":{"lng":14.59,"lat":12.1},
    "CapeVerde":{"lng":"-23.34","lat":15.02},
    "Gambia":{"lng":"-16.4","lat":13.28},
    "Guinea":{"lng":"-13.49","lat":9.29},
    "GuineaBissau":{"lng":"-15.45","lat":11.45},
    "RepublicOfTheCongo":{"lng":15.12,"lat":"-4.09"},
    "CongoDemocraticRepublic":{"lng":15.15,"lat":"-4.2"},
    "Libya":{"lng":13.119,"lat":32.548},
    "Liberia":{"lng":"-10.47","lat":6.18},
    "Ghana":{"lng":"-0.06","lat":5.35},
    "Gabon":{"lng":9.26,"lat":0.25},
    "SouthSudan":{"lng":31.35,"lat":4.51},
    "SouthAfrica":{"lng":18.27,"lat":"-33.55"},
    "Botswana":{"lng":25.57,"lat":"-24.45"},
    "Rwanda":{"lng":30.04,"lat":"-1.59"},
    "Eritrea":{"lng":38.55,"lat":15.19},
    "Djibouti":{"lng":42.2,"lat":11.08},
    "Cameroon":{"lng":11.35,"lat":3.5},
    "SaoTomeAndPrincipe":{"lng":6.39,"lat":0.1},
    "Tanzania":{"lng":35.45,"lat":"-6.08"},
    "Egypt":{"lng":31.17,"lat":"-30"},
    "Ethiopia":{"lng":38.42,"lat":9.02},
    "Senegal":{"lng":"-17.29","lat":14.34},
    "SierraLeone":{"lng":"-13.17","lat":8.3},
    "Seychelles":{"lng":55.28,"lat":4.4},
    "Togo":{"lng":1.2,"lat":6.09},
    "Angola":{"lng":13.3,"lat":"-9"},
    "Nigeria":{"lng":7.32,"lat":9.05},
    "Niger":{"lng":2.06,"lat":13.27},
    "BurkinaFaso":{"lng":"-1.3","lat":12.15},
    "Burundi":{"lng":29.18,"lat":"-3.16"},
    "Morocco":{"lng":"-6.51","lat":34.02},
    "Swaziland":{"lng":31.06,"lat":"-26.18"},
    "Mauritania":{"lng":57.3,"lat":"-20.1"},
    "Mauritius":{"lng":57.29,"lat":"-20.09"},
    "Zimbabwe":{"lng":31.02,"lat":"-17.43"},
    "Reunion":{"lng":55.27,"lat":"-21.52"},
    "Comoros":{"lng":43.16,"lat":"-11.4"},
    "IvoryCoast":{"lng":"-5.17","lat":6.49},
    "Tunisia":{"lng":10.11,"lat":36.5},
    "Somalia":{"lng":45.25,"lat":2.02},
    "Namibia":{"lng":17.04,"lat":"-22.35"},
    "Kenya":{"lng":36.48,"lat":"-1.17"},
    "Sudan":{"lng":32.35,"lat":15.31},
    "BritishIndianOceanTerritory":{"lng":72,"lat":"-6"},
    "Mozambique":{"lng":32.32,"lat":"-25.58"},
    "Lesotho":{"lng":27.3,"lat":"-29.18"},
    "Benin":{"lng":2.42,"lat":6.23},
    "Zambia":{"lng":28.16,"lat":"-15.28"},
    "EquatorialGuinea":{"lng":8.5,"lat":3.45},
    "Algeria":{"lng":3.08,"lat":36.42},
    "Malawi":{"lng":33.48,"lat":"-14"},
    "Mayotte":{"lng":45.167,"lat":"-12.833"},
    "Madagascar":{"lng":47.31,"lat":"-18.55"},
    "Mali":{"lng":"-7.55","lat":12.34},
    "Bonaire":{"lng":"-63.249","lat":17.626},
    "BruneiDarussalam":{"lng":114.58,"lat":"-4.56"},
    "BosniaAndHerzegovina":{"lng":18.26,"lat":43.52},
    "SaintHelena":{"lng":"-5.43","lat":"-15.55"},
    "BiH":{"lng":18.23,"lat":43.51},
};

//巴西地图转成城市名称
const ib_city = {
    "Terra Boa":"Terra Boa",
    "Alvorada":"Alvorada",
    "Botucatu":"Botucatu",
    "Monte Carmelo":"Monte Carmelo",
    "Santo Antônio de Posse":"Santo Antonio de Posse",
    "Itanhandu":"Itanhandu",
    "São Sebastião do Caí":"Sao Sebastiao do Cai",
    "Aroeiras":"Aroeiras","Santa Cecília":"Santa Cecilia","Francisco Sá":"Francisco Sa","Barra de Santo Antônio":"Barra de Santo Antonio",
    "Autazes":"Autazes","Palmeira das MissõEs":"Palmeira das Missoes","Água Preta":"Agua Preta","Carazinho":"Carazinho","Marapanim":"Marapanim",
    "Mendes":"Mendes","Cambuí":"Cambui","Jaguariaíva":"Jaguariaiva","Arroio dos Ratos":"Arroio dos Ratos","Araioses":"Araioses","Matias Olímpio":"Matias Olimpio",
    "Cacequi":"Cacequi","Salgueiro":"Salgueiro","Altinópolis":"Altinopolis","Campo Mourão":"Campo Mourao","Alto Piquiri":"Alto Piquiri","Frutal":"Frutal","Viçosa":"Vicosa",
    "Resende":"Resende","Encruzilhada do Sul":"Encruzilhada do Sul","Imperatriz":"Imperatriz","Canguçu":"Cangucu","Ipatinga":"Ipatinga","Iguaí":"Iguai",
    "São José da Tapera":"Sao Jose da Tapera","Ipirá":"Ipira","São Luís de Montes Belos":"Sao Luis de Montes Belos","Firminópolis":"Firminopolis","Ipu":"Ipu",
    "Apiaí":"Apiai","Manacapuru":"Manacapuru","Mamanguape":"Mamanguape","Além Paraíba":"Alem Paraiba","Vespasiano":"Vespasiano","Itaituba":"Itaituba","Edéia":"Edeia",
    "Iperó":"Ipero","Rio Negro":"Rio Negro","Pocinhos":"Pocinhos","Paraty":"Parati","Iguatu":"Iguatu","Brasiléia":"Brasileia","Novo Lino":"Novo Lino",
    "Jaboatão dos Guararapes":"Jaboatao dos Guararapes","Amarante":"Amarante","Parnarama":"Parnarama","Catolé do Rocha":"Catole do Rocha","Campina Grande":"Campina Grande",
    "Inhapi":"Inhapi","Rio Pomba":"Rio Pomba","Elesbão Veloso":"Elesbao Veloso","Agudos":"Agudos","Maragogipe":"Maragogipe","Pedras de Fogo":"Pedras de Fogo","Maragogi":"Maragogi",
    "Farias Brito":"Farias Brito","Baraúna":"Barauna","Capão da Canoa":"Capao da Canoa","Mateus Leme":"Mateus Leme","Tamandaré":"Tamandare","Itaparica":"Itaparica",
    "Campos dos Goytacazes":"Campos","Santo Antônio de Pádua":"Santo Antonio de Padua","Carmo do Rio Verde":"Carmo do Rio Verde",
    "São João dos Patos":"Sao Joao dos Patos","Barreirinha":"Barreirinha","Parambu":"Parambu","Rio Bonito":"Rio Bonito","Nilópolis":"Nilopolis","Caçapava":"Cacapava",
    "Santo Amaro":"Santo Amaro","Viamão":"Viamao","Poço Branco":"Poco Branco","Pirassununga":"Pirassununga","Santa Leopoldina":"Santa Leopoldina","Minas Novas":"Minas Novas",
    "Timbiras":"Timbiras","Luzilândia":"Luzilandia","Horizonte":"Horizonte","Santo Antônio do Içá":"Santo Antonio do Ica","Mata de São João":"Mata de Sao Joao","Realeza":"Realeza",
    "Umarizal":"Umarizal","Bastos":"Bastos","Niterói":"Niteroi","Cândido Mendes":"Candido Mendes","Cianorte":"Cianorte","Carolina":"Carolina","Itu":"Itu","Fagundes":"Fagundes",
    "Rolândia":"Rolandia","Salvador":"Salvador","Ourinhos":"Ourinhos","Tupi Paulista":"Tupi Paulista","Praia Grande":"Praia Grande","São Miguel do Araguaia":"Sao Miguel do Araguaia",
    "Paratinga":"Paratinga","Severínia":"Severinia","Teutônia":"Teutonia","Pacajus":"Pacajus","Esplanada":"Esplanada","Juazeiro do Norte":"Juazeiro do Norte","Pancas":"Pancas",
    "Laguna":"Laguna","Igarapé-Açu":"Igarape Acu","Canguaretama":"Canguaretama","Ibiá":"Ibia","Orós":"Oros","Pontalina":"Pontalina","São Cristóvão":"Sao Cristovao",
    "Pinhais":"Pinhais","Linhares":"Linhares","Exu":"Exu","Joaquim Nabuco":"Joaquim Nabuco","Maracanaú":"Maracanau","Rio Largo":"Rio Largo","Pitanga":"Pitanga","Içara":"Icara",
    "Pirapora do Bom Jesus":"Pirapora do Bom Jesus","Passira":"Passira","Santana de Parnaíba":"Santana de Parnaiba","Lauro Muller":"Lauro Muller",
    "Vitória da Conquista":"Vitoria da Conquista","Camaçari":"Camacari","Milagres":"Milagres","Andradina":"Andradina","Guaraciaba do Norte":"Guaraciaba do Norte",
    "Campo Largo":"Campo Largo","Forquilha":"Forquilha","Nova Iguaçu":"Nova Iguacu","Engenheiro Beltrão":"Engenheiro Beltrao","Matão":"Matao",
    "Itamarandiba":"Itamarandiba","Ilha de Itamaracá":"Itamaraca","Cabreúva":"Cabreuva","Malhador":"Malhador","Paraibano":"Paraibano","Jatobá":"Jatoba","Três Coroas":"Tres Coroas",
    "Tomar do Geru":"Tomar do Geru","Tanabi":"Tanabi","Peruíbe":"Peruibe","Camanducaia":"Camanducaia","Pirapora":"Pirapora","Loanda":"Loanda","Congonhas":"Congonhas","Rolante":"Rolante",
    "João Monlevade":"Joao Monlevade","Picos":"Picos","Nepomuceno":"Nepomuceno","Herval":"Herval","Correia Pinto":"Correia Pinto","Baião":"Baiao","Jaguarari":"Jaguarari",
    "Quaraí":"Quarai","Centralina":"Centralina","Ibimirim":"Ibimirim","Itumbiara":"Itumbiara","Passo Fundo":"Passo Fundo","Campos Gerais":"Campos Gerais",
    "Severiano Melo":"Severiano Melo","Taperoá":"Taperoa","Pedro Velho":"Pedro Velho","Várzea Paulista":"Varzea Paulista","Brasília":"Brasilia","Caeté":"Caete",
    "Rio Formoso":"Rio Formoso","Simões Filho":"Simoes Filho","Botelhos":"Botelhos","Maruim":"Maruim","Mundo Novo":"Mundo Novo","Piracaia":"Piracaia",
    "Aparecida do Taboado":"Aparecida do Taboado","Igarapé-Miri":"Igarape Miri","Canutama":"Canutama","Caiapônia":"Caiaponia","Ipaba":"Ipaba","Missão Velha":"Missao Velha",
    "Ouro Preto":"Ouro Preto","Jucás":"Jucas","Mairinque":"Mairinque","Rubiataba":"Rubiataba","Cuité":"Cuite","Taquarana":"Taquarana","Campina Grande do Sul":"Campina Grande do Sul",
    "Guararema":"Guararema","Itapipoca":"Itapipoca","Rio do Sul":"Rio do Sul","Presidente Dutra":"Presidente Dutra","São João Evangelista":"Sao Joao Evangelista",
    "Veranópolis":"Veranopolis","Volta Redonda":"Volta Redonda","Natal":"Natal","São José da Laje":"Sao Jose da Laje","Santa Helena":"Santa Helena","Cerquilho":"Cerquilho",
    "Porecatu":"Porecatu","Casimiro de Abreu":"Casimiro de Abreu","Nova Olímpia":"Nova Olimpia","Poço Verde":"Poco Verde","Colniza":"Aripuana","Itacarambi":"Itacarambi",
    "Umirim":"Umirim","Tefé":"Tefe","Casa Branca":"Casa Branca","Presidente Epitácio":"Presidente Epitacio","Araripe":"Araripe","Mangaratiba":"Mangaratiba",
    "Conceição da Barra":"Conceicao da Barra","Palmeira":"Palmeira","Três Barras":"Tres Barras","Barra Mansa":"Barra Mansa","Ponta Porã":"Ponta Pora",
    "Castelo do Piauí":"Castelo do Piaui","Bom Despacho":"Bom Despacho","Araguari":"Araguari","Novo Hamburgo":"Novo Hamburgo","Laranjeiras":"Laranjeiras","Goianésia":"Goianesia",
    "Rio Novo":"Rio Novo","Angra dos Reis":"Angra dos Reis","Cabo de Santo Agostinho":"Cabo","Campos Belos":"Campos Belos","Guaçuí":"Guacui","Breves":"Breves",
    "Osvaldo Cruz":"Osvaldo Cruz","Cupira":"Cupira","São Mateus do Sul":"Sao Mateus do Sul","Aparecida":"Juazeirinho","Plácido de Castro":"Placido de Castro",
    "Pontal do Paraná":"Pontal do Parana","Mato Verde":"Mato Verde","Jutaí":"Jutai","São José do Campestre":"Sao Jose do Campestre","Pitimbu":"Pitimbu",
    "Poços de Caldas":"Pocos de Caldas","Santo Antônio":"Santo Antonio","Ibaté":"Ibate","Atibaia":"Atibaia","Hortolândia":"Hortolandia",
    "Igaraçu do Tietê":"Igaracu do Tiete","Hidrolândia":"Hydroland","Garanhuns":"Garanhuns","Votuporanga":"Votuporanga","Buritis":"Buritis","Itupeva":"Itupeva",
    "Vargem Alta":"Vargem Alta","Piedade":"Piedade","Jaraguá":"Jaragua","Ubaíra":"Ubaira","São João Batista":"St. John the Baptist","Santa Cruz do Rio Pardo":"Santa Cruz do Rio Pardo",
    "Cafelândia":"Cafelandia","Bragança":"Braganca","Recife":"Recife","Santa Maria do Pará":"Santa Maria do Para","Salto de Pirapora":"Salto de Pirapora",
    "Bom Jesus do Galho":"Bom Jesus do Galho","Barcarena":"Barcarena","Miguel Pereira":"Miguel Pereira","Feira de Santana":"Feira de Santana","Itaú de Minas":"Itau de Minas",
    "Taquarituba":"Taquarituba","Cavalcante":"Cavalcante","Cerro Corá":"Cerro Cora","Boa Vista":"Boa Vista","Conceição do Rio Verde":"Conceicao do Rio Verde","Carmo":"Carmo",
    "Nhamundá":"Nhamunda","Formosa":"Formosa","Paiçandu":"Paicandu","Major Isidoro":"Major Isidoro","Araçoiaba da Serra":"Aracoiaba da Serra","Inhuma":"Inhuma",
    "Jardim de Piranhas":"Jardim de Piranhas","Nanuque":"Nanuque","Itapetininga":"Itapetininga","Nova Granada":"Nova Granada","Miraí":"Mirai","Três Lagoas":"Tres Lagoas",
    "Coração de Jesus":"Coracao de Jesus","Ipiaú":"Ipiau","Itajaí":"Itajai","Imaculada":"Imaculada","Ibaiti":"Ibaiti","Lucélia":"Lucelia","Maricá":"Marica","Abaetetuba":"Abaetetuba",
    "Socorro":"Socorro","Urucurituba":"Urucurituba","Barra de São Francisco":"Barra de Sao Francisco","Lima Campos":"Dom Pedro","Iúna":"Iuna","Pauini":"Pauini",
    "Augusto Corrêa":"Augusto Correa","Portel":"Portel","São Caetano do Sul":"Sao Caetano do Sul","Concórdia":"Concord","Januária":"Januaria","Cruz das Almas":"Cruz das Almas",
    "Aragarças":"Aragarcas","Arcos":"Arcos","Japeri":"Japeri","Santa Luzia":"Santa Luzia","Santa Teresa":"Santa Teresa","Carlos Barbosa":"Carlos Barbosa",
    "Luís Correia":"Luis Correia","Belo Jardim":"Belo Jardim","Beberibe":"Beberibe","Caldas Novas":"Caldas Novas","Araguaiana Municipality":"Araguaiana",
    "Vitória":"Vitoria","Bagé":"Bage","Pirajuí":"Pirajui","Nova Cruz":"Nova Cruz","São Domingos":"Sao Domingos","Santa Fé do Sul":"Santa Fe do Sul","Pentecoste":"Pentecoste",
    "Promissão":"Promissao","Alto Longá":"Alto Longa","Valinhos":"Valinhos","Piumhi":"Piui","Miguel Alves":"Miguel Alves","Inhumas":"Inhumas","Codó":"Codo","Rio Real":"Rio Real",
    "Igarapé Grande":"Pocao de Pedras","Guaxupé":"Guaxupe","Esmeraldas":"Esmeraldas","Peçanha":"Pecanha","Bauru":"Bauru","Barra da Estiva":"Barra da Estiva","Rio Grande":"Rio Grande",
    "Coari":"Coari","Guaíba":"Guaiba","Cordeiro":"Cordeiro","Vitória de Santo Antão":"Vitoria de Santo Antao","Itaberaba":"Itaberaba","Ituiutaba":"Ituiutaba","Alfenas":"Alfenas",
    "Itabaiana":"Itabaiana","Taipu":"Taipu","Timon":"Timon","Jataizinho":"Jataizinho","Nova Friburgo":"Nova Friburgo","Jardim":"Jardim","Aquidabã":"Aquidaba","Taubaté":"Taubate",
    "Jaú":"Jau","Salgado de São Félix":"Salgado de Sao Felix","Bragança Paulista":"Braganca Paulista","Vicência":"Vicencia","Anastácio":"Anastacio","Pilar":"Pilar",
    "São Lourenço do Sul":"Sao Lourenco do Sul","Caetés":"Caetes","São Desidério":"Sao Desiderio","Marabá":"Maraba","SimõEs":"Simoes","Estância Velha":"Estancia Velha",
    "São Lourenço":"Sao Lourenco","Manaíra":"Manaira","Itapecerica":"Itapecerica","Alpinópolis":"Alpinopolis","União da Vitória":"Uniao da Vitoria","Crateús":"Crateus",
    "Petrolina de Goiás":"Petrolina de Goias","Bela Vista":"Bela Vista","Ribeirão":"Ribeirao Pernambuco","Santa Cruz do Capibaribe":"Santa Cruz do Capibaribe","Guaiúba":"Guaiuba",
    "Ocara":"Ocara","Varzelândia":"Varzelandia","Ortigueira":"Ortigueira","Toritama":"Toritama","Farroupilha":"Farroupilha","Neópolis":"Neopolis","Itaboraí":"Itaborai",
    "Tocantins":"Tocantins","Cafarnaum":"Cafarnaum","Pires do Rio":"Pires do Rio","Diadema":"Diadema","Barra do Corda":"Barra do Corda","Jaguariúna":"Jaguariuna","Açu":"Acu",
    "São Geraldo do Araguaia":"Sao Geraldo do Araguaia","Afogados da Ingazeira":"Afogados da Ingazeira","Orleans":"Orleans","São Bento":"Sao Bento","Urbano Santos":"Urbano Santos",
    "Upanema":"Upanema","Ipubi":"Ipubi","Barra do Garças":"Barra do Garcas","Óbidos":"Abidos","Marechal Cândido Rondon":"Marechal Candido Rondon","Piranhas":"Piranhas",
    "Itaporanga":"Itaporanga","Campo Grande":"Campo Grande","Campos Altos":"Campos Altos","Picuí":"Picui","Crato":"Crato","Vigia":"Vigia","Barra Bonita":"Barra Bonita",
    "Petrópolis":"Petropolis","Ibotirama":"Ibotirama","Santo Antônio da Platina":"Santo Antonio da Platina","Estância":"Resort","Passos":"Passos","Tarauacá":"Tarauaca",
    "Castelo":"Castelo","Salgado":"Salgado","Flórida Paulista":"Paulista Florida","Giruá":"Girua","Lages":"Lages","Pompéia":"Pompeia","Guaranésia":"Guaranesia","Encantado":"Encantado",
    "Diamantina":"Diamantina","Porto União":"Porto Uniao","Santa Rosa de Viterbo":"Santa Rosa de Viterbo","Senador Canedo":"Senador Canedo","Irará":"Irara","Ituberá":"Itubera","Diamantino":"Diamantino",
    "Terenos":"Terenos","Cunha":"Cunha","Araruama":"Araruama","Conceição da Feira":"Conceicao da Feira","Saubara":"Saubara","Balsas":"Balsas","Aguaí":"Aguai",
    "Almirante Tamandaré":"Almirante Tamandare","São Joaquim de Bicas":"Sao Joaquim de Bicas","São José de Ribamar":"Sao Jose de Ribamar",
    "Livramento de Nossa Senhora":"Livramento do Brumado","Juquiá":"Juquia","Itaguaí":"Itaguai","Humberto de Campos":"Humberto de Campos","Pirpirituba":"Pirpirituba",
    "Porto Velho":"Porto Velho","Lajeado":"Lajeado","Venâncio Aires":"Venancio Aires","Gurinhém":"Gurinhem","Belém do Brejo do Cruz":"Belem do Brejo do Cruz","Jacupiranga":"Jacupiranga","Silva Jardim":"Silva Jardim","São Raimundo Nonato":"Sao Raimundo Nonato","Santana do Livramento":"Santana do Livramento","Tremedal":"Tremedal","Embu das Artes":"Embu das Artes","Demerval Lobão":"Demerval Lobao","Amparo":"Amparo","Nova Prata":"Nova Prata","Manaus":"Manaus","Irati":"Irati","Contagem":"Contagem","Coremas":"Coremas","Tremembé":"Tremembe","Louveira":"Louveira","São João da Ponte":"Sao Joao da Ponte","Orizona":"Orizona","São Sebastião":"San Sebastian","Coração de Maria":"Coracao de Maria","Santo Estêvão":"Santo Estevao","Fernandópolis":"Fernandopolis","Santa Vitória do Palmar":"Santa Vitoria do Palmar","Indiaroba":"Indiaroba","Penalva":"Penalva","Santa Helena de Goiás":"Santa Helena de Goias","Itapagé":"Itapage","Caçapava do Sul":"Cacapava do Sul","Palmeirais":"Palmeirais","Nova Russas":"Nova Russas","Xique-Xique":"Xique Xique","Anagé":"Anage","Santo Antônio do Monte":"Santo Antonio do Monte","Guarapari":"Guarapari","Pontal":"Pontal","Araras":"Araras","Alenquer":"Alenquer","Nova Londrina":"Nova Londrina","Floriano":"Floriano","Águas de Lindóia":"Aguas de Lindoia","Malacacheta":"Malacacheta","São Leopoldo":"Sao Leopoldo","Clevelândia":"Clevelandia","Santa Maria do Suaçuí":"Santa Maria do Suacui","Rio Pardo":"Rio Pardo","Siderópolis":"Sideropolis","São Gonçalo do Amarante":"Sao Goncalo do Amarante","Conselheiro Lafaiete":"Conselheiro Lafaiete","São Gonçalo do Sapucaí":"Sao Goncalo do Sapucai","Lorena":"Lorena","Osório":"Osorio","Santa Inês":"Santa Ines","Santa Maria":"Santa Maria","Pio Ix":"Pio IX","Bequimão":"Bequimao","Castanhal":"Castanhal","São Caetano de Odivelas":"Sao Caetano de Odivelas","Conde":"Conde","Itororó":"Itororo","Ponto Novo":"Ponto Novo","Belo Oriente":"Belo Oriente","Triunfo":"Triunfo","Ecoporanga":"Ecoporanga","Macau":"Macau","Afuá":"Afua","Itajubá":"Itajuba","Cacoal":"Cacoal","Bezerros":"Bezerros","Piancó":"Pianco","Ituverava":"Ituverava","Pão de Açúcar":"Pao de Acucar","Umuarama":"Umuarama","Pedro II":"Pedro II","Sobral":"Sobral","Valente":"Valente","Miracema":"Miracema","Nossa Senhora da Glória":"Nossa Senhora da Gloria","Conceição do Jacuípe":"Conceicao do Jacuipe","Santo André":"Saint Andrew","Caraguatatuba":"Caraguatatuba","Capela do Alto":"Capela do Alto","Brejo Santo":"Brejo Santo","Padre Bernardo":"Padre Bernardo","Itiruçu":"Itirucu","São José do Egito":"Sao Jose do Egito","Itaqui":"Itaqui","Brusque":"Brusque","Massaranduba":"Massaranduba","Resplendor":"Resplendor","Santa Quitéria do Maranhão":"Santa Quiteria do Maranhao","Reserva":"Reserva","São Gabriel da Cachoeira":"Sao Gabriel da Cachoeira","Piritiba":"Piritiba","Umbuzeiro":"Umbuzeiro","Paragominas":"Paragominas","Teresina":"Teresina","Ilhéus":"Ilheus","Morro Agudo":"Morro Agudo","Ibicaraí":"Ibicarai","Muaná":"Muana","Tanguá":"Tangua","Ribeirão Bonito":"Ribeirao Bonito","Manhuaçu":"Manhuacu","Capanema":"Capanema","Uberaba":"Uberaba","Coroatá":"Coroata","Angicos":"Angicos","Montes Altos":"Montes Altos","Palmeiras de Goiás":"Palmeiras de Goias","Ipanguaçu":"Ipanguacu","Assaré":"Assare","Santo Antônio do Sudoeste":"Santo Antonio do Sudoeste","Barão de Cocais":"Barao de Cocais","Afonso Cláudio":"Afonso Claudio","Surubim":"Surubim","Niquelândia":"Niquelandia","Votorantim":"Votorantim","Borda da Mata":"Borda da Mata","Juatuba":"Juatuba","Itabela":"Guaratinga","Barretos":"Barretos","Glória do Goitá":"Gloria do Goita","Aracaju":"Aracaju","Santa Maria da Vitória":"Santa Maria da Vitoria","Goiana":"Goiana","Esteio":"Esteio","Teodoro Sampaio":"Teodoro Sampaio","Itapirapuã":"Itapirapua","Elias Fausto":"Elias Fausto","Caraúbas":"Caraubas","Caucaia":"Caucaia","Ribeirão das Neves":"Ribeirao das Neves","Conchas":"Conchas","Corumbá":"Corumba","Conchal":"Conchal","Bertioga":"Bertioga","Mar de Espanha":"Mar de Espanha","Papagaios":"Papagaios","Laranjeiras do Sul":"Laranjeiras do Sul","Santo Antônio do Leverger":"Santo Antonio do Leverger","Jaicós":"Jaicos","Lajinha":"Lajinha","Tibagi":"Tibagi","Divino das Laranjeiras":"Divino das Laranjeiras","Piraju":"Piraju","Olivença":"Olivenca","Capão Bonito":"Capao Bonito","Alvinópolis":"Alvinopolis","Sananduva":"Sananduva","Alagoinha":"Alagoinha","Itaberá":"Itabera","Arapongas":"Arapongas","Aracati":"Aracati","Varjota":"Varjota","Campo do Brito":"Campo do Brito","Dom Pedrito":"Dom Pedrito","Abreu e Lima":"Abreu e Lima","Camocim de São Félix":"Camocim de Sao Felix","Ibatiba":"Ibatiba","Charqueada":"Charqueada","Carangola":"Carangola","Sumé":"Sume","Cambuquira":"Cambuquira","Camocim":"Camocim","Águas Formosas":"Aguas Formosas","Atalaia":"Atalaia","Ibiapina":"Ibiapina","Mutuípe":"Mutuipe","Tucano":"Tucano","Divinópolis":"Divinopolis","Matinha":"Matinha","Urucará":"Urucara","Cabedelo":"Cabedelo","Otacílio Costa":"Otacilio Costa","Araranguá":"Ararangua","Quixadá":"Quixada","São Jerônimo":"Sao Jeronimo","Álvares Machado":"Alvares Machado","Maués":"Maues","Beneditinos":"Beneditinos","São Paulo de Olivença":"Sao Paulo de Olivenca","Itabira":"Itabira","Ipameri":"Ipameri","Barão de Melgaço":"Barao de Melgaco","Miguelópolis":"Miguelopolis","Peabiru":"Peabiru","São Gotardo":"Sao Gotardo","Taiobeiras":"Taiobeiras","Lagoa Nova":"Lagoa Nova","Ceres":"Ceres","Seabra":"Seabra","Riachão do Jacuípe":"Riachao do Jacuipe","Artur Nogueira":"Artur Nogueira","Maraial":"Maraial","Paraguaçu":"Paraguacu","Cametá":"Cameta","Rio Verde de Mato Grosso":"Rio Verde de Mato Grosso","Tutóia":"Tutoia","Santa Branca":"Santa Branca","Cubatão":"Cubatao","Alagoa Nova":"Alagoa Nova","Formosa do Rio Preto":"Formosa do Rio Preto","Caririaçu":"Caririacu","Inhambupe":"Inhambupe","Carmo do Rio Claro":"Carmo do Rio Claro","Rio Claro":"Rio Claro","Santo Antônio do Jardim":"Espirito Santo do Pinhal","Cruz Alta":"Cruz Alta","Horizontina":"Horizontina","Viradouro":"Viradouro","Patos":"Patos","Toledo":"Toledo","Bom Jesus da Lapa":"Bom Jesus da Lapa","São José do Rio Pardo":"Sao Jose do Rio Pardo","Itacoatiara":"Itacoatiara","Planaltina":"Planaltina","Santa Isabel do Rio Negro":"Santa Isabel do Rio Negro","Itapecuru Mirim":"Itapecuru Mirim","Embu-Guaçu":"Embu Guacu","Itambacuri":"Itambacuri","Igarassu":"Igarassu","Capoeiras":"Capoeiras","Marilândia":"Marilandia","Penha":"Penha","Nova Odessa":"Nova Odessa","Rio Branco do Sul":"Rio Branco do Sul","Ariquemes":"Ariquemes","João Pinheiro":"Joao Pinheiro","Ubatã":"Ubata","Paraipaba":"Paraipaba","Jacutinga":"Jacutinga","Extremoz":"Extremoz","Regeneração":"Regeneracao","Santo Antônio do Tauá":"Santo Antonio do Taua","Riacho de Santana":"Riacho de Santana","Itaí":"Itai","Moita Bonita":"Moita Bonita","Gameleira":"Gameleira","Penápolis":"Penapolis","São José do Belmonte":"Sao Jose do Belmonte","Franca":"Franca","Belo Horizonte":"Belo Horizonte","Ribas do Rio Pardo":"Ribas do Rio Pardo","Campo Maior":"Campo Maior","Itanhém":"Itanhem","Batalha":"Batalha","Tupã":"Tupa","Iracemápolis":"Iracemapolis","Piracuruca":"Piracuruca","Cantagalo":"Cantagalo","Ipaussu":"Ipaucu","Buriti Bravo":"Buriti Bravo","São José da Coroa Grande":"Sao Jose da Coroa Grande","São Pedro do Piauí":"Sao Pedro do Piaui","Pimenta Bueno":"Pimenta Bueno","Rio Grande da Serra":"Rio Grande da Serra","Porto da Folha":"Porto da Folha","São Miguel do Tapuio":"Sao Miguel do Tapuio","Monte Alegre de Sergipe":"Monte Alegre de Sergipe","Natividade":"Natividade","Vargem Grande do Sul":"Vargem Grande do Sul","Pindaré-Mirim":"Pindare Mirim","Dourados":"Dourados","Pelotas":"Pelotas","Gravatá":"Gravata","Ourém":"Ourem","Carira":"Carira","Perdões":"Perdoes","Cachoeira":"Cachoeira","Oliveira":"Oliveira","Aimorés":"Aimores","Braço do Norte":"Sao Jose","Pirapemas":"Pirapemas","Campinas":"Campinas","Lagarto":"Lagarto","Santa Quitéria":"Santa Quiteria","Sapiranga":"Sapiranga","Guará":"Guara","Amaraji":"Amaraji","Penedo":"Penedo","Reriutaba":"Reriutaba","Bicas":"Bicas","São José do Calçado":"Sao Jose do Calcado","Barreirinhas":"Barreirinhas","Cravinhos":"Cravinhos","Moreira Sales":"Moreira Sales","São Felipe":"Sobradinho","Bady Bassitt":"Bady Bassitt","Palhoça":"Palhoca","Fortaleza":"Fortaleza","Monsenhor Gil":"Monsenhor Gil","Curvelo":"Curvelo","Astorga":"Astorga","Goiatuba":"Goiatuba","Capinópolis":"Capinopolis","Mata Grande":"Mata Grande","Pesqueira":"Pesqueira","Santa Vitória":"Santa Vitoria","Colinas":"Colinas","Araucária":"Araucaria","Araçatuba":"Aracatuba","Marechal Deodoro":"Marechal Deodoro","Itambé":"Itambe","Marechal Floriano":"Marechal Floriano","Matozinhos":"Matozinhos","São João de Pirabas":"Sao Joao de Pirabas","Careiro da Várzea":"Careiro da Varzea","Jardinópolis":"Jardinopolis","Paraguaçu Paulista":"Paraguacu Paulista","Quijingue":"Quijingue","São Miguel do Iguaçu":"Sao Miguel do Iguacu","Santiago":"Santiago","Ibirataia":"Ibirataia","Campo Formoso":"Laje","Guariba":"Guariba","Astolfo Dutra":"Astolfo Dutra","Igreja Nova":"Igreja Nova","Araripina":"Araripina","Águas Belas":"Aguas Belas","Coaraci":"Coaraci","Lavras da Mangabeira":"Lavras da Mangabeira","Taquaritinga do Norte":"Taquaritinga do Norte","Tambaú":"Tambau","Cariré":"Carire","Chã Grande":"Cha Grande","Coronel Vivida":"Coronel Vivida","Mauá":"Maua","Santo Amaro da Imperatriz":"Santo Amaro da Imperatriz","Paramirim":"Paramirim","São Carlos":"Sao Carlos","João Neiva":"Joao Neiva","Varginha":"Varginha","Currais Novos":"Currais Novos","Catanduva":"Catanduva","Cícero Dantas":"Cicero Dantas","Senhor do Bonfim":"Senhor do Bonfim","Criciúma":"Criciuma","Esperança":"Esperanca","Itirapina":"Itirapina","Cascavel":"Cascavel","Sacramento":"Sacramento","Nossa Senhora do Socorro":"Nossa Senhora do Socorro","Urupês":"Urupes","Cardoso":"Cardoso","Feira Nova":"Feira Nova","Sengés":"Senges","Itapeva":"Itapeva","Porto Calvo":"Porto Calvo","Vitória do Mearim":"Vitoria do Mearim","Jaboticabal":"Jaboticabal","Patrocínio":"Sponsorship","Itapevi":"Itapevi","Boca do Acre":"Boca do Acre","Telêmaco Borba":"Telemaco Borba","Morro do Chapéu":"Morro do Chapeu","Quixeré":"Quixere","Novo Horizonte":"Novo Horizonte","Porto Feliz":"Porto Feliz","Viçosa do Ceará":"Vicosa do Ceara","São Miguel dos Campos":"Sao Miguel dos Campos","Ribeirão Branco":"Ribeirao Branco","Alhandra":"Alhandra","Paty do Alferes":"Paty do Alferes","Uberlândia":"Uberlandia","Brotas":"Brotas","São Joaquim":"Sao Joaquim","Chaves":"Tucuma","Ijuí":"Ijui","Guapó":"Guapo","Cândido Mota":"Candido Mota","Ribeirópolis":"Ribeiropolis","Juruti":"Juruti","Itapissuma":"Itapissuma","Cachoeira do Sul":"Cachoeira do Sul","Cachoeiras de Macacu":"Cachoeiras de Macacu","Várzea Grande":"Varzea Grande","Guaporé":"Guapore","Parintins":"Parintins","Espera Feliz":"Espera Feliz","Barra Velha":"Barra Velha","Santa Cruz do Sul":"Santa Cruz do Sul","Acajutiba":"Acajutiba","Conceição do Araguaia":"Conceicao do Araguaia","São Pedro do Sul":"SaoPedroDoSul,RioGrandeDoSul","Porangatu":"Porangatu","Lapão":"Lapao","Propriá":"Propria","Mirandópolis":"Mirandopolis","São Lourenço do Oeste":"Sao Lourenco dOeste","Cerro Largo":"Cerro Largo","Paranapanema":"Paranapanema","Coromandel":"Coromandel","Batatais":"Batatais","Goianira":"Goianira","Santa Gertrudes":"Santa Gertrudes","Uruçuí":"Urucui","Cruz do Espírito Santo":"Cruz do Espirito Santo","Santa Rosa":"Santa Rosa","Sapucaia do Sul":"Sapucaia do Sul","Santa Maria de Jetibá":"Jetiba","Caconde":"Caconde","Guapiaçu":"Guapiacu","Olho d\u0027Água das Cunhãs":"Vitorino Freire","Sumaré":"Sumare","Miracatu":"Miracatu","Seropédica":"Seropedica","Foz do Iguaçu":"Foz do Iguacu","Itapemirim":"Itapemirim","Faxinal":"Faxinal","Itaitinga":"Itaitinga","Altônia":"Altania","Capivari":"Capivari","Paulo Afonso":"Paulo Afonso","João Pessoa":"Joao Pessoa","Natuba":"Natuba","Três Corações":"Tres Coracoes","Bonito":"Bonito","Chavantes":"Chavantes","Passa Quatro":"Passa Quatro","Águia Branca":"Aguia Branca","Mari":"Mari","Afonso Bezerra":"Afonso Bezerra","Feijó":"Feijo","Alto Parnaíba":"Morros","Cosmópolis":"Cosmopolis","Canindé":"Caninde","Chopinzinho":"Chopinzinho","Maracaí":"Maracai","Pedro Leopoldo":"Pedro Leopoldo","Registro":"Registro","Bom Jesus dos Perdões":"Bom Jesus dos Perdoes","Buri":"Buri","Três Pontas":"Tres Pontas","Sousa":"Sousa","Quipapá":"Quipapa","Macaé":"Macae","Anicuns":"Anicuns","Antonina":"Antonina","Medianeira":"Medianeira","Iguape":"Iguape","Iguaba Grande":"Iguaba Grande","Itainópolis":"Itainopolis","Alegre":"Alegre","São Lourenço da Mata":"Sao Lourenco da Mata","Jacarezinho":"Jacarezinho","Limoeiro do Norte":"Limoeiro do Norte","Conceição das Alagoas":"Conceicao das Alagoas","Mantenópolis":"Mantenopolis","Piracicaba":"Piracicaba","Queimadas":"Queimadas","Conceição do Coité":"Conceicao do Coite","Campos do Jordão":"Campos do Jordao","Paracatu":"Paracatu","Guaraniaçu":"Guaraniacu","Carambeí":"Carambei","Cataguases":"Cataguases","Itaquaquecetuba":"Itaquaquecetuba","Imbituva":"Imbituva","Maracanã":"Maracana","Assis":"Assis","Bom Sucesso":"Bom Sucesso","Goiânia":"Goiania","Castro Alves":"Castro Alves","Coxim":"Coxim","Macatuba":"Macatuba","Redenção":"Redencao","Canindé de São Francisco":"Caninde de Sao Francisco","Paracuru":"Paracuru","Marau":"Marau","Colônia Leopoldina":"Colonia Leopoldina","Monte Alegre":"Monte Alegre","Ubajara":"Ubajara","Jaru":"Jaru","Ponta Grossa":"Ponta Grossa","Elói Mendes":"Eloi Mendes","Auriflama":"Auriflama","Gaspar":"Gaspar","Nova Venécia":"Nova Venecia","Itarantim":"Itarantim","Nova Lima":"Nova Lima","Paranaíba":"Paranaiba","Ibiporã":"Ibipora","Itatinga":"Itatinga","Nortelândia":"Nortelandia","Matriz de Camaragibe":"Matriz de Camaragibe","Santos":"Santos","Flores":"Flores","Itaguaçu":"Itaguacu","São Manuel":"Sao Manuel","Benevides":"Benevides","Jaraguá do Sul":"Jaragua do Sul","Junqueiro":"Junqueiro","Esperantina":"Esperantina","Lagoa Santa":"Lagoa Santa","São Tomé":"Saint Thomas","Joinville":"Joinville","São Luís do Quitunde":"Sao Luis do Quitunde","Biguaçu":"Biguacu","São Fidélis":"Sao Fidelis","Riachão do Dantas":"Riachao do Dantas","Jerônimo Monteiro":"Jeronimo Monteiro","Andaraí":"Vera Cruz","Boa Vista do Ramos":"Guajara","Jundiá":"Jundia","Juquitiba":"Juquitiba","São Domingos do Maranhão":"Sao Domingos do Maranhao","Olímpia":"Olimpia","Rondonópolis":"Rondonopolis","Brumado":"Brumado","Ibirama":"Ibirama","Lima Duarte":"Lima Duarte","Carandaí":"Carandai","Rio Pardo de Minas":"Rio Pardo de Minas","Apodi":"Apodi","Monte Mor":"Monte Mor","Trindade":"Trindade","Jacobina":"Jacobina","Castro":"Castro","Raposos":"Raposos","Rio Bananal":"Rio Bananal","Irituia":"Irituia","Simão Dias":"Simao Dias","Rio Preto da Eva":"Rio Preto da Eva","São Mateus do Maranhão":"Sao Mateus do Maranhao","Sertânia":"Sertania","Mutum":"Mutum","Novo Cruzeiro":"Novo Cruzeiro","Tomé-Açu":"Tome Acu","Arenápolis":"Arenapolis","Jataí":"Jatai","Gurupi":"Gurupi","Senador Pompeu":"Senador Pompeu","Itaíba":"Itaiba","Itapema":"Itapema","Nova Viçosa":"Nova Vicosa","São Gabriel":"Sao Gabriel","Araraquara":"Araraquara","São João do Paraíso":"Sao Joao do Paraiso","São Francisco":"Sao Francisco","Valença":"Valenca","Encruzilhada":"Encruzilhada","Carapicuíba":"Carapicuiba","Bela Vista de Goiás":"Bela Vista de Goias","Ibiúna":"Ibiuna","Anajatuba":"Anajatuba","Camamu":"Camamu","Alvarães":"Alvaraes","Pau Brasil":"Pau Brasil","São Sebastião do Passé":"Sao Sebastiao do Passe","Leopoldina":"Leopoldina","Desterro":"Desterro","Tabira":"Tabira","Coruripe":"Coruripe","Chuí":"Chui","Cruzeiro do Oeste":"Cruzeiro do Oeste","Itacaré":"Itacare","Caxambu":"Caxambu","Sarandi":"Sarandi, Rio Grande do Sul","Bananeiras":"Solanea","Guanhães":"Guanhaes","Igrejinha":"Igrejinha","Torres":"Torres","Minador do Negrão":"Minador do Negrao","Boquira":"Boquira","Ouro Preto do Oeste":"Ouro Preto do Oeste","Quatro Barras":"Quatro Barras","Riachão das Neves":"Riachao das Neves","Itanhaém":"Itanhaem","Rio Brilhante":"Rio Brilhante","Piaçabuçu":"Piacabucu","Biritiba-Mirim":"Biritiba Mirim","Apucarana":"Apucarana","Aparecida de Goiânia":"Aparecida de Goiania","Piquete":"Piquete","Delmiro Gouveia":"Delmiro Gouveia","Manga":"Manga","Cambuci":"Cambuci","Novo Aripuanã":"Novo Aripuana","Serra Redonda":"Alagoa Grande","Miranda":"Miranda","Gararu":"Gararu","Jaguaquara":"Jaguaquara","Palotina":"Palotina","Rio Novo do Sul":"Rio Novo do Sul","Bom Jesus":"Bom Jesus","América Dourada":"America Dourada","Cruzília":"Cruzilia","Jandaia do Sul":"Jandaia do Sul","Santana do Mundaú":"Santana do Mundau","Passagem Franca":"Passagem Franca","Colatina":"Colatina","Senador Guiomard":"Senador Guiomard","Coreaú":"Coreau","Russas":"Russas","Ribeirão Preto":"Ribeirao Preto","Viseu":"Viseu","Gilbués":"Gilbues","Curitiba":"Curitiba","Aracoiaba":"Aracoiaba","Rancharia":"Rancharia","Indaiatuba":"Indaiatuba","Wenceslau Braz":"Wenceslau Braz","Piracanjuba":"Piracanjuba","Manaquiri":"Manaquiri","Independência":"Independence","Ubatuba":"Ubatuba","Oeiras do Pará":"Oeiras do Para","Belém de São Francisco":"Belem de Sao Francisco","Jucurutu":"Jucurutu","Domingos Martins":"Domingos Martins","Conselheiro Pena":"Conselheiro Pena","Nazaré da Mata":"Nazare da Mata","Valença do Piauí":"Valenca do Piaui","Três de Maio":"Tres de Maio","Ibipeba":"Ibipeba","Santana do Matos":"Santana do Matos","Catende":"Catende","Maringá":"Maringa","Pirenópolis":"Pirenopolis","Cassilândia":"Cassilandia","Pindobaçu":"Pindobacu","Governador Valadares":"Governador Valadares","Agrestina":"Agrestina","Pedra Azul":"Pedra Azul","Uarini":"Uarini","Barroquinha":"Barroquinha","Itapira":"Itapira","Vacaria":"Vacaria","Santos Dumont":"Santos Dumont","Barueri":"Barueri","Turmalina":"Turmalina","Itupiranga":"Itupiranga","Cacimbinhas":"Cacimbinhas","Sirinhaém":"Sirinhaem","Mairi":"Mairi","Videira":"Videira","Assaí":"Assai","Bela Vista do Paraíso":"Bela Vista do Paraiso","Itapuí":"Itapui","Montanhas":"Montanhas","Pinheiro":"Pinheiro","Santo Antônio do Amparo":"Santo Antonio do Amparo","Tavares":"Tavares","Inhapim":"Inhapim","Ubaitaba":"Ubaitaba","Pederneiras":"Pederneiras","Japoatã":"Japoata","Itaúna":"Itauna","Uruburetama":"Uruburetama","Nova Olinda do Norte":"Nova Olinda do Norte","Uruguaiana":"Uruguaiana","Corbélia":"Corbelia","Itatuba":"Itatuba","Oeiras":"Oeiras","Taquari":"Taquari","Pindorama":"Pindorama","Brodowski":"Brodosqui","Rio das Pedras":"Rio das Pedras","Fartura":"Fartura","Canoinhas":"Canoinhas","Aquidauana":"Aquidauana","Pio Xii":"Pio XII","Jardim do Seridó":"Jardim do Serido","Guaramirim":"Guaramirim","Colorado":"Colorado","Cristinápolis":"Cristinapolis","São José do Rio Preto":"Sao Jose do Rio Preto","Ipojuca":"Ipojuca","Paripiranga":"Paripiranga","Ibirubá":"Ibiruba","Taboão da Serra":"Taboao da Serra","Cidreira":"Cidreira","Pinheiro Machado":"Pinheiro Machado","Rio Branco":"Rio Branco","Barbacena":"Barbacena","Santa Maria da Boa Vista":"Santa Maria da Boa Vista","Posse":"Posse","Taquara":"Taquara","Eirunepé":"Envira","João Alfredo":"Joao Alfredo","Altinho":"Altinho","Joaíma":"Joaima","Terra Rica":"Terra Rica","Capelinha":"Capelinha","Mineiros":"Mineiros","Porto Ferreira":"Porto Ferreira","Cambará":"Cambara","Cachoeirinha":"Cachoeirinha","Morrinhos":"Morrinhos","Carmo do Paranaíba":"Carmo do Paranaiba","Jaciara":"Jaciara","Maribondo":"Maribondo","Ivoti":"Ivoti","Macapá":"Macapa","Areal":"Areal","Mossoró":"Mossoro","Baixo Guandu":"Baixo Guandu","Pereira Barreto":"Pereira Barreto","Ibirité":"Ibirite","Padre Paraíso":"Padre Paraiso","São Luiz Gonzaga":"Sao Luiz Gonzaga","Ibiraçu":"Ibiracu","Goiás":"Goias","Rio de Janeiro":"Rio de Janeiro","Adamantina":"Adamantina","Altamira":"Altamira","Capitão Poço":"Capitao Poco","Pitangui":"Pitangui","Pendências":"Pendencias","Ibicuí":"Ibicui","Buerarema":"Buerarema","Lagoa do Itaenga":"Lagoa do Itaenga","Arujá":"Aruja","Fernando de Noronha":"Fernando de Noronha","São Francisco de Paula":"Sao Francisco de Paula","Pombal":"Pombal","Iaciara":"Iaciara","Itagibá":"Itagiba","Cabo Frio":"Cabo Frio","Tatuí":"Tatui","Açucena":"Acucena","Tapejara":"Tapejara","Monte Sião":"Monte Siao","Garça":"Garca","João Câmara":"Joao Camara","Prainha":"Prainha","Pimenteiras":"Pimenteiras","Barras":"Barras","São Roque":"Sao Roque","Ponte Nova":"Ponte Nova","Corinto":"Corinto","Imbituba":"Imbituba","Suzano":"Suzano","Pastos Bons":"Raposa","Manicoré":"Manicore","Igarapé":"Igarape","Manhumirim":"Manhumirim","Pradópolis":"Pradopolis","Iranduba":"Iranduba","São Sebastião do Paraíso":"Sao Sebastiao do Paraiso","Buriti dos Lopes":"Buriti dos Lopes","Cássia":"Cassia","Itabaianinha":"Itabaianinha","Mulungu":"Mulungu","Americana":"Americana","São Paulo":"Sao Paulo","Paraisópolis":"Paraisopolis","Mirante do Paranapanema":"Mirante do Paranapanema","Tupanatinga":"Tupanatinga","Bacabal":"Bacabal","Itatiaia":"Itatiaia","Una":"Una","Abaeté":"Abaete","Taguatinga":"Taguatinga","Jacaraú":"Jacarau","Mandaguari":"Mandaguari","Tomazina":"Terra Roxa","Dois Córregos":"Dois Corregos","Frei Paulo":"Frei Paulo","Quatis":"Quatis","Matias Barbosa":"Matias Barbosa","Bujaru":"Bujaru","Palmas de Monte Alto":"Palmas de Monte Alto","Santo Augusto":"Santo Augusto","Porto Real":"Porto Real","Aracruz":"Aracruz","Londrina":"Londrina","Maceió":"Maceio","Caetité":"Caetite","Tapes":"Tapes","Ruy Barbosa":"Terra Nova","Pedregulho":"Pedregulho","Três Passos":"Tres Passos","Baependi":"Baependi","Macaíba":"Macaiba","Puxinanã":"Puxinana","Chapada dos Guimarães":"Chapada dos Guimaraes","Xanxerê":"Xanxere","Américo Brasiliense":"Americo Brasiliense","Acopiara":"Acopiara","Mombaça":"Mombaca","Chorozinho":"Chorozinho","Nerópolis":"Neropolis","Brumadinho":"Brumadinho","Marialva":"Marialva","Cristalina":"Cristalina","Boa Viagem":"Boa Viagem","Chapecó":"Chapeco","Presidente Olegário":"Presidente Olegario","Humaitá":"Humaita","Pará de Minas":"Para de Minas","Areia":"Remigio","Mucurici":"Mucurici","Tanhaçu":"Tanhacu","Tapiramutá":"Tapiramuta","Teófilo Otoni":"Teofilo Otoni","Amarante do Maranhão":"Amarante do Maranhao","Pinhão":"Pinhao","Arcoverde":"Arcoverde","Guarapuava":"Guarapuava","Serra Negra":"Serra Negra","Santo Amaro das Brotas":"Santo Amaro das Brotas","Monte Alto":"Monte Alto","Guarujá":"Guaruja","Mafra":"Mafra","Campanha":"Campanha","Água Branca":"Agua Branca","Laranja da Terra":"Laranja da Terra","Ribeira do Pombal":"Ribeira do Pombal","Miguel Calmon":"Miguel Calmon","Fonte Boa":"Fonte Boa","Charqueadas":"Charqueadas","Queimados":"Queimados","Flores da Cunha":"Flores da Cunha","Carpina":"Carpina","Rosário Oeste":"Rosario Oeste","Curitibanos":"Curitibanos","Itaocara":"Itaocara","Ibitinga":"Ibitinga","Piraí":"Pirai","Codajás":"Codajas","Luz":"Luz","Blumenau":"Blumenau","São Francisco de Assis":"Sao Francisco de Assis","Campo Belo":"Campo Belo","Mocajuba":"Mocajuba","Aurora":"Aurora","Pedra Branca":"Pedra Branca","Manoel Urbano":"Manoel Urbano","Gandu":"Gandu","Tobias Barreto":"Tobias Barreto","Anápolis":"Anapolis","Jacareí":"Jacarei","Capela":"Capela","Orlândia":"Orlandia","Camapuã":"Camapua","Lagoa Formosa":"Lagoa Formosa","Araci":"Araci","Navegantes":"Navegantes","Serrana":"Serrana","Barrinha":"Barrinha","Governador Dix-Sept Rosado":"Governador Dix Sept Rosado","Itapuranga":"Itapuranga","Sete Lagoas":"Sete Lagoas","Gurupá":"Gurupa","Chapadinha":"Chapadinha","Mucuri":"Mucuri","Vila Velha":"Vila Velha","Euclides da Cunha":"Euclides da Cunha","Macaparana":"Macaparana","Águas Vermelhas":"Aguas Vermelhas","São Bernardo do Campo":"Sao Bernardo do Campo","Celso Ramos":"Celso Ramos","União":"Uniao","Itagi":"Itagi","Monte Azul Paulista":"Monte Azul Paulista","Paranaguá":"Paranagua","Conceição do Almeida":"Muritiba","Cândido de Abreu":"Candido de Abreu","São Paulo do Potengi":"Sao Paulo do Potengi","Serra Talhada":"Serra Talhada","Cruzeiro":"Cruzeiro","São José dos Campos":"Sao Jose dos Campos","Cajazeiras":"Cajazeiras","Viana":"Viana","Cuiabá":"Cuiaba","São João da Boa Vista":"Sao Joao da Boa Vista","São Joaquim da Barra":"Sao Joaquim da Barra","Descalvado":"Descalvado","São João del-Rei":"Sao Joao del Rei","Santa Isabel":"Santa Isabel","Piripiri":"Piripiri","Poá":"Poa","Batayporã":"Bataipora","Ipuã":"Ipua","Crixás":"Crixas","Porto de Moz":"Porto de Moz","Várzea da Palma":"Varzea da Palma","Belford Roxo":"Belford Roxo","Erechim":"Erechim","Pedra":"Pedra","Dona Inês":"Dona Ines","Barroso":"Barroso","Guia Lopes da Laguna":"Guia Lopes da Laguna","Campos Novos":"Campos Novos","Maraã":"Maraa","Santa Rita do Sapucaí":"Santa Rita do Sapucai","Mâncio Lima":"Mancio Lima","Jaguaruna":"Jaguaruna","Campestre":"Campestre","Campina Verde":"Campina Verde","Canto do Buriti":"Canto do Buriti","Iturama":"Iturama","Ladário":"Ladario","São Marcos":"Sao Marcos","Grajaú":"Grajau","Alterosa":"Alterosa","Boituva":"Boituva","Paraúna":"Parauna","São Gonçalo dos Campos":"Sao Goncalo dos Campos","Riachão":"Riachao","Maraú":"Marau","Uruana":"Uruana","Salinópolis":"Salinopolis","Araçuaí":"Aracuai","Monte Aprazível":"Monte Aprazivel","São José de Piranhas":"Sao Jose de Piranhas","Vitorino Freire":"Lago da Pedra","Pedreira":"Pedreira","Capinzal":"Capinzal","São Joaquim do Monte":"Sao Joaquim do Monte","Angatuba":"Angatuba","Pacaembu":"Pacaembu","São Miguel do Guamá":"Sao Miguel do Guama","Tuntum":"Tuntum","Iaçu":"Iacu","Correntina":"Correntina","Mogi Guaçu":"Mogi Guacu","Prata":"Prata","Bento Gonçalves":"Bento Goncalves","Lavras":"Lavras","Unaí":"Unai","Marco":"Marco","São José dos Pinhais":"Sao Jose dos Pinhais","Acaraú":"Acarau","Santo Ângelo":"Santo Angelo","Sabinópolis":"Sabinopolis","Madre de Deus":"Madre de Deus","Xapuri":"Xapuri","Sidrolândia":"Sidrolandia","Uruaçu":"Uruacu","Alto Araguaia":"Alto Araguaia","Nossa Senhora das Dores":"Nossa Senhora das Dores","Guiratinga":"Guiratinga","Barbalha":"Barbalha","Teixeira":"Teixeira","Guanambi":"Guanambi","São João Nepomuceno":"Sao Joao Nepomuceno","Paraíba do Sul":"Paraiba do Sul","Itapaci":"Itapaci","Olinda":"Olinda","Corupá":"Corupa","Extrema":"Extrema","São Mateus":"Sao Mateus","Baturité":"Baturite","São Pedro da Aldeia":"Sao Pedro da Aldeia","Florianópolis":"Florianopolis","Medeiros Neto":"Medeiros Neto","Brejinho":"Brejinho","Fortuna":"Fortuna","Cotia":"Cotia","Jequié":"Jequie","Muzambinho":"Muzambinho","Patu":"Patu","Traipu":"Traipu","Timbaúba":"Timbauba","Mazagão":"Mazagao","Caxias do Sul":"Caxias do Sul","Duartina":"Duartina","Rialma":"Rialma","Conceição do Mato Dentro":"Conceicao do Mato Dentro","Maracás":"Maracas","São Francisco do Conde":"Sao Francisco do Conde","Tietê":"Tiete","Trairi":"Trairi","Petrolina":"Petrolina","Dores do Indaiá":"Dores do Indaia","Tarumã":"Taruma","Formiga":"Formiga","Carutapera":"Carutapera","Irupi":"Irupi","Osasco":"Osasco","Parnamirim":"Parnamirim","Sapucaia":"Sapucaia","Tijucas":"Tijucas","Cláudio":"Claudio","Icatu":"Icatu","Dois Riachos":"Dois Riachos","Lins":"Lins","Vieirópolis":"Serra Branca","Aquiraz":"Aquiraz","Lapa":"Lapa","Santaluz":"Santaluz","Poxoréo":"Poxoreo","Iconha":"Iconha","Araxá":"Araxa","Buíque":"Buique","Curaçá":"Curaca","Bariri":"Bariri","Ilha Solteira":"Ilha Solteira","Ouro Branco":"Ouro Branco","Buritizeiro":"Buritizeiro","Candelária":"Candelaria","Itabuna":"Itabuna","Laranjal Paulista":"Laranjal Paulista","Ribeirão dos Índios":"Santo Anastacio","Soledade":"Soledade","Jaguaribe":"Jaguaribe","Guaratuba":"Guaratuba","Boquim":"Boquim","Monteiro":"Monteiro","Silvânia":"Silvania","Touros":"Touros","Mariana":"Mariana","General Salgado":"General Salgado","Terra Santa":"Terra Santa","Muniz Freire":"Muniz Freire","Bom Conselho":"Bom Conselho","Vazante":"Vazante","Andrelândia":"Andrelandia","Alagoinhas":"Alagoinhas","Flexeiras":"Flexeiras","Barra do Bugres":"Barra do Bugres","Andradas":"Andradas","Nova Petrópolis":"Nova Petropolis","Mogi Mirim":"Mogi Mirim","Iguatemi":"Iguatemi","São João":"Saint John","Caçu":"Cacu","Fronteiras":"Ipueiras","Bayeux":"Bayeux","Ouricuri":"Ouricuri","Eusébio":"Eusebio","Jaraguari":"Campo Verde","Porto Belo":"Porto Belo","Carauari":"Carauari","São Borja":"Sao Borja","Itabirito":"Itabirito","Mandaguaçu":"Mandaguacu","São João da Barra":"Sao Joao da Barra","Rosário do Sul":"Rosario do Sul","Jales":"Jales","Janaúba":"Janauba","Custódia":"Custodia","Vassouras":"Vassouras","Serra":"Serra","Barra dos Coqueiros":"Barra dos Coqueiros","Panambi":"Panambi","Juiz de Fora":"Juiz de Fora","Limoeiro":"Limoeiro","Jarinu":"Jarinu","Tupanciretã":"Tupancireta","Cordeirópolis":"Cordeiropolis","Bebedouro":"Bebedouro","Florestópolis":"Florestopolis","Areia Branca":"Areia Branca","Sombrio":"Sombrio","Armação dos Búzios":"Armacao de Buzios","Jandira":"Jandira","Patos de Minas":"Patos de Minas","Itamaraju":"Itamaraju","Rio das Ostras":"Rio das Ostras","Vianópolis":"Vianopolis","Arauá":"Araua","Simplício Mendes":"Simplicio Mendes","Timbó":"Timbo","Pinheiral":"Pinheiral","Espumoso":"Espumoso","Ceará-Mirim":"Ceara Mirim","Limeira":"Limeira","Martinópolis":"Martinopolis","Coité do Nóia":"Coite do Noia","Balneário Camboriú":"Balneario Camboriu","Portão":"Portao","Presidente Bernardes":"Presidente Bernardes","São Raimundo das Mangabeiras":"Sao Raimundo das Mangabeiras","Guaíra":"Guaira","Parelhas":"Parelhas","Curuçá":"Curuca","Arraial do Cabo":"Arraial do Cabo","Icó":"Ico","Caieiras":"Caieiras","Jequitinhonha":"Jequitinhonha","Piraquara":"Piraquara","Baixa Grande":"Baixa Grande","Guajará-Mirim":"Guajara Mirim","São João de Meriti":"Sao Joao de Meriti","Canela":"Canela","Oriximiná":"Oriximina","Ferraz de Vasconcelos":"Ferraz de Vasconcelos","Lagoa Seca":"Lagoa Seca","Paulista":"Paulista","Caicó":"Caico","Valparaíso":"Valparaiso","Montanha":"Montanha","Salinas":"Salinas","Mococa":"Mococa","Quatá":"Quata","Fundão":"Fundao","Mimoso do Sul":"Mimoso do Sul","Limoeiro de Anadia":"Limoeiro de Anadia","Buriti Alegre":"Buriti Alegre","Amargosa":"Amargosa","Itaberaí":"Itaberai","Parnaíba":"Parnaiba","Pilar do Sul":"Pilar do Sul","Bocaiúva":"Bocaiuva","Cabrobó":"Cabrobo","Iporã":"Iporan","Irecê":"Irece","Iporá":"Iporan","Tiradentes":"Tiradentes","Arara":"Arara","Serrinha":"Serrinha","Itararé":"Itarare","Princesa Isabel":"Princesa Isabel","Lajedo":"Lajedo","Pombos":"Pombos","Quirinópolis":"Quirinopolis","Marília":"Marilia","Panorama":"Panorama","Itapecerica da Serra":"Itapecerica da Serra","Santa Cruz Cabrália":"Santa Cruz Cabralia","Sertãozinho":"Sertaozinho","Ananindeua":"Ananindeua","Caculé":"Cacule","Tubarão":"Tubarao","Porciúncula":"Porciuncula","Orobó":"Orobo","Messias":"Messias","Guarulhos":"Guarulhos","Prado":"Prado","Arroio do Meio":"Arroio do Meio","Arari":"Arari","Pirapozinho":"Pirapozinho","Nobres":"Nobres","Duque de Caxias":"Duque de Caxias","Pomerode":"Pomerode","Anori":"Anori","Belém":"Belem","Brejo da Madre de Deus":"Brejo da Madre de Deus","Monte Santo de Minas":"Monte Santo de Minas","Caraí":"Carai","Uauá":"Uaua","Canavieiras":"Canavieiras","Recreio":"Recreio","Caruaru":"Caruaru","Jundiaí":"Jundiai","Limoeiro do Ajuru":"Limoeiro do Ajuru","Cedro":"Cedro","Poconé":"Pocone","Juripiranga":"Juripiranga","São José de Mipibu":"Sao Jose de Mipibu","Caratinga":"Caratinga","Capim Grosso":"Capim Grosso","São Francisco do Sul":"Sao Francisco do Sul","São Vicente":"Saint Vincent","Monte Alegre de Minas":"Monte Alegre de Minas","Frederico Westphalen":"Frederico Westphalen","Nísia Floresta":"Nisia Floresta","Santo Antônio de Jesus":"Santo Antonio de Jesus","Goianápolis":"Goianapolis","Ubá":"Uba","Dois Vizinhos":"Dois Vizinhos","Mongaguá":"Mongagua","Tauá":"Sao Joao dos Inhamuns","Belmonte":"Belmonte","Sorocaba":"Sorocaba","Uruçuca":"Urucuca","Siqueira Campos":"Siqueira Campos","Barreiras":"Barreiras","Machado":"Machado","Visconde do Rio Branco":"Visconde do Rio Branco","Itajuípe":"Itajuipe","Morro da Fumaça":"Morro da Fumaca","Francisco Beltrão":"Francisco Beltrao","Ribeirão Pires":"Ribeirao Pires","Avaré":"Avare","Santa Bárbara d\u0027Oeste":"Santa Barbara dOeste","Canoas":"Canoas","Alfredo Chaves":"Alfredo Chaves","Alto Paraná":"Alto Parana","Brasília de Minas":"Brasilia de Minas","Cerqueira César":"Cerqueira Cesar","Nova Floresta":"Nova Floresta","Palmares":"Palmares","Tucuruí":"Tucurui","Cururupu":"Cururupu","Barro Alto":"Barro Alto","Guararapes":"Guararapes","Esperantinópolis":"Esperantinopolis","Cajati":"Cajati","Saquarema":"Saquarema","Centenário do Sul":"Centenario do Sul","Boa Esperança do Sul":"Boa Esperanca do Sul","Igarapava":"Igarapava","Santa Rita do Passa Quatro":"Santa Rita do Passa Quatro","Franco da Rocha":"Franco da Rocha","Itaueira":"Itaueira","Salto":"Salto","Jaguarão":"Jaguarao","Junqueirópolis":"Junqueiropolis","Tangará":"Tangara","Paracambi":"Paracambi","Pontes e Lacerda":"Pontes e Lacerda","Lauro de Freitas":"Lauro de Freitas","São Luís":"Sao Luis","Presidente Venceslau":"Presidente Venceslau","Quixeramobim":"Quixeramobim","Paranavaí":"Paranavai","Boqueirão":"Boqueirao","Moreno":"Moreno","Cajamar":"Cajamar","Carinhanha":"Carinhanha","Floresta":"Floresta","Cajuru":"Cajuru","Novo Oriente":"Novo Oriente","Parobé":"Parobe","Anitápolis":"Anitapolis","Alta Floresta D\u0027Oeste":"Posto Fiscal Rolim de Moura","Carlos Chagas":"Carlos Chagas","Rio Piracicaba":"Rio Piracicaba","Altos":"Altos","Jeremoabo":"Jeremoabo","Porto Murtinho":"Porto Murtinho","Ibateguara":"Ibateguara","Francisco Morato":"Francisco Morato","Barra do Piraí":"Barra do Pirai","Abadiânia":"Abadiania","Santa Adélia":"Santa Adelia","Bambuí":"Bambui","Cumaru":"Cumaru","Monte Santo":"Monte Santo","Pato Branco":"Pato Branco","Boa Esperança":"Good Hope","Coelho Neto":"Coelho Neto","Guapimirim":"Guapimirim","Ampére":"Ampere","Anadia":"Anadia","São Sepé":"Sao Sepe","Japaratuba":"Japaratuba","Tianguá":"Tiangua","Itajobi":"Itajobi","Nova Soure":"Nova Soure","Caarapó":"Caarapo","Teresópolis":"Teresopolis","São Benedito do Rio Preto":"Sao Benedito do Rio Preto","Montes Claros":"Montes Claros","Mairiporã":"Mairipora","Luziânia":"Luziania","Não-Me-Toque":"Nao Me Toque","Pouso Alegre":"Pouso Alegre","Macaúbas":"Macaubas","Schroeder":"Schroeder","Espinosa":"Espinosa","Maracaçumé":"Maracacume","Canhotinho":"Canhotinho","Mirabela":"Mirabela","Indaial":"Indaial","São Bernardo":"Sao Bernardo","Monte Azul":"Monte Azul","Campos Sales":"Campos Sales","Satuba":"Satuba","Matelândia":"Matelandia","Itarana":"Itarana","Vargem Grande":"Vargem Grande","Coronel Fabriciano":"Coronel Fabriciano","José Bonifácio":"Jose Bonifacio","Lambari":"Lambari","Castilho":"Castilho","Regente Feijó":"Regente Feijo","Santarém":"Santarem","São João do Piauí":"Sao Joao do Piaui","Arapiraca":"Arapiraca","Joaçaba":"Joacaba","Joanópolis":"Joanopolis","Araruna":"Araruna","Sena Madureira":"Sena Madureira","Garibaldi":"Garibaldi","Júlio de Castilhos":"Julio de Castilhos","Arês":"Ares","Forquilhinha":"Forquilhinha","Borborema":"Borborema","Buritama":"Buritama","Olindina":"Olindina","Conceição do Castelo":"Conceicao do Castelo","Uiraúna":"Uirauna","Iraquara":"Iraquara","Senador José Porfírio":"Senador Jose Porfirio","Caaporã":"Caapora","Ituaçu":"Ituacu","Turiaçu":"Turiacu","Tupaciguara":"Tupaciguara","Carmo do Cajuru":"Carmo do Cajuru","Porto Real do Colégio":"Porto Real do Colegio","Itapicuru":"Itapicuru","Tramandaí":"Tramandai","Porto Alegre":"Porto Alegre","Urussanga":"Urussanga","Campo Alegre":"Campo Alegre","Palmital":"Palmital","Canarana":"Canarana","São Pedro":"Sao Pedro","Pompéu":"Pompeu","União dos Palmares":"Uniao dos Palmares","Taquaritinga":"Taquaritinga","Jitaúna":"Jitauna","Bom Jesus do Itabapoana":"Bom Jesus do Itabapoana","Mozarlândia":"Mozarlandia","Nova Era":"Nova Era","Murici":"Murici","Santana do Acaraú":"Santana do Acarau","Ilhabela":"Ilhabela","Morada Nova":"Morada Nova","Goianinha":"Goianinha","Presidente Médici":"Presidente Medici","Escada":"Escada","Igaci":"Igaci","Marataízes":"Marataizes","Araguaína":"Araguaina","Vilhena":"Vilhena","Sertanópolis":"Sertanopolis","Mascote":"Mascote","Rio Casca":"Rio Casca","José de Freitas":"Jose de Freitas","Arinos":"Arinos","Lagoa da Prata":"Lagoa da Prata","Areado":"Areado","Betim":"Betim","Acará":"Acara","Itaperuna":"Itaperuna","Matipó":"Matipo","Santa Cruz":"Santa Cruz","Oliveira dos Brejinhos":"Oliveira dos Brejinhos","São José":"Sao Jose, Santa Catarina","Entre Rios":"Entre Rios","Pariquera-Açu":"Pariquera Acu","Prudentópolis":"Prudentopolis","Moju":"Moju","Muriaé":"Muriae","Almenara":"Almenara","Brejo":"Brejo","Cachoeiro de Itapemirim":"Cachoeiro de Itapemirim","Benjamin Constant":"Benjamin Constant","Pitangueiras":"Pitangueiras","Umbaúba":"Umbauba","Jaguaruana":"Jaguaruana","Mogeiro":"Mogeiro","Três Rios":"Three Rivers","Birigui":"Birigui","Barreiros":"Barreiros","Poções":"Pocoes","Cipó":"Cipo","Santana do Ipanema":"Santana do Ipanema","Verdelândia":"Barreiro do Jaiba","Cambé":"Cambe","Guarabira":"Guarabira","Itápolis":"Itapolis","Bela Cruz":"Bela Cruz","Girau do Ponciano":"Girau do Ponciano","Porto Seguro":"Porto Seguro","Itatiba":"Itatiba","Paranhos":"Paranhos","Bernardino de Campos":"Bernardino de Campos","Itaquitinga":"Itaquitinga","Barra de Guabiraba":"Guabiraba","Amontada":"Amontada","Maxaranguape":"Sao Miguel","Eldorado":"Eldorado","Sarzedo":"Sarzedo","Maracaju":"Maracaju","Quebrangulo":"Quebrangulo","Guaratinguetá":"Guaratingueta","Itinga":"Itinga","Piúma":"Piuma","Porto Franco":"Porto Franco","Vinhedo":"Vinhedo","Santa Cruz das Palmeiras":"Santa Cruz das Palmeiras","Camaquã":"Camaqua","Alegrete":"Alegrete","Pindamonhangaba":"Pindamonhangaba","Timóteo":"Timoteo","Lagoa da Canoa":"Lagoa da Canoa","Ibirapitanga":"Ibirapitanga","Butiá":"Butia","Lagoa Vermelha":"Lagoa Vermelha","Martinho Campos":"Martinho Campos","Catu":"Catu","Paulínia":"Paulinia","São Bento do Sul":"Sao Bento do Sul","Palmas":"Palmas","São Félix do Xingu":"Sao Felix do Xingu","Caçador":"Cacador","Barra":"Barra","São Domingos do Prata":"Sao Domingos do Prata","São Lourenço da Serra":"Sao Lourenco da Serra","Arroio Grande":"Arroio Grande","Granja":"Granja","Piraí do Sul":"Pirai do Sul","Gravataí":"Gravatai","Bandeirantes":"Bandeirantes","Bueno Brandão":"Bueno Brandao","Mirador":"Mirador","Porteirinha":"Porteirinha","Santana do Paraíso":"Santana do Paraiso","Naviraí":"Porto Barra do Ivinheima","Mogi das Cruzes":"Mogi das Cruzes","Irauçuba":"Iraucuba","Cacimba de Dentro":"Cacimba de Dentro",
    "Rio Negrinho":"Rio Negrinho","Presidente Prudente":"Presidente Prudente","Catalão":"Catalao","Itaperuçu":"Itaperucu","Lençóis Paulista":"Lencois Paulista",
    "Itapetinga":"Itapetinga","Cananéia":"Cananeia","São Simão":"Sao Simao","Palmares do Sul":"Palmares do Sul","Leme":"Leme","Cruz":"Cruz","Tonantins":"Tonantins",
    "Caraíbas":"Sao Felipe"
};

// 时区 map
const timeZone = [
    {
        "label": "UTC -12",
        "value": "-12"
    },
    {
        "label": "UTC -11.5",
        "value": "-11.5"
    },
    {
        "label": "UTC -11",
        "value": "-11"
    },
    {
        "label": "UTC -10.5",
        "value": "-10.5"
    },
    {
        "label": "UTC -10",
        "value": "-10"
    },
    {
        "label": "UTC -9.5",
        "value": "-9.5"
    },
    {
        "label": "UTC -9",
        "value": "-9"
    },
    {
        "label": "UTC -8.5",
        "value": "-8.5"
    },
    {
        "label": "UTC -8",
        "value": "-8"
    },
    {
        "label": "UTC -7.5",
        "value": "-7.5"
    },
    {
        "label": "UTC -7",
        "value": "-7"
    },
    {
        "label": "UTC -6.5",
        "value": "-6.5"
    },
    {
        "label": "UTC -6",
        "value": "-6"
    },
    {
        "label": "UTC -5.5",
        "value": "-5.5"
    },
    {
        "label": "UTC -5",
        "value": "-5"
    },
    {
        "label": "UTC -4.5",
        "value": "-4.5"
    },
    {
        "label": "UTC -4",
        "value": "-4"
    },
    {
        "label": "UTC -3.5",
        "value": "-3.5"
    },
    {
        "label": "UTC -3",
        "value": "-3"
    },
    {
        "label": "UTC -2.5",
        "value": "-2.5"
    },
    {
        "label": "UTC -2",
        "value": "-2"
    },
    {
        "label": "UTC -1.5",
        "value": "-1.5"
    },
    {
        "label": "UTC -1",
        "value": "-1"
    },
    {
        "label": "UTC -0.5",
        "value": "-0.5"
    },
    {
        "label": "UTC 0",
        "value": "0"
    },
    {
        "label": "UTC +0.5",
        "value": "0.5"
    },
    {
        "label": "UTC +1",
        "value": "1"
    },
    {
        "label": "UTC +1.5",
        "value": "1.5"
    },
    {
        "label": "UTC +2",
        "value": "2"
    },
    {
        "label": "UTC +2.5",
        "value": "2.5"
    },
    {
        "label": "UTC +3",
        "value": "3"
    },
    {
        "label": "UTC +3.5",
        "value": "3.5"
    },
    {
        "label": "UTC +4",
        "value": "4"
    },
    {
        "label": "UTC +4.5",
        "value": "4.5"
    },
    {
        "label": "UTC +5",
        "value": "5"
    },
    {
        "label": "UTC +5.5",
        "value": "5.5"
    },
    {
        "label": "UTC +6",
        "value": "6"
    },
    {
        "label": "UTC +6.5",
        "value": "6.5"
    },
    {
        "label": "UTC +7",
        "value": "7"
    },
    {
        "label": "UTC +7.5",
        "value": "7.5"
    },
    {
        "label": "UTC +8",
        "value": "8"
    },
    {
        "label": "UTC +8.5",
        "value": "8.5"
    },
    {
        "label": "UTC +9",
        "value": "9"
    },
    {
        "label": "UTC +9.5",
        "value": "9.5"
    },
    {
        "label": "UTC +10",
        "value": "10"
    },
    {
        "label": "UTC +10.5",
        "value": "10.5"
    },
    {
        "label": "UTC +11",
        "value": "11"
    },
    {
        "label": "UTC +11.5",
        "value": "11.5"
    },
    {
        "label": "UTC +12",
        "value": "12"
    }
];

const chinaCityData = [
    {
        "country": "中国",
        "lng": "124.711526",
        "city": "大兴安岭",
        "cityShow": "大兴安岭",
        "lat": "52.335262"
    },
    {
        "country": "中国",
        "lng": "130.57",
        "city": "鸡西",
        "cityShow": "鸡西(黑龙江)",
        "lat": "45.17"
    },
    {
        "country": "中国",
        "lng": "123.48",
        "city": "甘南",
        "cityShow": "甘南",
        "lat": "47.9"
    },
    {
        "country": "中国",
        "lng": "129.58",
        "city": "牡丹江",
        "cityShow": "牡丹江",
        "lat": "44.6"
    },
    {
        "country": "中国",
        "lng": "130.83",
        "city": "七台河",
        "cityShow": "七台河",
        "lat": "45.82"
    },
    {
        "country": "中国",
        "lng": "130.35",
        "city": "佳木斯",
        "cityShow": "佳木斯",
        "lat": "46.83"
    },
    {
        "country": "中国",
        "lng": "127.53",
        "city": "黑河",
        "cityShow": "黑河",
        "lat": "50.22"
    },
    {
        "country": "中国",
        "lng": "127",
        "city": "绥化",
        "cityShow": "绥化",
        "lat": "46.63"
    },
    {
        "country": "中国",
        "lng": "128.92",
        "city": "伊春",
        "cityShow": "伊春(黑龙江)",
        "lat": "47.73"
    },
    {
        "country": "中国",
        "lng": "125.03",
        "city": "大庆",
        "cityShow": "大庆",
        "lat": "46.58"
    },
    {
        "country": "中国",
        "lng": "131.17",
        "city": "双鸭山",
        "cityShow": "双鸭山",
        "lat": "46.65"
    },
    {
        "country": "中国",
        "lng": "130.3",
        "city": "鹤岗",
        "cityShow": "鹤岗",
        "lat": "47.33"
    },
    {
        "country": "中国",
        "lng": "123.97",
        "city": "齐齐哈尔",
        "cityShow": "齐齐哈尔",
        "lat": "47.33"
    },
    {
        "country": "中国",
        "lng": "126.63",
        "city": "哈尔滨",
        "cityShow": "哈尔滨",
        "lat": "45.75"
    },
    {
        "country": "中国",
        "lng": "114.177",
        "city": "香港",
        "cityShow": "香港",
        "lat": "22.307"
    },
    {
        "country": "中国",
        "lng": "100.901059",
        "city": "海北",
        "cityShow": "海北",
        "lat": "36.959435"
    },
    {
        "country": "中国",
        "lng": "100.242143",
        "city": "果洛",
        "cityShow": "果洛",
        "lat": "34.4736"
    },
    {
        "country": "中国",
        "lng": "100.619542",
        "city": "海南",
        "cityShow": "海南",
        "lat": "36.280353"
    },
    {
        "country": "中国",
        "lng": "102.019988",
        "city": "黄南",
        "cityShow": "黄南",
        "lat": "35.517744"
    },
    {
        "country": "中国",
        "lng": "96.97",
        "city": "玉树",
        "cityShow": "玉树(青海)",
        "lat": "33.03"
    },
    {
        "country": "中国",
        "lng": "101.74",
        "city": "西宁",
        "cityShow": "西宁",
        "lat": "36.56"
    },
    {
        "country": "中国",
        "lng": "102.4017108900",
        "city": "海东",
        "cityShow": "海东",
        "lat": "36.4820900000"
    },
    {
        "country": "中国",
        "lng": "97.3711977427",
        "city": "海西",
        "cityShow": "海西",
        "lat": "37.3770797246"
    },
    {
        "country": "中国",
        "lng": "108.07",
        "city": "杨凌",
        "cityShow": "杨凌",
        "lat": "34.28"
    },
    {
        "country": "中国",
        "lng": "108.04",
        "city": "汉中",
        "cityShow": "汉中",
        "lat": "33.07"
    },
    {
        "country": "中国",
        "lng": "109.02",
        "city": "安康",
        "cityShow": "安康",
        "lat": "32.7"
    },
    {
        "country": "中国",
        "lng": "109.5",
        "city": "渭南",
        "cityShow": "渭南",
        "lat": "34.52"
    },
    {
        "country": "中国",
        "lng": "108.72",
        "city": "咸阳",
        "cityShow": "咸阳",
        "lat": "34.36"
    },
    {
        "country": "中国",
        "lng": "109.47",
        "city": "延安",
        "cityShow": "延安",
        "lat": "36.6"
    },
    {
        "country": "中国",
        "lng": "109.77",
        "city": "榆林",
        "cityShow": "榆林(陕西)",
        "lat": "38.3"
    },
    {
        "country": "中国",
        "lng": "107.15",
        "city": "宝鸡",
        "cityShow": "宝鸡",
        "lat": "34.38"
    },
    {
        "country": "中国",
        "lng": "109.11",
        "city": "铜川",
        "cityShow": "铜川",
        "lat": "35.09"
    },
    {
        "country": "中国",
        "lng": "108.95",
        "city": "西安",
        "cityShow": "西安",
        "lat": "34.27"
    },
    {
        "country": "中国",
        "lng": "109.9403909443",
        "city": "商洛",
        "cityShow": "商洛",
        "lat": "33.8703510524"
    },
    {
        "country": "中国",
        "lng": "106.54",
        "city": "重庆",
        "cityShow": "重庆",
        "lat": "29.59"
    },
    {
        "country": "中国",
        "lng": "120.51",
        "city": "葫芦岛",
        "cityShow": "葫芦岛",
        "lat": "40.45"
    },
    {
        "country": "中国",
        "lng": "122.03",
        "city": "盘锦",
        "cityShow": "盘锦",
        "lat": "41.07"
    },
    {
        "country": "中国",
        "lng": "120.42",
        "city": "朝阳",
        "cityShow": "朝阳(辽宁)",
        "lat": "41.58"
    },
    {
        "country": "中国",
        "lng": "123.85",
        "city": "铁岭",
        "cityShow": "铁岭",
        "lat": "42.32"
    },
    {
        "country": "中国",
        "lng": "123.17",
        "city": "辽阳",
        "cityShow": "辽阳",
        "lat": "41.28"
    },
    {
        "country": "中国",
        "lng": "121.65",
        "city": "阜新",
        "cityShow": "阜新",
        "lat": "42"
    },
    {
        "country": "中国",
        "lng": "122.18",
        "city": "营口",
        "cityShow": "营口",
        "lat": "40.65"
    },
    {
        "country": "中国",
        "lng": "124.37",
        "city": "丹东",
        "cityShow": "丹东",
        "lat": "40.13"
    },
    {
        "country": "中国",
        "lng": "121.15",
        "city": "锦州",
        "cityShow": "锦州(辽宁)",
        "lat": "41.13"
    },
    {
        "country": "中国",
        "lng": "123.73",
        "city": "本溪",
        "cityShow": "本溪",
        "lat": "41.3"
    },
    {
        "country": "中国",
        "lng": "122.85",
        "city": "鞍山",
        "cityShow": "鞍山",
        "lat": "41.12"
    },
    {
        "country": "中国",
        "lng": "123.97",
        "city": "抚顺",
        "cityShow": "抚顺(辽宁)",
        "lat": "41.97"
    },
    {
        "country": "中国",
        "lng": "121.62",
        "city": "大连",
        "cityShow": "大连",
        "lat": "38.92"
    },
    {
        "country": "中国",
        "lng": "123.38",
        "city": "沈阳",
        "cityShow": "沈阳",
        "lat": "41.8"
    },
    {
        "country": "中国",
        "lng": "104.897971",
        "city": "黔西南",
        "cityShow": "黔西南",
        "lat": "25.08812"
    },
    {
        "country": "中国",
        "lng": "107.977488",
        "city": "黔东南",
        "cityShow": "黔东南",
        "lat": "26.583352"
    },
    {
        "country": "中国",
        "lng": "105.92",
        "city": "安顺",
        "cityShow": "安顺",
        "lat": "26.25"
    },
    {
        "country": "中国",
        "lng": "107.517156",
        "city": "黔南",
        "cityShow": "黔南",
        "lat": "26.258219"
    },
    {
        "country": "中国",
        "lng": "105.29",
        "city": "毕节",
        "cityShow": "毕节",
        "lat": "27.32"
    },
    {
        "country": "中国",
        "lng": "109.21",
        "city": "铜仁",
        "cityShow": "铜仁(贵州)",
        "lat": "27.73"
    },
    {
        "country": "中国",
        "lng": "106.9",
        "city": "遵义",
        "cityShow": "遵义",
        "lat": "27.7"
    },
    {
        "country": "中国",
        "lng": "104.82",
        "city": "六盘水",
        "cityShow": "六盘水",
        "lat": "26.58"
    },
    {
        "country": "中国",
        "lng": "106.71",
        "city": "贵阳",
        "cityShow": "贵阳(贵州)",
        "lat": "26.57"
    },
    {
        "country": "中国",
        "lng": "97.178452",
        "city": "昌都",
        "cityShow": "昌都",
        "lat": "31.136875"
    },
    {
        "country": "中国",
        "lng": "80.105498",
        "city": "阿里",
        "cityShow": "阿里",
        "lat": "32.503187"
    },
    {
        "country": "中国",
        "lng": "91.766529",
        "city": "山南",
        "cityShow": "山南",
        "lat": "29.236023"
    },
    {
        "country": "中国",
        "lng": "88.82",
        "city": "日喀则",
        "cityShow": "日喀则",
        "lat": "29.28"
    },
    {
        "country": "中国",
        "lng": "92.1",
        "city": "那曲",
        "cityShow": "那曲",
        "lat": "31.47"
    },
    {
        "country": "中国",
        "lng": "94.25",
        "city": "林芝",
        "cityShow": "林芝",
        "lat": "29.59"
    },
    {
        "country": "中国",
        "lng": "91.11",
        "city": "拉萨",
        "cityShow": "拉萨(西藏)",
        "lat": "29.97"
    },
    {
        "country": "中国",
        "lng": "117.61",
        "city": "三明",
        "cityShow": "三明",
        "lat": "26.23"
    },
    {
        "country": "中国",
        "lng": "117.01",
        "city": "龙岩",
        "cityShow": "龙岩",
        "lat": "25.12"
    },
    {
        "country": "中国",
        "lng": "117.35",
        "city": "漳州",
        "cityShow": "漳州",
        "lat": "24.52"
    },
    {
        "country": "中国",
        "lng": "118.58",
        "city": "泉州",
        "cityShow": "泉州(福建)",
        "lat": "24.93"
    },
    {
        "country": "中国",
        "lng": "119",
        "city": "莆田",
        "cityShow": "莆田",
        "lat": "25.44"
    },
    {
        "country": "中国",
        "lng": "119.52",
        "city": "宁德",
        "cityShow": "宁德",
        "lat": "26.65"
    },
    {
        "country": "中国",
        "lng": "118.16",
        "city": "南平",
        "cityShow": "南平(福建)",
        "lat": "26.65"
    },
    {
        "country": "中国",
        "lng": "118.1",
        "city": "厦门",
        "cityShow": "厦门",
        "lat": "24.46"
    },
    {
        "country": "中国",
        "lng": "119.3",
        "city": "福州",
        "cityShow": "福州(福建)",
        "lat": "26.08"
    },
    {
        "country": "中国",
        "lng": "104.929379",
        "city": "陇南",
        "cityShow": "陇南",
        "lat": "33.388598"
    },
    {
        "country": "中国",
        "lng": "102.10",
        "city": "金昌",
        "cityShow": "金昌",
        "lat": "38.28"
    },
    {
        "country": "中国",
        "lng": "98.14",
        "city": "嘉峪关",
        "cityShow": "嘉峪关",
        "lat": "39.48"
    },
    {
        "country": "中国",
        "lng": "104.12",
        "city": "白银",
        "cityShow": "白银",
        "lat": "36.33"
    },
    {
        "country": "中国",
        "lng": "98.5",
        "city": "酒泉",
        "cityShow": "酒泉",
        "lat": "39.71"
    },
    {
        "country": "中国",
        "lng": "100.46",
        "city": "张掖",
        "cityShow": "张掖",
        "lat": "38.93"
    },
    {
        "country": "中国",
        "lng": "102.61",
        "city": "武威",
        "cityShow": "武威(甘肃)",
        "lat": "37.94"
    },
    {
        "country": "中国",
        "lng": "103.22",
        "city": "临夏",
        "cityShow": "临夏",
        "lat": "35.62"
    },
    {
        "country": "中国",
        "lng": "105.69",
        "city": "天水",
        "cityShow": "天水",
        "lat": "34.6"
    },
    {
        "country": "中国",
        "lng": "107.88",
        "city": "庆阳",
        "cityShow": "庆阳(甘肃)",
        "lat": "36.03"
    },
    {
        "country": "中国",
        "lng": "106.68",
        "city": "平凉",
        "cityShow": "平凉",
        "lat": "35.51"
    },
    {
        "country": "中国",
        "lng": "104.57",
        "city": "定西",
        "cityShow": "定西",
        "lat": "35.57"
    },
    {
        "country": "中国",
        "lng": "103.73",
        "city": "兰州",
        "cityShow": "兰州",
        "lat": "36.03"
    },
    {
        "country": "中国",
        "lng": "113.544",
        "city": "澳门",
        "cityShow": "澳门",
        "lat": "22.202"
    },
    {
        "country": "中国",
        "lng": "109.739735",
        "city": "湘西",
        "cityShow": "湘西",
        "lat": "28.314296"
    },
    {
        "country": "中国",
        "lng": "110.29",
        "city": "张家界",
        "cityShow": "张家界",
        "lat": "29.08"
    },
    {
        "country": "中国",
        "lng": "112.33",
        "city": "益阳",
        "cityShow": "益阳(湖南)",
        "lat": "28.6"
    },
    {
        "country": "中国",
        "lng": "111.69",
        "city": "常德",
        "cityShow": "常德",
        "lat": "29.05"
    },
    {
        "country": "中国",
        "lng": "109.95",
        "city": "怀化",
        "cityShow": "怀化",
        "lat": "27.52"
    },
    {
        "country": "中国",
        "lng": "111.96",
        "city": "娄底",
        "cityShow": "娄底",
        "lat": "27.71"
    },
    {
        "country": "中国",
        "lng": "111.63",
        "city": "永州",
        "cityShow": "永州",
        "lat": "26.22"
    },
    {
        "country": "中国",
        "lng": "112.61",
        "city": "衡阳",
        "cityShow": "衡阳",
        "lat": "26.89"
    },
    {
        "country": "中国",
        "lng": "113",
        "city": "郴州",
        "cityShow": "郴州",
        "lat": "25.79"
    },
    {
        "country": "中国",
        "lng": "113.09",
        "city": "岳阳",
        "cityShow": "岳阳",
        "lat": "29.37"
    },
    {
        "country": "中国",
        "lng": "111.5",
        "city": "邵阳",
        "cityShow": "邵阳",
        "lat": "27.22"
    },
    {
        "country": "中国",
        "lng": "112.91",
        "city": "湘潭",
        "cityShow": "湘潭",
        "lat": "27.87"
    },
    {
        "country": "中国",
        "lng": "113.16",
        "city": "株洲",
        "cityShow": "株洲",
        "lat": "27.83"
    },
    {
        "country": "中国",
        "lng": "113",
        "city": "长沙",
        "cityShow": "长沙",
        "lat": "28.21"
    },
    {
        "country": "中国",
        "lng": "113.27",
        "city": "仙桃",
        "cityShow": "仙桃",
        "lat": "30.22"
    },
    {
        "country": "中国",
        "lng": "113.10",
        "city": "天门",
        "cityShow": "天门",
        "lat": "60.39"
    },
    {
        "country": "中国",
        "lng": "113.22",
        "city": "随州",
        "cityShow": "随州",
        "lat": "31.42"
    },
    {
        "country": "中国",
        "lng": "112.53",
        "city": "潜江",
        "cityShow": "潜江(湖北)",
        "lat": "30.26"
    },
    {
        "country": "中国",
        "lng": "114.52",
        "city": "鄂州",
        "cityShow": "鄂州",
        "lat": "30.23"
    },
    {
        "country": "中国",
        "lng": "109.29",
        "city": "恩施",
        "cityShow": "恩施",
        "lat": "30.16"
    },
    {
        "country": "中国",
        "lng": "112.19",
        "city": "荆门",
        "cityShow": "荆门",
        "lat": "31.02"
    },
    {
        "country": "中国",
        "lng": "114.28",
        "city": "咸宁",
        "cityShow": "咸宁",
        "lat": "29.87"
    },
    {
        "country": "中国",
        "lng": "114.87",
        "city": "黄冈",
        "cityShow": "黄冈",
        "lat": "30.44"
    },
    {
        "country": "中国",
        "lng": "113.91",
        "city": "孝感",
        "cityShow": "孝感",
        "lat": "31.92"
    },
    {
        "country": "中国",
        "lng": "111.3",
        "city": "宜昌",
        "cityShow": "宜昌",
        "lat": "30.7"
    },
    {
        "country": "中国",
        "lng": "110.79",
        "city": "十堰",
        "cityShow": "十堰",
        "lat": "32.65"
    },
    {
        "country": "中国",
        "lng": "115.09",
        "city": "黄石",
        "cityShow": "黄石",
        "lat": "30.2"
    },
    {
        "country": "中国",
        "lng": "114.31",
        "city": "武汉",
        "cityShow": "武汉",
        "lat": "30.52"
    },
    {
        "country": "中国",
        "lng": "112.1225535633",
        "city": "襄阳",
        "cityShow": "襄阳",
        "lat": "32.0090104857"
    },
    {
        "country": "中国",
        "lng": "112.2406846640",
        "city": "荆州",
        "cityShow": "荆州",
        "lat": "30.3347925889"
    },
    {
        "country": "中国",
        "lng": "110.5701114281",
        "city": "神农架",
        "cityShow": "神农架",
        "lat": "31.3513930432"
    },
    {
        "country": "中国",
        "lng": "112.34882",
        "city": "三沙",
        "cityShow": "三沙",
        "lat": "16.831039"
    },
    {
        "country": "中国",
        "lng": "109.516662",
        "city": "五指山",
        "cityShow": "五指山",
        "lat": "18.776921"
    },
    {
        "country": "中国",
        "lng": "109.31",
        "city": "三亚",
        "cityShow": "三亚",
        "lat": "18.14"
    },
    {
        "country": "中国",
        "lng": "109.34",
        "city": "儋州",
        "cityShow": "儋州",
        "lat": "19.31"
    },
    {
        "country": "中国",
        "lng": "109.03",
        "city": "昌江",
        "cityShow": "昌江",
        "lat": "19.25"
    },
    {
        "country": "中国",
        "lng": "108.64",
        "city": "东方",
        "cityShow": "东方",
        "lat": "19.09"
    },
    {
        "country": "中国",
        "lng": "109.17",
        "city": "乐东",
        "cityShow": "乐东",
        "lat": "18.73"
    },
    {
        "country": "中国",
        "lng": "110.02",
        "city": "陵水",
        "cityShow": "陵水",
        "lat": "18.48"
    },
    {
        "country": "中国",
        "lng": "109.83",
        "city": "琼中",
        "cityShow": "琼中",
        "lat": "19.05"
    },
    {
        "country": "中国",
        "lng": "109.44",
        "city": "白沙",
        "cityShow": "白沙(海南)",
        "lat": "19.23"
    },
    {
        "country": "中国",
        "lng": "109.7",
        "city": "保亭",
        "cityShow": "保亭",
        "lat": "18.64"
    },
    {
        "country": "中国",
        "lng": "109.69",
        "city": "临高",
        "cityShow": "临高",
        "lat": "19.91"
    },
    {
        "country": "中国",
        "lng": "110",
        "city": "澄迈",
        "cityShow": "澄迈",
        "lat": "19.75"
    },
    {
        "country": "中国",
        "lng": "110.1",
        "city": "屯昌",
        "cityShow": "屯昌",
        "lat": "19.36"
    },
    {
        "country": "中国",
        "lng": "110.39",
        "city": "万宁",
        "cityShow": "万宁",
        "lat": "18.8"
    },
    {
        "country": "中国",
        "lng": "110.46",
        "city": "琼海",
        "cityShow": "琼海",
        "lat": "19.25"
    },
    {
        "country": "中国",
        "lng": "110.31",
        "city": "定安",
        "cityShow": "定安",
        "lat": "19.68"
    },
    {
        "country": "中国",
        "lng": "110.72",
        "city": "文昌",
        "cityShow": "文昌",
        "lat": "19.61"
    },
    {
        "country": "中国",
        "lng": "110.35",
        "city": "海口",
        "cityShow": "海口",
        "lat": "20.02"
    },
    {
        "country": "中国",
        "lng": "122.06",
        "city": "舟山",
        "cityShow": "舟山",
        "lat": "30.01"
    },
    {
        "country": "中国",
        "lng": "121.27",
        "city": "台州",
        "cityShow": "台州(浙江)",
        "lat": "28.41"
    },
    {
        "country": "中国",
        "lng": "118.88",
        "city": "衢州",
        "cityShow": "衢州(浙江)",
        "lat": "28.97"
    },
    {
        "country": "中国",
        "lng": "119.64",
        "city": "金华",
        "cityShow": "金华",
        "lat": "29.12"
    },
    {
        "country": "中国",
        "lng": "119.92",
        "city": "丽水",
        "cityShow": "丽水(浙江)",
        "lat": "28.45"
    },
    {
        "country": "中国",
        "lng": "120.58",
        "city": "绍兴",
        "cityShow": "绍兴",
        "lat": "30.01"
    },
    {
        "country": "中国",
        "lng": "122.3",
        "city": "普陀",
        "cityShow": "普陀",
        "lat": "29.97"
    },
    {
        "country": "中国",
        "lng": "120.76",
        "city": "嘉兴",
        "cityShow": "嘉兴",
        "lat": "30.77"
    },
    {
        "country": "中国",
        "lng": "120.1",
        "city": "湖州",
        "cityShow": "湖州",
        "lat": "30.86"
    },
    {
        "country": "中国",
        "lng": "120.65",
        "city": "温州",
        "cityShow": "温州",
        "lat": "28.01"
    },
    {
        "country": "中国",
        "lng": "121.56",
        "city": "宁波",
        "cityShow": "宁波",
        "lat": "29.86"
    },
    {
        "country": "中国",
        "lng": "120.19",
        "city": "杭州",
        "cityShow": "杭州",
        "lat": "30.26"
    },
    {
        "country": "中国",
        "lng": "111.19",
        "city": "三门峡",
        "cityShow": "三门峡",
        "lat": "34.76"
    },
    {
        "country": "中国",
        "lng": "112.53",
        "city": "南阳",
        "cityShow": "南阳",
        "lat": "33.01"
    },
    {
        "country": "中国",
        "lng": "114.08",
        "city": "信阳",
        "cityShow": "信阳",
        "lat": "32.13"
    },
    {
        "country": "中国",
        "lng": "114.02",
        "city": "驻马店",
        "cityShow": "驻马店",
        "lat": "32.98"
    },
    {
        "country": "中国",
        "lng": "114.02",
        "city": "漯河",
        "cityShow": "漯河",
        "lat": "33.56"
    },
    {
        "country": "中国",
        "lng": "113.81",
        "city": "许昌",
        "cityShow": "许昌",
        "lat": "34.02"
    },
    {
        "country": "中国",
        "lng": "114.63",
        "city": "周口",
        "cityShow": "周口",
        "lat": "33.63"
    },
    {
        "country": "中国",
        "lng": "115.65",
        "city": "商丘",
        "cityShow": "商丘",
        "lat": "34.44"
    },
    {
        "country": "中国",
        "lng": "114.98",
        "city": "濮阳",
        "cityShow": "濮阳",
        "lat": "35.71"
    },
    {
        "country": "中国",
        "lng": "114.35",
        "city": "安阳",
        "cityShow": "安阳(河南)",
        "lat": "36.1"
    },
    {
        "country": "中国",
        "lng": "112.57",
        "city": "济源",
        "cityShow": "济源",
        "lat": "35.08"
    },
    {
        "country": "中国",
        "lng": "113.85",
        "city": "新乡",
        "cityShow": "新乡",
        "lat": "35.31"
    },
    {
        "country": "中国",
        "lng": "114.17",
        "city": "鹤壁",
        "cityShow": "鹤壁",
        "lat": "35.9"
    },
    {
        "country": "中国",
        "lng": "113.21",
        "city": "焦作",
        "cityShow": "焦作",
        "lat": "35.24"
    },
    {
        "country": "中国",
        "lng": "112.44",
        "city": "洛阳",
        "cityShow": "洛阳",
        "lat": "34.7"
    },
    {
        "country": "中国",
        "lng": "113.29",
        "city": "平顶山",
        "cityShow": "平顶山",
        "lat": "33.75"
    },
    {
        "country": "中国",
        "lng": "114.35",
        "city": "开封",
        "cityShow": "开封",
        "lat": "34.79"
    },
    {
        "country": "中国",
        "lng": "113.65",
        "city": "郑州",
        "cityShow": "郑州",
        "lat": "34.76"
    },
    {
        "country": "中国",
        "lng": "115.72",
        "city": "衡水",
        "cityShow": "衡水",
        "lat": "37.72"
    },
    {
        "country": "中国",
        "lng": "116.83",
        "city": "沧州",
        "cityShow": "沧州",
        "lat": "38.33"
    },
    {
        "country": "中国",
        "lng": "116.7",
        "city": "廊坊",
        "cityShow": "廊坊",
        "lat": "39.53"
    },
    {
        "country": "中国",
        "lng": "119.57",
        "city": "秦皇岛",
        "cityShow": "秦皇岛",
        "lat": "39.95"
    },
    {
        "country": "中国",
        "lng": "117.93",
        "city": "承德",
        "cityShow": "承德",
        "lat": "40.97"
    },
    {
        "country": "中国",
        "lng": "114.87",
        "city": "张家口",
        "cityShow": "张家口",
        "lat": "40.82"
    },
    {
        "country": "中国",
        "lng": "115.48",
        "city": "保定",
        "cityShow": "保定",
        "lat": "38.85"
    },
    {
        "country": "中国",
        "lng": "114.48",
        "city": "邢台",
        "cityShow": "邢台",
        "lat": "37.05"
    },
    {
        "country": "中国",
        "lng": "118.02",
        "city": "唐山",
        "cityShow": "唐山",
        "lat": "39.63"
    },
    {
        "country": "中国",
        "lng": "114.47",
        "city": "邯郸",
        "cityShow": "邯郸",
        "lat": "36.6"
    },
    {
        "country": "中国",
        "lng": "114.48",
        "city": "石家庄",
        "cityShow": "石家庄",
        "lat": "38.03"
    },
    {
        "country": "中国",
        "lng": "114.92",
        "city": "赣州",
        "cityShow": "赣州",
        "lat": "25.85"
    },
    {
        "country": "中国",
        "lng": "114.97",
        "city": "吉安",
        "cityShow": "吉安(江西)",
        "lat": "27.12"
    },
    {
        "country": "中国",
        "lng": "116.34",
        "city": "抚州",
        "cityShow": "抚州(江西)",
        "lat": "28"
    },
    {
        "country": "中国",
        "lng": "114.92",
        "city": "新余",
        "cityShow": "新余",
        "lat": "27.81"
    },
    {
        "country": "中国",
        "lng": "114.38",
        "city": "宜春",
        "cityShow": "宜春(江西)",
        "lat": "27.81"
    },
    {
        "country": "中国",
        "lng": "117.02",
        "city": "鹰潭",
        "cityShow": "鹰潭",
        "lat": "28.23"
    },
    {
        "country": "中国",
        "lng": "117.97",
        "city": "上饶",
        "cityShow": "上饶",
        "lat": "28.47"
    },
    {
        "country": "中国",
        "lng": "115.97",
        "city": "九江",
        "cityShow": "九江",
        "lat": "29.71"
    },
    {
        "country": "中国",
        "lng": "113.85",
        "city": "萍乡",
        "cityShow": "萍乡(江西)",
        "lat": "27.6"
    },
    {
        "country": "中国",
        "lng": "117.22",
        "city": "景德镇",
        "cityShow": "景德镇",
        "lat": "29.3"
    },
    {
        "country": "中国",
        "lng": "115.89",
        "city": "南昌",
        "cityShow": "南昌",
        "lat": "28.68"
    },
    {
        "country": "中国",
        "lng": "119.44",
        "city": "镇江",
        "cityShow": "镇江",
        "lat": "32.2"
    },
    {
        "country": "中国",
        "lng": "119.9",
        "city": "泰州",
        "cityShow": "泰州(江苏)",
        "lat": "32.49"
    },
    {
        "country": "中国",
        "lng": "119.42",
        "city": "扬州",
        "cityShow": "扬州",
        "lat": "32.39"
    },
    {
        "country": "中国",
        "lng": "120.86",
        "city": "南通",
        "cityShow": "南通(江苏)",
        "lat": "32.01"
    },
    {
        "country": "中国",
        "lng": "120.13",
        "city": "盐城",
        "cityShow": "盐城(江苏)",
        "lat": "33.38"
    },
    {
        "country": "中国",
        "lng": "119.15",
        "city": "淮安",
        "cityShow": "淮安(江苏)",
        "lat": "33.5"
    },
    {
        "country": "中国",
        "lng": "118.3",
        "city": "宿迁",
        "cityShow": "宿迁",
        "lat": "33.96"
    },
    {
        "country": "中国",
        "lng": "119.95",
        "city": "常州",
        "cityShow": "常州",
        "lat": "31.79"
    },
    {
        "country": "中国",
        "lng": "120.29",
        "city": "无锡",
        "cityShow": "无锡(江苏)",
        "lat": "31.59"
    },
    {
        "country": "中国",
        "lng": "120.62",
        "city": "苏州",
        "cityShow": "苏州(江苏)",
        "lat": "31.32"
    },
    {
        "country": "中国",
        "lng": "119.16",
        "city": "连云港",
        "cityShow": "连云港",
        "lat": "34.59"
    },
    {
        "country": "中国",
        "lng": "117.2",
        "city": "徐州",
        "cityShow": "徐州",
        "lat": "34.26"
    },
    {
        "country": "中国",
        "lng": "118.78",
        "city": "南京",
        "cityShow": "南京(江苏)",
        "lat": "32.04"
    },
    {
        "country": "中国",
        "lng": "85.501218",
        "city": "铁门关",
        "cityShow": "铁门关",
        "lat": "41.827251"
    },
    {
        "country": "中国",
        "lng": "87.526884",
        "city": "五家渠",
        "cityShow": "五家渠",
        "lat": "44.167401"
    },
    {
        "country": "中国",
        "lng": "79.077978",
        "city": "图木舒克",
        "cityShow": "图木舒克",
        "lat": "39.867316"
    },
    {
        "country": "中国",
        "lng": "82.074778",
        "city": "博尔塔拉",
        "cityShow": "博尔塔拉",
        "lat": "44.903258"
    },
    {
        "country": "中国",
        "lng": "76.176796",
        "city": "克州",
        "cityShow": "克州",
        "lat": "39.713966"
    },
    {
        "country": "中国",
        "lng": "81.317946",
        "city": "伊犁",
        "cityShow": "伊犁",
        "lat": "43.92186"
    },
    {
        "country": "中国",
        "lng": "81.285884",
        "city": "阿拉尔",
        "cityShow": "阿拉尔",
        "lat": "40.541914"
    },
    {
        "country": "中国",
        "lng": "86.150969",
        "city": "巴音郭楞",
        "cityShow": "巴音郭楞",
        "lat": "41.768552"
    },
    {
        "country": "中国",
        "lng": "75.59",
        "city": "喀什",
        "cityShow": "喀什",
        "lat": "39.30"
    },
    {
        "country": "中国",
        "lng": "88.14",
        "city": "阿勒泰",
        "cityShow": "阿勒泰",
        "lat": "47.86"
    },
    {
        "country": "中国",
        "lng": "82.96",
        "city": "塔城",
        "cityShow": "塔城",
        "lat": "46.74"
    },
    {
        "country": "中国",
        "lng": "87.31",
        "city": "昌吉",
        "cityShow": "昌吉",
        "lat": "44.05"
    },
    {
        "country": "中国",
        "lng": "80.29",
        "city": "阿克苏",
        "cityShow": "阿克苏",
        "lat": "41.15"
    },
    {
        "country": "中国",
        "lng": "79.94",
        "city": "和田",
        "cityShow": "和田",
        "lat": "37.12"
    },
    {
        "country": "中国",
        "lng": "93.44",
        "city": "哈密",
        "cityShow": "哈密",
        "lat": "42.78"
    },
    {
        "country": "中国",
        "lng": "89.19",
        "city": "吐鲁番",
        "cityShow": "吐鲁番",
        "lat": "42.91"
    },
    {
        "country": "中国",
        "lng": "85.94",
        "city": "石河子",
        "cityShow": "石河子",
        "lat": "44.27"
    },
    {
        "country": "中国",
        "lng": "84.77",
        "city": "克拉玛依",
        "cityShow": "克拉玛依",
        "lat": "45.59"
    },
    {
        "country": "中国",
        "lng": "87.68",
        "city": "乌鲁木齐",
        "cityShow": "乌鲁木齐",
        "lat": "43.77"
    },
    {
        "country": "中国",
        "lng": "109.36",
        "city": "贵港",
        "cityShow": "贵港",
        "lat": "23.06"
    },
    {
        "country": "中国",
        "lng": "108.20",
        "city": "防城港",
        "cityShow": "防城港",
        "lat": "21.37"
    },
    {
        "country": "中国",
        "lng": "106.62",
        "city": "百色",
        "cityShow": "百色",
        "lat": "23.91"
    },
    {
        "country": "中国",
        "lng": "108.61",
        "city": "钦州",
        "cityShow": "钦州",
        "lat": "21.96"
    },
    {
        "country": "中国",
        "lng": "109.12",
        "city": "北海",
        "cityShow": "北海",
        "lat": "21.49"
    },
    {
        "country": "中国",
        "lng": "110.14",
        "city": "玉林",
        "cityShow": "玉林(广西)",
        "lat": "22.64"
    },
    {
        "country": "中国",
        "lng": "109.24",
        "city": "来宾",
        "cityShow": "来宾",
        "lat": "23.76"
    },
    {
        "country": "中国",
        "lng": "108.06",
        "city": "河池",
        "cityShow": "河池",
        "lat": "24.7"
    },
    {
        "country": "中国",
        "lng": "107.37",
        "city": "崇左",
        "cityShow": "崇左",
        "lat": "22.42"
    },
    {
        "country": "中国",
        "lng": "111.34",
        "city": "梧州",
        "cityShow": "梧州",
        "lat": "23.51"
    },
    {
        "country": "中国",
        "lng": "110.28",
        "city": "桂林",
        "cityShow": "桂林",
        "lat": "25.29"
    },
    {
        "country": "中国",
        "lng": "109.4",
        "city": "柳州",
        "cityShow": "柳州",
        "lat": "24.33"
    },
    {
        "country": "中国",
        "lng": "108.33",
        "city": "南宁",
        "cityShow": "南宁",
        "lat": "22.84"
    },
    {
        "country": "中国",
        "lng": "111.5665517336",
        "city": "贺州",
        "cityShow": "贺州",
        "lat": "24.4034742168"
    },
    {
        "country": "中国",
        "lng": "110.24",
        "city": "湛江",
        "cityShow": "湛江",
        "lat": "21.11"
    },
    {
        "country": "中国",
        "lng": "115.21",
        "city": "汕尾",
        "cityShow": "汕尾",
        "lat": "22.47"
    },
    {
        "country": "中国",
        "lng": "112.02",
        "city": "云浮",
        "cityShow": "云浮",
        "lat": "22.93"
    },
    {
        "country": "中国",
        "lng": "112.44",
        "city": "肇庆",
        "cityShow": "肇庆",
        "lat": "23.05"
    },
    {
        "country": "中国",
        "lng": "111.95",
        "city": "阳江",
        "cityShow": "阳江",
        "lat": "21.85"
    },
    {
        "country": "中国",
        "lng": "113.38",
        "city": "中山",
        "cityShow": "中山(广东)",
        "lat": "22.52"
    },
    {
        "country": "中国",
        "lng": "116.35",
        "city": "揭阳",
        "cityShow": "揭阳",
        "lat": "23.55"
    },
    {
        "country": "中国",
        "lng": "116.63",
        "city": "潮州",
        "cityShow": "潮州",
        "lat": "23.68"
    },
    {
        "country": "中国",
        "lng": "116.1",
        "city": "梅州",
        "cityShow": "梅州",
        "lat": "24.55"
    },
    {
        "country": "中国",
        "lng": "113.75",
        "city": "东莞",
        "cityShow": "东莞",
        "lat": "23.04"
    },
    {
        "country": "中国",
        "lng": "114.89",
        "city": "和平",
        "cityShow": "和平",
        "lat": "24.45"
    },
    {
        "country": "中国",
        "lng": "114.68",
        "city": "河源",
        "cityShow": "河源",
        "lat": "23.73"
    },
    {
        "country": "中国",
        "lng": "114.4",
        "city": "惠州",
        "cityShow": "惠州",
        "lat": "23.09"
    },
    {
        "country": "中国",
        "lng": "113.01",
        "city": "清远",
        "cityShow": "清远(广东)",
        "lat": "23.7"
    },
    {
        "country": "中国",
        "lng": "113.62",
        "city": "韶关",
        "cityShow": "韶关",
        "lat": "24.84"
    },
    {
        "country": "中国",
        "lng": "113.52",
        "city": "珠海",
        "cityShow": "珠海",
        "lat": "22.3"
    },
    {
        "country": "中国",
        "lng": "114.07",
        "city": "深圳",
        "cityShow": "深圳",
        "lat": "22.62"
    },
    {
        "country": "中国",
        "lng": "113.06",
        "city": "江门",
        "cityShow": "江门",
        "lat": "22.61"
    },
    {
        "country": "中国",
        "lng": "113.11",
        "city": "佛山",
        "cityShow": "佛山",
        "lat": "23.05"
    },
    {
        "country": "中国",
        "lng": "110.88",
        "city": "茂名",
        "cityShow": "茂名",
        "lat": "21.68"
    },
    {
        "country": "中国",
        "lng": "116.69",
        "city": "汕头",
        "cityShow": "汕头",
        "lat": "23.39"
    },
    {
        "country": "中国",
        "lng": "113.23",
        "city": "广州",
        "cityShow": "广州",
        "lat": "23.16"
    },
    {
        "country": "中国",
        "lng": "112.43",
        "city": "忻州",
        "cityShow": "忻州(山西)",
        "lat": "38.24"
    },
    {
        "country": "中国",
        "lng": "112.26",
        "city": "朔州",
        "cityShow": "朔州",
        "lat": "39.19"
    },
    {
        "country": "中国",
        "lng": "111.1416470275",
        "city": "吕梁",
        "cityShow": "吕梁",
        "lat": "37.5193420660"
    },
    {
        "country": "中国",
        "lng": "112.7527664070",
        "city": "晋中",
        "cityShow": "晋中",
        "lat": "37.6870110061"
    },
    {
        "country": "中国",
        "lng": "110.97",
        "city": "运城",
        "cityShow": "运城(山西)",
        "lat": "35.03"
    },
    {
        "country": "中国",
        "lng": "111.5",
        "city": "临汾",
        "cityShow": "临汾",
        "lat": "36.08"
    },
    {
        "country": "中国",
        "lng": "112.83",
        "city": "晋城",
        "cityShow": "晋城",
        "lat": "35.52"
    },
    {
        "country": "中国",
        "lng": "113.08",
        "city": "长治",
        "cityShow": "长治",
        "lat": "36.18"
    },
    {
        "country": "中国",
        "lng": "113.57",
        "city": "阳泉",
        "cityShow": "阳泉",
        "lat": "37.85"
    },
    {
        "country": "中国",
        "lng": "113.3",
        "city": "大同",
        "cityShow": "大同(山西)",
        "lat": "40.12"
    },
    {
        "country": "中国",
        "lng": "112.53",
        "city": "太原",
        "cityShow": "太原",
        "lat": "37.87"
    },
    {
        "country": "中国",
        "lng": "115.469381",
        "city": "菏泽",
        "cityShow": "菏泽",
        "lat": "35.246531"
    },
    {
        "country": "中国",
        "lng": "115.97",
        "city": "聊城",
        "cityShow": "聊城",
        "lat": "36.45"
    },
    {
        "country": "中国",
        "lng": "116.59",
        "city": "济宁",
        "cityShow": "济宁(山东)",
        "lat": "35.38"
    },
    {
        "country": "中国",
        "lng": "117.67",
        "city": "莱芜",
        "cityShow": "莱芜",
        "lat": "36.19"
    },
    {
        "country": "中国",
        "lng": "117.13",
        "city": "泰安",
        "cityShow": "泰安(山东)",
        "lat": "36.18"
    },
    {
        "country": "中国",
        "lng": "119.46",
        "city": "日照",
        "cityShow": "日照",
        "lat": "35.42"
    },
    {
        "country": "中国",
        "lng": "118.35",
        "city": "临沂",
        "cityShow": "临沂(山东)",
        "lat": "35.05"
    },
    {
        "country": "中国",
        "lng": "122.1",
        "city": "威海",
        "cityShow": "威海",
        "lat": "37.5"
    },
    {
        "country": "中国",
        "lng": "121.39",
        "city": "烟台",
        "cityShow": "烟台",
        "lat": "37.52"
    },
    {
        "country": "中国",
        "lng": "119.1",
        "city": "潍坊",
        "cityShow": "潍坊",
        "lat": "36.62"
    },
    {
        "country": "中国",
        "lng": "118.03",
        "city": "滨州",
        "cityShow": "滨州",
        "lat": "37.36"
    },
    {
        "country": "中国",
        "lng": "116.29",
        "city": "德州",
        "cityShow": "德州",
        "lat": "37.45"
    },
    {
        "country": "中国",
        "lng": "118.49",
        "city": "东营",
        "cityShow": "东营",
        "lat": "37.46"
    },
    {
        "country": "中国",
        "lng": "117.57",
        "city": "枣庄",
        "cityShow": "枣庄",
        "lat": "34.86"
    },
    {
        "country": "中国",
        "lng": "118.05",
        "city": "淄博",
        "cityShow": "淄博",
        "lat": "36.78"
    },
    {
        "country": "中国",
        "lng": "120.33",
        "city": "青岛",
        "cityShow": "青岛",
        "lat": "36.07"
    },
    {
        "country": "中国",
        "lng": "117",
        "city": "济南",
        "cityShow": "济南",
        "lat": "36.65"
    },
    {
        "country": "中国",
        "lng": "117.489157",
        "city": "池州",
        "cityShow": "池州",
        "lat": "30.656037"
    },
    {
        "country": "中国",
        "lng": "115.47",
        "city": "亳州",
        "cityShow": "亳州",
        "lat": "33.52"
    },
    {
        "country": "中国",
        "lng": "118.18",
        "city": "黄山",
        "cityShow": "黄山",
        "lat": "29.43"
    },
    {
        "country": "中国",
        "lng": "115.81",
        "city": "阜阳",
        "cityShow": "阜阳(安徽)",
        "lat": "32.89"
    },
    {
        "country": "中国",
        "lng": "116.49",
        "city": "六安",
        "cityShow": "六安",
        "lat": "31.73"
    },
    {
        "country": "中国",
        "lng": "118.73",
        "city": "宣城",
        "cityShow": "宣城",
        "lat": "31.95"
    },
    {
        "country": "中国",
        "lng": "118.31",
        "city": "滁州",
        "cityShow": "滁州",
        "lat": "32.33"
    },
    {
        "country": "中国",
        "lng": "116.97",
        "city": "宿州",
        "cityShow": "宿州(安徽)",
        "lat": "33.63"
    },
    {
        "country": "中国",
        "lng": "117.03",
        "city": "安庆",
        "cityShow": "安庆",
        "lat": "30.52"
    },
    {
        "country": "中国",
        "lng": "118.48",
        "city": "马鞍山",
        "cityShow": "马鞍山",
        "lat": "31.56"
    },
    {
        "country": "中国",
        "lng": "117.34",
        "city": "蚌埠",
        "cityShow": "蚌埠",
        "lat": "32.93"
    },
    {
        "country": "中国",
        "lng": "117.82",
        "city": "铜陵",
        "cityShow": "铜陵",
        "lat": "30.93"
    },
    {
        "country": "中国",
        "lng": "118.38",
        "city": "芜湖",
        "cityShow": "芜湖",
        "lat": "31.33"
    },
    {
        "country": "中国",
        "lng": "116.77",
        "city": "淮北",
        "cityShow": "淮北",
        "lat": "33.97"
    },
    {
        "country": "中国",
        "lng": "116.98",
        "city": "淮南",
        "cityShow": "淮南",
        "lat": "32.62"
    },
    {
        "country": "中国",
        "lng": "117.27",
        "city": "合肥",
        "cityShow": "合肥",
        "lat": "31.86"
    },
    {
        "country": "中国",
        "lng": "106.28",
        "city": "固原",
        "cityShow": "固原(宁夏)",
        "lat": "36.01"
    },
    {
        "country": "中国",
        "lng": "105.18",
        "city": "中卫",
        "cityShow": "中卫",
        "lat": "37.51"
    },
    {
        "country": "中国",
        "lng": "106.21",
        "city": "吴忠",
        "cityShow": "吴忠",
        "lat": "37.99"
    },
    {
        "country": "中国",
        "lng": "106.39",
        "city": "石嘴山",
        "cityShow": "石嘴山",
        "lat": "39.04"
    },
    {
        "country": "中国",
        "lng": "106.27",
        "city": "银川",
        "cityShow": "银川",
        "lat": "38.47"
    },
    {
        "country": "中国",
        "lng": "117.2",
        "city": "天津",
        "cityShow": "天津",
        "lat": "39.13"
    },
    {
        "country": "中国",
        "lng": "102.258746",
        "city": "凉山",
        "cityShow": "凉山",
        "lat": "27.886762"
    },
    {
        "country": "中国",
        "lng": "103.831788",
        "city": "眉山",
        "cityShow": "眉山",
        "lat": "30.048318"
    },
    {
        "country": "中国",
        "lng": "104.46",
        "city": "自贡",
        "cityShow": "自贡",
        "lat": "29.23"
    },
    {
        "country": "中国",
        "lng": "101.43",
        "city": "攀枝花",
        "cityShow": "攀枝花",
        "lat": "26.34"
    },
    {
        "country": "中国",
        "lng": "106.04",
        "city": "南充",
        "cityShow": "南充",
        "lat": "30.49"
    },
    {
        "country": "中国",
        "lng": "103.44",
        "city": "乐山",
        "cityShow": "乐山",
        "lat": "29.36"
    },
    {
        "country": "中国",
        "lng": "105.51",
        "city": "广元",
        "cityShow": "广元(四川)",
        "lat": "32.28"
    },
    {
        "country": "中国",
        "lng": "107.29",
        "city": "达州",
        "cityShow": "达州",
        "lat": "31.14"
    },
    {
        "country": "中国",
        "lng": "99.96",
        "city": "甘孜",
        "cityShow": "甘孜",
        "lat": "31.64"
    },
    {
        "country": "中国",
        "lng": "101.72",
        "city": "阿坝",
        "cityShow": "阿坝(四川)",
        "lat": "31.93"
    },
    {
        "country": "中国",
        "lng": "102.97",
        "city": "雅安",
        "cityShow": "雅安",
        "lat": "29.97"
    },
    {
        "country": "中国",
        "lng": "106.73",
        "city": "巴中",
        "cityShow": "巴中",
        "lat": "31.86"
    },
    {
        "country": "中国",
        "lng": "106.61",
        "city": "广安",
        "cityShow": "广安",
        "lat": "30.48"
    },
    {
        "country": "中国",
        "lng": "104.91",
        "city": "长宁",
        "cityShow": "长宁",
        "lat": "28.6"
    },
    {
        "country": "中国",
        "lng": "105.39",
        "city": "泸州",
        "cityShow": "泸州",
        "lat": "28.91"
    },
    {
        "country": "中国",
        "lng": "104.56",
        "city": "宜宾",
        "cityShow": "宜宾",
        "lat": "29.77"
    },
    {
        "country": "中国",
        "lng": "104.6",
        "city": "资阳",
        "cityShow": "资阳(四川)",
        "lat": "30.19"
    },
    {
        "country": "中国",
        "lng": "105.04",
        "city": "内江",
        "cityShow": "内江",
        "lat": "29.59"
    },
    {
        "country": "中国",
        "lng": "104.37",
        "city": "德阳",
        "cityShow": "德阳",
        "lat": "31.13"
    },
    {
        "country": "中国",
        "lng": "105.58",
        "city": "遂宁",
        "cityShow": "遂宁(四川)",
        "lat": "30.52"
    },
    {
        "country": "中国",
        "lng": "104.73",
        "city": "绵阳",
        "cityShow": "绵阳",
        "lat": "31.48"
    },
    {
        "country": "中国",
        "lng": "104.06",
        "city": "成都",
        "cityShow": "成都",
        "lat": "30.67"
    },
    {
        "country": "中国",
        "lng": "130.35",
        "city": "珲春",
        "cityShow": "珲春",
        "lat": "42.85"
    },
    {
        "country": "中国",
        "lng": "129.83",
        "city": "图们",
        "cityShow": "图们",
        "lat": "42.98"
    },
    {
        "country": "中国",
        "lng": "129",
        "city": "和龙",
        "cityShow": "和龙",
        "lat": "42.52"
    },
    {
        "country": "中国",
        "lng": "128.3",
        "city": "安图",
        "cityShow": "安图(吉林)",
        "lat": "42.58"
    },
    {
        "country": "中国",
        "lng": "128.18",
        "city": "敦化",
        "cityShow": "敦化",
        "lat": "43.35"
    },
    {
        "country": "中国",
        "lng": "125.7",
        "city": "柳河",
        "cityShow": "柳河(吉林)",
        "lat": "40.88"
    },
    {
        "country": "中国",
        "lng": "125.65",
        "city": "海龙",
        "cityShow": "海龙",
        "lat": "42.53"
    },
    {
        "country": "中国",
        "lng": "126.03",
        "city": "辉南",
        "cityShow": "辉南",
        "lat": "42.68"
    },
    {
        "country": "中国",
        "lng": "126.55239",
        "city": "船营",
        "cityShow": "船营",
        "lat": "43.843804"
    },
    {
        "country": "中国",
        "lng": "129.75",
        "city": "汪清",
        "cityShow": "汪清",
        "lat": "43.32"
    },
    {
        "country": "中国",
        "lng": "129.52",
        "city": "延吉",
        "cityShow": "延吉",
        "lat": "42.93"
    },
    {
        "country": "中国",
        "lng": "125.15",
        "city": "农安",
        "cityShow": "农安",
        "lat": "44.45"
    },
    {
        "country": "中国",
        "lng": "125.68",
        "city": "德惠",
        "cityShow": "德惠",
        "lat": "44.52"
    },
    {
        "country": "中国",
        "lng": "126.83",
        "city": "九台",
        "cityShow": "九台",
        "lat": "44.15"
    },
    {
        "country": "中国",
        "lng": "125.68",
        "city": "双阳",
        "cityShow": "双阳",
        "lat": "43.53"
    },
    {
        "country": "中国",
        "lng": "126.97",
        "city": "舒兰",
        "cityShow": "舒兰",
        "lat": "44.4"
    },
    {
        "country": "中国",
        "lng": "127.33",
        "city": "蛟河",
        "cityShow": "蛟河(吉林)",
        "lat": "43.75"
    },
    {
        "country": "中国",
        "lng": "126.72",
        "city": "桦甸",
        "cityShow": "桦甸",
        "lat": "42.97"
    },
    {
        "country": "中国",
        "lng": "126.03",
        "city": "磐石",
        "cityShow": "磐石",
        "lat": "42.93"
    },
    {
        "country": "中国",
        "lng": "126.8",
        "city": "靖宇",
        "cityShow": "靖宇",
        "lat": "42.38"
    },
    {
        "country": "中国",
        "lng": "126.4",
        "city": "浑江",
        "cityShow": "浑江",
        "lat": "41.97"
    },
    {
        "country": "中国",
        "lng": "126.584229",
        "city": "江源",
        "cityShow": "江源",
        "lat": "42.048109"
    },
    {
        "country": "中国",
        "lng": "126.32",
        "city": "愉树",
        "cityShow": "愉树(吉林)",
        "lat": "44.49"
    },
    {
        "country": "中国",
        "lng": "126.550107",
        "city": "榆树",
        "cityShow": "榆树",
        "lat": "44.827642"
    },
    {
        "country": "中国",
        "lng": "125.384727",
        "city": "二道",
        "cityShow": "二道",
        "lat": "43.870824"
    },
    {
        "country": "中国",
        "lng": "125.337237",
        "city": "南关",
        "cityShow": "南关",
        "lat": "43.890235"
    },
    {
        "country": "中国",
        "lng": "125.272467",
        "city": "绿园",
        "cityShow": "绿园",
        "lat": "43.892177"
    },
    {
        "country": "中国",
        "lng": "126.501622",
        "city": "永吉",
        "cityShow": "永吉",
        "lat": "43.667416"
    },
    {
        "country": "中国",
        "lng": "126.561429",
        "city": "龙潭",
        "cityShow": "龙潭",
        "lat": "43.909755"
    },
    {
        "country": "中国",
        "lng": "126.560759",
        "city": "丰满",
        "cityShow": "丰满",
        "lat": "43.816594"
    },
    {
        "country": "中国",
        "lng": "125.753121",
        "city": "通化县",
        "cityShow": "通化县",
        "lat": "41.677918"
    },
    {
        "country": "中国",
        "lng": "125.936716",
        "city": "东昌",
        "cityShow": "东昌",
        "lat": "41.721233"
    },
    {
        "country": "中国",
        "lng": "126.045987",
        "city": "二道江",
        "cityShow": "二道江",
        "lat": "41.777564"
    },
    {
        "country": "中国",
        "lng": "123.202246",
        "city": "镇赉",
        "cityShow": "镇赉",
        "lat": "45.846089"
    },
    {
        "country": "中国",
        "lng": "122.842499",
        "city": "洮北",
        "cityShow": "洮北",
        "lat": "45.619253"
    },
    {
        "country": "中国",
        "lng": "124.991995",
        "city": "东辽",
        "cityShow": "东辽",
        "lat": "42.927724"
    },
    {
        "country": "中国",
        "lng": "124.826808",
        "city": "前郭",
        "cityShow": "前郭",
        "lat": "45.116288"
    },
    {
        "country": "中国",
        "lng": "124.827851",
        "city": "宁江",
        "cityShow": "宁江",
        "lat": "45.176498"
    },
    {
        "country": "中国",
        "lng": "122.47",
        "city": "洮南",
        "cityShow": "洮南",
        "lat": "45.20"
    },
    {
        "country": "中国",
        "lng": "125.40",
        "city": "梅河口",
        "cityShow": "梅河口",
        "lat": "42.32"
    },
    {
        "country": "中国",
        "lng": "127.27",
        "city": "抚松",
        "cityShow": "抚松",
        "lat": "42.33"
    },
    {
        "country": "中国",
        "lng": "126.17",
        "city": "集安",
        "cityShow": "集安(吉林)",
        "lat": "41.15"
    },
    {
        "country": "中国",
        "lng": "128.17",
        "city": "长白",
        "cityShow": "长白",
        "lat": "41.43"
    },
    {
        "country": "中国",
        "lng": "124.33",
        "city": "梨树",
        "cityShow": "梨树",
        "lat": "43.32"
    },
    {
        "country": "中国",
        "lng": "124.82",
        "city": "怀德",
        "cityShow": "怀德",
        "lat": "43.5"
    },
    {
        "country": "中国",
        "lng": "125.32",
        "city": "伊通",
        "cityShow": "伊通",
        "lat": "43.33"
    },
    {
        "country": "中国",
        "lng": "125.5",
        "city": "东丰",
        "cityShow": "东丰",
        "lat": "42.68"
    },
    {
        "country": "中国",
        "lng": "123.5",
        "city": "双辽",
        "cityShow": "双辽",
        "lat": "43.52"
    },
    {
        "country": "中国",
        "lng": "124.18",
        "city": "大安",
        "cityShow": "大安",
        "lat": "45.5"
    },
    {
        "country": "中国",
        "lng": "124.82",
        "city": "扶余",
        "cityShow": "扶余(吉林)",
        "lat": "45.2"
    },
    {
        "country": "中国",
        "lng": "129.26",
        "city": "龙井",
        "cityShow": "龙井",
        "lat": "42.46"
    },
    {
        "country": "中国",
        "lng": "126.53",
        "city": "临江",
        "cityShow": "临江",
        "lat": "41.49"
    },
    {
        "country": "中国",
        "lng": "124.49",
        "city": "公主岭",
        "cityShow": "公主岭",
        "lat": "43.31"
    },
    {
        "country": "中国",
        "lng": "122.75",
        "city": "洮安",
        "cityShow": "洮安",
        "lat": "45.35"
    },
    {
        "country": "中国",
        "lng": "123.13",
        "city": "通榆",
        "cityShow": "通榆",
        "lat": "44.82"
    },
    {
        "country": "中国",
        "lng": "123.97",
        "city": "长岭",
        "cityShow": "长岭",
        "lat": "44.3"
    },
    {
        "country": "中国",
        "lng": "124.02",
        "city": "乾安",
        "cityShow": "乾安(吉林)",
        "lat": "45"
    },
    {
        "country": "中国",
        "lng": "124.49",
        "city": "松原",
        "cityShow": "松原",
        "lat": "45.11"
    },
    {
        "country": "中国",
        "lng": "126.26",
        "city": "白山",
        "cityShow": "白山",
        "lat": "41.56"
    },
    {
        "country": "中国",
        "lng": "129.5091261811",
        "city": "延边",
        "cityShow": "延边(吉林)",
        "lat": "42.8912026626"
    },
    {
        "country": "中国",
        "lng": "122.82",
        "city": "白城",
        "cityShow": "白城(吉林)",
        "lat": "45.63"
    },
    {
        "country": "中国",
        "lng": "125.15",
        "city": "辽源",
        "cityShow": "辽源",
        "lat": "42.97"
    },
    {
        "country": "中国",
        "lng": "124.37",
        "city": "四平",
        "cityShow": "四平",
        "lat": "43.17"
    },
    {
        "country": "中国",
        "lng": "125.92",
        "city": "通化",
        "cityShow": "通化",
        "lat": "41.49"
    },
    {
        "country": "中国",
        "lng": "126.57",
        "city": "吉林",
        "cityShow": "吉林",
        "lat": "43.87"
    },
    {
        "country": "中国",
        "lng": "125.35",
        "city": "长春",
        "cityShow": "长春",
        "lat": "43.88"
    },
    {
        "country": "中国",
        "lng": "116.46",
        "city": "北京",
        "cityShow": "北京",
        "lat": "39.92"
    },
    {
        "country": "中国",
        "lng": "105.706422",
        "city": "阿拉善盟",
        "cityShow": "阿拉善盟",
        "lat": "38.844814"
    },
    {
        "country": "中国",
        "lng": "122.070317",
        "city": "兴安盟",
        "cityShow": "兴安盟",
        "lat": "46.076268"
    },
    {
        "country": "中国",
        "lng": "116.090996",
        "city": "锡林郭勒",
        "cityShow": "锡林郭勒",
        "lat": "43.944018"
    },
    {
        "country": "中国",
        "lng": "107.416959",
        "city": "巴彦淖尔",
        "cityShow": "巴彦淖尔",
        "lat": "40.757402"
    },
    {
        "country": "中国",
        "lng": "113.114543",
        "city": "乌兰察布",
        "cityShow": "乌兰察布",
        "lat": "41.034126"
    },
    {
        "country": "中国",
        "lng": "120.675",
        "city": "呼伦贝尔",
        "cityShow": "呼伦贝尔",
        "lat": "50.125"
    },
    {
        "country": "中国",
        "lng": "118.87",
        "city": "赤峰",
        "cityShow": "赤峰",
        "lat": "42.28"
    },
    {
        "country": "中国",
        "lng": "122.28",
        "city": "通辽",
        "cityShow": "通辽",
        "lat": "43.63"
    },
    {
        "country": "中国",
        "lng": "109.7808671129",
        "city": "鄂尔多斯",
        "cityShow": "鄂尔多斯",
        "lat": "39.6084455919"
    },
    {
        "country": "中国",
        "lng": "106.82",
        "city": "乌海",
        "cityShow": "乌海",
        "lat": "39.67"
    },
    {
        "country": "中国",
        "lng": "110",
        "city": "包头",
        "cityShow": "包头",
        "lat": "40.58"
    },
    {
        "country": "中国",
        "lng": "111.65",
        "city": "呼和浩特",
        "cityShow": "呼和浩特",
        "lat": "40.82"
    },
    {
        "country": "中国",
        "lng": "123.33",
        "city": "钓鱼岛",
        "cityShow": "钓鱼岛",
        "lat": "25"
    },
    {
        "country": "中国",
        "lng": "98.578363",
        "city": "德宏",
        "cityShow": "德宏",
        "lat": "24.436694"
    },
    {
        "country": "中国",
        "lng": "99.706463",
        "city": "迪庆",
        "cityShow": "迪庆",
        "lat": "27.826853"
    },
    {
        "country": "中国",
        "lng": "100.08697",
        "city": "临沧",
        "cityShow": "临沧",
        "lat": "23.886567"
    },
    {
        "country": "中国",
        "lng": "99.10",
        "city": "保山",
        "cityShow": "保山(云南)",
        "lat": "25.08"
    },
    {
        "country": "中国",
        "lng": "98.8567150125",
        "city": "怒江",
        "cityShow": "怒江",
        "lat": "25.8175327092"
    },
    {
        "country": "中国",
        "lng": "100.7973891678",
        "city": "西双版纳",
        "cityShow": "西双版纳",
        "lat": "22.0074942004"
    },
    {
        "country": "中国",
        "lng": "100.19",
        "city": "大理",
        "cityShow": "大理(云南)",
        "lat": "25.69"
    },
    {
        "country": "中国",
        "lng": "101.54",
        "city": "楚雄",
        "cityShow": "楚雄",
        "lat": "25.01"
    },
    {
        "country": "中国",
        "lng": "102.42",
        "city": "红河",
        "cityShow": "红河",
        "lat": "23.35"
    },
    {
        "country": "中国",
        "lng": "104.24",
        "city": "文山",
        "cityShow": "文山",
        "lat": "23.37"
    },
    {
        "country": "中国",
        "lng": "100.25",
        "city": "丽江",
        "cityShow": "丽江",
        "lat": "26.86"
    },
    {
        "country": "中国",
        "lng": "101.03",
        "city": "普洱",
        "cityShow": "普洱",
        "lat": "23.07"
    },
    {
        "country": "中国",
        "lng": "102.52",
        "city": "玉溪",
        "cityShow": "玉溪",
        "lat": "24.35"
    },
    {
        "country": "中国",
        "lng": "103.79",
        "city": "曲靖",
        "cityShow": "曲靖",
        "lat": "25.51"
    },
    {
        "country": "中国",
        "lng": "103.7",
        "city": "昭通",
        "cityShow": "昭通",
        "lat": "29.32"
    },
    {
        "country": "中国",
        "lng": "102.73",
        "city": "昆明",
        "cityShow": "昆明",
        "lat": "25.04"
    },
    {
        "country": "中国",
        "lng": "121.48",
        "city": "上海",
        "cityShow": "上海",
        "lat": "31.22"
    }
];

// 货币单位
const moneyUnites = [
	{key: "RMB",symbol:"¥"},//	人民币	¥
	{key: "EUR",symbol:"€"},//	欧元	€
	{key: "GBP",symbol:"£"},//	英镑	£
	{key: "USD",symbol:"$"},//	美元	$
	{key: "AUD",symbol:"$"},//	澳大利亚元	$
	{key: "BGN",symbol:"лв"},//	保加利亚列弗	лв
	{key: "BRC",symbol:"R$"},//	巴西雷亚尔	R$
	{key: "CAD",symbol:"$"},//	加拿大元	$
	{key: "CHF",symbol:"CHF"},//	瑞士法郎	CHF
	{key: "CZK",symbol:"Kč"},//	捷克克朗	Kč
	{key: "DKK",symbol:"kr"},//	丹麦克朗	kr
	{key: "HKD",symbol:"$"},//	港币	$
	{key: "HRK",symbol:"kn"},//	克罗地亚库纳	kn
	{key: "HUF",symbol:"Ft"},//	匈牙利福林	Ft
	{key: "IDR",symbol:"Rp"},//	印度尼西亚卢比	Rp
	{key: "NIS",symbol:"₪"},//	以色列谢克尔	₪
	{key: "INR",symbol:"₹"},//	印度卢比	₹
	{key: "JPY",symbol:"¥"},//	日元	¥
	{key: "KRW",symbol:"₩"},//	韩元	₩
	{key: "MXN",symbol:"$"},//	墨西哥比索	$
	{key: "MYR",symbol:"RM"},//	马来西亚林吉特	RM
	{key: "NOK",symbol:"kr"},//	挪威克朗	kr
	{key: "NZD",symbol:"$"},//	新西兰元	$
	{key: "PHP",symbol:"₱"},//	菲律宾比索	₱
	{key: "PLN",symbol:"zł"},//	波兰兹罗提	zł
	{key: "RON",symbol:"lei"},//	罗马尼亚新列伊	lei
	{key: "RUB",symbol:"₽"},//	俄罗斯卢布	₽
	{key: "SEK",symbol:"kr"},//	瑞典克朗	kr
	{key: "SGD",symbol:"$"},//	新加坡元	$
	{key: "THB",symbol:"฿"},//	泰铢	฿
	{key: "TRY",symbol:"₺"},//	土耳其里拉	₺
	{key: "ZAR",symbol:"R"},//	南非兰特	R
	{key: "AED",symbol:"د.إ"},//	阿联酋迪拉姆	د.إ
	{key: "AFN",symbol:"؋"},//	阿富汗尼	؋
	{key: "ALL",symbol:"Lek"},//	阿尔巴尼列克	Lek
	{key: "AMD",symbol:"֏"},//	亚美尼亚德拉姆	֏
	{key: "ANG",symbol:"ƒ"},//	荷兰盾	ƒ
	{key: "AOA",symbol:"Kz"},//	安哥拉宽扎	Kz
	{key: "ARP",symbol:"$"},//	阿根廷比索	$
	{key: "AWG",symbol:"ƒ"},//	阿鲁巴或荷兰盾	ƒ
	{key: "AZN",symbol:"₼"},//	阿塞拜疆马纳特	₼
	{key: "BAM",symbol:"KM"},//	波斯尼亚可兑换马尔卡	KM
	{key: "BBD",symbol:"$"},//	巴巴多斯元	$
	{key: "BDT",symbol:"৳"},//	孟加拉国塔卡	৳
	{key: "BHD",symbol:".د.ب"},//	巴林第纳尔	.د.ب
	{key: "BIF",symbol:"Fr"},//	布隆迪法郎	Fr
	{key: "BND",symbol:"$"},//	文莱元	$
	{key: "BOB",symbol:"$b"},//	玻利维亚诺	$b
	{key: "BSD",symbol:"$"},//	巴哈马元	$
	{key: "BTN",symbol:"Nu."},//	不丹努尔特鲁姆	Nu.
	{key: "BWP",symbol:"P"},//	博茨瓦纳普拉	P
	{key: "BYN",symbol:"Br"},//	白俄罗斯卢布	Br
	{key: "BZD",symbol:"BZ$"},//	伯利兹元	BZ$
	{key: "CDF",symbol:"Fr"},//	刚果法郎	Fr
	{key: "CLP",symbol:"$"},//	智利比索	$
	{key: "COP",symbol:"$"},//	哥伦比亚比索	$
	{key: "CRC",symbol:"₡"},//	哥斯达黎加科朗	₡
	{key: "CUP",symbol:"₱"},//	古巴比索	₱
	{key: "CVE",symbol:"$"},//	佛得角埃斯库多	$
	{key: "DJF",symbol:"Fr"},//	吉布提法郎	Fr
	{key: "DOP",symbol:"RD$"},//	多米尼加比索	RD$
	{key: "DZD",symbol:"د.ج"},//	阿尔及利亚第纳尔	د.ج
	{key: "EGP",symbol:"£"},//	埃及镑	£
	{key: "ERN",symbol:"Nfk"},//	厄立特里亚纳克法	Nfk
	{key: "ETB",symbol:"Br"},//	埃塞俄比亚比尔	Br
	{key: "FJD",symbol:"$"},//	斐济元	$
	{key: "FKP",symbol:"£"},//	福克兰群岛镑	£
	{key: "GEL",symbol:"₾"},//	格鲁吉亚拉里	₾
	{key: "GHS",symbol:"₵"},//	加纳塞地	₵
	{key: "GIP",symbol:"£"},//	直布罗陀镑	£
	{key: "GMD",symbol:"D"},//	冈比亚达拉西	D
	{key: "GNF",symbol:"Fr"},//	几内亚法郎	Fr
	{key: "GTQ",symbol:"Q"},//	危地马拉格查尔	Q
	{key: "GYD",symbol:"$"},//	圭亚那元	$
	{key: "HNL",symbol:"L"},//	洪都拉斯伦皮拉	L
	{key: "HTG",symbol:"G"},//	海地古德	G
	{key: "IQD",symbol:"ع.د"},//	伊拉克第纳尔	ع.د
	{key: "IRR",symbol:"﷼"},//	伊朗里亚尔	﷼
	{key: "ISK",symbol:"kr"},//	冰岛克朗	kr
	{key: "JMD",symbol:"J$"},//	牙买加元	J$
	{key: "JOD",symbol:"د.ا"},//	约旦第纳尔	د.ا
	{key: "KES",symbol:"Sh"},//	肯尼亚先令	Sh
	{key: "KGS",symbol:"лв"},//	吉尔吉斯斯坦索姆	лв
	{key: "KHR",symbol:"៛"},//	柬埔寨瑞尔	៛
	{key: "KMF",symbol:"Fr"},//	科摩罗法郎	Fr
	{key: "KPW",symbol:"₩"},//	朝鲜元	₩
	{key: "KWD",symbol:"د.ك"},//	科威特第纳尔	د.ك
	{key: "KYD",symbol:"$"},//	开曼元	$
	{key: "KZT",symbol:"лв"},//	哈萨克斯坦坚戈	лв
	{key: "LAK",symbol:"₭"},//	老挝基普	₭
	{key: "LBP",symbol:"£"},//	黎巴嫩镑	£
	{key: "LKR",symbol:"₨"},//	斯里兰卡卢比	₨
	{key: "LRD",symbol:"$"},//	利比里亚元	$
	{key: "LSL",symbol:"L"},//	巴索托洛蒂	L
	{key: "LYD",symbol:"ل.د"},//	利比亚第纳尔	ل.د
	{key: "MAD",symbol:"د.م."},//	摩洛哥迪拉姆	د.م.
	{key: "MDL",symbol:"L"},//	摩尔多瓦列伊	L
	{key: "MGA",symbol:"Ar"},//	马尔加什阿里亚	Ar
	{key: "MKD",symbol:"ден"},//	马其顿第纳尔	ден
	{key: "BUK",symbol:"Ks"},//	缅元	Ks
	{key: "MNT",symbol:"₮"},//	蒙古图格里克	₮
	{key: "MOP",symbol:"P"},//	澳门元	P
	{key: "MRU",symbol:"UM"},//	毛里塔尼亚乌吉亚	UM
	{key: "MUR",symbol:"₨"},//	毛里求斯卢比	₨
	{key: "MVR",symbol:".ރ"},//	马尔代夫拉菲亚	.ރ
	{key: "MWK",symbol:"MK"},//	马拉维克瓦查	MK
	{key: "MZN",symbol:"MT"},//	莫桑比克梅蒂卡尔	MT
	{key: "NAD",symbol:"$"},//	纳米比亚元	$
	{key: "NGN",symbol:"₦"},//	尼日利亚奈拉	₦
	{key: "NIO",symbol:"C$"},//	尼加拉瓜科多巴	C$
	{key: "NPR",symbol:"₨"},//	尼泊尔卢比	₨
	{key: "OMR",symbol:"﷼"},//	阿曼里亚尔	﷼
	{key: "PAB",symbol:"B/."},//	巴拿马巴波亚	B/.
	{key: "PEN",symbol:"S/."},//	秘鲁索尔	S/.
	{key: "PGK",symbol:"K"},//	巴布亚新几内亚基那	K
	{key: "PKR",symbol:"₨"},//	巴基斯坦卢比	₨
	{key: "PYG",symbol:"Gs"},//	巴拉圭瓜拉尼	Gs
	{key: "QAR",symbol:"﷼"},//	卡塔尔里亚尔	﷼
	{key: "RSD",symbol:"Дин."},//	塞尔维亚第纳尔	Дин.
	{key: "RWF",symbol:"Fr"},//	卢旺达法郎	Fr
	{key: "SAR",symbol:"﷼"},//	沙特里亚尔	﷼
	{key: "SBD",symbol:"$"},//	所罗门群岛元	$
	{key: "SCR",symbol:"₨"},//	塞舌尔卢比	₨
	{key: "SDG",symbol:"ج.س."},//	苏丹镑	ج.س.
	{key: "SHP",symbol:"£"},//	圣赫勒拿镑	£
	{key: "SLL",symbol:"Le"},//	塞拉利昂利昂	Le
	{key: "SOS",symbol:"S"},//	索马里先令	S
	{key: "SRD",symbol:"$"},//	苏里南元	$
	{key: "SSP",symbol:"£"},//	南蘇丹鎊	£
	{key: "STN",symbol:"Db"},//	圣多美多布拉	Db
	{key: "SVC",symbol:"$"},//	萨尔瓦多科朗	$
	{key: "SYP",symbol:"£"},//	叙利亚镑	£
	{key: "SZL",symbol:"L"},//	斯威士兰里兰吉尼	L
	{key: "TJS",symbol:"ЅМ"},//	塔吉克斯坦索莫尼	ЅМ
	{key: "TMT",symbol:"m"},//	土库曼斯坦马纳特	m
	{key: "TND",symbol:"د.ت"},//	突尼斯第纳尔	د.ت
	{key: "TOP",symbol:"T$"},//	汤加潘加	T$
	{key: "TTD",symbol:"TT$"},//	特立尼达元	TT$
	{key: "TWD",symbol:"NT$"},//	新台币	NT$
	{key: "TZS",symbol:"Sh"},//	坦桑尼亚先令	Sh
	{key: "UAH",symbol:"₴"},//	乌克兰格里夫纳	₴
	{key: "UGX",symbol:"Sh"},//	乌干达先令	Sh
	{key: "UYU",symbol:"$U"},//	乌拉圭比索	$U
	{key: "UZS",symbol:"лв"},//	乌兹别克斯坦索姆	лв
	{key: "VEF",symbol:"Bs"},//	委内瑞拉玻利瓦尔	Bs
	{key: "VND",symbol:"₫"},//	越南盾	₫
	{key: "VUV",symbol:"Vt"},//	瓦努阿图瓦图	Vt
	{key: "WST",symbol:"T"},//	萨摩亚塔拉	T
	{key: "XAF",symbol:"Fr"},//	中非金融合作法郎	Fr
	{key: "XCD",symbol:"$"},//	东加勒比元	$
	{key: "XOF",symbol:"Fr"},//	CFA 法郎	Fr
	{key: "XPF",symbol:"Fr"},//	CFP 法郎	Fr
	{key: "YER",symbol:"﷼"},//	也门里亚尔	﷼
	{key: "ZMW",symbol:"Z$"},//	赞比亚克瓦查	Z$
	{key: "BMD",symbol:"$"},//	百慕大元	$
	{key: "THP",symbol:"฿"},//	泰国	฿
]; 

export default {
    countrysHK,
    countrysCN,
    countrys,
    countryMap,    
    cityPositon,
    ib_city,
    timeZone,
    chinaCityData,
    moneyUnites,
  } 
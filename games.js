const teamBadges = {
  "DSHS SnowTrex Köln": {
    "short": "DSK",
    "color": "#0D6FB8",
    "text": "#FFFFFF"
  },
  "Eintracht Spontent Düsseldorf": {
    "short": "ESD",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "ESA Grimma Volleys": {
    "short": "EGV",
    "color": "#C3C3C3",
    "text": "#111111"
  },
  "BayerVolleys Leverkusen": {
    "short": "BVL",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "NawaRo Straubing": {
    "short": "STR",
    "color": "#EE7101",
    "text": "#FFFFFF"
  },
  "Neuseenland-Volleys Markkleeberg": {
    "short": "NVM",
    "color": "#65B32E",
    "text": "#FFFFFF"
  },
  "Sparkassen Wildcats Stralsund": {
    "short": "SWS",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "TV Planegg-Krailling": {
    "short": "TVP",
    "color": "#A4CFA1",
    "text": "#111111"
  },
  "TV Waldgirmes": {
    "short": "TVW",
    "color": "#3898CF",
    "text": "#FFFFFF"
  },
  "VCO Dresden": {
    "short": "VCO",
    "color": "#009CD0",
    "text": "#FFFFFF"
  },
  "VfL Oythe": {
    "short": "OYT",
    "color": "#E31825",
    "text": "#FFFFFF"
  },
  "Rote Raben Vilsbiburg": {
    "short": "RRV",
    "color": "#E20010",
    "text": "#FFFFFF"
  },
  "BBSC Berlin": {
    "short": "BER",
    "color": "#D70079",
    "text": "#FFFFFF"
  },
  "TV Dingolfing": {
    "short": "TVD",
    "color": "#E0B187",
    "text": "#111111"
  },
  "TV Hörde": {
    "short": "TVH",
    "color": "#111111",
    "text": "#FFFFFF"
  }
};

const teamProfileUrls = {
  "DSHS SnowTrex Köln": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308895",
  "Eintracht Spontent Düsseldorf": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776311815",
  "ESA Grimma Volleys": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308803",
  "BayerVolleys Leverkusen": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308933",
  "NawaRo Straubing": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308823",
  "Neuseenland-Volleys Markkleeberg": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309559",
  "Sparkassen Wildcats Stralsund": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309386",
  "TV Planegg-Krailling": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309673",
  "TV Waldgirmes": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309795",
  "VCO Dresden": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309105",
  "VfL Oythe": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308853",
  "Rote Raben Vilsbiburg": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309082",
  "BBSC Berlin": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308987",
  "TV Dingolfing": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309004",
  "TV Hörde": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309275"
};

const teamLogoUrls = {
  "DSHS SnowTrex Köln": "https://www.volleyball-bundesliga.de/uploads/9d7057ef-e7c8-4d41-9c70-3efce1b653a3/DSHS+SnowTrex+K%C3%B6ln.png",
  "BBSC Berlin": "https://www.volleyball-bundesliga.de/uploads/131fc503-06e0-4f69-a475-84adf278b0d9/BBSC+Berlin.png",
  "BayerVolleys Leverkusen": "https://www.volleyball-bundesliga.de/uploads/bb11fe67-9f40-49ed-a42f-1e99316dadf9/Bayer+Leverkusen.png",
  "ESA Grimma Volleys": "https://www.volleyball-bundesliga.de/uploads/e1c6edbd-64a5-4055-8f01-28c03e70f558/ESA+Grimma+Volleys_kreis.png",
  "Eintracht Spontent Düsseldorf": "https://www.volleyball-bundesliga.de/uploads/11eb6af6-6268-4767-8c60-813b6161d2fc/Eintracht+Spontent_Kreis.png",
  "TV Hörde": "https://www.volleyball-bundesliga.de/uploads/0a049112-a6b6-49b9-8e9d-38f09c907cb7/TV+H%C3%B6rde.png",
  "VfL Oythe": "https://www.volleyball-bundesliga.de/uploads/10c17d7b-d082-4d7d-a4e0-f1d800544ff8/oythe.png",
  "NawaRo Straubing": "https://www.volleyball-bundesliga.de/uploads/825c2558-e734-45c0-a93d-261df75fb4c3/Straubing.png",
  "Neuseenland-Volleys Markkleeberg": "https://www.volleyball-bundesliga.de/uploads/befce1b4-d568-4ffd-928a-d351be3301eb/Neuseenland-Volleys+Markkleeberg.png",
  "Rote Raben Vilsbiburg": "https://www.volleyball-bundesliga.de/uploads/19de3821-7526-4e46-a0b9-9cd60bf0535e/Vilsbiburg.png",
  "Sparkassen Wildcats Stralsund": "https://www.volleyball-bundesliga.de/uploads/edc53223-6279-497b-8f0c-a3b2bf93eed8/Sparkassen+Wildcats+Stralsund.png",
  "TV Dingolfing": "https://www.volleyball-bundesliga.de/uploads/b87f5e38-7eb4-4966-84a1-be0e4839f151/TV+Dingolfing.png",
  "TV Planegg-Krailling": "https://www.volleyball-bundesliga.de/uploads/c44d2e47-3206-4312-ac8e-067faff3ac85/Planegg-Krailling_Kreis.png",
  "TV Waldgirmes": "https://www.volleyball-bundesliga.de/uploads/89cb6afe-a0c8-4c30-a4c6-34cbe79176aa/TV_Waldgirmes_kreis.png",
  "VCO Dresden": "https://www.volleyball-bundesliga.de/uploads/33ebca47-ee88-4505-80a3-8f625a651bdc/Dresden.png"
};

const youtubeViewsDate = "27.06.2026";

const youtubeViews = {
  "3005": 1490,
  "3009": 4410,
  "3017": 2146,
  "3023": 1273,
  "3035": 960,
  "3037": 1709,
  "3047": 847,
  "3051": 1458,
  "3059": 1745,
  "3065": 825,
  "3072": 789,
  "3084": 931,
  "3086": 1976,
  "3096": 1556,
  "3100": 3838,
  "3108": 762,
  "3114": 836,
  "3126": 711,
  "3128": 1931,
  "3138": 853,
  "3142": 1110,
  "3150": 923,
  "3156": 975,
  "3163": 1146,
  "3175": 553,
  "3177": 573,
  "3186": 1438,
  "3200": 1263
};

const finalStandingsSource = "VBL-Tabelle, Stand 06.05.2026";

const finalStandings = {
  "overall": [
    {
      "rank": 1,
      "team": "Rote Raben Vilsbiburg",
      "played": 28,
      "wins": 26,
      "sets": "80:11",
      "balls": "2215:1651",
      "points": 79
    },
    {
      "rank": 2,
      "team": "NawaRo Straubing",
      "played": 28,
      "wins": 24,
      "sets": "76:28",
      "balls": "2439:1973",
      "points": 72
    },
    {
      "rank": 3,
      "team": "VfL Oythe",
      "played": 28,
      "wins": 24,
      "sets": "75:32",
      "balls": "2485:2184",
      "points": 69
    },
    {
      "rank": 4,
      "team": "TV Planegg-Krailling",
      "played": 28,
      "wins": 22,
      "sets": "71:30",
      "balls": "2327:2023",
      "points": 63
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 28,
      "wins": 17,
      "sets": "65:45",
      "balls": "2422:2341",
      "points": 52
    },
    {
      "rank": 6,
      "team": "DSHS SnowTrex Köln",
      "played": 28,
      "wins": 15,
      "sets": "56:52",
      "balls": "2357:2400",
      "points": 45
    },
    {
      "rank": 7,
      "team": "BayerVolleys Leverkusen",
      "played": 28,
      "wins": 15,
      "sets": "55:53",
      "balls": "2358:2293",
      "points": 44
    },
    {
      "rank": 8,
      "team": "TV Waldgirmes",
      "played": 28,
      "wins": 14,
      "sets": "54:49",
      "balls": "2258:2248",
      "points": 42
    },
    {
      "rank": 9,
      "team": "ESA Grimma Volleys",
      "played": 28,
      "wins": 13,
      "sets": "49:59",
      "balls": "2282:2309",
      "points": 35
    },
    {
      "rank": 10,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 28,
      "wins": 11,
      "sets": "49:63",
      "balls": "2332:2464",
      "points": 35
    },
    {
      "rank": 11,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 28,
      "wins": 9,
      "sets": "43:67",
      "balls": "2284:2456",
      "points": 27
    },
    {
      "rank": 12,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 28,
      "wins": 7,
      "sets": "34:70",
      "balls": "2128:2386",
      "points": 21
    },
    {
      "rank": 13,
      "team": "TV Dingolfing",
      "played": 28,
      "wins": 5,
      "sets": "32:75",
      "balls": "2134:2493",
      "points": 18
    },
    {
      "rank": 14,
      "team": "TV Hörde",
      "played": 28,
      "wins": 4,
      "sets": "26:77",
      "balls": "2067:2405",
      "points": 16
    },
    {
      "rank": 15,
      "team": "BBSC Berlin",
      "played": 28,
      "wins": 4,
      "sets": "24:78",
      "balls": "1968:2430",
      "points": 12
    }
  ],
  "home": [
    {
      "rank": 1,
      "team": "Rote Raben Vilsbiburg",
      "played": 14,
      "wins": 14,
      "sets": "42:3",
      "balls": "1108:803",
      "points": 42
    },
    {
      "rank": 2,
      "team": "VfL Oythe",
      "played": 14,
      "wins": 13,
      "sets": "41:10",
      "balls": "1229:1000",
      "points": 40
    },
    {
      "rank": 3,
      "team": "NawaRo Straubing",
      "played": 14,
      "wins": 11,
      "sets": "37:15",
      "balls": "1215:1018",
      "points": 35
    },
    {
      "rank": 4,
      "team": "TV Planegg-Krailling",
      "played": 14,
      "wins": 11,
      "sets": "34:15",
      "balls": "1121:975",
      "points": 31
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 14,
      "wins": 8,
      "sets": "32:24",
      "balls": "1243:1190",
      "points": 24
    },
    {
      "rank": 6,
      "team": "BayerVolleys Leverkusen",
      "played": 14,
      "wins": 8,
      "sets": "31:26",
      "balls": "1245:1165",
      "points": 24
    },
    {
      "rank": 7,
      "team": "TV Waldgirmes",
      "played": 14,
      "wins": 8,
      "sets": "28:24",
      "balls": "1143:1119",
      "points": 23
    },
    {
      "rank": 8,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 14,
      "wins": 7,
      "sets": "29:28",
      "balls": "1205:1241",
      "points": 21
    },
    {
      "rank": 9,
      "team": "DSHS SnowTrex Köln",
      "played": 14,
      "wins": 7,
      "sets": "27:28",
      "balls": "1162:1199",
      "points": 20
    },
    {
      "rank": 10,
      "team": "ESA Grimma Volleys",
      "played": 14,
      "wins": 7,
      "sets": "27:28",
      "balls": "1201:1165",
      "points": 19
    },
    {
      "rank": 11,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 14,
      "wins": 5,
      "sets": "25:30",
      "balls": "1196:1187",
      "points": 18
    },
    {
      "rank": 12,
      "team": "TV Dingolfing",
      "played": 14,
      "wins": 5,
      "sets": "20:33",
      "balls": "1078:1210",
      "points": 14
    },
    {
      "rank": 13,
      "team": "TV Hörde",
      "played": 14,
      "wins": 4,
      "sets": "17:35",
      "balls": "1093:1199",
      "points": 13
    },
    {
      "rank": 14,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 14,
      "wins": 4,
      "sets": "16:34",
      "balls": "1023:1145",
      "points": 11
    },
    {
      "rank": 15,
      "team": "BBSC Berlin",
      "played": 14,
      "wins": 2,
      "sets": "12:38",
      "balls": "983:1195",
      "points": 7
    }
  ],
  "away": [
    {
      "rank": 1,
      "team": "NawaRo Straubing",
      "played": 14,
      "wins": 13,
      "sets": "39:13",
      "balls": "1224:955",
      "points": 37
    },
    {
      "rank": 2,
      "team": "Rote Raben Vilsbiburg",
      "played": 14,
      "wins": 12,
      "sets": "38:8",
      "balls": "1107:848",
      "points": 37
    },
    {
      "rank": 3,
      "team": "TV Planegg-Krailling",
      "played": 14,
      "wins": 11,
      "sets": "37:15",
      "balls": "1206:1048",
      "points": 32
    },
    {
      "rank": 4,
      "team": "VfL Oythe",
      "played": 14,
      "wins": 11,
      "sets": "34:22",
      "balls": "1256:1184",
      "points": 29
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 14,
      "wins": 9,
      "sets": "33:21",
      "balls": "1179:1151",
      "points": 28
    },
    {
      "rank": 6,
      "team": "DSHS SnowTrex Köln",
      "played": 14,
      "wins": 8,
      "sets": "29:24",
      "balls": "1195:1201",
      "points": 25
    },
    {
      "rank": 7,
      "team": "BayerVolleys Leverkusen",
      "played": 14,
      "wins": 7,
      "sets": "24:27",
      "balls": "1113:1128",
      "points": 20
    },
    {
      "rank": 8,
      "team": "TV Waldgirmes",
      "played": 14,
      "wins": 6,
      "sets": "26:25",
      "balls": "1115:1129",
      "points": 19
    },
    {
      "rank": 9,
      "team": "ESA Grimma Volleys",
      "played": 14,
      "wins": 6,
      "sets": "22:31",
      "balls": "1081:1144",
      "points": 16
    },
    {
      "rank": 10,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 14,
      "wins": 4,
      "sets": "20:35",
      "balls": "1127:1223",
      "points": 14
    },
    {
      "rank": 11,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 14,
      "wins": 3,
      "sets": "18:36",
      "balls": "1105:1241",
      "points": 10
    },
    {
      "rank": 12,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 14,
      "wins": 4,
      "sets": "18:37",
      "balls": "1088:1269",
      "points": 9
    },
    {
      "rank": 13,
      "team": "BBSC Berlin",
      "played": 14,
      "wins": 2,
      "sets": "12:40",
      "balls": "985:1235",
      "points": 5
    },
    {
      "rank": 14,
      "team": "TV Dingolfing",
      "played": 14,
      "wins": 0,
      "sets": "12:42",
      "balls": "1056:1283",
      "points": 4
    },
    {
      "rank": 15,
      "team": "TV Hörde",
      "played": 14,
      "wins": 0,
      "sets": "9:42",
      "balls": "974:1206",
      "points": 3
    }
  ]
};

const playerProfileUrls = {
  "Nora Harner": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=767130990",
  "Elisabeth Kettenbach": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633",
  "Julia Ziegler": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=742449977",
  "Anne Miller": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=777909047",
  "Joana Huber": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031",
  "Nadine Yvonne Bernadette Raß": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=70661993",
  "Jenny Wickler": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=70217693"
};

const gameSummaries = {};

const games = [
  {
    "matchId": 777353318,
    "number": 3005,
    "home": "ESA Grimma Volleys",
    "away": "TV Planegg-Krailling",
    "score": "0:3",
    "ballPoints": "58:75",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/d08378a3-ca19-402a-bee2-4ef45f1c7705/3005",
    "weekday": "Samstag",
    "date": "20.09.2025",
    "time": "18:00",
    "sets": [
      "23:25",
      "21:25",
      "14:25"
    ],
    "venue": "Muldentalhalle",
    "spectators": 225,
    "duration": 72,
    "mvps": [
      {
        "team": "ESA Grimma Volleys",
        "name": "Meret Singer",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=750449302"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Nora Harner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=767130990"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778417707",
    "summary": [
      "Der Saisonauftakt in der Sparda 2. Liga Pro ist geglückt. Der TV Planegg-Krailling kann sich auswärts 3:0 gegen die ESA Grimma Volleys durchsetzen."
    ],
    "rankAfter": 3,
    "videoUrl": "https://www.youtube.com/live/Gjn4jRFiAkQ?si=TipjmW7FeW_UDr5u",
    "youtubeViews": 1490
  },
  {
    "matchId": 777353349,
    "number": 3009,
    "home": "TV Planegg-Krailling",
    "away": "Eintracht Spontent Düsseldorf",
    "score": "3:0",
    "ballPoints": "75:40",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/1b232d69-e718-4f66-a8ef-9df3b548d64d/3009",
    "weekday": "Samstag",
    "date": "27.09.2025",
    "time": "18:00",
    "sets": [
      "25:17",
      "25:13",
      "25:10"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 187,
    "duration": 59,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Nora Harner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=767130990"
      },
      {
        "team": "Eintracht Spontent Düsseldorf",
        "name": "Carlotta Strube",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=678972761"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778488295",
    "summary": [
      "TV Planegg-Krailling feiert klaren 3:0-Sieg gegen Eintracht Spontent Düsseldorf."
    ],
    "rankAfter": 1,
    "videoUrl": "https://www.youtube.com/watch?v=zWdmPaE1rDc&pp=ygUtRFlOIEVpbnRyYWNodCBTcG9udGVudCBEw7xzc2VsZG9yZiBUViBQbGFuZWdn",
    "youtubeViews": 4410
  },
  {
    "matchId": 777353392,
    "number": 3017,
    "home": "BayerVolleys Leverkusen",
    "away": "TV Planegg-Krailling",
    "score": "3:2",
    "ballPoints": "105:97",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/b82238d5-02f7-4305-b589-99741faea9b9/3017",
    "weekday": "Sonntag",
    "date": "05.10.2025",
    "time": "16:00",
    "sets": [
      "25:18",
      "18:25",
      "22:25",
      "25:20",
      "15:9"
    ],
    "venue": "Ostermann-Arena",
    "spectators": 285,
    "duration": 119,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Betty Lange",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=760515890"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Elisabeth Kettenbach",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778584359",
    "summary": [
      "Der TV Planegg-Krailling verliert in einem umkämpften Spiel im Tiebreak gegen die BayerVolleys Leverkusen (25:18, 18:25, 22:25, 25:20, 15:9)."
    ],
    "rankAfter": 3,
    "videoUrl": "https://www.youtube.com/watch?v=fH_9RVPfFrw",
    "youtubeViews": 2146
  },
  {
    "matchId": 777353435,
    "number": 3023,
    "home": "TV Planegg-Krailling",
    "away": "VfL Oythe",
    "score": "3:0",
    "ballPoints": "75:61",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/f663fb97-c705-4720-826a-50f7343c1e3e/3023",
    "weekday": "Samstag",
    "date": "11.10.2025",
    "time": "18:00",
    "sets": [
      "25:18",
      "25:23",
      "25:20"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 168,
    "duration": 80,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Elisabeth Kettenbach",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633"
      },
      {
        "team": "VfL Oythe",
        "name": "Maria Petkova",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=777895333"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778666503",
    "summary": [
      "Am Samstagabend gewann der TV Planegg-Krailling sein Heimspiel in der 2. Bundesliga Pro souverän mit 3:0 gegen den VfL Oythe. Damit sichert sich das Team von Trainer Sepp Wolf drei weitere Punkte."
    ],
    "rankAfter": 1,
    "videoUrl": "https://www.youtube.com/live/BsMLuFLu5Aw?si=jFgiaSTWp69g1si8",
    "youtubeViews": 1273
  },
  {
    "matchId": 777353502,
    "number": 3035,
    "home": "Neuseenland-Volleys Markkleeberg",
    "away": "TV Planegg-Krailling",
    "score": "0:3",
    "ballPoints": "60:75",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/d4b57294-b797-4e41-abfb-651e7cb577ea/3035",
    "weekday": "Samstag",
    "date": "18.10.2025",
    "time": "18:00",
    "sets": [
      "17:25",
      "20:25",
      "23:25"
    ],
    "venue": "Neuseenlandhalle",
    "spectators": 180,
    "duration": 72,
    "mvps": [
      {
        "team": "Neuseenland-Volleys Markkleeberg",
        "name": "Bianka Werner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=744825380"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Elisabeth Kettenbach",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778774480",
    "summary": [
      "Das dritte Heimspiel der Neuseenland-Volleys Markkleeberg gegen einen weiteren Mitaufsteiger, die Damen des Turnvereins Planegg-Krailling 1907 e.V. ging leider verloren."
    ],
    "rankAfter": 1,
    "videoUrl": "https://www.youtube.com/live/0LeWZqA1avQ?si=NtO5nB2EvGkItsX-",
    "youtubeViews": 960
  },
  {
    "matchId": 777353521,
    "number": 3037,
    "home": "TV Planegg-Krailling",
    "away": "Rote Raben Vilsbiburg",
    "score": "0:3",
    "ballPoints": "56:75",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/c591e75e-9dae-4cef-904d-ba8d221b2695/3037",
    "weekday": "Samstag",
    "date": "01.11.2025",
    "time": "16:00",
    "sets": [
      "23:25",
      "17:25",
      "16:25"
    ],
    "venue": "Georg-Scherer-Halle",
    "spectators": 250,
    "duration": 67,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Nora Harner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=767130990"
      },
      {
        "team": "Rote Raben Vilsbiburg",
        "name": "Pia Fernau",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=678774889"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779003993",
    "summary": [
      "Das war eine beeindruckende Vorstellung: In 68 Minuten besiegten die Roten Raben den bisherigen Tabellenführer TV Planegg-Krailing mit 3:0. Damit ist Vilsbiburg neuer Tabellenführer."
    ],
    "rankAfter": 2,
    "videoUrl": "https://www.youtube.com/live/-kFy8PoVW8E?si=ZvNqDlxT1lGk-ARM",
    "youtubeViews": 1709
  },
  {
    "matchId": 777354436,
    "number": 3186,
    "home": "VCO Dresden",
    "away": "TV Planegg-Krailling",
    "score": "2:3",
    "ballPoints": "111:112",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/c7ca8403-c2d7-4ab3-9be4-71f3aa7aedd2/3186",
    "weekday": "Samstag",
    "date": "15.11.2025",
    "time": "18:00",
    "sets": [
      "25:27",
      "27:25",
      "26:28",
      "25:17",
      "8:15"
    ],
    "venue": "Schulsporthalle des Sportschulzentrum",
    "spectators": 55,
    "duration": 123,
    "mvps": [
      {
        "team": "VCO Dresden",
        "name": "Lena Olliges",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=767131010"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Julia Ziegler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=742449977"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779294785",
    "summary": [
      "Der VCO Dresden hat am Samstag, den 15. November, vor heimischem Publikum eine intensive und hochklassige Partie gegen den TV Planegg-Krailling bestritten. Das Spiel endete nach fünf spannenden Sätzen"
    ],
    "rankAfter": 5,
    "videoUrl": "https://www.youtube.com/live/doviBxEJPao?si=s3PJThvOnp9SdhaD",
    "youtubeViews": 1438
  },
  {
    "matchId": 777353607,
    "number": 3051,
    "home": "TV Planegg-Krailling",
    "away": "Sparkassen Wildcats Stralsund",
    "score": "1:3",
    "ballPoints": "79:94",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/3e8e5af6-e812-4cb6-95c3-6260feb12487/3051",
    "weekday": "Samstag",
    "date": "22.11.2025",
    "time": "19:00",
    "sets": [
      "15:25",
      "21:25",
      "25:19",
      "18:25"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 200,
    "duration": 94,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Anne Miller",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=777909047"
      },
      {
        "team": "Sparkassen Wildcats Stralsund",
        "name": "Gesa Brandstrup",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=752329134"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779407005",
    "summary": [
      "Zum Auftakt des Doppelspieltages konnten die Sparkassen Wildcats Stralsund einen weiteren Auswärtssieg verbuchen"
    ],
    "rankAfter": 6,
    "videoUrl": "https://www.youtube.com/live/A3XdG9r6cjo?si=Ujh4zDVOxAiWu0Qh",
    "youtubeViews": 1458
  },
  {
    "matchId": 777353650,
    "number": 3059,
    "home": "NawaRo Straubing",
    "away": "TV Planegg-Krailling",
    "score": "2:3",
    "ballPoints": "97:102",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/5ad2153b-801a-48f5-bf5c-250744780150/3059",
    "weekday": "Sonntag",
    "date": "30.11.2025",
    "time": "16:00",
    "sets": [
      "25:23",
      "22:25",
      "13:25",
      "25:14",
      "12:15"
    ],
    "venue": "turmair Volleyballarena",
    "spectators": 400,
    "duration": 106,
    "mvps": [
      {
        "team": "NawaRo Straubing",
        "name": "Maia Rackel",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=771986028"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Julia Ziegler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=742449977"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779489769",
    "summary": [
      "NawaRo Straubing beendet das Heimspielwochenende mit einer denkbar knappen 2:3-Niederlage gegen den TV Planegg-Krailling (25:23 22:25 13:25 25:14 12:15)."
    ],
    "rankAfter": 7,
    "videoUrl": "https://www.youtube.com/live/Gbc-NFKxP_c?si=GwDipqBfGvkwU5D1",
    "youtubeViews": 1745
  },
  {
    "matchId": 777353693,
    "number": 3065,
    "home": "TV Planegg-Krailling",
    "away": "TV Waldgirmes",
    "score": "3:1",
    "ballPoints": "98:77",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/6866104b-c4dd-41a4-9169-dad36ad4aa83/3065",
    "weekday": "Samstag",
    "date": "06.12.2025",
    "time": "19:00",
    "sets": [
      "25:18",
      "25:14",
      "23:25",
      "25:20"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 130,
    "duration": 90,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779590017",
    "summary": [
      "Am Samstag gewinnt der Vorjahresmeister der 2. Bundesliga Süd Planegg-Krailling gegen Vizemeister Waldgirmes. Nach klarem Start wurde es nach Satz 3 noch eng, doch der TVPK kann sich 3 Punkte sichern."
    ],
    "rankAfter": 5,
    "videoUrl": "https://www.youtube.com/live/pwomfN_sZbE?si=58MUexnGUWxOjQ3Z",
    "youtubeViews": 825
  },
  {
    "matchId": 777353730,
    "number": 3072,
    "home": "TV Planegg-Krailling",
    "away": "DSHS SnowTrex Köln",
    "score": "3:0",
    "ballPoints": "75:57",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/1e3a2f14-9147-49e3-b906-df9795e98f91/3072",
    "weekday": "Samstag",
    "date": "13.12.2025",
    "time": "18:00",
    "sets": [
      "25:22",
      "25:16",
      "25:19"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 125,
    "duration": 72,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Nadine Yvonne Bernadette Raß",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=70661993"
      },
      {
        "team": "DSHS SnowTrex Köln",
        "name": "Annika Stenchly",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=70003721"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779727791",
    "summary": [
      "DSHS SnowTrex Köln unterlag beim TV Planegg-Krailling mit 0:3 (22:25, 16:25, 19:25). Nach einem ausgeglichenen ersten Satz setzten sich die Gastgeberinnen verdient durch."
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/watch?v=PJv4qotJzt8&t=7s",
    "youtubeViews": 789,
    "galleryUrl": "https://www.flickr.com/photos/88608964@N07/albums/72177720330943102/"
  },
  {
    "matchId": 777353803,
    "number": 3084,
    "home": "TV Dingolfing",
    "away": "TV Planegg-Krailling",
    "score": "1:3",
    "ballPoints": "75:98",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/4ce3f915-fb03-4e73-9a30-05344244ff76/3084",
    "weekday": "Sonntag",
    "date": "21.12.2025",
    "time": "15:00",
    "sets": [
      "22:25",
      "15:25",
      "25:23",
      "13:25"
    ],
    "venue": "Sporthalle Höll-Ost",
    "spectators": 293,
    "duration": 102,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Lisa Winkler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887593"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779813567",
    "summary": [
      "Am Sonntagnachmittag verlor der TV Dingolfing das bayerische Derby gegen den TV Planegg-Krailling zum Jahresabschluss mit 1:3."
    ],
    "rankAfter": 5,
    "videoUrl": "https://www.youtube.com/live/qXuhLS4Zca0?si=uskzzazqT68Av5pS",
    "youtubeViews": 931
  },
  {
    "matchId": 777353822,
    "number": 3086,
    "home": "TV Planegg-Krailling",
    "away": "TV Hörde",
    "score": "3:0",
    "ballPoints": "75:59",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/75e8c440-e8be-4053-8296-48f051524462/3086",
    "weekday": "Samstag",
    "date": "03.01.2026",
    "time": "18:00",
    "sets": [
      "25:18",
      "25:18",
      "25:23"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 90,
    "duration": 69,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      },
      {
        "team": "TV Hörde",
        "name": "Maren Mäß",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=760774662"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779939817",
    "summary": [
      "Der TV Planegg-Krailling startet mit einem klaren 3:0 gegen den TV Hörde ins neue Jahr. Mit einer geschlossenen Teamleistung sicherten sich die Gastgeberinnen die vollen drei Punkte."
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/SwlZ6I3X1kI?si=JQfUYSfNvwRHcSTA",
    "youtubeViews": 1976
  },
  {
    "matchId": 777353883,
    "number": 3096,
    "home": "TV Planegg-Krailling",
    "away": "ESA Grimma Volleys",
    "score": "3:1",
    "ballPoints": "98:75",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/cbd963b8-cf8c-4ffd-abbb-bdcb3295dc33/3096",
    "weekday": "Samstag",
    "date": "10.01.2026",
    "time": "16:30",
    "sets": [
      "23:25",
      "25:15",
      "25:16",
      "25:19"
    ],
    "venue": "BMW Park",
    "spectators": 236,
    "duration": 102,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Julia Ziegler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=742449977"
      },
      {
        "team": "ESA Grimma Volleys",
        "name": "Marie Dreblow",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=70141787"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780013849",
    "summary": [
      "Der TV Planegg-Krailling hat sich im Heimspiel gegen die ESA Grimma Volleys mit einem verdienten 3:1-Erfolg durchgesetzt und damit wichtige Punkte in der 2. Bundesliga Pro gesammelt."
    ],
    "rankAfter": 3,
    "videoUrl": "https://www.youtube.com/live/mQLVg7K8GK0?si=ULImqzRO606LylAF",
    "youtubeViews": 1556
  },
  {
    "matchId": 777353994,
    "number": 3114,
    "home": "VfL Oythe",
    "away": "TV Planegg-Krailling",
    "score": "3:1",
    "ballPoints": "96:81",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/ee0e1e9b-c4c6-4aeb-ae2e-201ffff2f2a1/3114",
    "weekday": "Samstag",
    "date": "17.01.2026",
    "time": "18:00",
    "sets": [
      "21:25",
      "25:17",
      "25:18",
      "25:21"
    ],
    "venue": "SH Gymnasium Antonianum Vechta",
    "spectators": 226,
    "duration": 94,
    "mvps": [
      {
        "team": "VfL Oythe",
        "name": "Maria Petkova",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=777895333"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Nadine Yvonne Bernadette Raß",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=70661993"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780102997",
    "summary": [
      "VfL Oythe schlägt TV Planegg-Krailling mit 3:1"
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/Mx45mfF-7RU?si=au6COd4vnLcnONM5",
    "youtubeViews": 836
  },
  {
    "matchId": 777353908,
    "number": 3100,
    "home": "Eintracht Spontent Düsseldorf",
    "away": "TV Planegg-Krailling",
    "score": "0:3",
    "ballPoints": "57:75",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/c9aeb1ab-2860-4275-9c53-a29cd757c8f0/3100",
    "weekday": "Sonntag",
    "date": "18.01.2026",
    "time": "14:00",
    "sets": [
      "15:25",
      "19:25",
      "23:25"
    ],
    "venue": "DH Brinckmannstraße, Hulda Pankok",
    "spectators": 45,
    "duration": 67,
    "mvps": [
      {
        "team": "Eintracht Spontent Düsseldorf",
        "name": "Carlotta Strube",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=678972761"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Julia Ziegler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=742449977"
      }
    ],
    "articleUrl": "",
    "summary": [
      "Der TV Planegg-Krailling gewinnt das Auswärtsspiel bei Eintracht Spontent Düsseldorf klar mit 3:0 (25:15, 25:19, 25:23)."
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/watch?v=sQVChYWZOpY&t=33s&pp=ygUtRFlOIEVpbnRyYWNodCBTcG9udGVudCBEw7xzc2VsZG9yZiBUViBQbGFuZWdn",
    "youtubeViews": 3838
  },
  {
    "matchId": 777353957,
    "number": 3108,
    "home": "TV Planegg-Krailling",
    "away": "BayerVolleys Leverkusen",
    "score": "3:0",
    "ballPoints": "75:58",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/90ca6ff8-bc33-4333-a035-3fe7a7bdbe73/3108",
    "weekday": "Samstag",
    "date": "24.01.2026",
    "time": "18:00",
    "sets": [
      "25:22",
      "25:19",
      "25:17"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 215,
    "duration": 76,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Svenja Enning",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=29160657"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780213659",
    "summary": [
      "600 Kilometer hin, knapp 90 Minuten gespielt, 600 Kilometer zurück"
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/watch?v=a27bL_TTMgg",
    "youtubeViews": 762
  },
  {
    "matchId": 777354508,
    "number": 3200,
    "home": "TV Planegg-Krailling",
    "away": "VCO Dresden",
    "score": "3:2",
    "ballPoints": "103:101",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/a2bd474a-c383-48ef-8b26-8212dc1d0d7d/3200",
    "weekday": "Sonntag",
    "date": "25.01.2026",
    "time": "15:00",
    "sets": [
      "22:25",
      "25:15",
      "25:23",
      "16:25",
      "15:13"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 145,
    "duration": 108,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Elisabeth Kettenbach",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633"
      },
      {
        "team": "VCO Dresden",
        "name": "Zoe Albert",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=771894233"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780216656",
    "summary": [
      "Der VCO Dresden trat im tiefen Bayern gegen den TV Planegg Krailling an und lieferte sich ein intensives und hochklassiges Duell, das erst im Tie-Break entschieden wurde. Trotz großer kämpferischer"
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/ehyu1eW9vmQ?si=d96MMdX1eBh6X5jV",
    "youtubeViews": 1263
  },
  {
    "matchId": 777354067,
    "number": 3126,
    "home": "TV Planegg-Krailling",
    "away": "Neuseenland-Volleys Markkleeberg",
    "score": "3:0",
    "ballPoints": "75:50",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/c5c078ef-ece9-4406-888b-898ae90e35e6/3126",
    "weekday": "Samstag",
    "date": "07.02.2026",
    "time": "19:00",
    "sets": [
      "25:14",
      "25:17",
      "25:19"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 175,
    "duration": 65,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      },
      {
        "team": "Neuseenland-Volleys Markkleeberg",
        "name": "Tabea-Éliane Dreiack",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=769049818"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780386059",
    "summary": [
      "„… wollen wir im Saisonendspurt nochmal Vollgas geben und gegen Planegg das erste Mal versuchen, auch den Top-Teams der Liga Punkte zu entlocken“, hatte Chefcoach Tim Reichenbach vor dem Spiel gesagt"
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/XBvQ1PBX48M?si=A6YrMhQtRHZV4tAv",
    "youtubeViews": 711
  },
  {
    "matchId": 777354080,
    "number": 3128,
    "home": "Rote Raben Vilsbiburg",
    "away": "TV Planegg-Krailling",
    "score": "3:1",
    "ballPoints": "91:86",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/95da3dc5-689a-44e0-a0d1-974d7f208628/3128",
    "weekday": "Sonntag",
    "date": "15.02.2026",
    "time": "16:00",
    "sets": [
      "25:22",
      "16:25",
      "25:19",
      "25:20"
    ],
    "venue": "Ballsporthalle Vilsbiburg",
    "spectators": 774,
    "duration": 92,
    "mvps": [
      {
        "team": "Rote Raben Vilsbiburg",
        "name": "Tina De Groot",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=742835545"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780473536",
    "summary": [
      "Was für ein Volleyball-Abend! Die Roten Raben haben ihren Fans ein Spiel voller Emotionen, Kampfgeist und Nervenstärke geschenkt – und sich am Ende mit einem hart erkämpften 3:1-Sieg belohnt"
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/_3V4RLmLpqE?si=4ial_DsSw71TlIvZ",
    "youtubeViews": 1931
  },
  {
    "matchId": 777354141,
    "number": 3138,
    "home": "TV Planegg-Krailling",
    "away": "BBSC Berlin",
    "score": "3:2",
    "ballPoints": "104:88",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/b6ad9d39-36a0-4dda-b39c-55bd0841b9b8/3138",
    "weekday": "Samstag",
    "date": "21.02.2026",
    "time": "18:00",
    "sets": [
      "18:25",
      "25:19",
      "21:25",
      "25:13",
      "15:6"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 175,
    "duration": 99,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Nora Harner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=767130990"
      },
      {
        "team": "BBSC Berlin",
        "name": "Paula Reinisch",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=13394655"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780561336",
    "summary": [
      "In einem umkämpften Heimspiel setzte sich der TV Planegg-Krailling nach fünf Sätzen gegen den BBSC Berlin durch. Nach Startschwierigkeiten entschied der TVP das Spiel im Tiebreak für sich."
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/LZNx_heSc3Q?si=08JliG5SST2ae2ut",
    "youtubeViews": 853
  },
  {
    "matchId": 777354166,
    "number": 3142,
    "home": "Sparkassen Wildcats Stralsund",
    "away": "TV Planegg-Krailling",
    "score": "0:3",
    "ballPoints": "56:75",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/de05d933-27c6-4be1-89c9-4ef2d7c37bd5/3142",
    "weekday": "Samstag",
    "date": "07.03.2026",
    "time": "17:00",
    "sets": [
      "22:25",
      "21:25",
      "13:25"
    ],
    "venue": "Diesterweg-Sporthalle",
    "spectators": 417,
    "duration": 69,
    "mvps": [
      {
        "team": "Sparkassen Wildcats Stralsund",
        "name": "Gesa Brandstrup",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=752329134"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Elisabeth Kettenbach",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780757166",
    "summary": [
      "Ein paar gute Aktionen reichen nicht für einen Erfolg"
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/YljQiFFwGN0?si=ULWLN5mdJ73P7mp5",
    "youtubeViews": 1110
  },
  {
    "matchId": 777353576,
    "number": 3047,
    "home": "BBSC Berlin",
    "away": "TV Planegg-Krailling",
    "score": "0:3",
    "ballPoints": "52:81",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/2ef7d2f0-6e7a-4b22-84e8-55165f3b6e7c/3047",
    "weekday": "Sonntag",
    "date": "08.03.2026",
    "time": "14:00",
    "sets": [
      "12:25",
      "11:25",
      "29:31"
    ],
    "venue": "Sporthalle Hämmerlingstraße",
    "spectators": 97,
    "duration": 64,
    "mvps": [
      {
        "team": "BBSC Berlin",
        "name": "Paula Reinisch",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=13394655"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780749267",
    "summary": [
      "Gegen den Tabellenvierten TV Planegg Krailling gelang den Berlinerinnen kein Achtungserfolg."
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/4COgbX8hb5w?si=bQSfY16VMRjvuvaG",
    "youtubeViews": 847
  },
  {
    "matchId": 777354215,
    "number": 3150,
    "home": "TV Planegg-Krailling",
    "away": "NawaRo Straubing",
    "score": "0:3",
    "ballPoints": "58:75",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/0df17ec1-d1d3-4231-898c-b83a30b98f10/3150",
    "weekday": "Samstag",
    "date": "21.03.2026",
    "time": "19:00",
    "sets": [
      "18:25",
      "19:25",
      "21:25"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 220,
    "duration": 68,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Elisabeth Kettenbach",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633"
      },
      {
        "team": "NawaRo Straubing",
        "name": "Maia Rackel",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=771986028"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780906912",
    "summary": [
      "Der TV Planegg-Krailling muss sich im Heimspiel gegen NawaRo Straubing deutlich mit 0:3 geschlagen geben (18:25,19:25,21:25). Straubing überzeugte mit einer konsequenten Leistung und gewann verdient."
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/tSHqf8A2yi4?si=0p_Er4aEW3bMdXG2",
    "youtubeViews": 923
  },
  {
    "matchId": 777354282,
    "number": 3156,
    "home": "TV Waldgirmes",
    "away": "TV Planegg-Krailling",
    "score": "0:3",
    "ballPoints": "51:75",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/78e04ba7-4cb4-44fa-84a5-5d63467e0d3d/3156",
    "weekday": "Samstag",
    "date": "28.03.2026",
    "time": "19:00",
    "sets": [
      "20:25",
      "15:25",
      "16:25"
    ],
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 120,
    "duration": 63,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Elisabeth Kettenbach",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781014868",
    "summary": [
      "TV Waldgirmes – TV Planegg-Krailling 0:3 / 51:75 (20:25 15:25 16:25)."
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/0U7HQppWtvc?si=JBSzsPGRX_EebxHu",
    "youtubeViews": 975
  },
  {
    "matchId": 777354381,
    "number": 3177,
    "home": "TV Hörde",
    "away": "TV Planegg-Krailling",
    "score": "0:3",
    "ballPoints": "62:75",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/1f911064-63cf-4903-ba28-0fa9affba817/3177",
    "weekday": "Samstag",
    "date": "11.04.2026",
    "time": "19:00",
    "sets": [
      "21:25",
      "20:25",
      "21:25"
    ],
    "venue": "Sporthalle Phoenix (Hörde III)",
    "spectators": 100,
    "duration": 82,
    "mvps": [
      {
        "team": "TV Hörde",
        "name": "Franziska Finke",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=45496772"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Jenny Wickler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=70217693"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781170708",
    "summary": [
      "Am Samstagabend empfingen die Damen des TV Hörde zum letzten Heimspiel der Saison 2025/26 in der Sparda 2. Liga Pro den TV Planegg-Krailing."
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/CA6pF3cWZ28?si=wDsCGsrlAMjZ5qX5",
    "youtubeViews": 573
  },
  {
    "matchId": 777354295,
    "number": 3163,
    "home": "DSHS SnowTrex Köln",
    "away": "TV Planegg-Krailling",
    "score": "1:3",
    "ballPoints": "77:99",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/688d44e7-0617-4e18-8224-dca200caa171/3163",
    "weekday": "Sonntag",
    "date": "12.04.2026",
    "time": "15:00",
    "sets": [
      "14:25",
      "20:25",
      "26:24",
      "17:25"
    ],
    "venue": "Deutsche Sporthochschule Köln, Halle 22",
    "spectators": 120,
    "duration": 103,
    "mvps": [
      {
        "team": "DSHS SnowTrex Köln",
        "name": "Hannah Zoe Bolsius",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=741312619"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Elisabeth Kettenbach",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781163185",
    "summary": [
      "Trotz eines kämpferischen dritten Satzes und mehrerer taktischer Umstellungen von Cheftrainer Jimmy Czimek musste sich DSHS SnowTrex Köln am Sonntag in der Halle 22 dem TVP mit 1:3 geschlagen geben."
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/watch?v=XQjxnNXWJ6E",
    "youtubeViews": 1146
  },
  {
    "matchId": 777354368,
    "number": 3175,
    "home": "TV Planegg-Krailling",
    "away": "TV Dingolfing",
    "score": "3:0",
    "ballPoints": "75:65",
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/338cbe18-6eb8-4d19-8200-8c7e4aaef1ef/3175",
    "weekday": "Samstag",
    "date": "25.04.2026",
    "time": "18:00",
    "sets": [
      "25:23",
      "25:23",
      "25:19"
    ],
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 235,
    "duration": 74,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      },
      {
        "team": "TV Dingolfing",
        "name": "Franziska Koob",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=742778854"
      }
    ],
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781325106",
    "summary": [
      "Der TV Planegg-Krailling gewann am Samstagabend mit 3:0 gegen den TV Dingolfing und schloss damit seine historische Debütsaison in der 2. Liga Pro auf dem sensationellen vierten Tabellenplatz ab."
    ],
    "rankAfter": 4,
    "videoUrl": "https://www.youtube.com/live/_mFxBtBgX-k?si=WEHl_rps-zVBu-75",
    "youtubeViews": 553
  }
];

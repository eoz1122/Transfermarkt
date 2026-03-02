// Player images using public, reliable sources
export const playerImages = {
    mbappe: "https://i.pravatar.cc/300?img=12",
    bellingham: "https://i.pravatar.cc/300?img=33",
    kane: "https://i.pravatar.cc/300?img=51",
    ardaGuler: "https://i.pravatar.cc/300?img=14",
    kenanYildiz: "https://i.pravatar.cc/300?img=18",
    rice: "https://i.pravatar.cc/300?img=53",
    boey: "https://i.pravatar.cc/300?img=59",
    antony: "https://i.pravatar.cc/300?img=8",
};

export const topNews = [
    {
        id: 1,
        title: "Mbappe'nin Real Madrid'e Transferi Kesinleşti",
        subtitle: "Yüzyılın Transferi",
        imageUrl: playerImages.mbappe,
        date: "2 Saat Önce",
        comments: 124
    },
    {
        id: 2,
        title: "Süper Lig'de Piyasa Değerleri Güncellendi",
        subtitle: "Fenerbahçe ve Galatasaray zirvede",
        imageUrl: playerImages.bellingham,
        date: "5 Saat Önce",
        comments: 89
    },
    {
        id: 3,
        title: "Yeni Yetenek: Arda Güler Parlıyor",
        subtitle: "Avrupa devleri peşinde",
        imageUrl: playerImages.ardaGuler,
        date: "1 Gün Önce",
        comments: 210
    }
];

export const latestTransfers = [
    {
        id: 1,
        player: "Kylian Mbappé",
        playerImg: playerImages.mbappe,
        position: "Santrafor",
        age: 25,
        fromClub: "Paris SG",
        fromClubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/583.png",
        toClub: "Real Madrid",
        toClubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/418.png",
        fee: "Bedelsiz",
        marketValue: "€180.00m",
        date: "01 Tem 2024"
    },
    {
        id: 2,
        player: "Jude Bellingham",
        playerImg: playerImages.bellingham,
        position: "On Numara",
        age: 20,
        fromClub: "B. Dortmund",
        fromClubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/16.png",
        toClub: "Real Madrid",
        toClubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/418.png",
        fee: "€103.00m",
        marketValue: "€180.00m",
        date: "01 Tem 2023"
    },
    {
        id: 3,
        player: "Harry Kane",
        playerImg: playerImages.kane,
        position: "Santrafor",
        age: 30,
        fromClub: "Tottenham",
        fromClubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/148.png",
        toClub: "Bayern Münih",
        toClubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/27.png",
        fee: "€95.00m",
        marketValue: "€110.00m",
        date: "12 Ağu 2023"
    },
    {
        id: 4,
        player: "Declan Rice",
        playerImg: playerImages.rice,
        position: "Önlibero",
        age: 24,
        fromClub: "West Ham",
        fromClubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/379.png",
        toClub: "Arsenal",
        toClubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/11.png",
        fee: "€116.60m",
        marketValue: "€110.00m",
        date: "15 Tem 2023"
    }
];

export const marketValueUpdates = [
    {
        id: 1,
        player: "Arda Güler",
        playerImg: playerImages.ardaGuler,
        clubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/418.png",
        oldValue: "€15.00m",
        newValue: "€30.00m",
        trend: "up"
    },
    {
        id: 2,
        player: "Kenan Yıldız",
        playerImg: playerImages.kenanYildiz,
        clubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/506.png",
        oldValue: "€10.00m",
        newValue: "€30.00m",
        trend: "up"
    },
    {
        id: 3,
        player: "Sacha Boey",
        playerImg: playerImages.boey,
        clubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/27.png",
        oldValue: "€22.00m",
        newValue: "€22.00m",
        trend: "flat" // No change
    },
    {
        id: 4,
        player: "Antony",
        playerImg: playerImages.antony,
        clubLogo: "https://tmssl.akamaized.net/images/wappen/tiny/985.png",
        oldValue: "€35.00m",
        newValue: "€28.00m",
        trend: "down"
    }
];

export const popularLeagues = [
    { id: 1, name: "Süper Lig", logo: "https://tmssl.akamaized.net/images/logo/tiny/tr1.png" },
    { id: 2, name: "Premier League", logo: "https://tmssl.akamaized.net/images/logo/tiny/gb1.png" },
    { id: 3, name: "LaLiga", logo: "https://tmssl.akamaized.net/images/logo/tiny/es1.png" },
    { id: 4, name: "Serie A", logo: "https://tmssl.akamaized.net/images/logo/tiny/it1.png" },
    { id: 5, name: "Bundesliga", logo: "https://tmssl.akamaized.net/images/logo/tiny/l1.png" },
    { id: 6, name: "Ligue 1", logo: "https://tmssl.akamaized.net/images/logo/tiny/fr1.png" },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getTrendingMovies() {
    await sleep(1000); // for use and the loading state and see the suspance meaning
    return["Dexter", "Breaking Bad", "The Witcher", "The Crown", "The Queen's Gambit", "Stranger Things", "Money Heist", "The Umbrella Academy"];
}

export async function getRecommendedMovies() {
    await sleep(1000); // for use and the loading state and see the suspance meaning
    return["Ayxan derse gecikkir 4k 120 fps", "Ayxan qulaqliq alir" ,"Ayxan felsefede agzina gelelni danisdi ve 8 aldi ve zor bexti var ", "Leman helede basecamp yazmayib" ,"Ayxan 3 ildi reactdaddir ","ayxain bassinan qulaqliq dusmur"];
} 

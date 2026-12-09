const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getTrendingMovies() {
    await sleep(1000); // for use and the loading state and see the suspance meaning
    return["dexter", "breaking bad", "the witcher", "the crown", "the queen's gambit", "stranger things", "money heist", "the umbrella academy"];
}

export async function getRecommendedMovies() {
    await sleep(1000); // for use and the loading state and see the suspance meaning
    return["ayxan derse gecikkir 4k 120 fps", "ayxan qulaqliq alir" ,"ayxan felsefede agzina gelelni danisdi ve 8 aldi ve zor bexti var ", "leman helede basecamp yazmayib" ,"ayxan 3 ildi reactdaddir "];
} 

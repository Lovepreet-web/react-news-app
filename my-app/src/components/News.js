import React, { Component } from 'react'
import Newsitem from './Newsitem'

export class News extends Component {
    articles = [
        {
            "source": {
                "id": null,
                "name": "CNBC"
            },
            "author": "Holly Ellyatt",
            "title": "How Europe's 'trade bazooka' could be a last resort against Trump's tariffs - CNBC",
            "description": "Brussels appears to be preparing to deploy its \"Anti-Coercion Instrument\" to try to deter looming 30% trade tariffs on its exports to the U.S.",
            "url": "https://www.cnbc.com/2025/07/22/europe-has-a-trade-bazooka-against-trumps-trade-tariffs.html",
            "urlToImage": "https://image.cnbcfm.com/api/v1/image/106346360-1579617107668rts2z8r7.jpg?v=1579617181&w=1920&h=1080",
            "publishedAt": "2025-07-22T09:03:03Z",
            "content": "President Donald Trump attends a bilateral meeting with European Commission President Ursula von der Leyen during the 50th World Economic Forum (WEF) annual meeting in Davos, Switzerland, January 21,… [+5893 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "Variety"
            },
            "author": "Nick Vivarelli",
            "title": "Venice Film Festival Reveals Lineup (Updating Live) - Variety",
            "description": "The Venice Film Festival has revealed its 2025 lineup, including 'Frankenstein,' 'Bugonia,' 'Smashing Machine,' 'After the Hunt' and more.",
            "url": "https://variety.com/2025/film/festivals/venice-film-festival-2025-lineup-1236465664/",
            "urlToImage": "https://variety.com/wp-content/uploads/2025/07/venice-lineup.jpg?w=1000&h=563&crop=1",
            "publishedAt": "2025-07-22T08:52:00Z",
            "content": "Venice Film Festival artistic director Alberto Barbera has unveiled a rich mix of buzzy movies with big stars — as well as smaller titles with awards potential — that will be vying for the Golden Lio… [+12370 chars]"
        },
        {
            "source": {
                "id": "cbs-news",
                "name": "CBS News"
            },
            "author": null,
            "title": "Dad hailed as hero after mountain lion bites 4-year-old in Olympic National Park in Washington state - CBS News",
            "description": "The father of a 4-year-old is being hailed as a hero after, park officials say, a cougar bit the child who was walking with their family on a popular trail in Olympic National Park in Washington state.",
            "url": "https://www.cbsnews.com/news/mountain-lion-bites-4-year-old-olympic-national-park-washington-state/",
            "urlToImage": "https://assets2.cbsnewsstatic.com/hub/i/r/2021/03/19/44ee1167-60ff-49b4-b7a6-8ee48aabb356/thumbnail/1200x630/f3d16a217e8feaeb1955a2886aad58dd/MoutainLion.jpg",
            "publishedAt": "2025-07-22T07:06:34Z",
            "content": "Port Angeles, Wash. — The father of a 4-year-old is being hailed as a hero after, park officials say, the child was bitten by a mountain lion while walking with their family over the weekend on a pop… [+2127 chars]"
        },
        {
            "source": {
                "id": "abc-news",
                "name": "ABC News"
            },
            "author": "ABC News",
            "title": "20 dead as Bangladesh air force jet crashes on school - ABC News",
            "description": null,
            "url": "https://abcnews.go.com/International/dead-bangladesh-air-force-jet-crashes-school-dhaka/story?id\\\\u003d123917006",
            "urlToImage": null,
            "publishedAt": "2025-07-22T06:45:00Z",
            "content": null
        },
        {
            "source": {
                "id": null,
                "name": "Rolling Stone"
            },
            "author": "Charisma Madarang",
            "title": "Jon Stewart to CBS After Colbert’s ‘Late Show’ Cancellation: ‘Go F-ck Yourself’ - Rolling Stone",
            "description": "Jon Stewart backed Stephen Colbert, joining a chorus of voices slamming CBS after its decision to end 'The Late Show' in 2026.",
            "url": "http://www.rollingstone.com/tv-movies/tv-movie-news/jon-stewart-stephen-colbert-late-show-cancellation-cbs-1235390461/",
            "urlToImage": "https://www.rollingstone.com/wp-content/uploads/2025/07/Stephen-Colbert-jon-stewart-cbs.jpg?w=1600&h=900&crop=1",
            "publishedAt": "2025-07-22T06:09:22Z",
            "content": "Jon Stewart backed Stephen Colbert during Monday night’s monologue on The Daily Show, joining a chorus of voices slamming CBS after its abrupt decision to end The Late Show, which Colbert has hosted … [+2912 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "NPR"
            },
            "author": "The Associated Press",
            "title": "Over 5 million pools sold in the U.S., Canada under recall after reports of 9 deaths - NPR",
            "description": "More than 5.2 million aboveground swimming pools sold across the U.S. and Canada over the last two decades are being recalled after nine drowning deaths were reported.",
            "url": "https://www.npr.org/2025/07/22/nx-s1-5475968/swimming-pools-recall-us-canada",
            "urlToImage": "https://npr.brightspotcdn.com/dims3/default/strip/false/crop/2000x1125+0+184/resize/1400/quality/100/format/jpeg/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2F28%2F30%2F74f14a514baba2b5c9f7cf0ee396%2Fap25202543431450.jpg",
            "publishedAt": "2025-07-22T05:26:48Z",
            "content": "NEW YORK More than 5.2 million aboveground swimming pools sold across the U.S. and Canada over the last two decades are being recalled after nine drowning deaths were reported.\r\nThe recall covers a r… [+1617 chars]"
        },
        {
            "source": {
                "id": "axios",
                "name": "Axios"
            },
            "author": "Steph Solis",
            "title": "President Trump blasts federal judge, vows to appeal Harvard ruling - Axios",
            "description": "District Judge Allison Burroughs hasn't issued a ruling yet on Harvard's lawsuit against the Trump administration.",
            "url": "https://www.axios.com/local/boston/2025/07/21/trump-blasts-boston-federal-judge-harvard",
            "urlToImage": "https://images.axios.com/C8Pf0eigjsVpt9QBd0Udtyp00_k=/0x468:5568x3600/1366x768/2025/07/21/1753126111025.jpeg",
            "publishedAt": "2025-07-22T04:39:21Z",
            "content": "Catch up quick: Attorneys representing Harvard and the feds argued in court Monday over the Trump administration's decision to rescind more than $2.6 billion in federal funding. \r\n\u003Cul\u003E\u003Cli\u003EHarvard att… [+1526 chars]"
        },
        {
            "source": {
                "id": "the-washington-post",
                "name": "The Washington Post"
            },
            "author": "Louisa Loveluck, Hazem Balousha",
            "title": "U.N. says facilities hit, guesthouse in Gaza raided by Israeli troops - The Washington Post",
            "description": "The attacks came as Israel’s military expanded ground operations in central Gaza, displacing more civilians amid a severe hunger crisis.",
            "url": "https://www.washingtonpost.com/world/2025/07/21/un-facilities-hit-in-gaza/",
            "urlToImage": "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/GV3EI42DQLA7I4GNDIF7ZL5CMQ_size-normalized.jpg&w=1440",
            "publishedAt": "2025-07-22T04:15:00Z",
            "content": "The United Nations said Monday that two of its guesthouses in the central Gaza Strip were either hit or came under attack, including a raid by Israeli troops on a residence for employees of the World… [+6194 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "CNBC"
            },
            "author": "Ali McCadden",
            "title": "General Motors is set to report earnings before the bell. Here's what Wall Street expects - CNBC",
            "description": "Wall Street analysts expect adjusted earnings per share of $2.44 and revenue of $46.4 billion.",
            "url": "https://www.cnbc.com/2025/07/22/general-motors-gm-earnings-q2-2025.html",
            "urlToImage": "https://image.cnbcfm.com/api/v1/image/108001104-1719948893509-gettyimages-2160309076-js2_3984_8dn2fkej.jpeg?v=1753122573&w=1920&h=1080",
            "publishedAt": "2025-07-22T04:01:01Z",
            "content": "General Motors is set to report second-quarter earnings before the bell Tuesday, as investors watch for how President Donald Trump's auto tariffs will affect the automaker's results and for any updat… [+3132 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "CNBC"
            },
            "author": "Pia Singh",
            "title": "Stock futures are little changed after S&P 500 posts another record close: Live updates - CNBC",
            "description": "The S&P 500 in the previous session closed above the 6,300 level for the first time.",
            "url": "https://www.cnbc.com/2025/07/21/stock-market-today-live-updates.html",
            "urlToImage": "https://image.cnbcfm.com/api/v1/image/108173927-1752848773462-gettyimages-2224945590-AFP_677J8MZ.jpeg?v=1752848843&w=1920&h=1080",
            "publishedAt": "2025-07-22T04:00:00Z",
            "content": "Stock futures were little changed early Tuesday after the S&amp;P 500 and Nasdaq Composite hit fresh records.\r\nFutures tied to the Dow Jones Industrial Average moved up 35 points, or 0.08%. S&amp;P 5… [+1823 chars]"
        },
        {
            "source": {
                "id": "the-washington-post",
                "name": "The Washington Post"
            },
            "author": "David Nakamura",
            "title": "Ex-Louisville officer sentenced to 33 months in relation to Breonna Taylor’s killing - The Washington Post",
            "description": "The Trump Justice Department had sought a sentence of one day, telling the court that Brett Hankison shouldn’t have been prosecuted for his role in Breonna Taylor’s death.",
            "url": "https://www.washingtonpost.com/politics/2025/07/21/breonna-taylor-shooting-sentence-brett-hankison/",
            "urlToImage": "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/7FI7TQQDHII6XOJOAKLHN6PL5Q.jpg&w=1440",
            "publishedAt": "2025-07-22T02:55:34Z",
            "content": "A former Louisville police officer convicted of violating Breonna Taylors civil rights during a police raid in which she was killedwas sentenced Monday to 33 months in prison, a ruling that came afte… [+6084 chars]"
        },
        {
            "source": {
                "id": "nbc-news",
                "name": "NBC News"
            },
            "author": "Dennis Romero",
            "title": "Smartwatch leads search-and-rescue crews to site of fatal plane crash in Montana - NBC News",
            "description": "A victim's smartwatch helped search-and-rescue crews locate a plane that went down in dense woods in Montana, the local sheriff's office said Monday",
            "url": "https://www.nbcnews.com/news/us-news/smartwatch-leads-search-rescue-crews-site-fatal-plane-crash-montana-rcna220157",
            "urlToImage": "https://media-cldnry.s-nbcnews.com/image/upload/t_nbcnews-fp-1200-630,f_auto,q_auto:best/rockcms/2025-07/250721-west-yellowstone-trees-google-maps-snip-ac-1040p-e3edcd.jpg",
            "publishedAt": "2025-07-22T02:55:00Z",
            "content": "A victim's smartwatch helped search-and-rescue crews locate a plane that went down in dense woods in Montana, the local sheriff's office said Monday.\r\nResponding crews found all three people on board… [+1964 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "Investing.com"
            },
            "author": "Ambar Warrick",
            "title": "Asia stocks muted, Japan whipsaws after PM Ishiba loses upper house - Investing.com",
            "description": "Asia stocks muted, Japan whipsaws after PM Ishiba loses upper house",
            "url": "https://www.investing.com/news/stock-market-news/asia-stocks-muted-japan-whipsaws-after-pm-ishiba-loses-upper-house-4144937",
            "urlToImage": "https://i-invdn-com.investing.com/news/LYNXNPEB5S0BG_L.jpg",
            "publishedAt": "2025-07-22T02:49:57Z",
            "content": "Investing.com-- Most Asian stocks kept to a tight range on Tuesday amid growing caution over U.S. trade tariffs as an August 1 deadline neared, while Japanese stocks clocked sharp swings after Prime … [+2641 chars]"
        },
        {
            "source": {
                "id": "the-washington-post",
                "name": "The Washington Post"
            },
            "author": "Meagan Flynn, Jenny Gathright, Dana Hedgpeth",
            "title": "What Trump can (and can’t) do about the Commanders’ name, RFK Stadium deal - The Washington Post",
            "description": "With final passage of the deal by the D.C. Council potentially just weeks away, President Donald Trump is injecting himself into a D.C. matter where he has no formal role.",
            "url": "https://www.washingtonpost.com/dc-md-va/2025/07/21/trump-commanders-name-rfk-stadium-deal-controversy/",
            "urlToImage": "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/RMPP7O2XULHCGK23TZNIFXR7CU_size-normalized.JPG&w=1440",
            "publishedAt": "2025-07-22T02:39:44Z",
            "content": "For years, D.C. Mayor Muriel E. Bowserhas sought to return the Washington Commanders to the District. The Democratworked with a Kentucky Republican to get control of the RFK Stadium land through Cong… [+9846 chars]"
        },
        {
            "source": {
                "id": "the-washington-post",
                "name": "The Washington Post"
            },
            "author": "Tom Jackman, Dylan Wells",
            "title": "Trump administration releases files on Martin Luther King Jr.’s assassination - The Washington Post",
            "description": "Director of National Intelligence Tulsi Gabbard said the files include discussion of potential leads, internal FBI memos detailing the progress of the case and more.",
            "url": "https://www.washingtonpost.com/politics/2025/07/21/mlk-jr-files-assassination-fbi-trump/",
            "urlToImage": "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/GHMAXTM74BNM6RBEK5HK45TXWQ.jpg&w=1440",
            "publishedAt": "2025-07-22T02:30:27Z",
            "content": "The Trump administration on Monday released more than 230,000 pages of documents related to the April 1968 assassination of civil rights leader Martin Luther King Jr.\r\nDirector of National Intelligen… [+9554 chars]"
        },
        {
            "source": {
                "id": "cnn",
                "name": "CNN"
            },
            "author": "Manu Raju, Sarah Ferris, alison main",
            "title": "Johnson shuts door on House vote before September on releasing Epstein files - CNN",
            "description": "Speaker Mike Johnson on Monday said he does not plan to allow votes on any measures related to the Jeffrey Epstein case in the House’s final week in Washington before a weekslong recess, despite intense pressure from some of his own GOP members to go on the r…",
            "url": "https://www.cnn.com/2025/07/21/politics/epstein-files-house-vote-gop-johnson-massie",
            "urlToImage": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-2221197956.jpg?c=16x9&q=w_800,c_fill",
            "publishedAt": "2025-07-22T01:53:00Z",
            "content": "Speaker Mike Johnson on Monday said he does not plan to allow votes on any measures related to the Jeffrey Epstein case in the Houses final week in Washington before a weekslong recess, despite inten… [+7986 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "POLITICO.eu"
            },
            "author": "Tom Nicholson",
            "title": "Western diplomatic chiefs, EU Commissioner Lahbib condemn Israel’s treatment of Gaza civilians - politico.eu",
            "description": "In a statement they slam the “dangerous” delivery of food and water to Gaza after over 100 people seeking aid were killed over the weekend.",
            "url": "https://www.politico.eu/article/foreign-ministers-european-commissioner-hadja-lahbib-condemn-israel-gaza/",
            "urlToImage": "https://www.politico.eu/cdn-cgi/image/width=1200,height=630,fit=crop,quality=80,onerror=redirect/wp-content/uploads/2025/07/22/GettyImages-2225287721-scaled.jpg",
            "publishedAt": "2025-07-22T01:49:00Z",
            "content": "The foreign ministers’ statement came after over 100 people seeking aid from distribution sites and U.N. food trucks were reported killed by Israeli gunfire over the weekend, and as Israel on Monday … [+1842 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "Financial Times"
            },
            "author": "Kathrin Hille",
            "title": "Taiwan’s once-dominant KMT falls ‘out of step’ with the electorate - Financial Times",
            "description": "Party that has failed three times to win presidency since 2016 faces reckoning over its ties to China in looming recall vote",
            "url": "https://www.ft.com/content/49a1befc-2219-4d4c-bf9e-81fc3de13c40",
            "urlToImage": "https://www.ft.com/__origami/service/image/v2/images/raw/https%3A%2F%2Fd1e00ek4ebabms.cloudfront.net%2Fproduction%2Fd987fac5-df49-4656-8cbf-2e22f8af8824.jpg?source=next-barrier-page",
            "publishedAt": "2025-07-22T01:37:32Z",
            "content": "Complete digital access to quality analysis and expert insights, complemented with our award-winning Weekend Print edition.\r\n\u003Cul\u003E\u003Cli\u003E\u003C/li\u003EEverything in Print\u003Cli\u003E\u003C/li\u003EWeekday Print Edition\u003Cli\u003E\u003C/li\u003EFT … [+202 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "KSBY San Luis Obispo News"
            },
            "author": "Katherine Worsham",
            "title": "SpaceX to launch NASA mission Tuesday from Vandenberg; sonic boom expected - KSBY News",
            "description": "SpaceX plans to launch a Falcon 9 rocket from Vandenberg Space Force Base on Tuesday, and area residents may hear a sonic boom.",
            "url": "https://www.ksby.com/news/local-news/spacex-to-launch-nasa-mission-tuesday-from-vandenberg-sonic-boom-expected",
            "urlToImage": "https://ewscripps.brightspotcdn.com/dims4/default/6fe13e1/2147483647/strip/true/crop/1024x538+0+19/resize/1200x630!/quality/90/?url=http%3A%2F%2Fewscripps-brightspot.s3.amazonaws.com%2F41%2F09%2F5180818b4e18b5cbc05d58d30289%2Ftracersbeauty-iowa-4k-prores-00001-print.jpg",
            "publishedAt": "2025-07-22T00:57:22Z",
            "content": "SpaceX plans to launch a Falcon 9 rocket from Vandenberg Space Force Base on Tuesday, and area residents may hear a sonic boom.\r\nThe 57-minute launch window opens at 11:13 a.m.\r\nA livestream of the l… [+1388 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "NBCSports.com"
            },
            "author": "Mike Florio",
            "title": "Micah Parsons takes note of shade from Jerry Jones - NBC Sports",
            "description": "Cowboys owner takes issue with Parsons, Prescott missing games due to injury.",
            "url": "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/micah-parsons-takes-note-of-shade-from-jerry-jones",
            "urlToImage": "https://nbcsports.brightspotcdn.com/dims4/default/c9ee8ad/2147483647/strip/true/crop/5735x3226+0+299/resize/1440x810!/quality/90/?url=https%3A%2F%2Fnbc-sports-production-nbc-sports.s3.us-east-1.amazonaws.com%2Fbrightspot%2F0c%2Ffb%2Fc0a7734a4b2491cc20e1251cc4ac%2Fhttps-delivery-gettyimages.com%2Fdownloads%2F2226062084",
            "publishedAt": "2025-07-22T00:13:17Z",
            "content": "Micah Parsons should not have shown up for training camp.\r\nOwner Jerry Jones is going to lowball him. Guaranteed. And the only way to avoid it would have been to stay away.\r\nMicah seems to realize it… [+2017 chars]"
        }
    ]
    constructor() {
        super();
        console.log("i am constructor in News components")
        this.state = {
            articles: this.articles,
            loading: false
        }
    }

    render() {
        return (
            <div className='container my-3 '>
                <h2>NewsMonkey-top hedline</h2>
                <div className="row">
                    {this.state.articles.map((element) => {
                        return <div className="col-md-4" key={element.url}>
                            <Newsitem
                                title={element.title ? element.title.slice(0, 45) : ""}
                                descroption={element.description ? element.description.slice(0, 88) : ""}
                                imageurl={element.urlToImage}
                                newsurl={element.url}
                            />
                        </div>

                    })}
                </div>


            </div>
        )
    }
}

export default News

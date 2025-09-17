const Shortid = require('short-id');
const URL = require('../models/url');



async function HandleShortUrl(req, res){
const Uid = req.cookies.uid;

 console.log("uid ",Uid );
    if(Uid){
    console.log("uid ",Uid );
    }
    const AllUrls = await URL.find({});

    const body = req.body;
    if(!body.url){
        return res.send(400).json({ error:"url is required "});
    }

    const shortId = Shortid.generate();

    await URL.create({
        redirectUrl: body.url,
        shortUrl: shortId,
        visitedHistory: [],
        createdBy: req.user._id
    })
    console.log("sesssion id")
    return res.render('home',{AllUrls});


        
}

async function HandleRedirect(req, res){
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        {
            shortUrl: shortId
        },
        {
            $push:{visitedHistory:{timeStamp: Date.now()}}
        }
    );

       if (!entry) {
      return res.status(404).json({ error: "URL not found" });
    }

    res.redirect(entry.redirectUrl);
}

async  function HandleAnalytics(req, res){
    const shortId = req.params.shortId;
    const entry = await URL.findOne({
        shortUrl: shortId
    })
    if(!entry){
        return res.status(404).json({error:"URL not found"});
    }

    return  res.status(200).json({
        totalClicks : entry.visitedHistory.length,
        visitedHistory: entry.visitedHistory
    })
}


module.exports = {
    HandleShortUrl,
    HandleRedirect,
    HandleAnalytics
 };
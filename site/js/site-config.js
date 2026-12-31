// Display ad unit codes live in build/build.py (AD_UNITS), which writes them into the pages.
window.SITE_CONFIG = {
  gamNetworkCode: "23390517171",                      // Google Ad Manager
  gamDisplayUnits: {                                  // ad position: ad unit code in Ad Manager
    bfg_top: "quiztonic.online_d1",
    bfg_quiz_start: "quiztonic.online_d2",
    bfg_result: "quiztonic.online_d2",
    bfg_quiz_home: "quiztonic.online_d3",
    bfg_content: "quiztonic.online_d3"
  },
  gamRewardedUnit: "quiztonic.online_reward",
  gamInterstitialUnit: "quiztonic.online_inter",
  gamGameInterstitialUnit: "quiztonic.online_inter",
  analyticsId: "",     // "G-XXXXXXXXXX"
  googleAdsId: "",     // "AW-XXXXXXXXXXX"
  rewardCoins: 5       // coins given for a watched rewarded ad
};

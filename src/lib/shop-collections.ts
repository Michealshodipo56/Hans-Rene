export type ShopCollection = {
  slug: string; name: string; word: string; surface: string; ink: string; drip: string; scale: number;
  artwork: string; tagline: string; description: string; note: string; proposedCopy?: boolean;
};
export const shopCollections: Record<string, ShopCollection> = {
  "gelato-sorbet": {slug:"gelato-sorbet",name:"Gelato & Sorbet",word:"GELATO",surface:"#e4e8d6",ink:"#52684b",drip:"#e4e8d6",scale:1,artwork:"gelato",tagline:"HANDCRAFTED IN NIGERIA · SINCE 2010",description:"Silky, creamy, and swirled with magic. Meet the scoops that make any day sweeter.",note:"Fresh scoops. Endless little joys."},
  cakes: {slug:"cakes",name:"Cakes",word:"CAKES",surface:"#f0dfd3",ink:"#82583d",drip:"#f0dfd3",scale:1,artwork:"cakes",tagline:"BAKED FOR EVERY CELEBRATION",description:"Handcrafted cakes for birthdays, milestones, and every little reason to celebrate.",note:"A little joy, by the slice.",proposedCopy:true},
  treats: {slug:"treats",name:"Treats",word:"TREATS",surface:"#eedddc",ink:"#814c47",drip:"#eedddc",scale:.9,artwork:"treats",tagline:"SMALL BITES · BIG FEELINGS",description:"Brownies, cookies, and little indulgences made for sweet moments.",note:"Good things come in bite sizes."},
  loaves: {slug:"loaves",name:"Loaves",word:"LOAVES",surface:"#e9ddcb",ink:"#775738",drip:"#e9ddcb",scale:.94,artwork:"loaves",tagline:"FRESH FROM OUR BAKERY",description:"Golden loaves, baked with care and ready to share. Slice into something lovely.",note:"Life’s too short for boring loaves."},
  pastries: {slug:"pastries",name:"Pastries",word:"PASTRIES",surface:"#f1e5c8",ink:"#765b35",drip:"#f1e5c8",scale:.7,artwork:"pastries",tagline:"A LITTLE SOMETHING WARM",description:"Flaky, buttery bakes and savoury pies for a delicious pause in your day.",note:"Freshly baked. Happily shared.",proposedCopy:true},
  cupcakes: {slug:"cupcakes",name:"Cupcakes",word:"CUPCAKES",surface:"#ebdde6",ink:"#765064",drip:"#ebdde6",scale:.65,artwork:"cupcakes",tagline:"THE LITTLE CELEBRATIONS",description:"Frosted little delights, made to turn everyday moments into occasions.",note:"A whole lot of joy in one bite.",proposedCopy:true},
};

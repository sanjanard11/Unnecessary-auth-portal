export const DICTIONARY={swalpa:'A Little Bit',jasti:'Too Much',beda:'Absolutely Not',ayyo:'Oh No!',sakkath:'Absolutely Awesome',chennagide:'Pretty Good',tumba:'Way Too Much',sumne:'Just Because',beku:'I Want It',yenappa:'What Is This?'}
export const SUGGESTIONS=Object.keys(DICTIONARY).map(w=>w[0].toUpperCase()+w.slice(1))
export const normalize=s=>s.toLowerCase().replace(/\s+/g,'')
export const translate=s=>DICTIONARY[normalize(s)]||null

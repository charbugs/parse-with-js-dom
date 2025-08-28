const { JSDOM } = require('jsdom')

async function main() {
    const resp = await fetch('https://imslp.org/wiki/2_Mazurkas,_Op.12_(Wieniawski,_Henri)')
    const html = await resp.text()
    const dom = new JSDOM(html)
    const selector = '#tabScore1 > div:nth-child(2) > table > tbody > tr > td.we_edition_info_i.gainlayout > table > tbody > tr:nth-child(1) > th'
    const elem = dom.window.document.querySelector(selector)
    console.log(elem.textContent)
}

main()
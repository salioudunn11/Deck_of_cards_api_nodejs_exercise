// anonyomus function, arrow function, 


const res = await fetch('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1')
const data = await res.json();
const deck_id = data.deck_id;



const draw_card = async (deck_id) => {
    const draw_res = await fetch(`https://deckofcardsapi.com/api/deck/${deck_id}/draw/?count=1`)
    const draw_data = await draw_res.json();
    return draw_data.cards;

}

const card = await draw_card(deck_id);


let card = ""
let i = 0;
do {
  i += 1;
  console.log(i);
} while (i < 5);

console.log(i)

/*let text = "";

for (let i=0; i<=10; i++ ) {
  text += card['${i}`];
  i++;
}
console.log(i)
*/


/*
card.forEach((cards) => {
  console.log(cards);
});
*/
// console.log(card);
//for (const cards of card) {
//  console.log(card);}

/*
const card2 = await draw_card(deck_id);
console.log(card2);

const card3 = await draw_card(deck_id);
console.log(card3);

const card4 = await draw_card(deck_id);
console.log(card4);

const card5 = await draw_card(deck_id);
console.log(card5);

const card6 = await draw_card(deck_id);
console.log(card6);
*/
// keep drawing cards until you have drawn 10 red cards 
// and print all the red cards you've drawn
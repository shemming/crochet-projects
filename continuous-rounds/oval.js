
const readline = require('node:readline'); 
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
}); 

const startingChain = 9;
const ovalSide = startingChain - 3;


rl.question(`How many rounds do you want? `, inputRounds => {
    let rounds = Number(inputRounds);
    
    // validate input
    if (Number.isNaN(rounds)) {
        console.log("invalid input - not a number");
        rl.close();
        return;
    }
    if (rounds < 1) {
        console.log("invalid number");
        rl.close();
        return;
    }

    console.log(`Round 1: Chain ${startingChain}, 1 sc into the 2nd stitch
    from the hook. ${ovalSide} sc, 4 sc into the next stitch.
    On the other side of the chain  ${ovalSide} sc, 3 sc into the
    next stitch. 1 slst into the 1st stitch of the round.`);

    console.log("NOTE: The new round starts after the slst")

    for(let i = 0; i < rounds - 1; i++) {
        let row = `Round ${i+2}: (${ovalSide} sc, (`;

        if ((i%2) == 0) {
            // even row
            row = row + `1 inc`;
            if (i > 0) {
                row = row + `, ${i} sc`;
            }
            row = row + `) x4)`
        }
        else {
            // odd row
            row = row + `${i} sc, 1 inc) x4)`;
        }
        row = row + ` x2`
        console.log(row);
    }

    rl.close();

});





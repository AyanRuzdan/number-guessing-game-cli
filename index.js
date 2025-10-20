import readline from 'node:readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const difficulty = {
    1: {
        'level': 'Easy',
        'chances': 10
    },
    2: {
        'level': 'Medium',
        'chances': 5
    },
    3: {
        'level': 'Hard',
        'chances': 3
    }
}
let leaderboard = []
let random_num = Math.round(Math.random() * 100) + 1;
const game = () => {
    console.log('\nWelcome to the Number Guessing Game!\nI\'m thinking of a number between 1 and 100.\n')
    console.log('Please select the difficulty level:\n1. Easy (10 chances)\n2. Medium (5 chances)\n3. Hard (3 chances)\nl. Leaderboard\ne. Exit')

    rl.question('Enter your choice: ', choice => {
        let choice_num = Number(choice);
        if(choice == 'e'){
            console.log('Thanks for playing!')
            rl.close();
            return;
        }
        else if (choice == 'l') {
            if (leaderboard.length > 0) {
                leaderboard.sort((a, b) => parseFloat(a.time_taken) - parseFloat(b.time_taken))
                console.log(leaderboard);
            } else {
                console.log('Leaderboard empty!');
            }
            return game();
        }
        else if (choice_num != 1 && choice_num != 2 && choice_num != 3) {
            console.log('Please enter valid difficulty level.'); return game();
        }
        let game_chances = difficulty[choice_num].chances;
        const start_time = Date.now()
        console.log(`Great! You have selected the ${difficulty[choice_num].level} difficulty level.\nYou have ${game_chances} chances. \nLet's start the game!`);

        const askGuess = () => {
            if (game_chances == 0) {
                console.log(`Game over! The number was ${random_num}`);
                const end_time = Date.now();
                const time_taken = end_time - start_time;
                console.log(`You took ${(time_taken / 1000).toFixed(2)} seconds`)
                rl.question('Do you want to play again? (y/n/l for leaderboard)', restart => {
                    if (restart == 'y') {
                        game();
                    } else if (restart == 'n') rl.close();
                    else if (restart == 'l') {
                        leaderboard.sort((a, b) => parseFloat(a.time_taken) - parseFloat(b.time_taken))
                        console.log(leaderboard)
                        game();
                    }
                    else if (restart != 'y' && restart != 'n' && restart != 'l') {
                        console.log('Please insert correct input'); return game();
                    }
                })
            }

            rl.question('Enter your guess: ', guess => {
                if (Number(guess) === random_num) {

                    const end_time = Date.now()
                    const time_taken = ((end_time - start_time) / 1000).toFixed(2);

                    console.log(`Congratulations! You guessed the correct number in ${difficulty[choice_num].chances - game_chances} attempts and ${time_taken} seconds.`);

                    rl.question("Enter your name: ", name => {
                        leaderboard.push({ difficulty: difficulty[choice_num].level, name: name, time_taken: time_taken })
                        game();
                    })
                } else if (Number(guess) > random_num) {
                    console.log(`Incorrect! The number is less than ${guess}. You have ${game_chances - 1} chances left.`);
                    game_chances--;
                    askGuess();
                } else {
                    console.log(`Incorrect! The number is greater than ${guess}. You have ${game_chances - 1} chances left.`);
                    game_chances--;
                    askGuess();
                }
            });
        }
        askGuess();
    });
}
game();

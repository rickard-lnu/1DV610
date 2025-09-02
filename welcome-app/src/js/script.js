// for 1DV610 workshop

// wait for page
document.addEventListener('DOMContentLoaded', function() {
    const nameInput = document.getElementById('nameInput');
    const greetBtn = document.getElementById('greetBtn');
    const welcomeMessage = document.getElementById('welcomeMessage');

    // event listener for the button
    greetBtn.addEventListener('click', createWelcomeMessage);

    // listen for the enter key being pressed in the input field
    nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            createWelcomeMessage();
        }
    });

    function createWelcomeMessage() {
        const name = nameInput.value.trim();
        
        // if no input
        if (name === '') {
            welcomeMessage.innerHTML = '🤔 Nämen? Jag behöver ju ditt namn för att kunna hälsa på dig!';
            return;
        }

        // create greeting
        let message = createSimpleGreeting(name);
        welcomeMessage.innerHTML = message;

        // clear input-field
        nameInput.value = '';
    }

    function createSimpleGreeting(name) {
        const greetings = [
            `🎉 Hej ${name}! Så kul att träffa dig! 🎉`,
            `✨ Välkommen ${name}! Va grym du är! ✨`,
            `🌟 Hejsan ${name}! Härligt att du är här! 🌟`,
            `🎈 Hallå ${name}! En sån underbar dag! 🎈`,
            `🚀 Tjena ${name}! Du är riktigt cool! 🚀`,
            `🌺 Hej där ${name}! Vilken tur att du kom! 🌺`,
            `⭐ Tja ${name}! Du gör min dag så mycket bättre! ⭐`,
            `🎪 Halloj ${name}! Roligt att se dig! 🎪`,
            `🍀 Hej ${name}! Du är en riktigt lyckans ombud! 🍀`,
            `🎭 Hejdå ${name}! Nej vänta, hej då! Jag menar hej! 🎭`,
            `🦄 Greetings ${name}! Du är magisk! 🦄`
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    // small easter egg thingy
    let clickCount = 0;
    document.querySelector('h1').addEventListener('click', function() {
        clickCount++;
        if (clickCount >= 5) {
            this.innerHTML = '🎊 DU HITTADE EASTER EGGET! 🎊';
            setTimeout(() => {
                this.innerHTML = '🌟 Välkommen! 🌟';
                clickCount = 0;
            }, 3000);
        }
    });
});

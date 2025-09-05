function partyTime(input) {

    let indexOfParty = input.indexOf('PARTY');
    let partyList = input.slice(0, indexOfParty);
    let attending = input.slice(indexOfParty + 1);

    let attended = [];

    attending.forEach(element => {
        if (partyList.includes(element)) {
            let index = partyList.indexOf(element);
            attended.push(element);
            partyList.splice(index, 1);
        }
    });

    console.log(partyList.length);
    partyList.forEach(element => {
        if (!isNaN(element[0])) {
            console.log(element);
        }
    });

    partyList.forEach(element => {
        if (isNaN(element[0])) {
            console.log(element);
        }
    });
}

partyTime(['7IK9Yo0h',

'9NoBUajQ','Ce8vwPmE', 'SVQXQCbc', 'tSzE5t0p', 'PARTY', '9NoBUajQ',
 'Ce8vwPmE', 'SVQXQCbc' ]);
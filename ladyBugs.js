function ladybugs(arr) {
    
    let fieldSize = arr[0];
    let ladybugIndex = arr[1].split(' ').map(Number);
    let field = [];

    for (let i = 0; i < fieldSize; i++) {
        if (ladybugIndex.includes(i)) {
            field[i] = 1;
        }else{
            field[i] = 0;
        }
        
    }
    for (let j = 2; j < arr.length; j++) {
        let command = arr[j];
        let tokens = command.split(' ');
        let ladybugI = Number(tokens[0]);
        let direction = tokens[1];
        let flyLength = Number(tokens[2]);

        if (!field[ladybugI]) {
            continue;
           
        }
        field[ladybugI] = 0;

        if (direction === 'left') {
            let newIdx = ladybugI - flyLength;

            if (newIdx >= 0) {
                while(field[newIdx] === 1){
                    newIdx -= flyLength;
                }
                if (newIdx >= 0) {
                    field[newIdx] = 1;
                }

            }
        }else{
            let newIdx = ladybugI + flyLength;

            if (newIdx < field.length) {
                while(field[newIdx] === 1){
                    newIdx += flyLength;
                }
                if (newIdx < field.length) {
                    field[newIdx] = 1;
                }

            }
        }

        
    }
console.log(field.join(' '));
}

ladybugs([ 3, '0 1',

'0 right 1',

'2 right 1' ]);
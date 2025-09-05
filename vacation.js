function vacation(count,type,day) {
    let priecePerPerson = 0;

    switch (day) {
        case 'Friday':
            if (type === 'Students') {
                priecePerPerson = 8.45;
            } else if (type === 'Business') {
                priecePerPerson = 10.90;
            } else if (type === 'Regular') {
                priecePerPerson = 15;
            }
            
            break;
        case 'Saturday':
            if (type === 'Students') {
                priecePerPerson = 9.80;
            } else if (type === 'Business') {
                priecePerPerson = 15.60;
            } else if (type === 'Regular') {
                priecePerPerson = 20;
            }  

            break;
            case 'Sunday':
                if (type === 'Students') {
                    priecePerPerson = 10.46;
                } else if (type === 'Business') {
                    priecePerPerson = 16;
                } else if (type === 'Regular') {
                    priecePerPerson = 22.50;
                }  
    
                break;
       
    }
    let totalPrice = count * priecePerPerson;
    if (type === 'Students' && count >= 30) {
        totalPrice *= 0.85;
    } else if (type === 'Business' && count >= 100) {
        totalPrice -= 10 * priecePerPerson;
    } else if (type === 'Regular' && (count >= 10 && count <= 20)) {
        totalPrice *= 0.95;
    }
    console.log(`Total price: ${totalPrice.toFixed(2)}`);
}

vacation([30,

"Students",

"Sunday"]);
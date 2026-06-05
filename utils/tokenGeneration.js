
export const Token =  (age,reason, isPregnant) => {
    let priority = 0;

    //age
    if (age > 60) {
        priority += 3;
    }else{
        priority += 1;
    }

    //reason
    if (reason === 'pain') {
        priority += 3;
    }else if(reason === 'normal_check') {
        priority += 1;
    }

    //pregnant
    if (isPregnant) {
        priority += 5;
    }

    return priority;
};